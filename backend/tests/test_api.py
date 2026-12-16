import re

from app.security import hash_password
from scripts.init_db import split_statements


# ------------------------------------------------------------------ auth
def test_register_login_me_logout(client, register):
    r = register()
    assert r.status_code == 201 and r.json["user"]["username"] == "alice"
    assert "HttpOnly" in r.headers["Set-Cookie"] and "SameSite=Lax" in r.headers["Set-Cookie"]
    assert "password" not in str(r.json)

    assert client.get("/api/auth/me").json["user"]["email"] == "alice@example.com"  # cookie kept by test client
    client.post("/api/auth/logout")
    assert client.get("/api/auth/me").json["user"] is None

    ok = client.post("/api/auth/login", json={"username": "ALICE", "password": "correct-horse"})  # case-insensitive
    assert ok.status_code == 200
    by_email = client.post("/api/auth/login", json={"username": "alice@example.com", "password": "correct-horse"})
    assert by_email.status_code == 200


def test_password_is_hashed_not_stored(app, register):
    register()
    row = app.raw_db.execute("SELECT password_hash FROM users").fetchone()
    assert row[0] != "correct-horse" and row[0].startswith(("scrypt:", "pbkdf2:"))


def test_register_validation_and_duplicates(client, register):
    bad = client.post("/api/auth/register", json={"username": "a!", "email": "nope", "password": "short", "confirm": "x"})
    assert bad.status_code == 422 and set(bad.json["fields"]) == {"username", "email", "password", "confirm"}
    assert register().status_code == 201
    assert register(email="other@example.com").status_code == 409          # same username
    assert register(username="ALICE", email="x@example.com").status_code == 409  # case-insensitive
    duplicate_email = register(username="bob")
    assert duplicate_email.status_code == 409                               # same email
    assert "email" in duplicate_email.json["fields"]
    duplicate_username = register(username="alice", email="fresh@example.com")
    assert duplicate_username.status_code == 409
    assert "username" in duplicate_username.json["fields"]


def test_login_failures_are_generic(client, register):
    register()
    wrong_pw = client.post("/api/auth/login", json={"username": "alice", "password": "wrong-password"})
    no_user = client.post("/api/auth/login", json={"username": "ghost", "password": "wrong-password"})
    assert wrong_pw.status_code == no_user.status_code == 401
    assert wrong_pw.json == no_user.json


def test_login_is_rate_limited(client):
    codes = [client.post("/api/auth/login", json={"username": "x", "password": "y"}).status_code for _ in range(12)]
    assert codes[:10] == [401] * 10 and codes[10:] == [429, 429]


def test_deactivated_user_loses_access(client, app, register):
    register()
    app.raw_db.execute("UPDATE users SET is_active = 0")
    app.raw_db.commit()
    assert client.get("/api/auth/me").json["user"] is None
    assert client.post("/api/auth/login", json={"username": "alice", "password": "correct-horse"}).status_code == 401


def test_tampered_token_rejected(client):
    client.set_cookie("knovia_token", "not.a.jwt")
    assert client.get("/api/auth/me").json["user"] is None


def test_change_password(client, register):
    register()
    assert client.post("/api/auth/change-password", json={"current_password": "nope-nope", "new_password": "brand-new-pass"}).status_code == 403
    assert client.post("/api/auth/change-password", json={"current_password": "correct-horse", "new_password": "brand-new-pass"}).status_code == 200
    client.post("/api/auth/logout")
    assert client.post("/api/auth/login", json={"username": "alice", "password": "brand-new-pass"}).status_code == 200


# ------------------------------------------------------------------ products
def test_products_list_and_detail(client):
    items = client.get("/api/products").json["products"]
    assert [p["slug"] for p in items] == ["knovia-edu"]              # unpublished product hidden
    p = items[0]
    assert p["features"] == ["A", "B"] and p["stack"] == ["React"]   # ordered by position
    assert p["image"] == "http://img/1" and p["hostedSeparately"] is False and "demoUrl" not in p
    assert client.get("/api/products/knovia-edu").json["product"]["name"] == "Knovia Edu"
    assert client.get("/api/products/hidden").status_code == 404
    assert client.get("/api/products/%27%20OR%201=1--").status_code == 404  # injection attempt is just a missing slug


# ------------------------------------------------------------------ contact
GOOD = {"name": "Sam", "email": "sam@example.com", "subject": "Hi", "message": "I would like to talk about a project."}


def test_contact_saves_enquiry(client, app):
    r = client.post("/api/contact", json=GOOD)
    assert r.status_code == 201
    row = app.raw_db.execute("SELECT name, email, subject, status FROM enquiries").fetchone()
    assert tuple(row) == ("Sam", "sam@example.com", "Hi", "new")


def test_contact_validation_and_honeypot(client, app):
    r = client.post("/api/contact", json={"name": "", "email": "bad", "message": "x"})
    assert r.status_code == 422 and set(r.json["fields"]) == {"name", "email", "message"}
    assert client.post("/api/contact", json={**GOOD, "website": "http://spam"}).status_code == 201
    assert app.raw_db.execute("SELECT COUNT(*) FROM enquiries").fetchone()[0] == 0  # bot submission not stored


def test_contact_rate_limit(client):
    codes = [client.post("/api/contact", json=GOOD).status_code for _ in range(6)]
    assert codes == [201] * 5 + [429]


def test_sql_injection_text_is_stored_literally(client, app):
    evil = "'); DROP TABLE users; --"
    assert client.post("/api/contact", json={**GOOD, "message": evil}).status_code == 201
    assert app.raw_db.execute("SELECT message FROM enquiries").fetchone()[0] == evil
    assert app.raw_db.execute("SELECT COUNT(*) FROM sqlite_master WHERE name='users'").fetchone()[0] == 1


# ------------------------------------------------------------------ admin
def _admin(client, app, register):
    register(username="boss", email="boss@example.com")
    app.raw_db.execute("UPDATE users SET role = 'admin' WHERE username = 'boss'")
    app.raw_db.commit()


def test_admin_requires_admin_role(client, app, register):
    assert client.get("/api/admin/enquiries").status_code == 401
    register()
    assert client.get("/api/admin/enquiries").status_code == 403   # logged in but not admin


def test_admin_lists_and_updates(client, app, register):
    client.post("/api/contact", json=GOOD)
    _admin(client, app, register)
    data = client.get("/api/admin/enquiries").json
    assert data["total"] == 1 and data["enquiries"][0]["status"] == "new"
    eid = data["enquiries"][0]["id"]
    assert client.patch(f"/api/admin/enquiries/{eid}", json={"status": "bogus"}).status_code == 422
    assert client.patch(f"/api/admin/enquiries/{eid}", json={"status": "read"}).status_code == 200
    assert client.get("/api/admin/enquiries?status=new").json["total"] == 0
    assert client.get("/api/admin/enquiries?status=read").json["total"] == 1
    assert client.patch("/api/admin/enquiries/999", json={"status": "read"}).status_code == 404


def test_role_in_token_is_not_trusted(client, app, register):
    """Even a validly-signed token claiming admin gets the role stored in the DB."""
    import jwt
    register()
    forged = jwt.encode({"sub": "1", "role": "admin"}, app.config["SECRET_KEY"], algorithm="HS256")
    client.set_cookie("knovia_token", forged)
    assert client.get("/api/admin/enquiries").status_code == 403


# ------------------------------------------------------------------ platform behaviour
def test_cross_site_post_blocked_but_allowed_origin_ok(client):
    evil = client.post("/api/auth/logout", headers={"Origin": "https://evil.example"})
    assert evil.status_code == 403
    ok = client.post("/api/auth/logout", headers={"Origin": "http://localhost:5173"})
    assert ok.status_code == 200 and ok.headers["Access-Control-Allow-Credentials"] == "true"


def test_non_json_body_and_oversize_rejected(client):
    assert client.post("/api/contact", data="name=x", content_type="text/plain").status_code == 415
    assert client.post("/api/contact", json={"message": "x" * 70000}).status_code == 413


def test_errors_are_json_and_headers_set(client):
    r = client.get("/api/nope")
    assert r.status_code == 404 and r.json == {"error": "Not found."}
    assert r.headers["X-Content-Type-Options"] == "nosniff" and r.headers["Cache-Control"] == "no-store"
    assert client.get("/api/health").json == {"status": "ok"}


def test_serves_built_frontend(tmp_path):
    from app import create_app
    dist = tmp_path / "dist"
    (dist / "assets").mkdir(parents=True)
    (dist / "index.html").write_text("<html>spa</html>")
    (dist / "assets" / "a.js").write_text("1")
    (tmp_path / "secret.txt").write_text("nope")
    c = create_app({"FRONTEND_DIST": str(dist), "SECRET_KEY": "x" * 40}).test_client()
    assert c.get("/products/knovia-edu").data == b"<html>spa</html>"        # SPA fallback
    assert c.get("/assets/a.js").data == b"1"
    assert b"nope" not in c.get("/..%2fsecret.txt").data
    assert c.get("/api/unknown").status_code == 404


def test_production_config_requires_strong_secret():
    import pytest
    from app import create_app
    with pytest.raises(RuntimeError):
        create_app({"APP_ENV": "production", "SECRET_KEY": "short", "COOKIE_SECURE": True})
    with pytest.raises(RuntimeError):
        create_app({"APP_ENV": "production", "SECRET_KEY": "s" * 40, "COOKIE_SECURE": False})


# ------------------------------------------------------------------ SQL files
def test_sql_splitter_handles_quotes_and_comments():
    sql = "-- c; x\nINSERT INTO t VALUES ('a;b', 'it''s'); -- trailing\nSELECT 1;"
    assert split_statements(sql) == ["INSERT INTO t VALUES ('a;b', 'it''s')", "SELECT 1"]


def test_seed_and_schema_files_parse_consistently():
    from app.config import BASE_DIR
    seed = split_statements((BASE_DIR / "database" / "seed.sql").read_text())
    schema = split_statements((BASE_DIR / "database" / "schema.sql").read_text())
    assert len(schema) == 5 and all(s.startswith("CREATE TABLE") for s in schema)
    assert sum(s.startswith("INSERT INTO products") for s in seed) == 5
    assert all(s.split()[0] in {"INSERT", "DELETE"} for s in seed)
