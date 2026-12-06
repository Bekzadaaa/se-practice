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


def total(expenses):
    return sum(e["amount"] for e in expenses)


def split_equally(amount, people):
    share = amount / len(people)
    return {p: share for p in people}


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
    result = {}
    for e in expenses:
        result[e["category"]] = result.get(e["category"], 0) + e["amount"]
    return result
