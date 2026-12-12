"""한국 도시별 연간 프리쿨링(수측 외기냉수냉방) 가능 시간 집계.

실행: python3 -I free_cooling_hours.py   (fetch_open_meteo.py를 먼저 실행)
입력: data/raw/*.json (Open-Meteo 시간별 자료, 2021~2025)
출력: data/free_cooling_hours.csv, data/free_cooling_hours.md, data/free_cooling_monthly_ulsan_7c.csv

판정 규칙 (모두 가정값이며 아래 상수로 바꿀 수 있다)
- 습식(냉각탑 + 판형 열교환기): 냉각탑이 만드는 물 = 외기 습구온도 + 냉각탑 접근온도(4 K),
  열교환기를 지나며 + 2 K → 외기 습구 + 6 K가 '프리쿨링으로 만들 수 있는 물 온도'.
- 건식(드라이쿨러): 외기 건구 + 5 K (국내 논문 [S7]의 '외기 2 °C 미만이면 7 °C 냉수를 드라이쿨러만으로' 조건과 같은 값).
- 완전 프리쿨링: 만들 수 있는 물 온도 ≤ 냉수 공급 설정온도 → 압축기 정지 가능.
- 부분 프리쿨링: 공급 설정온도 < 만들 수 있는 물 온도 < 환수 온도 → 환수를 미리 식혀 압축기 부하를 덜어 줌.
- 그 외: 기계식만.
"""
import csv
import glob
import json
import os
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")

WET_APPROACH = 4.0 + 2.0  # 냉각탑 접근 4 K + 판형 열교환기 접근 2 K
DRY_APPROACH = 5.0        # 드라이쿨러(열교환기 포함) 접근 5 K

# (이름, 공급 °C, 환수 °C)
SCENARIOS = [
    ("CHW 7/12 (전통 냉수)", 7.0, 12.0),
    ("CHW 12/18 (상향 냉수)", 12.0, 18.0),
    ("CHW 18/24 (고온 냉수)", 18.0, 24.0),
    ("W32 32/42 (수랭 DLC)", 32.0, 42.0),
]

CITY_KO = {
    "seoul": "서울", "busan": "부산", "daejeon": "대전", "daegu": "대구",
    "ulsan": "울산", "chuncheon": "춘천(강원 내륙)", "gangneung": "강릉(강원 영동)",
}
ORDER = ["seoul", "busan", "daejeon", "daegu", "ulsan", "chuncheon", "gangneung"]


def classify(source_temp, approach, sup, ret):
    made = source_temp + approach
    if made <= sup:
        return "full"
    if made < ret:
        return "partial"
    return "none"


def main():
    rows = []
    md = []
    monthly_ulsan = defaultdict(lambda: defaultdict(int))
    missing_total = 0
    for path in sorted(glob.glob(os.path.join(RAW, "*.json"))):
        name = os.path.basename(path).split("_")[0]
        with open(path) as f:
            d = json.load(f)
        h = d["hourly"]
        # counts[(scenario, mode, kind)][year] = hours
        counts = defaultdict(lambda: defaultdict(int))
        hours_per_year = defaultdict(int)
        for t, tdb, twb in zip(h["time"], h["temperature_2m"], h["wet_bulb_temperature_2m"]):
            if tdb is None or twb is None:
                missing_total += 1
                continue
            year = int(t[:4])
            month = int(t[5:7])
            hours_per_year[year] += 1
            for sname, sup, ret in SCENARIOS:
                w = classify(twb, WET_APPROACH, sup, ret)
                dr = classify(tdb, DRY_APPROACH, sup, ret)
                counts[(sname, "wet", w)][year] += 1
                counts[(sname, "dry", dr)][year] += 1
                if name == "ulsan" and sup == 7.0:
                    monthly_ulsan[month]["dry_" + dr] += 1
        years = sorted(hours_per_year)
        for sname, sup, ret in SCENARIOS:
            for mode in ("wet", "dry"):
                for kind in ("full", "partial"):
                    vals = [counts[(sname, mode, kind)][y] for y in years]
                    rows.append({
                        "city": name, "scenario": sname, "mode": mode, "kind": kind,
                        "mean_hours": round(sum(vals) / len(vals)),
                        "min_hours": min(vals), "max_hours": max(vals),
                        "per_year": " ".join(f"{y}:{v}" for y, v in zip(years, vals)),
                        "hours_in_year_mean": round(sum(hours_per_year.values()) / len(years)),
                        "grid_elevation_m": d.get("elevation"),
                    })

    with open(os.path.join(HERE, "free_cooling_hours.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    def get(city, sname, mode, kind):
        for r in rows:
            if (r["city"], r["scenario"], r["mode"], r["kind"]) == (city, sname, mode, kind):
                return r
        raise KeyError

    for mode, title in (("wet", "습식(냉각탑+열교환기, 외기 습구+6 K)"), ("dry", "건식(드라이쿨러, 외기 건구+5 K)")):
        md.append(f"### {title}: 연평균 시간 (2021~2025, 괄호는 5년 중 최소~최대)\n")
        md.append("| 도시 | " + " | ".join(s[0] for s in SCENARIOS) + " |")
        md.append("|---|" + "---|" * len(SCENARIOS))
        for c in ORDER:
            cells = []
            for sname, _, _ in SCENARIOS:
                fu = get(c, sname, mode, "full")
                pa = get(c, sname, mode, "partial")
                cells.append(f"완전 {fu['mean_hours']:,} ({fu['min_hours']:,}~{fu['max_hours']:,}) / 부분 {pa['mean_hours']:,}")
            md.append(f"| {CITY_KO[c]} | " + " | ".join(cells) + " |")
        md.append("")

    with open(os.path.join(HERE, "free_cooling_hours.md"), "w") as f:
        f.write("\n".join(md) + "\n")

    with open(os.path.join(HERE, "free_cooling_monthly_ulsan_7c.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["month", "dry_full_hours_5yr_total", "dry_partial_hours_5yr_total", "dry_none_hours_5yr_total"])
        for m in range(1, 13):
            w.writerow([m, monthly_ulsan[m]["dry_full"], monthly_ulsan[m]["dry_partial"], monthly_ulsan[m]["dry_none"]])

    print("\n".join(md))
    print("결측 시간 수:", missing_total)


if __name__ == "__main__":
    main()
