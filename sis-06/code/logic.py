"""Part 2 of 3: CORE LOGIC. The booking rules and the in-memory sample data. No I/O, no HTML."""
from dataclasses import dataclass, field

from validate import validate_request, MESSAGES


def sample_events():
    """Fictional sample data (report 2.3). A fresh copy every call."""
    return {
        "E1": {"title": "Robotics demo", "capacity": 30, "taken": 20, "status": "open"},
        "E2": {"title": "Chess night", "capacity": 12, "taken": 12, "status": "open"},
        "E3": {"title": "Hackathon briefing", "capacity": 40, "taken": 35, "status": "closed"},
    }


@dataclass
class Result:
    status: str
    message: str
    seats_left: object  # int, or None when the event is unknown or the input invalid


@dataclass
class SeatBook:
    events: dict = field(default_factory=sample_events)
    confirmed: dict = field(default_factory=dict)  # request_id -> (event_code, seats)

    def seats_left(self, code):
        e = self.events[code]
        return e["capacity"] - e["taken"]

    def reserve(self, request_id, event_code, seats):
        problem, req = validate_request(request_id, event_code, seats)
        if problem:
            return Result(problem, MESSAGES[problem], None)
        code, n, rid = req["event_code"], req["seats"], req["request_id"]
        if code not in self.events:
            return Result("unknown_event", "Unknown event code. Choose E1, E2 or E3.", None)
        left = self.seats_left(code)
        if rid in self.confirmed:
            return Result("duplicate", f"Request {rid} is already confirmed. Nothing was changed.", left)
        if self.events[code]["status"] != "open":
            return Result("event_closed", f"Event {code} is closed. No seats can be reserved.", left)
        if n > left:
            return Result("not_enough_seats", f"Only {left} seat(s) left for {code}. Choose fewer seats or another event.", left)
        self.events[code]["taken"] += n
        self.confirmed[rid] = (code, n)
        left = self.seats_left(code)
        return Result("confirmed", f"Reserved {n} seat(s) for {code}. Seats left: {left}.", left)
