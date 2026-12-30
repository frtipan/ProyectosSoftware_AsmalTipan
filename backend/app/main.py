from fastapi import FastAPI

from app.api.v1.router import api_router
from app.core.config import Settings


def create_app(settings: Settings | None = None) -> FastAPI:
    configured_settings = settings or Settings()
    app = FastAPI(title="Gemelo Digital ESPE API", version="0.1.0")
    app.include_router(api_router, prefix=configured_settings.api_prefix)
    return app


app = create_app()
