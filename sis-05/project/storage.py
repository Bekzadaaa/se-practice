"""Load and save expenses as JSON."""
import json
import os

DATA_FILE = os.environ.get("EXPENSES_FILE", "expenses.json")


def load(path=None):
    path = path or DATA_FILE
    if not os.path.exists(path):
        return []
    with open(path) as f:
        return json.load(f)


def save(expenses, path=None):
    path = path or DATA_FILE
    with open(path, "w") as f:
        json.dump(expenses, f, indent=2)
