import pytest
from httpx import ASGITransport, AsyncClient

from app.core.config import Settings
from app.main import app, create_app


@pytest.fixture
def anyio_backend() -> str:
    return "asyncio"


@pytest.mark.anyio
async def test_health_endpoint_is_mounted_under_api_v1() -> None:
    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
    ) as client:
        response = await client.get("/api/v1/health")
        root_response = await client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
    assert root_response.status_code == 404


def test_settings_load_api_prefix_from_environment(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("API_PREFIX", "/api/test")

    assert Settings().api_prefix == "/api/test"


@pytest.mark.anyio
async def test_app_uses_the_configured_api_prefix() -> None:
    configured_app = create_app(Settings(api_prefix="/api/custom"))
    async with AsyncClient(
        transport=ASGITransport(app=configured_app),
        base_url="http://test",
    ) as client:
        response = await client.get("/api/custom/health")
        old_prefix_response = await client.get("/api/v1/health")

    assert response.status_code == 200
    assert old_prefix_response.status_code == 404
