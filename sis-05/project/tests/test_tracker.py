import unittest

import tracker


class TrackerTests(unittest.TestCase):
    def test_make_expense_keeps_fields(self):
        e = tracker.make_expense("alice", 12.5, "food", "lunch")
        self.assertEqual(e["payer"], "alice")
        self.assertEqual(e["amount"], 12.5)
        self.assertEqual(e["category"], "food")

    def test_total_adds_amounts(self):
        items = [tracker.make_expense("a", 10, "food"), tracker.make_expense("b", 5, "fun")]
        self.assertEqual(tracker.total(items), 15)

    def test_split_equally_even_amount(self):
        shares = tracker.split_equally(90, ["a", "b", "c"])
        self.assertEqual(shares, {"a": 30, "b": 30, "c": 30})

    def test_category_label_and_fee(self):
        self.assertEqual(tracker.category_label("fun"), "Entertainment")
        self.assertAlmostEqual(tracker.service_fee("food", 100), 10.0)
        self.assertEqual(tracker.service_fee("transport", 100), 0.0)

    def test_totals_by_category(self):
        items = [tracker.make_expense("a", 10, "food"), tracker.make_expense("b", 5, "food")]
        self.assertEqual(tracker.totals_by_category(items), {"food": 15})


if __name__ == "__main__":
    unittest.main()
