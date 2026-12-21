import sys
from pathlib import Path

PYTHON_DIR = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PYTHON_DIR))

from mcp.server import MCPServer
from app.services.financeiro_service import obter_resumo_financeiro
# Inicializa o servidor MCP
mcp = MCPServer("FinanceFlow")


@mcp.tool()
def consultar_saldo() -> dict:
    """
    Consulta o resumo financeiro, incluindo receitas,
    despesas, saldo efetivado e saldo previsto.
    """

    resultado = obter_resumo_financeiro()

    # Converte Decimal para string para garantir
    # uma resposta serializável.
    return {
        chave: str(valor)
        for chave, valor in resultado.items()
    }


if __name__ == "__main__":
    mcp.run()
