"""Configuration, read from environment variables (and backend/.env if present)."""
import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

_DEFAULT_SECRET = "change-me-to-a-long-random-string-at-least-32-chars"


def _bool(name: str, default: bool = False) -> bool:
    return os.getenv(name, str(default)).strip().lower() in {"1", "true", "yes", "on"}


def _list(name: str) -> list[str]:
    return [v.strip().rstrip("/") for v in os.getenv(name, "").split(",") if v.strip()]


class Config:
    APP_ENV = os.getenv("APP_ENV", "development").strip().lower()
    SECRET_KEY = os.getenv("SECRET_KEY", _DEFAULT_SECRET)

    DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
    DB_PORT = int(os.getenv("DB_PORT", "3306"))
    DB_USER = os.getenv("DB_USER", "knovia")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "change-me")
    DB_NAME = os.getenv("DB_NAME", "knovia_tech")

    JWT_EXPIRES_HOURS = int(os.getenv("JWT_EXPIRES_HOURS", "168"))
    COOKIE_NAME = "knovia_token"
    COOKIE_SECURE = _bool("COOKIE_SECURE", False)

    CORS_ORIGINS = _list("CORS_ORIGINS") or (
        ["http://localhost:5173", "http://127.0.0.1:5173"] if APP_ENV != "production" else []
    )
    TRUST_PROXY = _bool("TRUST_PROXY", False)
    FRONTEND_DIST = os.getenv("FRONTEND_DIST", "../frontend/dist")

    SMTP_HOST = os.getenv("SMTP_HOST", "")
    SMTP_PORT = int(os.getenv("SMTP_PORT", "587") or 587)
    SMTP_USER = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
    SMTP_FROM = os.getenv("SMTP_FROM", "")
    CONTACT_NOTIFY_TO = os.getenv("CONTACT_NOTIFY_TO", "knoviatech@gmail.com")

    MAX_CONTENT_LENGTH = 64 * 1024  # request bodies are small JSON; reject anything bigger
    JSON_SORT_KEYS = False
    DB_FACTORY = None  # tests (or other drivers) may inject a callable returning a DB-API connection
    RATE_LIMITS_ENABLED = True

    @classmethod
    def validate(cls, cfg: dict) -> None:
        if cfg["APP_ENV"] == "production":
            if cfg["SECRET_KEY"] == _DEFAULT_SECRET or len(cfg["SECRET_KEY"]) < 32:
                raise RuntimeError("Set SECRET_KEY to a random string of at least 32 characters in production.")
            if not cfg["COOKIE_SECURE"]:
                raise RuntimeError("Set COOKIE_SECURE=true in production (serve the site over HTTPS).")
