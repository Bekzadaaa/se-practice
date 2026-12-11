"""T1-T12 of report section 5, replayed in order on fresh sample data.  python -m unittest -v"""
import unittest

from logic import SeatBook

EXPECTED = [
    ("T1", "R1", "E1", "2", "confirmed", "Reserved 2 seat(s) for E1. Seats left: 8.", 8),
    ("T2", "R2", "E1", "4", "confirmed", "Reserved 4 seat(s) for E1. Seats left: 4.", 4),
    ("T3", "R3", "E1", "5", "invalid_seats", "Choose 1 to 4 seats (a whole number).", None),
    ("T4", "R4", "E1", "two", "invalid_seats", "Choose 1 to 4 seats (a whole number).", None),
    ("T5", "R 5!", "E1", "1", "invalid_request", "Enter a request ID: 1-20 letters, digits or hyphens.", None),
    ("T6", "R1", "E1", "2", "duplicate", "Request R1 is already confirmed. Nothing was changed.", 4),
    ("T7", "R7", "E3", "1", "event_closed", "Event E3 is closed. No seats can be reserved.", 5),
    ("T8", "R8", "E2", "1", "not_enough_seats", "Only 0 seat(s) left for E2. Choose fewer seats or another event.", 0),
    ("T9", "R9", "E9", "1", "unknown_event", "Unknown event code. Choose E1, E2 or E3.", None),
    ("T10", "R10", "E1", "0", "invalid_seats", "Choose 1 to 4 seats (a whole number).", None),
    ("T11", "R11", "E1", "1", "confirmed", "Reserved 1 seat(s) for E1. Seats left: 3.", 3),
    ("T12", "R12", "E1", "3", "confirmed", "Reserved 3 seat(s) for E1. Seats left: 0.", 0),
]


class TestCases(unittest.TestCase):
    def test_t1_to_t12_in_order(self):
        book = SeatBook()
        for cid, rid, ev, seats, status, message, left in EXPECTED:
            with self.subTest(cid):
                r = book.reserve(rid, ev, seats)
                self.assertEqual((r.status, r.message, r.seats_left), (status, message, left))
        self.assertEqual(book.seats_left("E1"), 0)
        self.assertEqual(sorted(book.confirmed), ["R1", "R11", "R12", "R2"])


class TestFinding1(unittest.TestCase):
    def test_non_ascii_digits_are_invalid_seats_not_a_crash(self):
        for seats in ["\u00b2", "\u0663", "\uff12", "1\u00b2"]:
            with self.subTest(repr(seats)):
                book = SeatBook()
                r = book.reserve("R1", "E1", seats)
                self.assertEqual(r.status, "invalid_seats")
                self.assertEqual(book.seats_left("E1"), 10)


if __name__ == "__main__":
    unittest.main()
