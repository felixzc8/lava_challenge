from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://felixchen@localhost:5432/shoestore"

    class Config:
        env_file = ".env"


settings = Settings()
