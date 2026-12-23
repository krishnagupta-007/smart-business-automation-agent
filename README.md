# Smart Business Automation Agent

A rule-based business automation agent with a React dashboard, **Python, LangGraph, and FastAPI**. It routes plain-language requests to deterministic Python workflows. It does not use an LLM, model hosting, or an external AI API.

## Features

- React dashboard with workflow execution, sample actions, results, and session history.
- Deterministic request classification and conditional LangGraph routing.
- Three demo workflows: create a task, generate a business report, and list overdue items.
- FastAPI endpoints for health checks and agent execution.
- Unit tests for the API and agent routing.
- No API keys or paid AI services required.

> **Demo note:** The report and overdue workflows currently return sample data. The create-task workflow currently returns an in-memory result; persistent storage is a planned next step. Execution history is held in the browser session only.

## Tech stack

- Frontend: React, Vite, CSS, Lucide icons
- Backend: Python 3.10+, LangGraph, FastAPI, Pydantic
- Tests: Pytest, HTTPX

## Project structure

```text
smart-business-automation-agent/
├── app/
│   ├── agent/              # LangGraph workflow and Python tools
│   └── main.py             # FastAPI application
├── frontend/
│   ├── src/                # React dashboard
│   └── package.json
├── tests/
├── requirements.txt
└── README.md
```

## Run locally (Fedora / Linux)

### 1. Start the backend

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API runs at http://127.0.0.1:8000. Interactive API docs: http://127.0.0.1:8000/docs.

### 2. Start the frontend

Open a second terminal in the repository:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173). The dashboard connects to http://127.0.0.1:8000 by default.

To use a different backend URL, copy `.env.example` to `.env` and set `VITE_API_URL`.

## API endpoints

### Health check

```http
GET /health
```

### Run the agent

```http
POST /agent/run
Content-Type: application/json

{"request": "generate business report"}
```

Example requests:
- `create task: call supplier`
- `generate business report`
- `show overdue items`

## Run tests

From the repository root, with the Python virtual environment active:

```bash
pytest -q
```

Build-check the frontend:

```bash
cd frontend
npm install
npm run build
```

## How it works

1. The dashboard sends a request to the FastAPI endpoint.
2. A LangGraph node classifies it using Python keyword rules.
3. Conditional edges route the state to the matching workflow.
4. A Python tool executes the workflow.
5. The API returns JSON and the dashboard displays the result.

This is a workflow automation project, not a generative AI assistant. LangGraph orchestrates state and routing; decision logic is implemented in ordinary Python.

## Roadmap

- [ ] Persist tasks and execution history in PostgreSQL.
- [ ] Add configurable business rules.
- [ ] Add authentication and user workspaces.
- [ ] Add Docker support and deployment.

## License

MIT
