from datetime import datetime, timezone
from typing import Any


def create_task(request: str) -> dict[str, Any]:
    """Create a simple task record from the supplied request."""
    return {
        "status": "created",
        "task": request.strip(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }


def generate_business_report() -> dict[str, Any]:
    """Return a sample business operations report."""
    return {
        "status": "generated",
        "report": {
            "total_tasks": 12,
            "completed_tasks": 8,
            "pending_tasks": 3,
            "overdue_tasks": 1,
        },
        "note": "Sample data for demonstrating the workflow.",
    }


def list_overdue_items() -> dict[str, Any]:
    """Return sample overdue items for the demo workflow."""
    return {
        "status": "found",
        "count": 1,
        "items": [{"id": "TASK-004", "title": "Send monthly invoice", "days_overdue": 2}],
        "note": "Sample data for demonstrating the workflow.",
    }
