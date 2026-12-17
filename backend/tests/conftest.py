"""Tests run the real Flask app against an in-memory SQLite database through a small adapter, because no
MySQL server is needed for application-logic tests. (MySQL-specific SQL lives only in database/*.sql.)"""
import re
import sqlite3
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app import create_app  # noqa: E402
from app.security import limiter  # noqa: E402

SQLITE_SCHEMA = """
CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user',
  is_active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, last_login_at TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, name TEXT, category TEXT,
  description TEXT, purpose TEXT, status TEXT, image_url TEXT, demo_url TEXT, docs_url TEXT, github_url TEXT,
  hosted_separately INTEGER DEFAULT 0, sort_order INTEGER DEFAULT 0, is_published INTEGER DEFAULT 1);
CREATE TABLE product_features (id INTEGER PRIMARY KEY AUTOINCREMENT, product_id INTEGER, position INTEGER, label TEXT);
CREATE TABLE product_stack (id INTEGER PRIMARY KEY AUTOINCREMENT, product_id INTEGER, position INTEGER, label TEXT);
CREATE TABLE enquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, subject TEXT, message TEXT,
  ip_address TEXT, user_id INTEGER, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
"""


class _Cursor:
    def __init__(self, cur): self._c = cur
    def execute(self, sql, params=()):
        self._c.execute(sql.replace("%s", "?"), params)
    def fetchall(self): return self._c.fetchall()
    def fetchone(self): return self._c.fetchone()
    def close(self): self._c.close()
    @property
    def lastrowid(self): return self._c.lastrowid
    @property
    def rowcount(self): return self._c.rowcount


class _Conn:
    def __init__(self, raw): self.raw = raw
    def cursor(self): return _Cursor(self.raw.cursor())
    def commit(self): self.raw.commit()
    def rollback(self): self.raw.rollback()
    def close(self): pass  # the shared in-memory DB must outlive each request


@pytest.fixture()
def app(tmp_path):
    raw = sqlite3.connect(":memory:", check_same_thread=False)
    raw.row_factory = sqlite3.Row
    raw.executescript(SQLITE_SCHEMA)
    raw.execute("INSERT INTO products (slug,name,category,description,purpose,status,image_url,sort_order) VALUES "
                "('knovia-edu','Knovia Edu','Education','desc','purpose','Concept','http://img/1',1),"
                "('hidden','Hidden','X','d','p','Concept','http://img/2',2)")
    raw.execute("UPDATE products SET is_published = 0 WHERE slug = 'hidden'")
    raw.executemany("INSERT INTO product_features (product_id, position, label) VALUES (1, ?, ?)", [(2, "B"), (1, "A")])
    raw.executemany("INSERT INTO product_stack (product_id, position, label) VALUES (1, ?, ?)", [(1, "React")])
    raw.commit()
    limiter.reset()
    application = create_app({
        "TESTING": True, "SECRET_KEY": "test-secret-key-test-secret-key-1234", "DB_FACTORY": lambda: _Conn(raw),
        "FRONTEND_DIST": str(tmp_path / "nope"), "CORS_ORIGINS": ["http://localhost:5173"],
    })
    application.raw_db = raw
    return application


@pytest.fixture()
def client(app):
    return app.test_client()


@pytest.fixture()
def register(client):
    def _register(username="alice", email="alice@example.com", password="correct-horse"):
        return client.post("/api/auth/register", json={"username": username, "email": email, "password": password, "confirm": password})
    return _register
