"""Update data/companies.json with fresh market values once a day.

Uses Finnhub (https://finnhub.io). Set a free API key as the FINNHUB_API_KEY secret.
Before going live, read Finnhub's terms to confirm you may display the data publicly.
Companies Finnhub cannot price (e.g. some non-US listings) keep their last known value.
"""
import json, os, sys, time, urllib.request, urllib.parse, datetime

PATH = os.path.join(os.path.dirname(__file__), "..", "data", "companies.json")
KEY = os.environ.get("FINNHUB_API_KEY", "")

def market_cap(ticker):
    url = "https://finnhub.io/api/v1/stock/profile2?" + urllib.parse.urlencode({"symbol": ticker, "token": KEY})
    with urllib.request.urlopen(url, timeout=20) as r:
        data = json.load(r)
    cap = data.get("marketCapitalization")  # in millions of USD
    return float(cap) * 1e6 if cap else None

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
        if new:
            old = c.get("cap")
            c["change"] = round((new - old) / old, 4) if old else None
            c["cap"] = new
            updated += 1
        else:
            c["change"] = None
        time.sleep(1.1)  # stay inside free rate limits
    doc["companies"].sort(key=lambda c: c.get("cap") or 0, reverse=True)
    doc["asOf"] = datetime.date.today().isoformat()
    doc["source"] = "Finnhub (updated daily)"
    json.dump(doc, open(PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("updated", updated, "of", len(doc["companies"]))

if __name__ == "__main__":
    main()
