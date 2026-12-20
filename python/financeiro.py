from collections import defaultdict
from datetime import date, datetime
from decimal import Decimal, InvalidOperation
import unicodedata


def normalizar(texto):
    """Padroniza textos para facilitar comparações."""
    texto = str(texto or "").strip().lower()
    return "".join(
        caractere
        for caractere in unicodedata.normalize("NFD", texto)
        if unicodedata.category(caractere) != "Mn"
    )


def converter_valor(valor):
    """Converte valores numéricos ou moedas brasileiras para Decimal."""
    if isinstance(valor, (int, float, Decimal)):
        return Decimal(str(valor))

    texto = str(valor or "0").strip()
    texto = texto.replace("R$", "").replace(" ", "")

    if "," in texto:
        texto = texto.replace(".", "").replace(",", ".")

    try:
        return Decimal(texto)
    except InvalidOperation:
        return Decimal("0")


def converter_data(valor):
    """Converte datas do Google Sheets para objetos date."""
    if isinstance(valor, datetime):
        return valor.date()

    if isinstance(valor, date):
        return valor

    texto = str(valor or "").strip()

    for formato in ("%d/%m/%Y", "%Y-%m-%d"):
        try:
            return datetime.strptime(texto, formato).date()
        except ValueError:
            continue

    return None


def preparar_lancamentos(lancamentos):
    """Padroniza os registros recebidos da planilha."""
    preparados = []

    for lancamento in lancamentos:
        preparados.append({
            "id": lancamento.get("ID"),
            "data": converter_data(lancamento.get("Data")),
            "descricao": str(lancamento.get("Descrição", "")).strip(),
            "tipo": normalizar(lancamento.get("Tipo")),
            "categoria": str(lancamento.get("Categoria", "")).strip(),
            "valor": converter_valor(lancamento.get("Valor")),
            "responsavel": lancamento.get("Responsável"),
            "escopo": lancamento.get("Escopo"),
            "conta": lancamento.get("Conta"),
            "status": normalizar(lancamento.get("Status")),
        })

    return preparados


def consultar_saldo(lancamentos):
    """Calcula os saldos gerais da conta."""
    registros = preparar_lancamentos(lancamentos)

    receitas = sum(
        (item["valor"] for item in registros if item["tipo"] == "receita"),
        Decimal("0")
    )

    despesas = sum(
        (item["valor"] for item in registros if item["tipo"] == "despesa"),
        Decimal("0")
    )

    receitas_recebidas = sum(
        (
            item["valor"]
            for item in registros
            if item["tipo"] == "receita"
            and item["status"] == "recebido"
        ),
        Decimal("0")
    )

    despesas_pagas = sum(
        (
            item["valor"]
            for item in registros
            if item["tipo"] == "despesa"
            and item["status"] == "pago"
        ),
        Decimal("0")
    )

    return {
        "receitas": receitas,
        "despesas": despesas,
        "receitas_recebidas": receitas_recebidas,
        "despesas_pagas": despesas_pagas,
        "saldo_efetivado": receitas_recebidas - despesas_pagas,
        "saldo_previsto": receitas - despesas,
    }


def listar_despesas(
    lancamentos,
    categoria=None,
    mes=None,
    ano=None,
    incluir_pendentes=True
):
    """Lista despesas, permitindo filtros por categoria e período."""
    registros = preparar_lancamentos(lancamentos)
    resultado = []

    for item in registros:
        if item["tipo"] != "despesa":
            continue

        if categoria and normalizar(item["categoria"]) != normalizar(categoria):
            continue

        if mes and (not item["data"] or item["data"].month != mes):
            continue

        if ano and (not item["data"] or item["data"].year != ano):
            continue

        if not incluir_pendentes and item["status"] != "pago":
            continue

        resultado.append(item)

    return resultado


def gastos_por_categoria(lancamentos, mes=None, ano=None):
    """Agrupa as despesas por categoria."""
    despesas = listar_despesas(
        lancamentos,
        mes=mes,
        ano=ano
    )

    categorias = defaultdict(Decimal)

    for despesa in despesas:
        categorias[despesa["categoria"]] += despesa["valor"]

    return dict(categorias)


def gerar_resumo_mensal(lancamentos, mes, ano):
    """Gera um resumo financeiro de determinado mês."""
    registros = preparar_lancamentos(lancamentos)

    registros_mes = [
        item for item in registros
        if item["data"]
        and item["data"].month == mes
        and item["data"].year == ano
    ]

    saldo = consultar_saldo([
        {
            "ID": item["id"],
            "Data": item["data"],
            "Descrição": item["descricao"],
            "Tipo": item["tipo"],
            "Categoria": item["categoria"],
            "Valor": item["valor"],
            "Responsável": item["responsavel"],
            "Escopo": item["escopo"],
            "Conta": item["conta"],
            "Status": item["status"],
        }
        for item in registros_mes
    ])

    return {
        "mes": mes,
        "ano": ano,
        **saldo,
        "gastos_por_categoria": gastos_por_categoria(
            [
                {
                    "Data": item["data"],
                    "Tipo": item["tipo"],
                    "Categoria": item["categoria"],
                    "Valor": item["valor"],
                    "Status": item["status"],
                }
                for item in registros_mes
            ]
        ),
    }