"""Part 1 of 3: INPUT VALIDATION. Turns what the user typed into clean values, or says why not.
It knows nothing about events or seats left."""
import re

ID_PATTERN = re.compile(r"[A-Za-z0-9-]{1,20}")
SEATS_PATTERN = re.compile(r"[0-9]{1,3}")  # ASCII digits only: "²" and "٣" are not seats
MIN_SEATS, MAX_SEATS = 1, 4

MESSAGES = {
    "invalid_request": "Enter a request ID: 1-20 letters, digits or hyphens.",
    "invalid_seats": "Choose 1 to 4 seats (a whole number).",
}


def validate_request(request_id, event_code, seats):
    """Return (None, clean) when the input is usable, else (status, None).

    clean = {"request_id": str, "event_code": str, "seats": int}
    """
    request_id = (request_id or "").strip()
    if not ID_PATTERN.fullmatch(request_id):
        return "invalid_request", None
    seats_text = str(seats if seats is not None else "").strip()
    if not SEATS_PATTERN.fullmatch(seats_text):
        return "invalid_seats", None
    n = int(seats_text)
    if n < MIN_SEATS or n > MAX_SEATS:
        return "invalid_seats", None
    return None, {"request_id": request_id, "event_code": (event_code or "").strip(), "seats": n}
