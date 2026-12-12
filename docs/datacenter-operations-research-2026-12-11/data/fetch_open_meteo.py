"""Open-Meteo Historical Weather API(공개·무료)에서 한국 도시별 시간별 기상 자료를 받는다.

실행: python3 -I fetch_open_meteo.py  (표준 라이브러리만 사용)
저장: data/raw/<도시>_<시작>_<끝>.json  (API 응답 원본 그대로)

변수:
- temperature_2m: 건구온도(°C), 지상 2 m
- dew_point_2m: 이슬점(°C)
- wet_bulb_temperature_2m: 습구온도(°C), Open-Meteo가 건구온도·상대습도로 계산해 제공
- relative_humidity_2m: 상대습도(%)

주의: archive-api의 기본(best_match) 자료는 ERA5 계열 재분석 자료(격자 약 9~25 km)라
기상청 관측소(ASOS) 실측과 다르다. 격자 평균이라 도심 열섬·해안 국지 기후가 흐려진다.
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")

START = "2021-01-01"
END = "2025-12-31"

# 시청·도심 좌표 (대략값). 이름은 파일명에 쓰는 로마자.
CITIES = {
    "seoul": (37.5665, 126.9780),
    "busan": (35.1796, 129.0756),
    "daejeon": (36.3504, 127.3845),
    "daegu": (35.8714, 128.6014),
    "ulsan": (35.5384, 129.3114),
    "chuncheon": (37.8813, 127.7298),
    "gangneung": (37.7519, 128.8761),
}

VARS = "temperature_2m,relative_humidity_2m,dew_point_2m,wet_bulb_temperature_2m"


def fetch(name, lat, lon):
    path = os.path.join(RAW, f"{name}_{START}_{END}.json")
    if os.path.exists(path):
        print(f"skip {name} (이미 있음)")
        return
    q = urllib.parse.urlencode({
        "latitude": lat,
        "longitude": lon,
        "start_date": START,
        "end_date": END,
        "hourly": VARS,
        "timezone": "Asia/Seoul",
    })
    url = "https://archive-api.open-meteo.com/v1/archive?" + q
    req = urllib.request.Request(url, headers={"User-Agent": "research-script/1.0"})
    with urllib.request.urlopen(req, timeout=120) as r:
        body = r.read()
    data = json.loads(body)
    if "hourly" not in data:
        sys.exit(f"{name}: 응답에 hourly 없음: {body[:300]!r}")
    data["_request_url"] = url
    with open(path, "w") as f:
        json.dump(data, f)
    print(f"ok {name}: {len(data['hourly']['time'])} 시간, 격자 고도 {data.get('elevation')} m")


def main():
    os.makedirs(RAW, exist_ok=True)
    for name, (lat, lon) in CITIES.items():
        fetch(name, lat, lon)
        time.sleep(2)  # 무료 API 예의상 간격


if __name__ == "__main__":
    main()
