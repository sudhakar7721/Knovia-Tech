"""Password hashing, JWT cookie sessions, rate limiting and auth decorators."""
from __future__ import annotations

import threading
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone
from functools import wraps

import jwt
from flask import current_app, g, jsonify, request
from werkzeug.security import check_password_hash, generate_password_hash

from .db import get_db

# A throw-away hash so that logging in with an unknown user costs the same time as a real check.
_DUMMY_HASH = generate_password_hash("not-a-real-password")


def hash_password(password: str) -> str:
    return generate_password_hash(password)  # scrypt with a per-password salt


def verify_password(stored_hash: str | None, password: str) -> bool:
    return check_password_hash(stored_hash or _DUMMY_HASH, password) and stored_hash is not None


def error(message: str, status: int = 400, **extra):
    return jsonify({"error": message, **extra}), status


# ---------------------------------------------------------------- JWT cookie session
def issue_token(user: dict) -> str:
    now = datetime.now(timezone.utc)
    hours = current_app.config["JWT_EXPIRES_HOURS"]
    payload = {"sub": str(user["id"]), "role": user["role"], "iat": now, "exp": now + timedelta(hours=hours)}
    return jwt.encode(payload, current_app.config["SECRET_KEY"], algorithm="HS256")


def set_auth_cookie(response, token: str):
    cfg = current_app.config
    response.set_cookie(
        cfg["COOKIE_NAME"], token, max_age=cfg["JWT_EXPIRES_HOURS"] * 3600,
        httponly=True, secure=cfg["COOKIE_SECURE"], samesite="Lax", path="/",
    )
    return response


def clear_auth_cookie(response):
    response.delete_cookie(current_app.config["COOKIE_NAME"], path="/", samesite="Lax")
    return response


def current_user() -> dict | None:
    """Return the logged-in user (a dict) or None. Cached per request."""
    if "user" in g:
        return g.user
    g.user = None
    token = request.cookies.get(current_app.config["COOKIE_NAME"])
    if token:
        try:
            data = jwt.decode(token, current_app.config["SECRET_KEY"], algorithms=["HS256"])
            row = get_db().one(
                "SELECT id, username, email, role, is_active, created_at FROM users WHERE id = %s", (int(data["sub"]),)
            )
            if row and row["is_active"]:
                g.user = row  # role always comes from the DB, never from the token
        except (jwt.PyJWTError, ValueError, KeyError):
            pass
    return g.user


def public_user(u: dict) -> dict:
    return {"id": u["id"], "username": u["username"], "email": u["email"], "role": u["role"]}


def login_required(fn):
    @wraps(fn)
    def wrapper(*a, **kw):
        if not current_user():
            return error("Please log in to continue.", 401)
        return fn(*a, **kw)
    return wrapper


def admin_required(fn):
    @wraps(fn)
    def wrapper(*a, **kw):
        user = current_user()
        if not user:
            return error("Please log in to continue.", 401)
        if user["role"] != "admin":
            return error("You do not have permission to do that.", 403)
        return fn(*a, **kw)
    return wrapper


# ---------------------------------------------------------------- rate limiting (in-memory, per process)
class RateLimiter:
    def __init__(self):
        self._hits: dict[tuple[str, str], deque] = defaultdict(deque)
        self._lock = threading.Lock()

    def allow(self, bucket: str, key: str, limit: int, window_seconds: int) -> bool:
        now = time.monotonic()
        with self._lock:
            q = self._hits[(bucket, key)]
            while q and now - q[0] > window_seconds:
                q.popleft()
            if len(q) >= limit:
                return False
            q.append(now)
            return True

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()


limiter = RateLimiter()


def rate_limit(bucket: str, limit: int, window_seconds: int):
    """Decorator: at most `limit` calls per `window_seconds` per client IP."""
    def deco(fn):
        @wraps(fn)
        def wrapper(*a, **kw):
            if current_app.config.get("RATE_LIMITS_ENABLED", True):
                if not limiter.allow(bucket, request.remote_addr or "unknown", limit, window_seconds):
                    return error("Too many requests. Please wait a little and try again.", 429)
            return fn(*a, **kw)
        return wrapper
    return deco
