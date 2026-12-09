#!/usr/bin/env python3
"""Bring Diogo's Goodreads shelves into the Books section (writes books.js).

Run it from the site folder (and, once online, every day on a schedule):

    python3 tools/update_books.py

Goodreads asks visitors to sign in before showing a shelf page, but its own
public "grid widget" (the one people embed on blogs) still lists any shelf.
That gives title, cover and link; the author comes from each book's public
page, fetched once and remembered in books.js, so later runs are quick.
A library export CSV can still be passed as an argument to fill in ratings.
"""
import csv, html, json, re, sys, time, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

USER = "15679137"
PROFILE = f"https://www.goodreads.com/user/show/{USER}-diogo-moreira"
# site tab  ->  Goodreads shelf
SHELVES = {"reading": "currently-reading", "read": "read", "favorites": "favorites"}
OUT = Path(__file__).resolve().parent.parent / "books.js"
UA = {"User-Agent": "Mozilla/5.0 (personal site book sync)"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except (urllib.error.URLError, TimeoutError, ConnectionError):
        return 0, ""


def big_cover(url):
    # Goodreads thumbnails end in ._SX98_.jpg / ._SY75_.jpg — ask for a larger one
    return re.sub(r"\._S[XY]\d+_\.", "._SY475_.", url or "")


def from_rss(shelf):
    """Shelf feed — returns None when Goodreads won't serve it."""
    books, page = [], 1
    while True:
        code, text = get(f"https://www.goodreads.com/review/list_rss/{USER}?shelf={shelf}&page={page}")
        if code != 200 or "<rss" not in text:
            return None if page == 1 else books
        items = ET.fromstring(text).findall("./channel/item")
        if not items:
            return books
        for it in items:
            f = lambda k: (it.findtext(k) or "").strip()
            rating = int(f("user_rating") or 0)
            books.append({
                "title": html.unescape(f("title")), "author": html.unescape(f("author_name")),
                "cover": big_cover(f("book_large_image_url") or f("book_image_url")),
                "url": f"https://www.goodreads.com/book/show/{f('book_id')}",
                "rating": rating or None, "read_at": f("user_read_at"),
            })
        page += 1
        time.sleep(1)


def from_widget(shelf):
    """Goodreads' embeddable shelf widget — public, no sign-in needed."""
    sort = "date_read" if shelf == "read" else "date_added"
    code, js = get(f"https://www.goodreads.com/review/grid_widget/{USER}?cover_size=medium&num_books=500"
                   f"&order=d&shelf={shelf}&sort={sort}&widget_id=site")
    if code != 200 or "gr_grid_book_container" not in js:
        return None
    js = js.replace('\\"', '"').replace("\\/", "/")
    books = []
    for title, img in re.findall(r'<a title="([^"]*)"[^>]*><img alt="[^"]*"[^>]*src="([^"]+)"', js):
        book_id = re.search(r"/(\d+)\.", img)
        books.append({
            "title": html.unescape(title),
            "author": "",
            "cover": big_cover(img) if "nophoto" not in img else "",
            "url": f"https://www.goodreads.com/book/show/{book_id.group(1)}" if book_id else PROFILE,
        })
    return books


def author_of(url):
    # Goodreads sometimes answers "202, come back later" with an empty page: wait and retry
    for wait in (0, 4, 10, 20):
        time.sleep(wait)
        code, page = get(url)
        m = re.search(r'ContributorLink__name" data-testid="name">([^<]+)<', page) if code == 200 else None
        if m:
            return html.unescape(m.group(1)).strip()
    return ""


def from_profile():
    code, s = get(PROFILE)
    if code != 200:
        return {}, []
    counts = {k: int(v) for k, v in re.findall(r"(?:shelf|tag)=([a-z0-9-]+)\"[^>]*>\s*[a-z0-9-]+&lrm;\s*\((\d+)\)", s)}
    reading = []
    block = s[s.find('id="currentlyReadingReviews"'):]
    block = block[:block.find('class="bigBoxBottom"')] if 'class="bigBoxBottom"' in block else block[:40000]
    for m in re.finditer(r'<a title="([^"]+)" href="(/book/show/[^"]+)"><img[^>]*src="([^"]+)"', block):
        author = re.search(r'class="authorName"[^>]*>([^<]+)<', block[m.end():m.end() + 3000])
        reading.append({
            "title": html.unescape(m.group(1)), "author": html.unescape(author.group(1)) if author else "",
            "cover": big_cover(m.group(3)), "url": "https://www.goodreads.com" + m.group(2),
        })
    return counts, reading


def from_export(path):
    """Goodreads library export (CSV) → {shelf name: [books]}."""
    shelves = {}
    with open(path, newline="", encoding="utf-8-sig") as fh:
        for row in csv.DictReader(fh):
            isbn = re.sub(r"[^0-9X]", "", row.get("ISBN13") or row.get("ISBN") or "")
            rating = int(row.get("My Rating") or 0)
            book = {
                "title": row["Title"].strip(), "author": row.get("Author", "").strip(),
                "cover": f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg" if isbn else "",
                "url": f"https://www.goodreads.com/book/show/{row['Book Id']}",
                "rating": rating or None, "read_at": (row.get("Date Read") or "").replace("/", "-"),
            }
            names = {row.get("Exclusive Shelf", "").strip()}
            names |= {t.strip() for t in (row.get("Bookshelves") or "").split(",") if t.strip()}
            for n in names:
                shelves.setdefault(n, []).append(book)
    return shelves


def load_old():
    try:
        return json.loads(OUT.read_text().split("window.GOODREADS = ", 1)[1].rstrip().rstrip(";"))
    except (OSError, IndexError, ValueError):
        return {}


def main():
    old = load_old()
    counts, profile_reading = from_profile()
    export = from_export(sys.argv[1]) if len(sys.argv) > 1 else {}
    data = {"profile": PROFILE, "updated": time.strftime("%Y-%m-%d"), "counts": {}}
    for key, shelf in SHELVES.items():
        books = export.get(shelf)
        if books is None:
            books = from_widget(shelf)
        if books is None:
            books = from_rss(shelf)
        if books is None and key == "reading":
            books = profile_reading
        # the profile always has the live "currently reading" list, with real covers
        if key == "reading" and profile_reading:
            books = profile_reading
        # if Goodreads didn't answer this time, keep what we had rather than empty the shelf
        data[key] = books or old.get(key, [])
        data["counts"][key] = counts.get(shelf) or old.get("counts", {}).get(key) or len(data[key])
    if export:
        data["read"].sort(key=lambda b: b.get("read_at") or "", reverse=True)
    # authors: reuse what earlier runs found, look up only new books
    known = {b["url"]: b["author"] for k in SHELVES for b in old.get(k, []) if b.get("author")}
    for k in SHELVES:
        for b in data[k]:
            if not b.get("author") and "/book/show/" in b["url"]:
                if b["url"] not in known:
                    known[b["url"]] = author_of(b["url"])
                    time.sleep(1.5)
                b["author"] = known[b["url"]]
    OUT.write_text("/* made by tools/update_books.py — don't edit by hand */\nwindow.GOODREADS = "
                   + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    print("books.js — " + ", ".join(f"{k}: {len(data[k])} of {data['counts'][k]}" for k in SHELVES))


if __name__ == "__main__":
    sys.exit(main())
