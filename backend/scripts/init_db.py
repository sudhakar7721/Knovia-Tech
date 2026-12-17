"""Create the MySQL database, tables and sample data.

    python -m scripts.init_db            # create database + tables + seed products
    python -m scripts.init_db --no-seed  # tables only

Safe to run repeatedly (tables use IF NOT EXISTS, seed rows are upserted by slug).
"""
import argparse
import re
import sys
from pathlib import Path

from app.config import BASE_DIR, Config
from app.db import mysql_connect

SQL_DIR = BASE_DIR / "database"


def split_statements(sql: str) -> list[str]:
    """Split a .sql file on ';' while respecting quoted strings and '--' comments."""
    statements, buf, quote, i = [], [], None, 0
    while i < len(sql):
        ch = sql[i]
        if quote:
            buf.append(ch)
            if ch == "\\" and i + 1 < len(sql):
                buf.append(sql[i + 1]); i += 1
            elif ch == quote:
                if sql[i + 1:i + 2] == quote:  # doubled quote = escaped quote
                    buf.append(quote); i += 1
                else:
                    quote = None
        elif ch in ("'", '"', "`"):
            quote = ch; buf.append(ch)
        elif ch == "-" and sql[i:i + 2] == "--":
            while i < len(sql) and sql[i] != "\n":
                i += 1
            continue
        elif ch == ";":
            stmt = "".join(buf).strip()
            if stmt:
                statements.append(stmt)
            buf = []
        else:
            buf.append(ch)
        i += 1
    tail = "".join(buf).strip()
    if tail:
        statements.append(tail)
    return statements


def run_file(conn, path: Path) -> int:
    statements = split_statements(path.read_text(encoding="utf-8"))
    with conn.cursor() as cur:
        for stmt in statements:
            cur.execute(stmt)
    conn.commit()
    return len(statements)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--no-seed", action="store_true", help="do not insert the sample products")
    args = parser.parse_args()
    cfg = {k: getattr(Config, k) for k in dir(Config) if k.isupper()}
    if not re.fullmatch(r"[A-Za-z0-9_]{1,64}", cfg["DB_NAME"]):
        print("DB_NAME may only contain letters, numbers and underscores.", file=sys.stderr)
        return 1
    try:
        server = mysql_connect(cfg, with_database=False)
    except Exception as exc:
        print(f"Could not connect to MySQL at {cfg['DB_HOST']}:{cfg['DB_PORT']} as {cfg['DB_USER']}: {exc}", file=sys.stderr)
        return 1
    with server.cursor() as cur:
        cur.execute(f"CREATE DATABASE IF NOT EXISTS `{cfg['DB_NAME']}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
    server.close()

    conn = mysql_connect(cfg)
    try:
        print(f"schema.sql: {run_file(conn, SQL_DIR / 'schema.sql')} statements")
        if not args.no_seed:
            print(f"seed.sql:   {run_file(conn, SQL_DIR / 'seed.sql')} statements")
    finally:
        conn.close()
    print(f"Database '{cfg['DB_NAME']}' is ready.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
