from flask import Blueprint, jsonify, request

from ..db import IntegrityViolation, get_db
from ..security import (
    clear_auth_cookie, current_user, error, hash_password, issue_token, login_required,
    public_user, rate_limit, set_auth_cookie, verify_password,
)
from ..validators import clean, validate_registration

bp = Blueprint("auth", __name__, url_prefix="/api/auth")


def _json() -> dict:
    data = request.get_json(silent=True)
    return data if isinstance(data, dict) else {}


@bp.post("/register")
@rate_limit("register", 10, 3600)
def register():
    values, errors = validate_registration(_json())
    if errors:
        return error("Please correct the highlighted fields.", 422, fields=errors)
    db = get_db()
    # Check each unique field separately so the registration form can explain
    # exactly why a new account cannot be created (e.g. the admin email already exists).
    taken_username = db.one(
        "SELECT id FROM users WHERE LOWER(username) = LOWER(%s)",
        (values["username"],),
    )
    taken_email = db.one(
        "SELECT id FROM users WHERE LOWER(email) = LOWER(%s)",
        (values["email"],),
    )
    if taken_username or taken_email:
        fields = {}
        if taken_username:
            fields["username"] = "This username is already registered."
        if taken_email:
            fields["email"] = "This email address is already registered. Please log in instead."
        return error("An account already uses these details. Please correct the highlighted field or log in.", 409, fields=fields)
    try:
        user_id = db.execute(
            "INSERT INTO users (username, email, password_hash) VALUES (%s, %s, %s)",
            (values["username"], values["email"], hash_password(values["password"])),
        )
        db.commit()
    except IntegrityViolation:  # lost a race with a concurrent registration
        db.rollback()
        return error("That username or email is already registered.", 409)
    user = db.one("SELECT id, username, email, role FROM users WHERE id = %s", (user_id,))
    resp = jsonify(user=public_user(user))
    resp.status_code = 201
    return set_auth_cookie(resp, issue_token(user))


@bp.post("/login")
@rate_limit("login", 10, 300)
def login():
    data = _json()
    identifier = clean(data.get("username"), 254)
    password = data.get("password") if isinstance(data.get("password"), str) else ""
    if not identifier or not password:
        return error("Enter your username and password.", 422)
    db = get_db()
    row = db.one(
        "SELECT id, username, email, role, is_active, password_hash FROM users "
        "WHERE LOWER(username) = LOWER(%s) OR email = LOWER(%s)",
        (identifier, identifier),
    )
    ok = verify_password(row["password_hash"] if row else None, password)
    if not (row and ok and row["is_active"]):
        return error("Incorrect username or password.", 401)
    db.execute("UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = %s", (row["id"],))
    db.commit()
    resp = jsonify(user=public_user(row))
    return set_auth_cookie(resp, issue_token(row))


@bp.post("/logout")
def logout():
    return clear_auth_cookie(jsonify(ok=True))


@bp.get("/me")
def me():
    user = current_user()
    return jsonify(user=public_user(user) if user else None)


@bp.post("/change-password")
@login_required
@rate_limit("change-password", 10, 3600)
def change_password():
    data = _json()
    current = data.get("current_password") if isinstance(data.get("current_password"), str) else ""
    new = data.get("new_password") if isinstance(data.get("new_password"), str) else ""
    if not 8 <= len(new) <= 128:
        return error("New password must be 8-128 characters.", 422)
    db = get_db()
    user = current_user()
    row = db.one("SELECT password_hash FROM users WHERE id = %s", (user["id"],))
    if not verify_password(row["password_hash"], current):
        return error("Your current password is incorrect.", 403)
    db.execute("UPDATE users SET password_hash = %s WHERE id = %s", (hash_password(new), user["id"]))
    db.commit()
    return jsonify(ok=True)
