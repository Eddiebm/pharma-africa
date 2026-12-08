"""
Kenya PCPB — Pest Control Products Board
Register: https://pcpb.or.ke
Strategy: Parse inline HTML DataTables from 3 category pages.
           No AJAX — all rows are rendered server-side in <tr> tags.
Pages:
  cropproductsviewform.html      — ~965 crop pesticides
  technicalproductsviewform.html — ~70  technical grade materials
  temporaryproductsviewform.html — ~10  temporary registrations
Columns: SNo | Product Name | Reg No | A.I | Registrant | Agent | Uses | Label
product_type: agri
Schedule: weekly (Sundays)
"""

import sys
import os
import time
from html.parser import HTMLParser
from typing import Optional

import httpx

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from base import BaseRegulatoryScraper, RegistrationRecord
from normalize import clean, normalize_status

BASE = "https://pcpb.or.ke"
PAGES = [
    f"{BASE}/cropproductsviewform.html",
    f"{BASE}/technicalproductsviewform.html",
    f"{BASE}/temporaryproductsviewform.html",
]
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": BASE,
}


class _TableParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows: list[list[str]] = []
        self._cur: list[str] = []
        self._cell: str = ""
        self._in_cell: bool = False
        self._depth: int = 0

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self._cur = []
        elif tag in ("td", "th"):
            self._in_cell = True
            self._cell = ""
            self._depth = 1
        elif self._in_cell:
            self._depth += 1

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self._in_cell:
            self._depth -= 1
            if self._depth <= 0:
                self._in_cell = False
                self._cur.append(self._cell.strip())
        elif tag == "tr":
            if len(self._cur) >= 3:
                self.rows.append(self._cur[:])

    def handle_data(self, data):
        if self._in_cell:
            self._cell += data

    def handle_entityref(self, name):
        if self._in_cell:
            entities = {"amp": "&", "lt": "<", "gt": ">", "nbsp": " ", "quot": '"'}
            self._cell += entities.get(name, "")

    def handle_charref(self, name):
        if self._in_cell:
            try:
                ch = chr(int(name[1:], 16) if name.startswith("x") else int(name))
                self._cell += ch
            except (ValueError, OverflowError):
                pass


class PCPBKenyaScraper(BaseRegulatoryScraper):
    body_code = "PCPB"
    country_code = "KE"
    source_url = BASE

    def fetch(self) -> list[RegistrationRecord]:
        records: list[RegistrationRecord] = []
        seen: set[str] = set()

        with httpx.Client(timeout=30, follow_redirects=True, headers=HEADERS) as client:
            for url in PAGES:
                try:
                    resp = client.get(url)
                    resp.raise_for_status()
                except Exception as e:
                    self.warn(f"Failed {url}: {e}")
                    continue

                parser = _TableParser()
                parser.feed(resp.text)

                header_skipped = False
                for row in parser.rows:
                    # skip header row
                    if not header_skipped:
                        first = row[0].lower()
                        if any(h in first for h in ("sno", "s/no", "no.", "product", "#")):
                            header_skipped = True
                            continue
                        header_skipped = True  # skip first row regardless

                    r = self._normalize(row, url)
                    if r and r.registration_no and r.registration_no not in seen:
                        seen.add(r.registration_no)
                        records.append(r)

                self.log(f"{url.split('/')[-1]}: {len(parser.rows)} rows")
                time.sleep(1)

        self.log(f"Total PCPB records: {len(records)}")
        return records

    def _normalize(self, row: list[str], source_url: str) -> Optional[RegistrationRecord]:
        # Columns: SNo | Product Name | Reg No | A.I | Registrant | Agent | Uses | Label
        if len(row) < 4:
            return None

        brand   = clean(row[1]) if len(row) > 1 else None
        reg_no  = clean(row[2]) if len(row) > 2 else None
        inn     = clean(row[3]) if len(row) > 3 else None
        holder  = clean(row[4]) if len(row) > 4 else None
        agent   = clean(row[5]) if len(row) > 5 else None
        uses    = clean(row[6]) if len(row) > 6 else None

        if not brand and not reg_no:
            return None

        # derive dosage form from uses field (herbicide/fungicide/insecticide etc.)
        dosage_forms: list[str] = []
        if uses:
            for term in ("Herbicide", "Fungicide", "Insecticide", "Acaricide",
                         "Nematicide", "Rodenticide", "Molluscicide", "Bactericide"):
                if term.lower() in uses.lower():
                    dosage_forms.append(term)

        return RegistrationRecord(
            inn=inn or "",
            brand_name=brand,
            country_code=self.country_code,
            registration_no=reg_no,
            holder=holder,
            local_agent=agent,
            status="active",
            expiry_date=None,
            dosage_forms=dosage_forms,
            source_url=source_url,
            source_type="scrape",
            product_type="agri",
            raw={"product_name": brand, "reg_no": reg_no, "ai": inn,
                 "registrant": holder, "agent": agent, "uses": uses},
        )
