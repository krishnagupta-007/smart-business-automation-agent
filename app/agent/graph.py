from langgraph.graph import END, START, StateGraph

from app.agent.state import AgentState
from app.agent.tools import create_task, generate_business_report, list_overdue_items


def classify_request(state: AgentState) -> AgentState:
    text = state["request"].lower()
    if any(word in text for word in ("report", "summary", "business overview")):
        intent = "report"
    elif any(word in text for word in ("overdue", "late", "pending invoice")):
        intent = "overdue"
    elif any(word in text for word in ("create task", "add task", "remind me", "new task")):
        intent = "create_task"
    else:
        intent = "unknown"
    return {"intent": intent}


def route_request(state: AgentState) -> str:
    return state.get("intent", "unknown")


def run_report(state: AgentState) -> AgentState:
    result = generate_business_report()
    return {"result": result, "response": "Business report generated."}


def run_overdue(state: AgentState) -> AgentState:
    result = list_overdue_items()
    return {"result": result, "response": "Checked overdue items."}


def run_create_task(state: AgentState) -> AgentState:
    result = create_task(state["request"])
    return {"result": result, "response": "Task created successfully."}


def handle_unknown(state: AgentState) -> AgentState:
    return {
        "result": {"status": "needs_clarification"},
        "response": (
            "I couldn't match that request. Try: 'create task: call supplier', "
            "'generate business report', or 'show overdue items'."
        ),
    }


builder = StateGraph(AgentState)
builder.add_node("classify", classify_request)
builder.add_node("report", run_report)
builder.add_node("overdue", run_overdue)
builder.add_node("create_task", run_create_task)
builder.add_node("unknown", handle_unknown)
builder.add_edge(START, "classify")
builder.add_conditional_edges(
    "classify",
    route_request,
    {
        "report": "report",
        "overdue": "overdue",
        "create_task": "create_task",
        "unknown": "unknown",
    },
)
for node in ("report", "overdue", "create_task", "unknown"):
    builder.add_edge(node, END)

agent = builder.compile()


def run_agent(request: str) -> dict:
    """Run the deterministic business workflow for a plain-text request."""
    if not request.strip():
        raise ValueError("Request cannot be empty.")
    state = agent.invoke({"request": request.strip()})
    return {
        "request": request,
        "intent": state.get("intent", "unknown"),
        "response": state.get("response", "No response generated."),
        "result": state.get("result", {}),
    }
