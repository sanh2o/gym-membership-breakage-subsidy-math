#!/usr/bin/env python3
"""Generate web/data/study.json for gym-membership-breakage-subsidy-math."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 433,
    "slug": "gym-membership-breakage-subsidy-math",
    "title": "Gym Membership Breakage Subsidy Math",
    "question": "If every member actually showed up 3 times a week, how badly would your cheap $20/month gym collapse?",
    "parent": "FinanceAtlas",
    "section": "X",
    "section_name": "Weird money, game theory & freakonomics audits",
    "places": [
      "US",
      "GB",
      "CA",
      "IN"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "fee": 40,
  "drop_in": 12,
  "visits": [
    1,
    2,
    3,
    4,
    8,
    12,
    20
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
