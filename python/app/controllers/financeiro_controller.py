from fastapi import APIRouter
from app.schemas.lancamento import LancamentoCreate
from app.services import financeiro_service

router = APIRouter(prefix="/financeiro", tags=["Financeiro"])


@router.get("/resumo")
def resumo_financeiro():
    return financeiro_service.obter_resumo_financeiro()


@router.get("/categorias")
def resumo_categorias():
    return financeiro_service.obter_gastos_por_categoria()


@router.post("/lancamentos", status_code=201)
def criar_lancamento(lancamento: LancamentoCreate):
    return financeiro_service.cadastrar_lancamento(
        lancamento.model_dump()
    )
@router.get("/lancamentos")
def listar_lancamentos():
    return financeiro_service.obter_lancamentos()