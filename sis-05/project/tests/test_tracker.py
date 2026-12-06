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


class R2ValidationTests(unittest.TestCase):
    def test_R2_rejects_negative_zero_and_non_finite_amounts(self):
        for bad in (-50, 0, float("nan"), float("inf"), float("-inf")):
            with self.assertRaises(ValueError, msg="amount %r" % bad):
                tracker.make_expense("alice", bad, "food")

    def test_R2_rejects_unknown_category_and_empty_payer(self):
        with self.assertRaises(ValueError):
            tracker.make_expense("alice", 10, "gambling")
        with self.assertRaises(ValueError):
            tracker.make_expense("  ", 10, "food")

    def test_R2_cli_refuses_bad_amount_and_writes_nothing(self):
        import os
        import tempfile

        import cli
        import storage

        with tempfile.TemporaryDirectory() as d:
            storage.DATA_FILE = os.path.join(d, "e.json")
            with self.assertRaises(SystemExit) as ctx:
                cli.main(["add", "alice", "-50", "food"])
            self.assertEqual(ctx.exception.code, 2)
            self.assertFalse(os.path.exists(storage.DATA_FILE))


class R1MoneyTests(unittest.TestCase):
    def test_R1_split_shares_add_up_to_the_amount_in_cents(self):
        shares = tracker.split_equally(100.10, ["a", "b", "c"])
        cents = [round(v * 100) for v in shares.values()]
        self.assertEqual(sum(cents), 10010)
        self.assertLessEqual(max(cents) - min(cents), 1)

    def test_R1_total_has_no_float_noise(self):
        items = [tracker.make_expense("a", 0.1, "food"), tracker.make_expense("b", 0.2, "food")]
        self.assertEqual(tracker.total(items), 0.3)

    def test_R1_split_with_nobody_is_a_clear_error(self):
        with self.assertRaises(ValueError):
            tracker.split_equally(10, [])


if __name__ == "__main__":
    unittest.main()
