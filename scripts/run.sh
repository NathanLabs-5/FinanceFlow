#!/usr/bin/env bash

set -euo pipefail

# Localiza a raiz do projeto
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Ativa o ambiente virtual
source "$PROJECT_ROOT/.venv/bin/activate"

# Executa o FinanceFlow
python "$PROJECT_ROOT/python/main.py"
