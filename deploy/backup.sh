#!/usr/bin/env bash
set -euo pipefail

REASON="${1:-daily}"
DATA_DIR="${DATA_DIR:-/opt/my-cashback/data}"
BACKUP_DIR="${BACKUP_DIR:-/opt/my-cashback/backups}"
KEEP_DAILY=14
KEEP_PREDEPLOY=10

if [[ ! "$REASON" =~ ^[a-z0-9_-]+$ ]]; then
  echo "Invalid backup reason: $REASON" >&2
  exit 1
fi

if [[ ! -d "$DATA_DIR" ]]; then
  echo "Data directory does not exist: $DATA_DIR" >&2
  exit 1
fi

install -d -m 0700 -o root -g root "$BACKUP_DIR"

TIMESTAMP="$(date -u +%Y%m%d-%H%M%S)"
ARCHIVE="${BACKUP_DIR}/cashback-data-${REASON}-${TIMESTAMP}.tar.gz"
TMP_ARCHIVE="${ARCHIVE}.tmp"

# Validate every JSON file before archiving
python3 - "$DATA_DIR" <<'PY'
import json
import pathlib
import sys

data_dir = pathlib.Path(sys.argv[1])
count = 0
for path in sorted(data_dir.glob("*.json")):
    with path.open("r", encoding="utf-8") as fh:
        json.load(fh)
    count += 1
print(f"Validated {count} JSON file(s) in {data_dir}")
PY

tar -C "$DATA_DIR" -czf "$TMP_ARCHIVE" .
chmod 0600 "$TMP_ARCHIVE"
tar -tzf "$TMP_ARCHIVE" >/dev/null
mv -f "$TMP_ARCHIVE" "$ARCHIVE"

echo "Created verified backup: $ARCHIVE"

# Retention pruning by reason
if [[ "$REASON" == "daily" ]]; then
  KEEP="$KEEP_DAILY"
elif [[ "$REASON" == "predeploy" ]]; then
  KEEP="$KEEP_PREDEPLOY"
else
  KEEP=14
fi

mapfile -t EXISTING < <(ls -1t "${BACKUP_DIR}/cashback-data-${REASON}-"*.tar.gz 2>/dev/null || true)
if (( ${#EXISTING[@]} > KEEP )); then
  for old in "${EXISTING[@]:KEEP}"; do
    rm -f "$old"
  done
fi
