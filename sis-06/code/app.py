"""ClubSeats entry point.

    python app.py demo                 # replays T1-T12 on fresh sample data and prints each result
    python app.py serve [port]         # the page on http://127.0.0.1:8000 (in-memory data)
"""
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs

from logic import Result, SeatBook
from output import as_text, page

MAX_BODY = 4096  # bytes: three short fields never need more

CASES = [("T1", "R1", "E1", "2"), ("T2", "R2", "E1", "4"), ("T3", "R3", "E1", "5"), ("T4", "R4", "E1", "two"),
         ("T5", "R 5!", "E1", "1"), ("T6", "R1", "E1", "2"), ("T7", "R7", "E3", "1"), ("T8", "R8", "E2", "1"),
         ("T9", "R9", "E9", "1"), ("T10", "R10", "E1", "0"), ("T11", "R11", "E1", "1"), ("T12", "R12", "E1", "3")]


def demo():
    book = SeatBook()
    for cid, rid, ev, seats in CASES:
        print(f"{cid:<4} {rid!r:>7} {ev} {seats!r:>6} -> {as_text(book.reserve(rid, ev, seats))}")


BOOK = SeatBook()


class Handler(BaseHTTPRequestHandler):
    def _send(self, html, code=200):
        body = html.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self._send(page(BOOK.events))

    def _refuse(self, code, text):
        # A plain error card instead of a dropped connection (finding 2). Nothing is reserved.
        self.close_connection = True
        self._send(page(BOOK.events, Result("bad_request", text, None)), code)

    def do_POST(self):
        raw_length = self.headers.get("Content-Length", "0").strip()
        if not raw_length.isascii() or not raw_length.isdigit():
            return self._refuse(400, "The request could not be read. Reload the page and try again.")
        length = int(raw_length)
        if length > MAX_BODY:
            return self._refuse(413, "The request is too large. Enter a short request ID, an event code and 1-4 seats.")
        try:
            body = self.rfile.read(length).decode("utf-8")
        except UnicodeDecodeError:
            return self._refuse(400, "The request could not be read. Reload the page and try again.")
        form = {k: v[0] for k, v in parse_qs(body).items()}
        result = BOOK.reserve(form.get("request_id"), form.get("event_code"), form.get("seats"))
        self._send(page(BOOK.events, result, form))


def serve(port=8000):
    print(f"ClubSeats on http://127.0.0.1:{port}  (Ctrl+C to stop)")
    server = HTTPServer(("127.0.0.1", port), Handler)
    server.timeout = 5
    Handler.timeout = 5  # a client that promises bytes and never sends them is dropped after 5 s
    server.serve_forever()


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "demo"
    if cmd == "serve":
        serve(int(sys.argv[2]) if len(sys.argv) > 2 else 8000)
    else:
        demo()
