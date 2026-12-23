from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_agent_run_endpoint():
    response = client.post("/agent/run", json={"request": "generate business report"})
    assert response.status_code == 200
    assert response.json()["intent"] == "report"
    assert response.json()["result"]["status"] == "generated"


def test_agent_rejects_empty_request():
    response = client.post("/agent/run", json={"request": ""})
    assert response.status_code == 422
