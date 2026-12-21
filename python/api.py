from fastapi import FastAPI
from app.controllers.financeiro_controller import router

app = FastAPI(
    title="FinanceFlow API",
    description="API de gerenciamento financeiro pessoal.",
    version="1.0.0"
)


@app.get("/")
def inicio():
    return {
        "mensagem": "FinanceFlow API funcionando!",
        "status": "online"
    }


app.include_router(router)