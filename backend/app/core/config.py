from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_ignore_empty=True,
        extra="ignore",
    )

    api_prefix: str = Field(default="/api/v1", pattern=r"^/")
    database_url: str | None = None
    geoserver_url: str = "http://localhost:8080/geoserver"
    geoserver_workspace: str = "espe"
