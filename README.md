# FinanceFlow
### Seu dinheiro, seus dados, suas decisões.

<p align="center">
  <strong>Um assistente financeiro desenvolvido para transformar dados em informações acessíveis e facilitar o acompanhamento financeiro.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white" />
</p>

---

## 🚀 Sobre o projeto

O **FinanceFlow** é uma aplicação de gerenciamento financeiro que conecta uma interface conversacional a uma API REST, permitindo consultar informações financeiras e registrar movimentações de maneira simples e intuitiva.

A proposta é aproximar a experiência de gerenciamento financeiro de uma conversa: em vez de navegar por diversas telas e tabelas, o usuário pode selecionar sugestões ou enviar comandos para consultar seus dados.

O projeto foi desenvolvido com foco em integração entre tecnologias, organização de arquitetura e construção de uma aplicação funcional de ponta a ponta.

## ✨ Funcionalidades

- 💬 **Interface conversacional:** interação com os dados financeiros por meio de um chat.
- 💰 **Consulta de saldo:** visualização do saldo efetivado e previsto.
- 📊 **Análise de gastos:** consulta de despesas agrupadas por categoria.
- 📋 **Histórico financeiro:** visualização dos lançamentos cadastrados.
- ➕ **Registro de movimentações:** cadastro de receitas e despesas.
- 🔄 **Integração com API REST:** comunicação entre frontend e backend.
- 📑 **Google Sheets:** utilização de planilhas como fonte de armazenamento dos dados financeiros.

## 🏗️ Arquitetura

O FinanceFlow foi desenvolvido com uma arquitetura dividida em camadas, separando a interface, a lógica de processamento e a fonte de dados.

```text
                   USUÁRIO
                      |
                      v
             ANGULAR - FRONTEND
             Interface conversacional
                      |
                      | HTTP / JSON
                      v
               FASTAPI - BACKEND
                 API REST
                      |
                      v
              GOOGLE SHEETS
              Armazenamento
```

### Responsabilidades

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Frontend | Angular | Interface e interação com o usuário |
| Linguagem frontend | TypeScript | Lógica e tipagem da aplicação |
| Backend | FastAPI | Processamento das requisições e regras da aplicação |
| Linguagem backend | Python | Implementação da API |
| Persistência | Google Sheets | Armazenamento dos dados financeiros |
| Comunicação | HTTP / JSON | Integração entre frontend e backend |

## 🛠️ Tecnologias utilizadas

### Frontend
- Angular
- TypeScript
- HTML5
# Clone o projeto
git clone https://github.com/NathanLabs-5/FinanceFlow.git

cd FinanceFlow

# Instale as dependências previamente
# Configure as credenciais e o ambiente

# Inicie o FinanceFlow
./start.sh
