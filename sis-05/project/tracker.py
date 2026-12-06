"""Core expense logic: no input/output here."""
import math

CATEGORIES = ["food", "transport", "fun", "other"]


def make_expense(payer, amount, category, note=""):
    if not isinstance(payer, str) or not payer.strip():
        raise ValueError("payer must not be empty")
    if isinstance(amount, bool) or not isinstance(amount, (int, float)):
        raise ValueError("amount must be a number")
    if not math.isfinite(amount) or amount <= 0:
        raise ValueError("amount must be a finite number greater than 0")
    if category not in CATEGORIES:
        raise ValueError("category must be one of: " + ", ".join(CATEGORIES))
    return {"payer": payer.strip(), "amount": amount, "category": category, "note": note}


def _cents(amount):
    return int(round(amount * 100))


def total(expenses):
    return sum(_cents(e["amount"]) for e in expenses) / 100


def split_equally(amount, people):
    """Split in whole cents; the first people get the one-cent remainders."""
    if not people:
        raise ValueError("at least one person is needed to split")
    base, extra = divmod(_cents(amount), len(people))
    return {p: (base + (1 if i < extra else 0)) / 100 for i, p in enumerate(people)}


def category_label(category):
    if category == "food":
        return "Food & drink"
    elif category == "transport":
        return "Transport"
    elif category == "fun":
        return "Entertainment"
    elif category == "other":
        return "Other"


def service_fee(category, amount):
    if category == "food":
        return amount * 0.10
    elif category == "transport":
        return 0.0
    elif category == "fun":
        return amount * 0.05
    elif category == "other":
        return 0.0


def totals_by_category(expenses):
    cents = {}
    for e in expenses:
        cents[e["category"]] = cents.get(e["category"], 0) + _cents(e["amount"])
    return {cat: c / 100 for cat, c in cents.items()}
