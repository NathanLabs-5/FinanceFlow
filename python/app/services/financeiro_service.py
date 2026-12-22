from app.domain.financeiro import (
    consultar_saldo,
    gastos_por_categoria,
    listar_despesas,
    gerar_resumo_mensal,
    preparar_lancamentos,
)
from app.repositories import lancamento_repository
from app.domain.financeiro import (
    consultar_saldo,
    gastos_por_categoria,
    listar_despesas,
    gerar_resumo_mensal,
)


def obter_resumo_financeiro():
    return consultar_saldo(lancamento_repository.listar_todos())


def obter_gastos_por_categoria(mes=None, ano=None):
    return gastos_por_categoria(
        lancamento_repository.listar_todos(), mes, ano
    )


def obter_despesas(categoria=None, mes=None, ano=None, incluir_pendentes=True):
    return listar_despesas(
        lancamento_repository.listar_todos(),
        categoria,
        mes,
        ano,
        incluir_pendentes
    )


def obter_resumo_mensal(mes, ano):
    return gerar_resumo_mensal(
        lancamento_repository.listar_todos(), mes, ano
    )


def cadastrar_lancamento(lancamento):
    return lancamento_repository.criar(lancamento)

def obter_lancamentos():
    registros = preparar_lancamentos(
        lancamento_repository.listar_todos()
    )

    return [
        {
            **item,
            "data": item["data"].isoformat() if item["data"] else None,
            "valor": float(item["valor"]),
        }
        for item in registros
    ]