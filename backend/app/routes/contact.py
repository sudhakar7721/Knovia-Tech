import logging
import smtplib
import threading
from email.message import EmailMessage

from flask import Blueprint, current_app, jsonify, request

from ..db import get_db
from ..security import current_user, error, rate_limit
from ..validators import validate_enquiry

bp = Blueprint("contact", __name__, url_prefix="/api")
log = logging.getLogger("knovia.contact")


def _send_notification(cfg: dict, enquiry: dict) -> None:
    """Best-effort email to the team. Failure never affects the visitor - the enquiry is already saved."""
    try:
        msg = EmailMessage()
        msg["Subject"] = f"[Knovia website] {enquiry['subject']}"[:200].replace("\n", " ")
        msg["From"] = cfg["SMTP_FROM"] or cfg["SMTP_USER"]
        msg["To"] = cfg["CONTACT_NOTIFY_TO"]
        msg["Reply-To"] = enquiry["email"]
        msg.set_content(f"From: {enquiry['name']} <{enquiry['email']}>\n\n{enquiry['message']}")
        with smtplib.SMTP(cfg["SMTP_HOST"], cfg["SMTP_PORT"], timeout=15) as smtp:
            smtp.starttls()
            if cfg["SMTP_USER"]:
                smtp.login(cfg["SMTP_USER"], cfg["SMTP_PASSWORD"])
            smtp.send_message(msg)
    except Exception:
        log.exception("Could not send enquiry notification email")


@bp.post("/contact")
@rate_limit("contact", 5, 3600)
def submit_enquiry():
    data = request.get_json(silent=True)
    data = data if isinstance(data, dict) else {}
    # Honeypot: real visitors never see/fill this hidden field; bots often do. Pretend success, store nothing.
    if data.get("website"):
        return jsonify(ok=True), 201
    values, errors = validate_enquiry(data)
    if errors:
        return error("Please correct the highlighted fields.", 422, fields=errors)
    user = current_user()
    db = get_db()
    enquiry_id = db.execute(
        "INSERT INTO enquiries (name, email, subject, message, ip_address, user_id) VALUES (%s, %s, %s, %s, %s, %s)",
        (values["name"], values["email"], values["subject"], values["message"],
         (request.remote_addr or "")[:45], user["id"] if user else None),
    )
    db.commit()
    cfg = current_app.config
    if cfg["SMTP_HOST"] and cfg["CONTACT_NOTIFY_TO"]:
        threading.Thread(target=_send_notification, args=(dict(cfg), values), daemon=True).start()
    return jsonify(ok=True, id=enquiry_id), 201
