import sys
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, Field

from fastapi import FastAPI, HTTPException

class LancamentoCreate(BaseModel):
    data: str
    descricao: str = Field(min_length=2, max_length=100)
    tipo: Literal["Receita", "Despesa"]
    categoria: str
    valor: float = Field(gt=0)
    responsavel: str
    escopo: str
    conta: str
    status: Literal["Recebido", "Pendente", "Pago"]


#Caminho raiz do projeto
BASE_DIR = Path(__file__).resolve().parent.parent

# Importação dos módulos do projeto
sys.path.insert(0, str(BASE_DIR / "python"))

import main
from financeiro import consultar_saldo, gastos_por_categoria


# Inicialização da API
app = FastAPI(
    title="FinanceFlow API",
    description="API para gerenciamento e análise financeira",
    version="1.0.0"
)


# Conexão com Google Sheets
def obter_lancamentos():
    try:
        client = main.conectar_google_sheets()

        planilha = client.open_by_key(main.SPREADSHEET_ID)

        aba = planilha.worksheet("Lancamentos")

        return aba.get_all_records()

    except Exception as erro:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao consultar planilha: {erro}"
        )


# Rota inicial
@app.get("/")
def inicio():
    return {
        "projeto": "FinanceFlow",
        "status": "online",
        "mensagem": "API funcionando corretamente!"
    }


# Resumo financeiro
@app.get("/financeiro/resumo")
def resumo_financeiro():
    registros = obter_lancamentos()

    return consultar_saldo(registros)

@app.post("/financeiro/lancamentos", status_code=201)
def criar_lancamento(lancamento: LancamentoCreate):

    try:
        client = main.conectar_google_sheets()

        planilha = client.open_by_key(main.SPREADSHEET_ID)

        aba = planilha.worksheet("Lancamentos")

        registros = aba.get_all_records()

        novo_id = max(
            [int(r["ID"]) for r in registros if str(r["ID"]).isdigit()],
            default=0
        ) + 1

        nova_linha = [
            novo_id,
            lancamento.data,
            lancamento.descricao,
            lancamento.tipo,
            lancamento.categoria,
            lancamento.valor,
            lancamento.responsavel,
            lancamento.escopo,
            lancamento.conta,
            lancamento.status
        ]

        aba.append_row(nova_linha, value_input_option="USER_ENTERED")

        return {
            "mensagem": "Lançamento cadastrado com sucesso!",
            "id": novo_id,
            "lancamento": lancamento.model_dump()
        }

    except Exception as erro:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao cadastrar lançamento: {erro}"
        )
# Gastos por categoria
@app.get("/financeiro/categorias")
def resumo_categorias():
    registros = obter_lancamentos()

    return gastos_por_categoria(registros)
