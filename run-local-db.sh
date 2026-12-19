#!/bin/sh
set -eu

cd -- "$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"

if ! command -v node >/dev/null 2>&1; then
    echo "Can cai Node.js 22.9 tro len de chay game." >&2
    exit 1
fi
if ! node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 22 || (major === 22 && minor >= 9) ? 0 : 1)'; then
    echo "Can Node.js 22.9 tro len. Phien ban hien tai: $(node --version)" >&2
    exit 1
fi

if [ ! -d node_modules/@electric-sql/pglite ] || [ ! -d node_modules/ws ]; then
    echo "Dang cai thu vien lan dau..."
    npm ci --ignore-scripts --no-audit --no-fund
fi

echo "Dang khoi dong Aetheria (che do luu DB local: data/aetheria-db). Nhan Ctrl+C de dung."
export LOCAL_DB=true
exec node --env-file-if-exists=.env server.mjs
