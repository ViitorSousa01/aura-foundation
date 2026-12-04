# Aura Soluções

Plataforma web em evolução para apresentar soluções de tecnologia e servir como base para futuras ferramentas digitais.

## Estado atual

- **Frontend:** Next.js 15, React 18, TypeScript e Tailwind CSS.
- **Backend:** FastAPI e Pydantic.
- **Testes:** ESLint, TypeScript, build de produção e pytest via GitHub Actions.
- **Segurança:** sem credenciais administrativas padrão, sem tokens fictícios e sem respostas de IA simuladas.

A autenticação e o assistente de IA permanecem desabilitados até que sejam configurados armazenamento persistente, gerenciamento de sessão e um provedor de IA apropriado. Essa limitação é intencional: a aplicação não deve apresentar funcionalidades fictícias como se estivessem prontas.

## Estrutura principal

~~~text
.
├── backend/
│   ├── models/
│   ├── routes/
│   ├── service/
│   ├── test/
│   ├── app.py
│   └── requirements.txt
├── src/
│   ├── app/
│   ├── components/
│   ├── styles/
│   └── ui/
├── .github/workflows/
├── package.json
└── README.md
~~~

## Requisitos

- Node.js 22 ou superior.
- npm.
- Python 3.12 ou superior para o backend.

## Configuração local

Copie o arquivo de exemplo para o arquivo local de ambiente:

**Linux/macOS**
~~~bash
cp .env.example .env
~~~

**Windows PowerShell**
~~~powershell
Copy-Item .env.example .env
~~~

Ajuste NEXT_PUBLIC_API_URL e CORS_ORIGINS conforme os endereços usados no seu ambiente. Não coloque senhas, tokens ou outras credenciais nesse arquivo de exemplo.

## Executar o frontend

Na raiz do repositório:

~~~bash
npm install
npm run dev
~~~

A aplicação ficará disponível em http://localhost:3000.

Comandos de qualidade:

~~~bash
npm run lint
npm run type-check
npm run build
~~~

## Executar o backend

~~~bash
cd backend
python -m venv .venv
~~~

Ative o ambiente virtual e instale as dependências:

**Linux/macOS**
~~~bash
source .venv/bin/activate
pip install -r requirements.txt
~~~

**Windows PowerShell**
~~~powershell
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
~~~

Inicie a API:

~~~bash
uvicorn app:app --reload
~~~

A API ficará disponível em http://localhost:8000. A documentação interativa fica em /docs e o endpoint de saúde em /health.

Execute os testes dentro de backend/:

~~~bash
python -m pytest -q
~~~

## Configurações pendentes antes de produção

1. Definir os canais oficiais de contato e informações comerciais.
2. Definir persistência de dados e política de retenção.
3. Implementar autenticação e sessões com gestão segura de segredos.
4. Escolher e configurar um provedor de IA, se necessário.
5. Configurar domínio, hospedagem, monitoramento, backups e gestão de incidentes.
6. Revisar a política de privacidade e os termos conforme os dados e serviços efetivamente utilizados.

## Desenvolvimento

As alterações estruturais estão sendo preparadas na branch rebuild/aura-platform. A branch main permanece separada até a revisão e validação das mudanças.
