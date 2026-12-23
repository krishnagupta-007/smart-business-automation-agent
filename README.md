# Smart Business Automation Agent

A small rule-based business automation agent built with **Python, LangGraph, and FastAPI**. It routes requests to Python tools using deterministic rules. It does not use an LLM, model hosting, or an external AI API.

## Features

- Deterministic request classification and conditional LangGraph routing.
- Three demo workflows: create a task, generate a business report, and list overdue items.
- FastAPI endpoints for health checks and agent execution.
- Unit tests for each routing path.
- No API keys or paid AI services required.

> **Demo note:** The report and overdue workflows currently return sample data. The create-task workflow currently returns an in-memory result; persistent storage is a planned next step.

## Tech stack

- Python 3.10+
- LangGraph
- FastAPI + Uvicorn
- Pydantic
- Pytest

## Project structure

```text
smart-business-automation-agent/
├── app/
│   ├── agent/
│   │   ├── graph.py       # LangGraph workflow and routing
│   │   ├── state.py       # Shared agent state
│   │   └── tools.py       # Deterministic Python tools
│   └── main.py            # FastAPI application
├── tests/
│   └── test_agent.py
├── requirements.txt
└── README.md
```

## Run locally (Fedora / Linux)

```bash
git clone https://github.com/krishnagupta-007/smart-business-automation-agent.git
cd smart-business-automation-agent

python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

uvicorn app.main:app --reload
```

The API will be available at http://127.0.0.1:8000.

Interactive API documentation: http://127.0.0.1:8000/docs

## API endpoints

### Health check

```http
GET /health
```

### Run the agent

```http
POST /agent/run
Content-Type: application/json

{
  "request": "generate business report"
}
```

Example requests:

- `create task: call supplier`
- `generate business report`
- `show overdue items`

Example using curl:

```bash
curl -X POST http://127.0.0.1:8000/agent/run \
  -H "Content-Type: application/json" \
  -d '{"request":"show overdue items"}'
```

## Run tests

```bash
pytest -q
```

## How the agent works

1. The API receives a plain-text business request.
2. A LangGraph node classifies it using Python keyword rules.
3. Conditional edges route the state to the matching workflow.
4. A Python tool executes the workflow.
5. The API returns the result as JSON.

This is a workflow automation project, not a generative AI assistant. LangGraph orchestrates the state and routing; the decision logic is implemented in ordinary Python.

## Roadmap

- [ ] Persist tasks and execution history in PostgreSQL.
- [ ] Add configurable business rules.
- [ ] Add a React dashboard.
- [ ] Add workflow execution logs and stronger validation.
- [ ] Add Docker support.

## License

MIT
