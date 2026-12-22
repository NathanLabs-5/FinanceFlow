# FinanceFlow

### Seu dinheiro, seus dados, suas decisões.

\<p align="center">   \<strong>Um assistente financeiro desenvolvido para transformar dados em informações acessíveis e facilitar o acompanhamento financeiro.\</strong> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3776AB?style=for-the-badge\&logo=python\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge\&logo=angular\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white](https://img.shields.io/badge/Google_Sheets-34A853?style=for-the-badge\&logo=googlesheets\&logoColor=white)" /> \</p>

---

## 📸 Visão geral

\<p align="center">   \<img width="100%" src="[https://github.com/user-attachments/assets/acaf2a11-d04b-497e-9b08-ae05d98b1935](https://github.com/user-attachments/assets/acaf2a11-d04b-497e-9b08-ae05d98b1935)" alt="Interface principal do FinanceFlow" /> \</p>

\<p align="center">   \<i>Interface principal da aplicação FinanceFlow.\</i> \</p>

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

O FinanceFlow possui uma arquitetura dividida em camadas, separando a interface, a lógica de processamento e a fonte de dados.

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
                Persistência
```

### Responsabilidades

| Camada             | Tecnologia    | Responsabilidade                    |
| ------------------ | ------------- | ----------------------------------- |
| Frontend           | Angular       | Interface e interação com o usuário |
| Linguagem frontend | TypeScript    | Lógica e tipagem da aplicação       |
| Backend            | FastAPI       | Processamento das requisições       |
| Linguagem backend  | Python        | Implementação da API                |
| Persistência       | Google Sheets | Armazenamento dos dados financeiros |
| Comunicação        | HTTP / JSON   | Integração entre frontend e backend |

## 🛠️ Tecnologias utilizadas

### Frontend

- Angular
- TypeScript
- HTML5
- CSS3
- Angular Forms
- Angular HttpClient

### Backend

- Python
- FastAPI
- Pydantic
- Uvicorn
- GSpread

### Integrações

- Google Sheets API
- Google Cloud Service Account

## 🔌 API REST

O backend disponibiliza endpoints para consultar e manipular informações financeiras.

| Método | Endpoint                  | Descrição                       |
| ------ | ------------------------- | ------------------------------- |
| GET    | `/financeiro/resumo`      | Retorna o resumo financeiro     |
| GET    | `/financeiro/categorias`  | Retorna os gastos por categoria |
| GET    | `/financeiro/lancamentos` | Lista os lançamentos            |
| POST   | `/financeiro/lancamentos` | Registra uma nova movimentação  |

A documentação interativa da API está disponível através do Swagger UI:

```text
http://localhost:8000/docs
```

## ⚙️ Executando o projeto

### Pré-requisitos

- Python
- Node.js e npm
- Credenciais do Google Cloud com acesso à Google Sheets API

### 1. Clone o repositório

```bash
git clone https://github.com/NathanLabs-5/FinanceFlow.git

cd FinanceFlow
```

### 2. Configure o ambiente

Crie o ambiente virtual Python:

```bash
python -m venv .venv
```

Ative o ambiente:

```bash
source .venv/bin/activate
```

Instale as dependências do backend conforme o arquivo de dependências do projeto.

Configure as credenciais do Google Sheets e as variáveis de ambiente necessárias.

Instale as dependências do frontend:

```bash
cd frontend
npm install
cd ..
```

### 3. Inicie a aplicação

Com as dependências e configurações preparadas, execute:

```bash
./start.sh
```

O script inicia automaticamente:

- **Backend:** FastAPI em `http://localhost:8000`
- **Frontend:** Angular em `http://localhost:4200`

Para encerrar os serviços, pressione `Ctrl + C` no terminal.

## 🔐 Segurança

O projeto utiliza credenciais externas para acessar os serviços do Google.

Algumas práticas consideradas na organização:

- Separação de credenciais e código-fonte.
- Utilização de variáveis de ambiente.
- Comunicação entre frontend e backend por API REST.
- Validação dos dados recebidos pela API.

**Importante:** credenciais, arquivos `.env` e chaves de Service Account não devem ser publicados no repositório.

O FinanceFlow é um projeto de portfólio e estudo. Para utilização com dados financeiros reais, são necessárias implementações adicionais de autenticação, autorização e proteção de dados.

## 🎯 Objetivos de desenvolvimento

O FinanceFlow representa uma experiência prática de desenvolvimento Full Stack, integração de serviços e construção de aplicações.

Durante seu desenvolvimento, foram trabalhados:

- Desenvolvimento de APIs REST com Python e FastAPI.
- Desenvolvimento de interfaces com Angular e TypeScript.
- Integração entre frontend e backend.
- Modelagem e validação de dados.
- Integração com serviços externos do Google.
- Organização de código e separação de responsabilidades.
- Automação da inicialização dos serviços.

## 🔮 Próximos passos

- [ ] Containerização com Docker e Docker Compose.
- [ ] Implementação de autenticação e autorização.
- [ ] Testes automatizados para frontend e backend.
- [ ] Melhorias na visualização de indicadores financeiros.
- [ ] Deploy em ambiente de nuvem.
- [ ] Monitoramento e observabilidade.
- [ ] Aprimoramentos de segurança.

## 👨‍💻 Desenvolvedor

**Nathan Silva Freitas**

Estudante de Sistemas de Informação, interessado em desenvolvimento Full Stack, arquitetura de software, APIs, infraestrutura e segurança da informação.

\<p align="left">
&#x20; \<a href="[https://github.com/NathanLabs-5](https://github.com/NathanLabs-5)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-NathanLabs--5-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-NathanLabs--5-181717?style=for-the-badge\&logo=github)" />
&#x20; \</a>
\</p>

---

\<p align="center">
&#x20; \<strong>FinanceFlow — Transformando dados financeiros em decisões mais conscientes.\</strong>
\</p>
