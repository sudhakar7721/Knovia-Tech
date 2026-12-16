"""Server-side input validation. Browser validation is only a convenience."""
import re

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
USERNAME_RE = re.compile(r"^[A-Za-z0-9_.-]{3,40}$")


def clean(value, max_len: int) -> str:
    """Coerce to a stripped string, with control characters removed (newlines/tabs kept)."""
    if not isinstance(value, str):
        return ""
    value = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", value).strip()
    return value[:max_len] if max_len else value


def validate_registration(data: dict) -> tuple[dict, dict]:
    """Return (cleaned values, field errors)."""
    username = clean(data.get("username"), 40)
    email = clean(data.get("email"), 254).lower()
    password = data.get("password") if isinstance(data.get("password"), str) else ""
    confirm = data.get("confirm")
    errors: dict[str, str] = {}
    if not USERNAME_RE.fullmatch(username):
        errors["username"] = "Username must be 3-40 characters: letters, numbers, dot, dash or underscore."
    if not EMAIL_RE.fullmatch(email) or len(email) > 254:
        errors["email"] = "Please enter a valid email address."
    if len(password) < 8:
        errors["password"] = "Password must be at least 8 characters."
    elif len(password) > 128:
        errors["password"] = "Password must be 128 characters or fewer."
    elif password.lower() in {username.lower(), email}:
        errors["password"] = "Password must not be the same as your username or email."
    if confirm is not None and confirm != password:
        errors["confirm"] = "Passwords do not match."
    return {"username": username, "email": email, "password": password}, errors


def validate_enquiry(data: dict) -> tuple[dict, dict]:
    name = clean(data.get("name"), 100)
    email = clean(data.get("email"), 254)
    subject = clean(data.get("subject"), 150)
    message = clean(data.get("message"), 3000)
    errors: dict[str, str] = {}
    if not name:
        errors["name"] = "Please enter your name."
    if not EMAIL_RE.fullmatch(email):
        errors["email"] = "Please enter a valid email address."
    if len(message) < 5:
        errors["message"] = "Please write a short message."
    return {"name": name, "email": email, "subject": subject or "Website enquiry", "message": message}, errors
