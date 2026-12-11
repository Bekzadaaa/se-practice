"""Part 3 of 3: USER-FACING OUTPUT. Turns a Result into text for the terminal or HTML for the page.
Everything the user typed is escaped before it reaches HTML."""
from html import escape


def as_text(result):
    left = "-" if result.seats_left is None else result.seats_left
    return f"{result.status:<17} | {result.message} | seats left: {left}"


def page(events_table, result=None, form=None):
    form = form or {}
    rows = "".join(
        f"<tr><td>{escape(code)}</td><td>{escape(e['title'])}</td><td>{escape(e['status'])}</td>"
        f"<td>{e['capacity'] - e['taken']}</td></tr>"
        for code, e in events_table.items()
    )
    card = ""
    if result is not None:
        ok = result.status == "confirmed"
        left = "" if result.seats_left is None else f"<p>Seats left: <b>{result.seats_left}</b></p>"
        card = (f'<section class="card {"ok" if ok else "no"}"><h2>{"Confirmed" if ok else "Not reserved"}</h2>'
                f"<p>status: <code>{escape(result.status)}</code></p><p>{escape(result.message)}</p>{left}</section>")
    val = lambda k: escape(str(form.get(k, "")), quote=True)
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>ClubSeats</title>
<style>body{{font:16px system-ui,sans-serif;max-width:760px;margin:24px auto;color:#1f2933;background:#f5f7fa}}
form,section,table{{background:#fff;border-radius:10px;padding:16px;margin:12px 0;box-shadow:0 1px 3px #0002}}
label{{display:block;margin:8px 0 2px;font-weight:600}}input{{font:inherit;padding:6px;width:220px}}
button{{margin-top:12px;font:inherit;padding:8px 16px;background:#1d4ed8;color:#fff;border:0;border-radius:6px}}
.ok{{border-left:6px solid #15803d}}.no{{border-left:6px solid #b91c1c}}table{{border-collapse:collapse;width:100%}}
td,th{{padding:6px 10px;border-bottom:1px solid #e4e7eb;text-align:left}}</style></head><body>
<h1>ClubSeats</h1><p>Reserve 1 to 4 seats for a club event. Fictional sample data only.</p>
<table><tr><th>Event</th><th>Title</th><th>Status</th><th>Seats left</th></tr>{rows}</table>
<form method="post" action="/reserve"><label for="rid">Request ID</label><input id="rid" name="request_id" value="{val('request_id')}">
<label for="ev">Event code</label><input id="ev" name="event_code" value="{val('event_code')}">
<label for="seats">Seats (1-4)</label><input id="seats" name="seats" value="{val('seats')}">
<br><button type="submit">Reserve</button></form>{card}</body></html>"""
