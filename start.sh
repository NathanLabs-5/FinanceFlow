#!/bin/bash

# Diretório raiz do projeto
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "🚀 Iniciando FinanceFlow..."

# Ativa o ambiente virtual
source "$ROOT_DIR/.venv/bin/activate"

# Inicia o backend
echo "🐍 Iniciando FastAPI..."
cd "$ROOT_DIR"
uvicorn api:app --app-dir python --reload &

BACKEND_PID=$!

# Encerra o backend quando o script terminar
trap 'echo "Encerrando FinanceFlow..."; kill $BACKEND_PID 2>/dev/null' EXIT

# Inicia o frontend
echo "🅰️ Iniciando Angular..."
cd "$ROOT_DIR/frontend"
npx ng serve
