from flask import Blueprint, jsonify

from ..db import get_db

bp = Blueprint("health", __name__, url_prefix="/api")


@bp.get("/health")
def health():
    get_db().one("SELECT 1 AS ok")  # raises (-> 500) if MySQL is unreachable
    return jsonify(status="ok")
