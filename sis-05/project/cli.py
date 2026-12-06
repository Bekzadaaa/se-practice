"""Command-line interface: python cli.py <command> ..."""
import argparse
import sys

import storage
import tracker


def build_parser():
    p = argparse.ArgumentParser(prog="cli.py", description="Group expense tracker")
    sub = p.add_subparsers(dest="command", required=True)

    add = sub.add_parser("add", help="record an expense")
    add.add_argument("payer")
    add.add_argument("amount", type=float)
    add.add_argument("category")
    add.add_argument("--note", default="")

    sub.add_parser("list", help="list all expenses")
    sub.add_parser("total", help="total per category and overall")

    split = sub.add_parser("split", help="split an amount equally")
    split.add_argument("amount", type=float)
    split.add_argument("people", nargs="+")
    return p


def main(argv=None):
    args = build_parser().parse_args(argv)
    if args.command == "add":
        try:
            expense = tracker.make_expense(args.payer, args.amount, args.category, args.note)
        except ValueError as err:
            print("error: %s" % err, file=sys.stderr)
            raise SystemExit(2)
        expenses = storage.load()
        expenses.append(expense)
        storage.save(expenses)
        print("Added: %s paid %.2f for %s" % (args.payer, args.amount, args.category))
    elif args.command == "list":
        for e in storage.load():
            label = tracker.category_label(e["category"])
            print("%-8s %10.2f  %-14s %s" % (e["payer"], e["amount"], label, e["note"]))
    elif args.command == "total":
        expenses = storage.load()
        for cat, amount in tracker.totals_by_category(expenses).items():
            fee = tracker.service_fee(cat, amount)
            print("%-14s %10.2f (service fee %.2f)" % (tracker.category_label(cat), amount, fee))
        print("TOTAL          %10.2f" % tracker.total(expenses))
    elif args.command == "split":
        for person, share in tracker.split_equally(args.amount, args.people).items():
            print("%-8s %.2f" % (person, share))


if __name__ == "__main__":
    main()
