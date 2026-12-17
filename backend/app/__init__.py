"""Knovia Tech API - Flask application factory."""
from __future__ import annotations

import logging
from pathlib import Path
from urllib.parse import urlparse

from flask import Flask, jsonify, request, send_from_directory
from werkzeug.exceptions import HTTPException
from werkzeug.middleware.proxy_fix import ProxyFix

from . import db
from .config import BASE_DIR, Config

log = logging.getLogger("knovia")
UNSAFE = {"POST", "PUT", "PATCH", "DELETE"}


def create_app(overrides: dict | None = None) -> Flask:
    app = Flask(__name__, static_folder=None)
    app.config.from_object(Config)
    if overrides:
        app.config.update(overrides)
    Config.validate(app.config)

    if app.config["TRUST_PROXY"]:
        app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)

    db.init_app(app)

    from .routes import admin, auth, contact, health, products
    for module in (health, auth, products, contact, admin):
        app.register_blueprint(module.bp)

    _register_hooks(app)
    _register_errors(app)
    _register_frontend(app)
    logging.basicConfig(level=logging.INFO)
    return app


def _allowed_origins(app: Flask) -> set[str]:
    return set(app.config["CORS_ORIGINS"])


def _register_hooks(app: Flask) -> None:
    @app.before_request
    def csrf_origin_check():
        """Cookie sessions + state-changing requests: reject cross-site browsers' requests."""
        if request.method in UNSAFE and request.path.startswith("/api/"):
            origin = request.headers.get("Origin")
            if origin:
                host = urlparse(origin)
                same_host = host.netloc == request.host
                if not same_host and origin.rstrip("/") not in _allowed_origins(app):
                    return jsonify(error="Cross-site request blocked."), 403
            if request.method != "DELETE" and request.content_length and not request.is_json:
                return jsonify(error="Send the request body as JSON."), 415

    @app.before_request
    def cors_preflight():
        if request.method == "OPTIONS" and request.path.startswith("/api/"):
            return app.make_default_options_response()

    @app.after_request
    def add_headers(resp):
        origin = request.headers.get("Origin", "").rstrip("/")
        if origin and origin in _allowed_origins(app) and request.path.startswith("/api/"):
            resp.headers["Access-Control-Allow-Origin"] = origin
            resp.headers["Access-Control-Allow-Credentials"] = "true"
            resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
            resp.headers["Access-Control-Allow-Methods"] = "GET, POST, PATCH, DELETE, OPTIONS"
            resp.headers["Vary"] = "Origin"
        resp.headers.setdefault("X-Content-Type-Options", "nosniff")
        resp.headers.setdefault("X-Frame-Options", "DENY")
        resp.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        if request.path.startswith("/api/") and request.path != "/api/products" and not request.path.startswith("/api/products/"):
            resp.headers["Cache-Control"] = "no-store"
        return resp


def _register_errors(app: Flask) -> None:
    @app.errorhandler(HTTPException)
    def http_error(exc: HTTPException):
        if request.path.startswith("/api/"):
            msgs = {413: "Request too large.", 404: "Not found.", 405: "Method not allowed."}
            return jsonify(error=msgs.get(exc.code, exc.description)), exc.code
        return exc

    @app.errorhandler(Exception)
    def unexpected(exc: Exception):
        log.exception("Unhandled error")
        return jsonify(error="Something went wrong on our side. Please try again."), 500


def _register_frontend(app: Flask) -> None:
    """If the React app has been built (npm run build), serve it from Flask too (single deployment)."""
    dist = Path(app.config["FRONTEND_DIST"])
    if not dist.is_absolute():
        dist = (BASE_DIR / dist).resolve()
    if not (dist / "index.html").exists():
        return

    @app.get("/", defaults={"path": ""})
    @app.get("/<path:path>")
    def spa(path: str):
        if path.startswith("api/"):
            return jsonify(error="Not found."), 404
        target = (dist / path).resolve()
        if path and target.is_file() and dist in target.parents:
            return send_from_directory(dist, path)
        return send_from_directory(dist, "index.html")
