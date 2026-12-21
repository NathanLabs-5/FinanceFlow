from app.infrastructure.google_sheets import obter_aba


def listar_todos():
    aba = obter_aba("Lancamentos")
    return aba.get_all_records()


def criar(lancamento):
    aba = obter_aba("Lancamentos")

    registros = listar_todos()

    novo_id = max(
        [
            int(registro["ID"])
            for registro in registros
            if str(registro["ID"]).isdigit()
        ],
        default=0
    ) + 1

    nova_linha = [
        novo_id,
        lancamento["data"],
        lancamento["descricao"],
        lancamento["tipo"],
        lancamento["categoria"],
        lancamento["valor"],
        lancamento["responsavel"],
        lancamento["escopo"],
        lancamento["conta"],
        lancamento["status"],
    ]

    aba.append_row(
        nova_linha,
        value_input_option="USER_ENTERED"
    )

    return {
        "id": novo_id,
        "lancamento": lancamento
    }
