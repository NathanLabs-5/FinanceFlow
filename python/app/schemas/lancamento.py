from typing import Literal
from pydantic import BaseModel, Field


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