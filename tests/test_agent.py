from app.agent.graph import run_agent


def test_report_request_routes_to_report():
    result = run_agent("generate business report")
    assert result["intent"] == "report"
    assert result["result"]["status"] == "generated"


def test_overdue_request_routes_to_overdue():
    result = run_agent("show overdue items")
    assert result["intent"] == "overdue"
    assert result["result"]["count"] == 1


def test_create_task_request():
    result = run_agent("create task: call supplier")
    assert result["intent"] == "create_task"
    assert result["result"]["status"] == "created"


def test_unknown_request_returns_guidance():
    result = run_agent("hello there")
    assert result["intent"] == "unknown"
    assert result["result"]["status"] == "needs_clarification"
