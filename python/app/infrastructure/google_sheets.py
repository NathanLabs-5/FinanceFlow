import os
from pathlib import Path

import gspread
from dotenv import load_dotenv
from google.oauth2.service_account import Credentials


BASE_DIR = Path(__file__).resolve().parents[3]

load_dotenv(BASE_DIR / ".env")

CREDENTIALS_FILE = (
    BASE_DIR / "credentials" / "service-account.json"
)

SPREADSHEET_ID = os.getenv("GOOGLE_SHEET_ID")

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets"
]


def conectar_google_sheets():
    if not SPREADSHEET_ID:
        raise ValueError("GOOGLE_SHEET_ID não configurado.")

    credentials = Credentials.from_service_account_file(
        CREDENTIALS_FILE,
        scopes=SCOPES
    )

    return gspread.authorize(credentials)


def obter_planilha():
    client = conectar_google_sheets()
    return client.open_by_key(SPREADSHEET_ID)


def obter_aba(nome):
    planilha = obter_planilha()
    return planilha.worksheet(nome)
