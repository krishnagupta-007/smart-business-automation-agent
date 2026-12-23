from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.agent.graph import run_agent

app = FastAPI(
    title="Smart Business Automation Agent",
    description="A deterministic business workflow agent built with Python and LangGraph. No LLM or external AI API required.",
    version="0.1.0",
)


class AgentRequest(BaseModel):
    request: str = Field(min_length=1, max_length=1000, examples=["generate business report"])


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "smart-business-automation-agent"}


@app.post("/agent/run")
def execute_agent(payload: AgentRequest):
    try:
        return run_agent(payload.request)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
