from flask import Blueprint, jsonify, request

from ..db import get_db
from ..security import admin_required, error

bp = Blueprint("admin", __name__, url_prefix="/api/admin")
STATUSES = {"new", "read", "archived"}


@bp.get("/enquiries")
@admin_required
def list_enquiries():
    status = request.args.get("status", "")
    try:
        page = max(int(request.args.get("page", 1)), 1)
    except ValueError:
        page = 1
    per_page = 20
    db = get_db()
    where, params = ("WHERE status = %s", [status]) if status in STATUSES else ("", [])
    total = db.one(f"SELECT COUNT(*) AS n FROM enquiries {where}", params)["n"]
    rows = db.all(
        "SELECT id, name, email, subject, message, status, created_at FROM enquiries "
        f"{where} ORDER BY id DESC LIMIT %s OFFSET %s",
        [*params, per_page, (page - 1) * per_page],
    )
    for r in rows:
        r["created_at"] = str(r["created_at"])
    return jsonify(enquiries=rows, total=total, page=page, perPage=per_page)


@bp.patch("/enquiries/<int:enquiry_id>")
@admin_required
def update_enquiry(enquiry_id: int):
    data = request.get_json(silent=True)
    status = data.get("status") if isinstance(data, dict) else None
    if status not in STATUSES:
        return error("Status must be new, read or archived.", 422)
    db = get_db()
    if not db.one("SELECT id FROM enquiries WHERE id = %s", (enquiry_id,)):
        return error("Enquiry not found.", 404)
    db.execute("UPDATE enquiries SET status = %s WHERE id = %s", (status, enquiry_id))
    db.commit()
    return jsonify(ok=True)
