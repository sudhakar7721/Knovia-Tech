from collections import defaultdict

from flask import Blueprint, jsonify

from ..db import get_db
from ..security import error

bp = Blueprint("products", __name__, url_prefix="/api/products")


def _assemble(db, rows: list[dict]) -> list[dict]:
    """Attach features and stack lists to product rows (2 extra queries, not N+1)."""
    if not rows:
        return []
    ids = [r["id"] for r in rows]
    marks = ", ".join(["%s"] * len(ids))
    features, stack = defaultdict(list), defaultdict(list)
    for r in db.all(f"SELECT product_id, label FROM product_features WHERE product_id IN ({marks}) ORDER BY position, id", ids):
        features[r["product_id"]].append(r["label"])
    for r in db.all(f"SELECT product_id, label FROM product_stack WHERE product_id IN ({marks}) ORDER BY position, id", ids):
        stack[r["product_id"]].append(r["label"])
    out = []
    for r in rows:
        item = {
            "slug": r["slug"], "name": r["name"], "category": r["category"], "description": r["description"],
            "purpose": r["purpose"], "features": features[r["id"]], "stack": stack[r["id"]],
            "status": r["status"], "image": r["image_url"], "hostedSeparately": bool(r["hosted_separately"]),
        }
        for key, col in (("demoUrl", "demo_url"), ("docsUrl", "docs_url"), ("githubUrl", "github_url")):
            if r[col]:
                item[key] = r[col]
        out.append(item)
    return out


_COLS = ("id, slug, name, category, description, purpose, status, image_url, demo_url, docs_url, "
         "github_url, hosted_separately")


@bp.get("")
def list_products():
    db = get_db()
    rows = db.all(f"SELECT {_COLS} FROM products WHERE is_published = 1 ORDER BY sort_order, id")
    resp = jsonify(products=_assemble(db, rows))
    resp.headers["Cache-Control"] = "public, max-age=60"
    return resp


@bp.get("/<slug>")
def get_product(slug: str):
    db = get_db()
    row = db.one(f"SELECT {_COLS} FROM products WHERE slug = %s AND is_published = 1", (slug[:100],))
    if not row:
        return error("Product not found.", 404)
    resp = jsonify(product=_assemble(db, [row])[0])
    resp.headers["Cache-Control"] = "public, max-age=60"
    return resp
