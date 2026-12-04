# GAIA — AI Assistant

<p align="center">
  <strong>Uma experiência de inteligência artificial construída com tecnologias modernas.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Google_ADK-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google ADK" />
</p>

## Sobre o projeto

**GAIA** é um assistente de inteligência artificial desenvolvido para oferecer uma experiência de conversação intuitiva e acessível.

O projeto integra uma interface construída com Next.js e TypeScript a um backend em Python, utilizando FastAPI e Google Agent Development Kit (ADK) para conectar o agente à inteligência artificial do Google Gemini.

A arquitetura separa o frontend do backend, mantendo as credenciais da API protegidas no servidor.

## Tecnologias utilizadas

### Frontend
- **Next.js** — Framework React para desenvolvimento da interface.
- **TypeScript** — Tipagem estática e maior segurança no desenvolvimento.
- **Tailwind CSS** — Estilização e construção da interface.

### Backend
- **Python** — Linguagem utilizada na lógica do servidor.
- **FastAPI** — Construção da API e gerenciamento das requisições.
- **Google ADK** — Desenvolvimento e configuração do agente de IA.
- **Google Gemini API** — Modelo de inteligência artificial utilizado pelo agente.

### Deploy
- **Vercel** — Hospedagem e implantação da aplicação.

## Arquitetura

O projeto possui duas aplicações independentes:

```text
GAIA/
│
├── backend/
│   ├── agents/
│   │   └── GAIA/
│   │       └── agent.py
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   └── ...
│
└── vercel.json
```

**Fluxo de comunicação:**

```text
Usuário
   │
   ▼
Frontend (Next.js)
   │
   ▼
API (FastAPI)
   │
   ▼
Agente GAIA (Google ADK)
   │
   ▼
Google Gemini API
   │
   ▼
Resposta ao usuário
```

## Executando localmente

### Pré-requisitos

- Node.js
- Python
- npm
- Uma chave de API do Google Gemini

### 1. Clone o repositório

```bash
git clone https://github.com/GuilhermeCN-web/GAIA.git

cd GAIA
```

### 2. Configure o backend

Entre na pasta:

```bash
cd backend
```

Crie e ative um ambiente virtual:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Crie um arquivo `.env` dentro da pasta `backend`:

```env
GOOGLE_API_KEY=sua_chave_api
```

Inicie o servidor:

```bash
uvicorn main:app --reload --port 8000
```

O backend estará disponível em:

```text
http://localhost:8000
```

### 3. Configure o frontend

Em outro terminal, entre na pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Inicie a aplicação:

```bash
npm run dev
```

O frontend estará disponível em:

```text
http://localhost:3000
```

## Variáveis de ambiente

| Variável | Aplicação | Finalidade |
|---|---|---|
| `GOOGLE_API_KEY` | Backend | Autenticação com a API do Gemini |
| `NEXT_PUBLIC_API_URL` | Frontend | Endereço da API utilizada pela interface |

**Segurança:** a chave `GOOGLE_API_KEY` deve permanecer exclusivamente no backend. Nunca utilize o prefixo `NEXT_PUBLIC_` nessa credencial ou publique seu valor no repositório.

## Deploy

A aplicação utiliza a Vercel para hospedagem.

A configuração de produção utiliza o roteamento entre os dois serviços:

- Frontend: disponibilizado na rota principal `/`.
- Backend: acessível por meio das rotas `/api/*`.
- Comunicação: o frontend utiliza `/api` para realizar as requisições ao backend.

As credenciais são configuradas por meio das variáveis de ambiente da plataforma.

## Objetivos do projeto

- Desenvolver uma aplicação Full Stack com integração de inteligência artificial.
- Aplicar uma arquitetura com frontend e backend separados.
- Trabalhar com APIs e comunicação entre serviços.
- Utilizar ferramentas modernas do ecossistema Google para desenvolvimento de agentes.
- Aplicar boas práticas de organização e proteção de credenciais.

## Autor

**Guilherme Corrêa**

Desenvolvido como projeto de aprendizado e portfólio, explorando desenvolvimento Full Stack e inteligência artificial.

---

<p align="center">
  <strong>GAIA — Inteligência artificial, conectada à experiência.</strong>
</p>
