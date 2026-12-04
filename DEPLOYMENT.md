# Развёртывание `my-cashback` на VPS

**Статус продукта:** отдельный личный веб-проект («Мой Кешбэк & Подписки», PWA) **вне экосистемы MAKSPORT**.
Проект использует общий VPS `87.120.166.172` и общий HTTPS reverse proxy `maksport-score-caddy`, но полностью изолирован от сервисов, сетей, баз данных и секретов `MAKSCORE`, `MAKCLUB`, `MAKBOT` и `Hermes`. Связывание с сервисами MAKSPORT без отдельного согласования запрещено.

Сверено по живому состоянию VPS: **3 декабря 2026**.

---

## 1. Паспорт сервиса на VPS

| Параметр | Значение |
| --- | --- |
| Домен | `https://cashback.maksport24.ru` |
| DNS | A-запись `cashback.maksport24.ru` -> `87.120.166.172` (зона `maksport24.ru` в Timeweb, TTL 600) |
| TLS / HTTPS | Автоматический Let's Encrypt через `maksport-score-caddy` (Caddy 2.11.9) |
| Сервис и запуск | Docker Compose проект `my-cashback`, сервис `web`, контейнер `my-cashback-web-1`, `restart: unless-stopped` |
| Runtime и образ | `node:24-bookworm-slim` + встроенные модули Node.js (`server.js`, без сторонних npm-пакетов), тег `my-cashback:<release>` |
| Ограничения контейнера | `user: 1000:1000`, `read_only: true`, `cap_drop: ALL`, `no-new-privileges: true`, `mem_limit: 128m`, `cpus: 0.25`, `pids_limit: 48` |
| Порт | `127.0.0.1:8760 -> 8760/tcp` (только loopback, наружу не опубликован) |
| Docker-сеть | Изолированная `my-cashback_default` (без подключения к сетям MAKSPORT) |
| Healthcheck | `GET http://127.0.0.1:8760/api/health` (`{"ok":true,"service":"my-cashback","storage":"file"}`) |
| Секреты | Не требуются и не используются на сервере |

---

## 2. Расположение файлов и данных

- `/opt/my-cashback/releases/<release>` – распакованные релизы, `release.env` (`600 root:root`, содержит тег `CASHBACK_IMAGE`).
- `/opt/my-cashback/current` – символическая ссылка на активный проверенный релиз (на 4 декабря 2026: `/opt/my-cashback/releases/cashback-20261204-48802b7596c2`; предыдущие релизы `cashback-20261204-487712eb0008` и `cashback-20261203-9d872a13b41a` сохранены для отката).
- `/opt/my-cashback/incoming` (`700 root:root`) – загруженные архивы релизов `.tar.gz` и контрольные суммы `.sha256`.
- `/opt/my-cashback/data` (`700 1000:1000`, примонтирован в контейнер как `/data`) – постоянное хранилище `/api/sync`.
  - Каждый ключ синхронизации хранится в отдельном файле `sync-<sha256>.json` с атомарной записью (`tmp` + `fsync` + `rename`) и сериализацией параллельных записей по ключу.
  - Исходный ключ синхронизации не записывается в логи и не хранится в открытом виде в имени файла.
- `/opt/my-cashback/backups` (`700 root:root`) – проверенные архивы данных и резервная копия `Caddyfile` до добавления маршрута (`Caddyfile.before-cashback-20261203`).
- `/opt/my-cashback/DEPLOYMENT.md` – копия этой инструкции на сервере.
- Legacy-код Vercel (`api/sync.js` и зависимость `ioredis`) удалён из репозитория 4 декабря 2026 (`cashback-20261204-48802b7596c2`). Единственный рабочий адрес – `https://cashback.maksport24.ru` (`my-cashback.vercel.app` возвращает `404`).

---

## 3. Маршрут Caddy

Конфигурация общего reverse proxy хранится на VPS в `/opt/volleyball-score/https.XbSdPJeI/Caddyfile` (подключён в контейнер `maksport-score-caddy` как `/etc/caddy/Caddyfile:ro`, `admin off`).
Эталонный блок маршрута лежит в [deploy/Caddyfile.cashback](deploy/Caddyfile.cashback):

```caddyfile
cashback.maksport24.ru {
	request_body {
		max_size 1MB
	}
	reverse_proxy 127.0.0.1:8760 {
		transport http {
			dial_timeout 2s
			response_header_timeout 10s
			max_conns_per_host 16
		}
	}
}
```

**Важное правило при правке `Caddyfile`:** файл смонтирован в Docker как одиночный bind mount. Обновлять его нужно **поверх существующего файла** (`cat candidate > /opt/volleyball-score/https.XbSdPJeI/Caddyfile`), а не через `mv`, иначе контейнер продолжит читать старый inode. После записи обязательно выполнить:

```bash
docker exec maksport-score-caddy caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
docker kill -s USR1 maksport-score-caddy
```

При обычных обновлениях кода `my-cashback` править `Caddyfile` и перезагружать Caddy не нужно.

---

## 4. Резервное копирование

- `systemd`-служба: `/etc/systemd/system/my-cashback-backup.service`
- `systemd`-таймер: `/etc/systemd/system/my-cashback-backup.timer` (ежедневно в `02:35:00 UTC`, `RandomizedDelaySec=5m`, `Persistent=true`)
- Скрипт: `/opt/my-cashback/current/deploy/backup.sh`
- Каталог копий: `/opt/my-cashback/backups/` (права файлов `0600 root:root`)
- Проверка целостности: перед упаковкой скрипт парсит каждый `*.json` в `/opt/my-cashback/data`, затем проверяет созданный архив через `tar -tzf`.
- Хранение: последние `14` ежедневных копий (`daily`) и `10` предрелизных (`predeploy`).

Ручной запуск предрелизного бэкапа:

```bash
/bin/bash /opt/my-cashback/current/deploy/backup.sh predeploy
```

Проверка состояния таймера:

```bash
systemctl status --no-pager my-cashback-backup.timer my-cashback-backup.service
ls -la /opt/my-cashback/backups
```

---

## 5. Порядок обновления (новый релиз)

1. На локальной машине из корня репозитория собрать архив и SHA-256:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\deploy\package.ps1
   ```
2. Загрузить архив и `.sha256` на VPS:
   ```powershell
   scp -o BatchMode=yes .\dist-release\<RELEASE>.tar.gz .\dist-release\<RELEASE>.tar.gz.sha256 root@87.120.166.172:/opt/my-cashback/incoming/
   ```
3. На VPS сделать предрелизный бэкап, проверить SHA-256, собрать новый образ, переключить `current` и обновить только `my-cashback`:
   ```bash
   set -euo pipefail
   REL="<RELEASE>"
   /bin/bash /opt/my-cashback/current/deploy/backup.sh predeploy
   cd /opt/my-cashback/incoming
   sha256sum -c "${REL}.tar.gz.sha256"
   REL_DIR="/opt/my-cashback/releases/${REL}"
   mkdir -p "${REL_DIR}"
   tar -xzf "${REL}.tar.gz" -C "${REL_DIR}"
   chmod +x "${REL_DIR}/deploy/backup.sh" "${REL_DIR}/deploy/verify.py"
   cd "${REL_DIR}"
   docker build --platform linux/amd64 -t "my-cashback:${REL}" .
   echo "CASHBACK_IMAGE=my-cashback:${REL}" > release.env
   chmod 600 release.env
   docker compose -p my-cashback --env-file release.env -f deploy/compose.yml config --quiet
   ln -sfn "${REL_DIR}" /opt/my-cashback/.current.next
   mv -Tf /opt/my-cashback/.current.next /opt/my-cashback/current
   docker compose -p my-cashback --env-file release.env -f deploy/compose.yml up -d --wait --wait-timeout 45
   ```
4. Проверить loopback, публичный HTTPS и соседние сервисы:
   ```bash
   python3 -B /opt/my-cashback/current/deploy/verify.py --loopback 8760 --release-dir /opt/my-cashback/current
   python3 -B /opt/my-cashback/current/deploy/verify.py --base-url https://cashback.maksport24.ru --release-dir /opt/my-cashback/current
   curl -fsS -o /dev/null -w 'score=%{http_code}\n' https://score.maksport24.ru/health
   curl -fsS -o /dev/null -w 'club=%{http_code}\n' https://club.maksport24.ru/healthz
   ```

---

## 6. Откат

### Кодовый откат на предыдущий релиз (данные сохраняются)

```bash
set -euo pipefail
PREV_DIR="/opt/my-cashback/releases/<PREVIOUS_RELEASE>"
ln -sfn "${PREV_DIR}" /opt/my-cashback/.current.next
mv -Tf /opt/my-cashback/.current.next /opt/my-cashback/current
cd "${PREV_DIR}"
docker compose -p my-cashback --env-file release.env -f deploy/compose.yml up -d --wait --wait-timeout 45
python3 -B deploy/verify.py --base-url https://cashback.maksport24.ru --release-dir "${PREV_DIR}"
```

### Полный откат публикации сайта и маршрута Caddy

```bash
set -euo pipefail
cd /opt/my-cashback/current
docker compose -p my-cashback --env-file release.env -f deploy/compose.yml down
systemctl disable --now my-cashback-backup.timer
cat /opt/my-cashback/backups/Caddyfile.before-cashback-20261203 > /opt/volleyball-score/https.XbSdPJeI/Caddyfile
docker exec maksport-score-caddy caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
docker kill -s USR1 maksport-score-caddy
curl -fsS -o /dev/null -w 'score=%{http_code}\n' https://score.maksport24.ru/health
curl -fsS -o /dev/null -w 'club=%{http_code}\n' https://club.maksport24.ru/healthz
```

### Восстановление данных из резервной копии

Выполнять только после подтверждённой порчи данных и согласования возможной потери новых сохранений:

```bash
set -euo pipefail
ARCHIVE="/opt/my-cashback/backups/<BACKUP_FILE>.tar.gz"
tar -tzf "${ARCHIVE}" >/dev/null
/bin/bash /opt/my-cashback/current/deploy/backup.sh pre_restore
cd /opt/my-cashback/current
docker compose -p my-cashback --env-file release.env -f deploy/compose.yml stop web
rm -rf /opt/my-cashback/data/*
tar -xzf "${ARCHIVE}" -C /opt/my-cashback/data
chown -R 1000:1000 /opt/my-cashback/data
chmod 0700 /opt/my-cashback/data
docker compose -p my-cashback --env-file release.env -f deploy/compose.yml start web
python3 -B deploy/verify.py --loopback 8760
```

---

## 7. Перенос существующих данных из Vercel

`localStorage` в браузере привязан к домену. Чтобы старые данные подтянулись на `https://cashback.maksport24.ru` без перезаписи пустым шаблоном:

1. Включите VPN на компьютере, подставьте свой ключ синхронизации в `$KEY` и перенесите JSON с Vercel на VPS (ключ не сохраняйте в файлах репозитория):
   ```powershell
   $KEY = Read-Host "Введите ваш sync_key"
   $src = Invoke-RestMethod "https://my-cashback.vercel.app/api/sync?key=$([uri]::EscapeDataString($KEY))"
   if (-not $src.found) { throw "Данные по этому ключу на Vercel не найдены" }
   $payload = @{ key = $KEY; data = $src.data } | ConvertTo-Json -Depth 20 -Compress
   Invoke-RestMethod -Method Post -Uri "https://cashback.maksport24.ru/api/sync" -ContentType "application/json; charset=utf-8" -Body ([System.Text.Encoding]::UTF8.GetBytes($payload))
   ```
2. Выключите VPN, откройте `https://cashback.maksport24.ru` на телефоне или компьютере, нажмите значок шестерёнки и введите тот же `sync_key` – приложение загрузит все сохранённые карты, подписки, платежи, синонимы, историю и вклады.

---

## 8. Журнал проверок выпуска

### Релиз `cashback-20261204-48802b7596c2` (4 декабря 2026)

- Удалены остатки Vercel: файл `api/sync.js`, зависимость `ioredis` из `package.json`, два упоминания Vercel в `app.js` (`app.js?v=36`).
- Создан предрелизный бэкап `cashback-data-predeploy-20261204-070438.tar.gz`, проверен SHA-256 архива (`OK`), проверен синтаксис `server.js` и `app.js` (`node --check`).
- Контейнер `my-cashback-web-1` обновлён на `127.0.0.1:8760` (`healthy`) без изменений `Caddy`. Предыдущий релиз `cashback-20261204-487712eb0008` сохранён для отката.
- Пройдены проверки `deploy/verify.py` по loopback и по публичному HTTPS для всех 11 статических ресурсов, `404` для 5 служебных путей и валидация `/api/sync`.
- Данные в `/opt/my-cashback/data` сохранены без изменений (`10973` B); соседние сервисы работают без перезапусков (`score=200`, `club=200`, `cashback=200`). Прежний адрес `https://my-cashback.vercel.app/` возвращает `404`.

### Релиз `cashback-20261204-487712eb0008` (4 декабря 2026)

- Добавлены непрозрачные PNG-иконки (`apple-touch-icon.png` 180×180, `icon-192.png` 192×192, `icon-512.png` 512×512), сгенерированные из `icon.svg`, для корректного отображения значка PWA на экране «Домой» в iOS Safari.
- Создан предрелизный бэкап `cashback-data-predeploy-20261203-213453.tar.gz`, проверен SHA-256 архива (`OK`).
- Контейнер `my-cashback-web-1` обновлён на `127.0.0.1:8760` (`healthy`) без изменений и перезагрузки `Caddy`. Предыдущий релиз `cashback-20261203-9d872a13b41a` сохранён для отката.
- Пройдены проверки `deploy/verify.py` по loopback и по публичному HTTPS для всех 11 статических ресурсов (включая `/apple-touch-icon.png`, `/apple-touch-icon-precomposed.png`, `/icon-192.png`, `/icon-512.png`), `404` для 5 служебных путей и негативные проверки `/api/sync`.
- Перенесённые пользовательские данные в `/opt/my-cashback/data` сохранены без изменений; `https://score.maksport24.ru/health` -> `200`, `https://club.maksport24.ru/healthz` -> `200`, `https://cashback.maksport24.ru/api/health` -> `200`.

### Релиз `cashback-20261203-9d872a13b41a` (3 декабря 2026)

- SHA-256 архива проверен на VPS (`OK`).
- Контейнер `my-cashback-web-1` запущен на `127.0.0.1:8760`, статус `healthy`, фактическое потребление ~`17.2 MiB` RAM (лимит `128 MiB`), `read_only=true`, `user=1000:1000`, сеть только `my-cashback_default`.
- `Caddyfile` провалидирован через `caddy validate`, применён поверх исходного inode и перезагружен сигналом `SIGUSR1` без перезапуска `maksport-score-caddy`.
- Let's Encrypt выдал сертификат для `cashback.maksport24.ru` (`Dec 3 2026 GMT` – `Mar 3 2027 GMT`).
- Проверен редирект `http://cashback.maksport24.ru/` -> `308 https://cashback.maksport24.ru/`.
- Пройдены проверки `deploy/verify.py` по loopback и по публичному HTTPS с побайтным сравнением 7 статических ресурсов, проверкой `404` для 5 служебных путей и валидацией ошибок `/api/sync`.
- Проверена сохранность тестовой записи `/api/sync` после перезапуска контейнера `my-cashback-web-1`, проверка JSON и архивации через `backup.sh`, затем тестовая запись удалена.
- Таймер `my-cashback-backup.timer` активен; соседние таймеры `volleyball-bot-backup.timer` и `makclub-snapshot.timer` активны.
- Соседние сервисы (`volleyball-score-score-1`, `makclub-web-1`, `volleyball-bot`, `maksport-score-caddy`, `hermes-assistant`) продолжили работу без перезапусков; `https://score.maksport24.ru/health` -> `200`, `https://club.maksport24.ru/healthz` -> `200`.
