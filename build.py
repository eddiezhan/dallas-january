"""Build team-season records from the pinned nflverse game schedule."""
import csv
import json
import sys
from collections import defaultdict
from pathlib import Path

ALIASES = {"OAK": "LV", "SD": "LAC", "STL": "LA"}
STAGES = {"WC": 1, "DIV": 2, "CON": 3, "SB": 4}


def build(rows):
    # 只收录打完超级碗的赛季，以免在进行中的赛季虚增一次失利。
    complete = {int(g["season"]) for g in rows if g["game_type"] == "SB" and g["home_score"] and g["away_score"]}
    records = defaultdict(lambda: {"w": 0, "l": 0, "t": 0, "stage": 0, "exit": None})
    for g in rows:
        year = int(g["season"])
        if year not in complete or not 2000 <= year <= 2025 or not g["home_score"] or not g["away_score"]:
            continue
        teams = [ALIASES.get(g[k], g[k]) for k in ("home_team", "away_team")]
        scores = [int(g["home_score"]), int(g["away_score"])]
        for i, team in enumerate(teams):
            rec = records[year, team]
            own, opp = scores[i], scores[1-i]
            if g["game_type"] == "REG":
                rec["w" if own > opp else "l" if own < opp else "t"] += 1
            elif g["game_type"] in STAGES:
                stage = STAGES[g["game_type"]]
                # 轮空直接晋级也算到达该轮；不把轮空虚构为一场季后赛胜利。
                rec["stage"] = max(rec["stage"], 5 if stage == 4 and own > opp else stage)
                if own < opp:
                    rec["exit"] = [g["gameday"], teams[1-i], own, opp]
    return [dict(year=y, team=t, **r) for (y,t),r in sorted(records.items()) if r["w"]+r["l"]+r["t"]]


if __name__ == "__main__":
    with Path(sys.argv[1]).open() as f:
        result = build(list(csv.DictReader(f)))
    Path(sys.argv[2]).write_text(json.dumps(result, separators=(",", ":")) + "\n")
