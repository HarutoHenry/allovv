"""Daily work allocation and local, append-only handoff for Allovv."""
import json
import os
import sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from tempfile import NamedTemporaryFile

ROOT = Path(__file__).resolve().parents[4]
RUNS = ROOT / ".allovv-search" / "runs"
WEEK = (
    ("market", "latent", "metrics"),
    ("customer", "opportunities"),
    ("overseas", "competitors"),
    ("answers", "recognition", "reputation"),
    ("technical", "editor", "review"),
    ("metrics", "learning", "review"),
    ("market", "technical"),
)
ROLES = set().union(*WEEK)
TODAY = datetime.now(timezone(timedelta(hours=9))).date()


def plan(day, runs):
    """Recover missed duties once, without simulating past observations."""
    stamp = day.isoformat()
    if (runs / (stamp + ".json")).exists():
        return {"date": stamp, "done": True}
    files = sorted(p for p in runs.glob("????-??-??.json") if p.stem < stamp)
    last = json.loads(files[-1].read_text()) if files else {}
    previous = date.fromisoformat(last["date"]) if last else day - timedelta(days=1)
    weekly = last.get("pending_weekly", False)
    monthly = last.get("pending_monthly", False) or day.month != previous.month or day.year != previous.year
    backlog = list(last.get("pending", []))
    for delta in range(min((day - previous).days, 7) - 1, -1, -1):
        weekday = (day - timedelta(days=delta)).weekday()
        weekly |= weekday == 4
        if delta:
            backlog.extend(WEEK[weekday])
    assigned = list(WEEK[day.weekday()])
    if monthly:
        assigned.extend(("metrics", "learning", "review"))
    if weekly:
        assigned.extend(WEEK[4])
    assigned = list(dict.fromkeys(assigned))
    backlog = [r for r in dict.fromkeys(backlog) if r not in assigned]
    assigned.extend(backlog[:2])
    if "learning" in assigned and "review" not in assigned:
        assigned.append("review")
    return dict(date=stamp, done=False, weekly=weekly, monthly=monthly,
                roles=assigned, later=[r for r in backlog[2:] if r not in assigned],
                previous=last.get("date"))


def finish(day, runs, result):
    task = plan(day, runs)
    if task["done"]:
        raise ValueError("本日分は保存済み")
    if result["date"] != task["date"]:
        raise ValueError("起動日と記録日を照合してください")
    worked = result["checked"]
    if not isinstance(worked, list) or not set(worked) <= ROLES:
        raise ValueError("点検した担当名を確認してください")
    for key in ("finding", "evidence", "counter", "decision", "next"):
        if not isinstance(result[key], str) or not result[key].strip():
            raise ValueError(key)
    record = {k: result[k] for k in ("date", "checked", "finding", "evidence", "counter", "decision", "next")}
    for mode, required in (("weekly", WEEK[4]), ("monthly", ("metrics", "learning", "review"))):
        complete = result.get(mode) is True
        if complete and (not task[mode] or not set(required) <= set(worked)):
            raise ValueError(mode + " 担当と実施日を確認してください")
        record[mode] = complete
        record["pending_" + mode] = task[mode] and not complete
    record["pending"] = task["later"] + [r for r in task["roles"] if r not in worked]
    record["pending"] = [r for r in record["pending"] if r not in worked]
    runs.mkdir(parents=True, exist_ok=True, mode=0o700)
    dest = runs / (task["date"] + ".json")
    # Publish a fully written record only if no other run saved this date.
    with NamedTemporaryFile(dir=runs, mode="w", encoding="utf-8") as temp:
        json.dump(record, temp, ensure_ascii=False, indent=2)
        temp.flush()
        os.link(temp.name, dest)
    return str(dest)


if __name__ == "__main__":
    if sys.argv[1:] == ["plan"]:
        print(json.dumps(plan(TODAY, RUNS), ensure_ascii=False))
    elif sys.argv[1:] == ["finish"]:
        print(finish(TODAY, RUNS, json.load(sys.stdin)))
    else:
        sys.exit("cycle.py plan | finish")
