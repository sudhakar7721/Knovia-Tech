"""Thin MySQL access layer. All SQL uses %s placeholders (parameterised) - never string formatting."""
from __future__ import annotations

from typing import Any, Sequence

from flask import Flask, current_app, g


class IntegrityViolation(Exception):
    """Raised for UNIQUE / FOREIGN KEY violations, independent of the DB driver."""


class Database:
    def __init__(self, conn: Any):
        self.conn = conn

    def _run(self, sql: str, params: Sequence[Any]):
        cur = self.conn.cursor()
        try:
            cur.execute(sql, tuple(params))
        except Exception as exc:  # pymysql.err.IntegrityError, sqlite3.IntegrityError ...
            cur.close()
            if type(exc).__name__ == "IntegrityError":
                raise IntegrityViolation(str(exc)) from exc
            raise
        return cur

    def all(self, sql: str, params: Sequence[Any] = ()) -> list[dict]:
        cur = self._run(sql, params)
        try:
            return [dict(r) for r in cur.fetchall()]
        finally:
            cur.close()

    def one(self, sql: str, params: Sequence[Any] = ()) -> dict | None:
        cur = self._run(sql, params)
        try:
            row = cur.fetchone()
            return dict(row) if row else None
        finally:
            cur.close()

    def execute(self, sql: str, params: Sequence[Any] = ()) -> int:
        """Run INSERT/UPDATE/DELETE. Returns lastrowid. Call commit() afterwards."""
        cur = self._run(sql, params)
        try:
            return cur.lastrowid or 0
        finally:
            cur.close()

    def rowcount_execute(self, sql: str, params: Sequence[Any] = ()) -> int:
        cur = self._run(sql, params)
        try:
            return cur.rowcount
        finally:
            cur.close()

    def commit(self) -> None:
        self.conn.commit()

    def rollback(self) -> None:
        self.conn.rollback()

    def close(self) -> None:
        self.conn.close()


def mysql_connect(cfg: dict, with_database: bool = True):
    import pymysql  # imported lazily so the module loads even where PyMySQL isn't installed
    from pymysql.cursors import DictCursor

    kwargs = dict(
        host=cfg["DB_HOST"], port=cfg["DB_PORT"], user=cfg["DB_USER"], password=cfg["DB_PASSWORD"],
        charset="utf8mb4", cursorclass=DictCursor, autocommit=False, connect_timeout=10,
    )
    if with_database:
        kwargs["database"] = cfg["DB_NAME"]
    return pymysql.connect(**kwargs)


def get_db() -> Database:
    if "db" not in g:
        factory = current_app.config.get("DB_FACTORY") or (lambda: mysql_connect(current_app.config))
        g.db = Database(factory())
    return g.db


def _teardown(_exc: BaseException | None) -> None:
    db = g.pop("db", None)
    if db is not None:
        try:
            db.rollback()  # discard anything not explicitly committed
        finally:
            db.close()


def init_app(app: Flask) -> None:
    app.teardown_appcontext(_teardown)
