#!/usr/bin/env python3
"""Write sitemap.xml from the .html pages in the repo root.

Each lastmod is the day (Eastern Time) of the last commit that touched the
page, so this needs full git history. A page with a robots noindex tag is
left out.
"""
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://bawthub.com/"
NOINDEX = re.compile(r"<meta\b(?=[^>]*\bname=[\"']?robots\b)[^>]*\bnoindex\b", re.I)


def last_change(page):
    return subprocess.run(
        ["git", "log", "-1", "--date=format-local:%Y-%m-%d", "--format=%cd", "--", page],
        cwd=ROOT,
        env={**os.environ, "TZ": "America/New_York"},
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()


def main():
    entries = []
    # The homepage first, then the rest by name.
    for page in sorted(ROOT.glob("*.html"), key=lambda p: (p.stem != "index", p.stem)):
        if NOINDEX.search(page.read_text(encoding="utf-8")):
            continue
        date = last_change(page.name)
        if not date:
            sys.exit(f"{page.name} has no commit yet; commit it first")
        path = "" if page.stem == "index" else page.stem
        entries.append(f"  <url><loc>{SITE}{path}</loc><lastmod>{date}</lastmod></url>\n")
    (ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(entries)
        + "</urlset>\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
