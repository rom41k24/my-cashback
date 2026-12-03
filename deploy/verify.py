#!/usr/bin/env python3
"""Post-deploy verification for my-cashback (loopback or public HTTPS)."""

import argparse
import hashlib
import json
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request


STATIC_ASSETS = [
    ("/", "index.html", "text/html"),
    ("/index.html", "index.html", "text/html"),
    ("/style.css?v=35", "style.css", "text/css"),
    ("/app.js?v=35", "app.js", "application/javascript"),
    ("/manifest.json", "manifest.json", "application/manifest+json"),
    ("/icon.svg", "icon.svg", "image/svg+xml"),
    ("/apple-touch-icon.png", "apple-touch-icon.png", "image/png"),
    ("/apple-touch-icon-precomposed.png", "apple-touch-icon.png", "image/png"),
    ("/icon-192.png", "icon-192.png", "image/png"),
    ("/icon-512.png", "icon-512.png", "image/png"),
    ("/sw.js", "sw.js", "application/javascript"),
]

BLOCKED_PATHS = [
    "/server.js",
    "/package.json",
    "/Dockerfile",
    "/api/sync.js",
    "/deploy/compose.yml",
]


def http_request(url: str, method: str = "GET", body: bytes | None = None, headers: dict | None = None):
    req = urllib.request.Request(url, data=body, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return resp.status, dict(resp.headers.items()), resp.read()
    except urllib.error.HTTPError as err:
        return err.code, dict(err.headers.items()), err.read()


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify my-cashback deployment.")
    parser.add_argument("--loopback", type=int, help="Verify http://127.0.0.1:<port>")
    parser.add_argument("--base-url", help="Verify explicit base URL, e.g. https://cashback.maksport24.ru")
    parser.add_argument("--release-dir", help="Compare served assets byte-for-byte with files in this directory")
    parser.add_argument("--smoke-sync-key", help="Run POST/GET roundtrip on this temporary sync key")
    args = parser.parse_args()

    if args.loopback:
        base_url = f"http://127.0.0.1:{args.loopback}"
    elif args.base_url:
        base_url = args.base_url.rstrip("/")
    else:
        base_url = "https://cashback.maksport24.ru"

    release_dir = pathlib.Path(args.release_dir) if args.release_dir else None

    # 1. Health check
    status, headers, body = http_request(f"{base_url}/api/health")
    assert status == 200, f"/api/health expected 200, got {status}: {body!r}"
    health = json.loads(body.decode("utf-8"))
    assert health.get("ok") is True and health.get("service") == "my-cashback", f"Unexpected health payload: {health}"
    print(f"[OK] GET /api/health -> 200 ({health})")

    # 2. Static assets
    for route, filename, expected_ct in STATIC_ASSETS:
        status, headers, body = http_request(f"{base_url}{route}")
        assert status == 200, f"{route} expected 200, got {status}"
        ct = headers.get("Content-Type", headers.get("content-type", ""))
        assert expected_ct in ct, f"{route} expected Content-Type containing {expected_ct}, got {ct}"
        assert len(body) > 0, f"{route} returned empty body"
        if release_dir is not None:
            expected_bytes = (release_dir / filename).read_bytes()
            assert body == expected_bytes, f"{route} content mismatch against {filename}"
    print(f"[OK] All {len(STATIC_ASSETS)} static assets verified")

    # 3. Internal files must not be exposed
    for blocked in BLOCKED_PATHS:
        status, _, _ = http_request(f"{base_url}{blocked}")
        assert status == 404, f"{blocked} expected 404, got {status}"
    print(f"[OK] Internal files blocked ({len(BLOCKED_PATHS)} paths -> 404)")

    # 4. API validation & negative checks
    status, _, _ = http_request(f"{base_url}/api/sync")
    assert status == 400, f"GET /api/sync without key expected 400, got {status}"

    status, _, _ = http_request(f"{base_url}/api/sync", method="DELETE")
    assert status == 405, f"DELETE /api/sync expected 405, got {status}"

    status, _, body = http_request(f"{base_url}/api/sync?key=__nonexistent_verify_key__")
    assert status == 200, f"GET missing key expected 200, got {status}"
    missing = json.loads(body.decode("utf-8"))
    assert missing == {"found": False, "data": None}, f"Unexpected missing key payload: {missing}"

    status, _, _ = http_request(
        f"{base_url}/api/sync",
        method="POST",
        body=b"{invalid json",
        headers={"Content-Type": "application/json"},
    )
    assert status == 400, f"Invalid JSON POST expected 400, got {status}"
    print("[OK] API validation & negative checks passed")

    # 5. Optional write/read roundtrip smoke test
    if args.smoke_sync_key:
        test_payload = {
            "key": args.smoke_sync_key,
            "data": {"cashback_cards": [{"id": "smoke", "bank": "Test"}], "cashback_subs": []},
        }
        status, _, body = http_request(
            f"{base_url}/api/sync",
            method="POST",
            body=json.dumps(test_payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        assert status == 200 and json.loads(body.decode("utf-8")).get("success") is True, (
            f"POST smoke failed: {status} {body!r}"
        )

        q = urllib.parse.urlencode({"key": args.smoke_sync_key})
        status, _, body = http_request(f"{base_url}/api/sync?{q}")
        assert status == 200, f"GET smoke failed: {status}"
        fetched = json.loads(body.decode("utf-8"))
        assert fetched.get("found") is True and fetched.get("data") == test_payload["data"], (
            f"Roundtrip mismatch: {fetched}"
        )
        key_hash = hashlib.sha256(args.smoke_sync_key.encode("utf-8")).hexdigest()
        print(f"[OK] Sync POST/GET roundtrip passed (storage file: sync-{key_hash}.json)")

    print("ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
