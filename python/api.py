from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.controllers.financeiro_controller import router

app = FastAPI(
    title="FinanceFlow API",
    description="API de gerenciamento financeiro pessoal.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://127.0.0.1:4200", "http://localhost:44915", "http://127.0.0.1:44915"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def inicio():
    return {
        "mensagem": "FinanceFlow API funcionando!",
        "status": "online"
    }


app.include_router(router)