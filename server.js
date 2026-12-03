import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import fsConstants from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number.parseInt(process.env.PORT || '8760', 10);
const DATA_DIR = path.resolve(process.env.DATA_DIR || '/data');
const PUBLIC_DIR = path.resolve(process.env.PUBLIC_DIR || __dirname);
const MAX_BODY_BYTES = Number.parseInt(process.env.MAX_BODY_BYTES || '1048576', 10);
const MAX_KEY_LENGTH = 256;

// Explicit allowlist so internal server/deploy files are never exposed.
const STATIC_FILES = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
  ['/style.css', { file: 'style.css', type: 'text/css; charset=utf-8', cache: 'public, max-age=3600' }],
  ['/app.js', { file: 'app.js', type: 'application/javascript; charset=utf-8', cache: 'public, max-age=3600' }],
  ['/manifest.json', { file: 'manifest.json', type: 'application/manifest+json; charset=utf-8', cache: 'no-cache' }],
  ['/icon.svg', { file: 'icon.svg', type: 'image/svg+xml', cache: 'public, max-age=86400' }],
  ['/apple-touch-icon.png', { file: 'apple-touch-icon.png', type: 'image/png', cache: 'public, max-age=86400' }],
  ['/apple-touch-icon-precomposed.png', { file: 'apple-touch-icon.png', type: 'image/png', cache: 'public, max-age=86400' }],
  ['/icon-192.png', { file: 'icon-192.png', type: 'image/png', cache: 'public, max-age=86400' }],
  ['/icon-512.png', { file: 'icon-512.png', type: 'image/png', cache: 'public, max-age=86400' }],
  ['/sw.js', { file: 'sw.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache, no-store, must-revalidate' }],
]);

const BASE_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};

const API_CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Serialize writes per hashed sync key so concurrent browser saves never race.
const writeQueues = new Map();

function enqueueWrite(keyHash, task) {
  const previous = writeQueues.get(keyHash) || Promise.resolve();
  const next = previous.catch(() => {}).then(task);
  writeQueues.set(keyHash, next);
  next.finally(() => {
    if (writeQueues.get(keyHash) === next) {
      writeQueues.delete(keyHash);
    }
  });
  return next;
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    ...BASE_SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

function normalizeSyncKey(rawKey) {
  if (typeof rawKey !== 'string') {
    return null;
  }
  const key = rawKey.trim();
  if (!key || key.length > MAX_KEY_LENGTH) {
    return null;
  }
  return key;
}

function getStoragePath(key) {
  const keyHash = crypto.createHash('sha256').update(key, 'utf8').digest('hex');
  return {
    keyHash,
    filePath: path.join(DATA_DIR, `sync-${keyHash}.json`),
  };
}

function readJsonBody(req, limitBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > limitBytes) {
        settled = true;
        const err = new Error('Payload too large');
        err.statusCode = 413;
        req.pause();
        reject(err);
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        resolve(JSON.parse(raw));
      } catch {
        const err = new Error('Некорректный JSON в теле запроса');
        err.statusCode = 400;
        reject(err);
      }
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

async function writeAtomicJson(filePath, payload) {
  const serialized = JSON.stringify(payload);
  const rand = crypto.randomBytes(6).toString('hex');
  const tmpPath = `${filePath}.${process.pid}.${rand}.tmp`;
  let handle;
  try {
    handle = await fs.open(tmpPath, 'w', 0o600);
    await handle.writeFile(serialized, 'utf8');
    await handle.sync();
    await handle.close();
    handle = null;
    await fs.rename(tmpPath, filePath);
  } catch (err) {
    if (handle) {
      try { await handle.close(); } catch {}
    }
    try { await fs.unlink(tmpPath); } catch {}
    throw err;
  }
}

async function handleHealth(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' }, { Allow: 'GET, HEAD' });
    return;
  }

  try {
    await fs.access(DATA_DIR, fsConstants.constants.R_OK | fsConstants.constants.W_OK);
    const body = JSON.stringify({ ok: true, service: 'my-cashback', storage: 'file' });
    res.writeHead(200, {
      ...BASE_SECURITY_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Length': Buffer.byteLength(body),
    });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    sendJson(res, 503, { ok: false, error: 'Storage directory unavailable' });
  }
}

async function handleSync(req, res, url) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      ...BASE_SECURITY_HEADERS,
      ...API_CORS_HEADERS,
    });
    res.end();
    return;
  }

  if (req.method === 'GET') {
    const key = normalizeSyncKey(url.searchParams.get('key'));
    if (!key) {
      sendJson(res, 400, { error: 'Параметр key обязателен' }, API_CORS_HEADERS);
      return;
    }

    const { filePath } = getStoragePath(key);
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      const data = parsed && parsed.version === 1 && Object.prototype.hasOwnProperty.call(parsed, 'data')
        ? parsed.data
        : parsed;
      sendJson(res, 200, { found: true, data }, API_CORS_HEADERS);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        sendJson(res, 200, { found: false, data: null }, API_CORS_HEADERS);
        return;
      }
      console.error('Sync read error:', err?.code || err?.message || 'unknown');
      sendJson(res, 500, { error: 'Ошибка чтения хранилища' }, API_CORS_HEADERS);
    }
    return;
  }

  if (req.method === 'POST') {
    let body;
    try {
      body = await readJsonBody(req, MAX_BODY_BYTES);
    } catch (err) {
      const status = err?.statusCode || 400;
      const extra = status === 413 ? { ...API_CORS_HEADERS, Connection: 'close' } : API_CORS_HEADERS;
      sendJson(res, status, { error: err?.message || 'Ошибка чтения тела запроса' }, extra);
      return;
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      sendJson(res, 400, { error: 'Параметры key и data обязательны' }, API_CORS_HEADERS);
      return;
    }

    const key = normalizeSyncKey(body.key);
    const data = body.data;
    if (!key || !data || typeof data !== 'object' || Array.isArray(data)) {
      sendJson(res, 400, { error: 'Параметры key и data обязательны' }, API_CORS_HEADERS);
      return;
    }

    const { keyHash, filePath } = getStoragePath(key);
    try {
      await enqueueWrite(keyHash, () =>
        writeAtomicJson(filePath, {
          version: 1,
          updatedAt: new Date().toISOString(),
          data,
        })
      );
      sendJson(res, 200, { success: true }, API_CORS_HEADERS);
    } catch (err) {
      console.error('Sync write error:', err?.code || err?.message || 'unknown');
      sendJson(res, 500, { error: 'Ошибка сохранения данных' }, API_CORS_HEADERS);
    }
    return;
  }

  sendJson(
    res,
    405,
    { error: 'Метод не поддерживается' },
    { ...API_CORS_HEADERS, Allow: 'GET, POST, OPTIONS' }
  );
}

async function handleStatic(req, res, pathname) {
  const entry = STATIC_FILES.get(pathname);
  if (!entry) {
    res.writeHead(404, {
      ...BASE_SECURITY_HEADERS,
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end('Not Found');
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {
      ...BASE_SECURITY_HEADERS,
      Allow: 'GET, HEAD',
      'Content-Type': 'text/plain; charset=utf-8',
    });
    res.end('Method Not Allowed');
    return;
  }

  const targetPath = path.join(PUBLIC_DIR, entry.file);
  try {
    const content = await fs.readFile(targetPath);
    res.writeHead(200, {
      ...BASE_SECURITY_HEADERS,
      'Content-Type': entry.type,
      'Cache-Control': entry.cache,
      'Content-Length': content.length,
    });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (err) {
    console.error('Static read error:', entry.file, err?.code || err?.message || 'unknown');
    res.writeHead(500, {
      ...BASE_SECURITY_HEADERS,
      'Content-Type': 'text/plain; charset=utf-8',
    });
    res.end('Internal Server Error');
  }
}

await fs.mkdir(DATA_DIR, { recursive: true });

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    const { pathname } = url;

    if (pathname === '/api/health') {
      await handleHealth(req, res);
      return;
    }

    if (pathname === '/api/sync') {
      await handleSync(req, res, url);
      return;
    }

    await handleStatic(req, res, pathname);
  } catch (err) {
    console.error('Unhandled request error:', err?.message || 'unknown');
    if (!res.headersSent) {
      sendJson(res, 500, { error: 'Внутренняя ошибка сервера' });
    } else if (!res.writableEnded) {
      res.end();
    }
  }
});

server.headersTimeout = 10_000;
server.requestTimeout = 15_000;
server.keepAliveTimeout = 5_000;

server.listen(PORT, HOST, () => {
  console.log(`my-cashback listening on http://${HOST}:${PORT} (data=${DATA_DIR})`);
});

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`Received ${signal}, shutting down...`);
  server.close(async () => {
    try {
      await Promise.allSettled(Array.from(writeQueues.values()));
    } finally {
      process.exit(0);
    }
  });
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
