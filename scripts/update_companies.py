"""Update data/companies.json with fresh market values once a day.

Uses Finnhub (https://finnhub.io). Set a free API key as the FINNHUB_API_KEY secret.
Before going live, read Finnhub's terms to confirm you may display the data publicly.
Companies Finnhub cannot price (e.g. some non-US listings) keep their last known value.
"""
import json, os, sys, time, urllib.request, urllib.parse, datetime

PATH = os.path.join(os.path.dirname(__file__), "..", "data", "companies.json")
KEY = os.environ.get("FINNHUB_API_KEY", "")

FX = None

def usd_rates():
    """Exchange rates per 1 USD, fetched once (free, no key)."""
    global FX
    if FX is None:
        try:
            with urllib.request.urlopen("https://open.er-api.com/v6/latest/USD", timeout=20) as r:
                FX = json.load(r).get("rates", {})
        except Exception as e:
            print("no exchange rates", e); FX = {}
    return FX

def market_cap(ticker):
    url = "https://finnhub.io/api/v1/stock/profile2?" + urllib.parse.urlencode({"symbol": ticker, "token": KEY})
    with urllib.request.urlopen(url, timeout=20) as r:
        data = json.load(r)
    cap = data.get("marketCapitalization")  # in millions of the company's reporting currency
    if not cap:
        return None
    cap = float(cap) * 1e6
    cur = (data.get("currency") or "USD").upper()
    if cur != "USD":  # e.g. TSMC reports in Taiwan dollars
        rate = usd_rates().get(cur)
        if not rate:
            print("skip", ticker, "no rate for", cur); return None
        cap = cap / rate
    return cap

def main():
    if not KEY:
        sys.exit("FINNHUB_API_KEY is not set")
    doc = json.load(open(PATH, encoding="utf-8"))
    updated = 0
    for c in doc["companies"]:
        try:
            new = market_cap(c["ticker"])
        except Exception as e:
            print("skip", c["ticker"], e); new = None
        old = c.get("cap")
        if new and old and not (old / 3 < new < old * 3):
            print("skip", c["ticker"], "implausible jump", old, "->", new); new = None
        if new:
            c["change"] = round((new - old) / old, 4) if old else None
            c["cap"] = new
            updated += 1
        else:
            c["change"] = None
        time.sleep(1.1)  # stay inside free rate limits
    doc["companies"].sort(key=lambda c: c.get("cap") or 0, reverse=True)
    doc["asOf"] = datetime.date.today().isoformat()
    doc["source"] = "Finnhub (updated each weekday)"
    json.dump(doc, open(PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("updated", updated, "of", len(doc["companies"]))

if __name__ == "__main__":
    main()
