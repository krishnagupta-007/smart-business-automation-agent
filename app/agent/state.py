from typing import Any, TypedDict


class AgentState(TypedDict, total=False):
    request: str
    intent: str
    result: dict[str, Any]
    response: str
