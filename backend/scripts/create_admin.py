"""Create (or promote) an admin user.

    python -m scripts.create_admin --username admin --email you@example.com
The password is prompted for, so it never appears in shell history.
"""
import argparse
import getpass
import sys

from app import create_app
from app.db import get_db
from app.security import hash_password
from app.validators import validate_registration


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--username", required=True)
    parser.add_argument("--email", required=True)
    args = parser.parse_args()
    password = getpass.getpass("Password (min 8 chars): ")
    if password != getpass.getpass("Repeat password: "):
        print("Passwords do not match.", file=sys.stderr)
        return 1
    values, errors = validate_registration({"username": args.username, "email": args.email, "password": password})
    if errors:
        for msg in errors.values():
            print(msg, file=sys.stderr)
        return 1
    app = create_app()
    with app.app_context():
        db = get_db()
        existing = db.one("SELECT id FROM users WHERE LOWER(username) = LOWER(%s) OR email = %s", (values["username"], values["email"]))
        if existing:
            db.execute("UPDATE users SET role = 'admin', password_hash = %s, is_active = 1 WHERE id = %s",
                       (hash_password(password), existing["id"]))
            print(f"Existing user #{existing['id']} promoted to admin and password reset.")
        else:
            uid = db.execute("INSERT INTO users (username, email, password_hash, role) VALUES (%s, %s, %s, 'admin')",
                             (values["username"], values["email"], hash_password(password)))
            print(f"Admin user #{uid} created.")
        db.commit()
    return 0


if __name__ == "__main__":
    sys.exit(main())
