import os
from pathlib import Path

import gspread
from dotenv import load_dotenv
from google.oauth2.service_account import Credentials


BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")

CREDENTIALS_FILE = BASE_DIR / "credentials" / "service-account.json"
SPREADSHEET_ID = os.getenv("GOOGLE_SHEET_ID")

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets"
]


def conectar_google_sheets():
    credentials = Credentials.from_service_account_file(
        CREDENTIALS_FILE,
        scopes=SCOPES
    )

    return gspread.authorize(credentials)


def main():
    print("=" * 34)
    print("          FINANCEFLOW")
    print("=" * 34)

    try:
        if not SPREADSHEET_ID:
            raise ValueError("ID da planilha não configurado no .env")

        print("\n[INFO] Conectando ao Google Sheets...")

        client = conectar_google_sheets()

        print("[OK] Autenticação realizada!")

        spreadsheet = client.open_by_key(SPREADSHEET_ID)

        print("[OK] Conexão estabelecida!")
        print("\n[INFO] Lendo aba Lancamentos...")

        worksheet = spreadsheet.worksheet("Lancamentos")
        registros = worksheet.get_all_records()

        print(f"[OK] {len(registros)} registros encontrados!")
        print("\n[OK] Processamento concluído!")

    except Exception as erro:
        print(f"\n[ERRO] {erro}")


if __name__ == "__main__":
    main()

