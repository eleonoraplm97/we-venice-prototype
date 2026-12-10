#!/bin/bash
# Compila il progetto in una copia temporanea (/tmp/wv) per verificare che non ci siano errori.
# Uso: bash scripts/check.sh
P="$(cd "$(dirname "$0")/.." && pwd)"
W=/tmp/wv-$$
mkdir -p $W && ln -s /sessions/ecstatic-laughing-curie5c7d0d/wv/node_modules $W/node_modules
rsync -a --exclude node_modules --exclude dist --exclude docs --exclude public "$P/" $W/
cd $W && set -o pipefail && npx vite build --logLevel error 2>&1 | tail -30 && echo BUILD_OK
rm -rf $W
