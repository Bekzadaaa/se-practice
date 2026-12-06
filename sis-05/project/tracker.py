"""Core expense logic: no input/output here."""

CATEGORIES = ["food", "transport", "fun", "other"]


def make_expense(payer, amount, category, note=""):
    return {"payer": payer, "amount": amount, "category": category, "note": note}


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
