import sys
from pathlib import Path
from decimal import Decimal
from datetime import date, datetime

PYTHON_DIR = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PYTHON_DIR))

from mcp.server import MCPServer

from app.services.financeiro_service import (
    obter_resumo_financeiro,
    obter_gastos_por_categoria,
    obter_despesas,
    obter_resumo_mensal,
    cadastrar_lancamento,
)

from app.schemas.lancamento import LancamentoCreate

# Inicializa o servidor MCP
mcp = MCPServer("FinanceFlow")


def serializar(dados):
    """
    Converte tipos Python que podem não ser serializáveis
    diretamente em valores compatíveis com JSON.
    """
    if isinstance(dados, Decimal):
        return str(dados)

    if isinstance(dados, (date, datetime)):
        return dados.isoformat()

    if isinstance(dados, dict):
        return {
            str(chave): serializar(valor)
            for chave, valor in dados.items()
        }

    if isinstance(dados, (list, tuple)):
        return [serializar(item) for item in dados]

    return dados


@mcp.tool()
def consultar_saldo() -> dict:
    """
    Consulta receitas, despesas, saldo efetivado
    e saldo previsto do FinanceFlow.
    """
    return serializar(obter_resumo_financeiro())


@mcp.tool()
def gastos_por_categoria(mes: int | None = None,
                         ano: int | None = None) -> dict:
    """
    Consulta os gastos agrupados por categoria.

    Pode receber mês e ano para filtrar os resultados.
    """
    return serializar(
        obter_gastos_por_categoria(mes, ano)
    )


@mcp.tool()
def listar_despesas(
    categoria: str | None = None,
    mes: int | None = None,
    ano: int | None = None,
    incluir_pendentes: bool = True
) -> list:
    """
    Lista despesas com filtros opcionais por categoria,
    mês e ano. Permite incluir ou excluir pendências.
    """
    return serializar(
        obter_despesas(
            categoria,
            mes,
            ano,
            incluir_pendentes
        )
    )


@mcp.tool()
def resumo_mensal(mes: int, ano: int) -> dict:
    """
    Gera um resumo financeiro de um mês específico.
    """
    return serializar(
        obter_resumo_mensal(mes, ano)
    )

@mcp.tool()
def cadastrar_novo_lancamento(
    data: str,
    descricao: str,
    tipo: str,
    categoria: str,
    valor: float,
    responsavel: str,
    escopo: str,
    conta: str,
    status: str
) -> dict:
    """
    Cadastra um novo lançamento financeiro no FinanceFlow.

    Valida os dados usando o schema LancamentoCreate
    antes de gravar no Google Sheets.
    """

    lancamento = LancamentoCreate(
        data=data,
        descricao=descricao,
        tipo=tipo,
        categoria=categoria,
        valor=valor,
        responsavel=responsavel,
        escopo=escopo,
        conta=conta,
        status=status
    )

    resultado = cadastrar_lancamento(
        lancamento.model_dump()
    )

    return serializar(resultado)

if __name__ == "__main__":
    mcp.run()
