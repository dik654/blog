// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/land-rights-enclosure-rent-and-urbanization. 장 그림(5장 생계와 위험)의 "공동 이용권" 칸(222,25)을 확대한다.
 * 주인공은 "기록 한 줄". 100·120·95·75 장부의 수는 글의 가정이다.
 */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-lr-art",
  "tag": "공동 이용권",
  "question": "울타리 뒤 몫은 누구에게?",
  "scenes": [
    {
      "label": "질문",
      "title": "수확이 늘었는데 몫은 줄 수 있다",
      "subtitle": "1절 · 가구 장부 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "95 → 75",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "마을 가구",
            "role": "생산 100→120",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "가치 20→0",
            "x": 2,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "house",
            "dir": "none"
          },
          {
            "from": "record",
            "to": "commons",
            "dir": "none"
          }
        ],
        "highlight": [
          "record",
          "house"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**마을 가구**의 생산이 늘어도 **95 → 75**가 될 수 있다",
      "narration": "(가정) 기록 한 줄을 따라간다. 마을 가구의 생산은 100→120으로 늘지만 공동 이용권의 가치 20→0이 되어 가구 몫은 95 → 75다.",
      "mentions": [
        "기록 한 줄",
        "마을 가구",
        "100→120",
        "공동 이용권",
        "95 → 75"
      ]
    },
    {
      "label": "네 권리",
      "title": "땅에는 권리가 겹쳐 있다",
      "subtitle": "2절 · 네 장부",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "네 장부",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "임차권",
            "role": "기간 경작",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·통행",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "owner",
            "label": "소유권",
            "role": "매각·임대",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "city",
            "label": "개발 이익",
            "role": "위치의 가치",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "commons",
            "dir": "none"
          },
          {
            "from": "owner",
            "to": "city",
            "dir": "none"
          }
        ],
        "highlight": [
          "owner",
          "city"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**소유권** 말고도 **임차권**·**공동 이용권**이 있다",
      "narration": "기록 한 줄을 네 장부로 연다. 소유권, 임차권, 공동 이용권을 나누고, 위치의 가치가 바뀌며 생기는 개발 이익도 따로 본다.",
      "mentions": [
        "네 장부",
        "소유권",
        "임차권",
        "공동 이용권",
        "개발 이익"
      ]
    },
    {
      "label": "장부",
      "title": "95였던 몫이 75가 된다",
      "subtitle": "3절 · 가구 장부 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "95 → 75",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "생산",
            "role": "100 → 120",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "commons",
            "label": "공동 이용 가치",
            "role": "20 → 0",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "owner",
            "label": "임대료",
            "role": "25 → 35",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "fence",
            "label": "울타리·배수",
            "role": "부담 10",
            "x": 2,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "commons",
            "dir": "none"
          },
          {
            "from": "house",
            "to": "owner",
            "dir": "none"
          },
          {
            "from": "commons",
            "to": "fence",
            "dir": "none"
          }
        ],
        "highlight": [
          "fence",
          "record"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "늘어난 생산 20보다 **가구 몫** 장부가 먼저 보인다",
      "narration": "(가정) 생산이 100 → 120이 되어도 임대료 25 → 35와 울타리·배수 부담 10이 빠지고 공동 이용 가치가 사라져 가구 몫은 95 → 75다.",
      "mentions": [
        "임대료",
        "울타리·배수",
        "공동 이용 가치",
        "95 → 75"
      ]
    },
    {
      "label": "시간순",
      "title": "경계가 바뀌며 선택지도 바뀐다",
      "subtitle": "4절 · 잉글랜드",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "시간순",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "commons",
            "label": "열린 경작지",
            "role": "띠 밭·방목",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "fence",
            "label": "의회 인클로저",
            "role": "17세기부터",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "rail",
            "label": "철도·공장",
            "role": "19세기",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "city",
            "label": "도시 지가",
            "role": "편익이 반영",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "fence"
          },
          {
            "from": "fence",
            "to": "rail",
            "dir": "none"
          },
          {
            "from": "rail",
            "to": "city"
          }
        ],
        "highlight": [
          "fence",
          "rail"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**열린 경작지** 다음에 **의회 인클로저**와 **철도·공장**",
      "narration": "열린 경작지에서 17세기부터 의회 인클로저가 늘었고, 19세기 철도·공장은 편익을 도시 지가에 담았다.",
      "mentions": [
        "열린 경작지",
        "17세기부터",
        "의회 인클로저",
        "철도·공장",
        "도시 지가"
      ]
    },
    {
      "label": "효율",
      "title": "효율과 함께 셀 것이 있다",
      "subtitle": "5절 · 잃는 것",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "함께 센다",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "임금 노동",
            "role": "또는 이주",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "commons",
            "label": "사라진 권리",
            "role": "공동 이용",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "fence",
            "label": "밭 모으기",
            "role": "윤작·배수",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "cost",
            "label": "새 비용",
            "role": "집·교통·돌봄",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "fence",
            "to": "cost",
            "dir": "none"
          },
          {
            "from": "commons",
            "to": "house"
          }
        ],
        "highlight": [
          "house",
          "cost"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**밭 모으기**의 이득과 **새 비용**은 따로 적는다",
      "narration": "밭 모으기로 윤작·배수가 쉬워져도 사라진 권리를 가진 사람은 임금 노동이나 이주, 새 비용을 떠안을 수 있다.",
      "mentions": [
        "밭 모으기",
        "사라진 권리",
        "임금 노동",
        "이주",
        "새 비용"
      ]
    },
    {
      "label": "이름",
      "title": "움직인 권리와 가격에 이름",
      "subtitle": "6절 · 세 도구",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "세 이름",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "정해진 사용",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "fence",
            "label": "법정 인클로저",
            "role": "측량·재배분",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "city",
            "label": "위치 지대화",
            "role": "접근의 가격",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "rent",
            "label": "차액지대",
            "role": "땅 차이의 몫",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "fence"
          },
          {
            "from": "rent",
            "to": "city",
            "dir": "none"
          }
        ],
        "highlight": [
          "city",
          "rent"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**위치 지대화**는 **차액지대** 생각의 연장이다",
      "narration": "공동 이용권, 법정 인클로저, 위치 지대화를 구분한다. 리카도의 차액지대 생각을 비옥도 대신 교통과 시장 접근에 적용한 것이다.",
      "mentions": [
        "공동 이용권",
        "법정 인클로저",
        "위치 지대화",
        "차액지대"
      ]
    },
    {
      "label": "경로",
      "title": "장부가 노동시장과 도시로 간다",
      "subtitle": "7절 · 중간 고리",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "경로 추적",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fence",
            "label": "공동 이용 축소",
            "role": "구획 확대",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "house",
            "label": "현금 벌이",
            "role": "계절 노동",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "city",
            "label": "도시 이주",
            "role": "주택 수요",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "owner",
            "label": "임대료 상승",
            "role": "소유자 자산",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "fence",
            "to": "house"
          },
          {
            "from": "house",
            "to": "city"
          },
          {
            "from": "city",
            "to": "owner"
          }
        ],
        "highlight": [
          "city",
          "owner"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**도시 이주**가 늘면 **임대료 상승**이 따를 수 있다",
      "narration": "공동 이용 축소 뒤 현금 벌이가 필요한 사람이 늘면 도시 이주도 달라지고, 좋은 자리에선 임대료 상승이 올 수 있다.",
      "mentions": [
        "공동 이용 축소",
        "현금 벌이",
        "도시 이주",
        "임대료 상승"
      ]
    },
    {
      "label": "의회 기록",
      "title": "의회 기록이 남긴 범위",
      "subtitle": "8절 · 1604~1914년",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "의회 자료",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fence",
            "label": "법률",
            "role": "5,200건 초과",
            "x": 2,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "area",
            "label": "면적",
            "role": "약 680만 에이커",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "yield",
            "label": "생산성 향상",
            "role": "의심 적음",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "move",
            "label": "이주 원인",
            "role": "견해가 갈림",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "fence",
            "to": "area",
            "dir": "none"
          },
          {
            "from": "yield",
            "to": "move",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "area",
          "move"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**생산성 향상**에서 **이주 원인**을 바로 정하지 않는다",
      "narration": "의회 자료는 법률 5,200건 초과와 약 680만 에이커를 정리한다. 생산성 향상에는 의심이 적지만 이주 원인은 견해가 갈린다.",
      "mentions": [
        "5,200건 초과",
        "680만 에이커",
        "생산성 향상",
        "이주 원인"
      ]
    },
    {
      "label": "비교",
      "title": "같은 질문, 다른 시대와 법",
      "subtitle": "9절 · LSE 과정",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "같은 질문",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "city",
            "label": "LSE 과정",
            "role": "네 비교축",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fence",
            "label": "인클로저",
            "role": "농촌 경계",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "redev",
            "label": "도시 재개발",
            "role": "다른 법",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "fence",
            "to": "redev",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "city",
          "redev"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**인클로저**와 **도시 재개발**은 같은 사건이 아니다",
      "narration": "LSE 과정은 네 비교축으로 위치를 묻는다. 인클로저와 도시 재개발은 법이 다르지만 늘어난 몫과 손실을 나눠 적는 질문은 같다.",
      "mentions": [
        "LSE 과정",
        "네 비교축",
        "인클로저",
        "도시 재개발"
      ]
    },
    {
      "label": "한계",
      "title": "모든 나라의 모형이 아니다",
      "subtitle": "10절 · 남는 차이",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "범위를 남김",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fence",
            "label": "잉글랜드",
            "role": "의회 법률",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "other",
            "label": "다른 토지 변화",
            "role": "식민 조사 등",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "unpriced",
            "label": "거래 밖 가치",
            "role": "돌봄·관계",
            "x": 2,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "fence",
            "to": "other",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "other",
          "unpriced"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "공동 이용권"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**다른 토지 변화**와 **거래 밖 가치**는 따로 본다",
      "narration": "잉글랜드 절차는 다른 토지 변화와 같지 않다. 돌봄과 관계 같은 거래 밖 가치도 조사해야 분배를 판단한다.",
      "mentions": [
        "잉글랜드",
        "다른 토지 변화",
        "거래 밖 가치"
      ]
    }
  ]
};
