import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case 절은 기존 HouseholdShareSplitViz가 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-lr-over",
  "tag": "1절 흐름",
  "question": "늘면 모두 이득일까?",
  "scenes": [
    {
      "label": "전",
      "title": "빌린 밭과 공동지",
      "subtitle": "변경 전 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "field",
            "label": "빌린 밭",
            "role": "생산 100",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "commons",
            "label": "공동 목초지",
            "role": "가치 20",
            "x": 2,
            "y": 76,
            "tone": "store"
          }
        ],
        "edges": [],
        "highlight": [
          "field",
          "commons"
        ]
      },
      "takeaway": "**빌린 밭**과 **공동 목초지**가 생활을 받친다",
      "narration": "빌린 밭에서 100을 생산하고, 공동 목초지에서 땔감과 방목 가치 20을 얻는다.",
      "mentions": [
        "빌린 밭",
        "공동 목초지"
      ]
    },
    {
      "label": "95",
      "title": "임대료를 빼고 더한다",
      "subtitle": "가구의 몫",
      "diagram": {
        "nodes": [
          {
            "id": "field",
            "label": "빌린 밭",
            "role": "생산 100",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "commons",
            "label": "공동 목초지",
            "role": "가치 20",
            "x": 2,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "rent",
            "label": "임대료",
            "role": "25",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "share",
            "label": "가구 몫",
            "role": "95",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "field",
            "to": "rent"
          },
          {
            "from": "commons",
            "to": "share"
          }
        ],
        "highlight": [
          "share"
        ]
      },
      "takeaway": "**가구 몫**은 100−25+20=**95**",
      "narration": "임대료 25를 내고 공동 가치를 더하면 가구 몫은 95다.",
      "mentions": [
        "임대료",
        "가구 몫",
        "95"
      ]
    },
    {
      "label": "75",
      "title": "울타리 뒤의 가구 몫",
      "subtitle": "변경 뒤 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "field",
            "label": "합친 밭",
            "role": "생산 120",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "commons",
            "label": "공동 목초지",
            "role": "이용권 없음",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "rent",
            "label": "임대료",
            "role": "35",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "share",
            "label": "가구 몫",
            "role": "75",
            "x": 158,
            "y": 76,
            "tone": "accent"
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
            "from": "field",
            "to": "rent"
          },
          {
            "from": "commons",
            "to": "share",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "fence",
          "share"
        ]
      },
      "takeaway": "생산은 늘고 **가구 몫**은 **75**가 된다",
      "narration": "합친 밭의 생산 120에서 임대료 35와 울타리·배수 부담 10을 빼고 공동 이용이 사라지면 75다.",
      "mentions": [
        "합친 밭",
        "임대료",
        "울타리·배수",
        "75"
      ]
    }
  ]
};

export const RIGHTS_SPEC: ShortExplainerSpec = {
  id: "hi-lr-box",
  "tag": "2절 흐름",
  "question": "땅을 가졌다는 뜻은?",
  "scenes": [
    {
      "label": "소유",
      "title": "소유자가 정하는 것",
      "subtitle": "토지 소유권",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "한 필지",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "own",
            "label": "소유권",
            "role": "매각·담보·임대",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [],
        "highlight": [
          "own"
        ]
      },
      "takeaway": "**소유권**은 매각·담보·임대를 정한다",
      "narration": "토지 소유자의 소유권은 매각·담보·임대를 정할 수 있다.",
      "mentions": [
        "소유권"
      ]
    },
    {
      "label": "임차",
      "title": "정해진 기간의 사용",
      "subtitle": "임차권",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "한 필지",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "own",
            "label": "소유권",
            "role": "매각·담보·임대",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "lease",
            "label": "임차권",
            "role": "기간 경작·영업",
            "x": 158,
            "y": 2,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "own",
            "to": "land"
          },
          {
            "from": "own",
            "to": "lease"
          }
        ],
        "highlight": [
          "lease"
        ]
      },
      "takeaway": "**임차권**은 정해진 기간에 쓰는 권리다",
      "narration": "임차인은 임차권으로 정해진 기간에 경작하거나 영업한다.",
      "mentions": [
        "임차권"
      ]
    },
    {
      "label": "공동",
      "title": "소유하지 않아도 갖는 권리",
      "subtitle": "마을 주민",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "한 필지",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "own",
            "label": "소유권",
            "role": "매각·담보·임대",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "lease",
            "label": "임차권",
            "role": "기간 경작·영업",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·채취·통행",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "land"
          }
        ],
        "highlight": [
          "commons"
        ]
      },
      "takeaway": "**공동 이용권**은 소유 없이도 있다",
      "narration": "마을 주민은 소유하지 않아도 방목·채취·통행의 공동 이용권을 가질 수 있다.",
      "mentions": [
        "공동 이용권"
      ]
    },
    {
      "label": "개발",
      "title": "위치의 가치가 바뀐다",
      "subtitle": "도로·철도·상점",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "한 필지",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "own",
            "label": "소유권",
            "role": "매각·담보·임대",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "lease",
            "label": "임차권",
            "role": "비용이 오름",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·채취·통행",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "dev",
            "label": "개발 이익",
            "role": "지가·임대료로",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "land"
          },
          {
            "from": "commons",
            "to": "dev",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "dev",
          "lease"
        ]
      },
      "takeaway": "**개발 이익**의 일부는 소유자에게 간다",
      "narration": "새 가치가 지가와 임대료에 들어가면 개발 이익 일부가 소유자에게 가고, 임차권을 가진 세입자는 비용이 오른다.",
      "mentions": [
        "개발 이익",
        "임차권"
      ]
    }
  ]
};

export const TIMELINE_SPEC: ShortExplainerSpec = {
  id: "hi-lr-pic",
  "tag": "4절 흐름",
  "question": "언제 무엇이 바뀌었나?",
  "scenes": [
    {
      "label": "열린 밭",
      "title": "겹쳐 쓰던 땅",
      "subtitle": "중세·근세 잉글랜드",
      "diagram": {
        "nodes": [
          {
            "id": "open",
            "label": "열린 경작지",
            "role": "띠 모양 밭",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "use",
            "label": "공동 사용",
            "role": "방목·채취",
            "x": 158,
            "y": 150,
            "tone": "store"
          }
        ],
        "edges": [],
        "highlight": [
          "open",
          "use"
        ]
      },
      "takeaway": "**열린 경작지**에는 **공동 사용**이 겹쳤다",
      "narration": "중세·근세 잉글랜드의 열린 경작지에는 띠 모양 밭과 공동 사용이 겹쳤다.",
      "mentions": [
        "열린 경작지",
        "공동 사용"
      ]
    },
    {
      "label": "의회",
      "title": "의회 법률의 인클로저",
      "subtitle": "17세기부터",
      "diagram": {
        "nodes": [
          {
            "id": "open",
            "label": "열린 경작지",
            "role": "띠 모양 밭",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "use",
            "label": "공동 사용",
            "role": "방목·채취",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "deal",
            "label": "합의 정리",
            "role": "경계 정리",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "act",
            "label": "의회 인클로저",
            "role": "18C 중엽 확산",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "open",
            "to": "act"
          },
          {
            "from": "deal",
            "to": "use",
            "dir": "none"
          }
        ],
        "highlight": [
          "act"
        ]
      },
      "takeaway": "**의회 인클로저**는 18세기 중엽 이후 널리 쓰였다",
      "narration": "합의 정리도 있었고, 17세기부터 늘어난 의회 인클로저는 18C 중엽 확산을 맞아 널리 쓰였다.",
      "mentions": [
        "합의 정리",
        "의회 인클로저",
        "18C 중엽"
      ]
    },
    {
      "label": "19세기",
      "title": "도시와 시장에 연결",
      "subtitle": "철도·공장",
      "diagram": {
        "nodes": [
          {
            "id": "open",
            "label": "열린 경작지",
            "role": "띠 모양 밭",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "use",
            "label": "공동 사용",
            "role": "방목·채취",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "deal",
            "label": "합의 정리",
            "role": "경계 정리",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "act",
            "label": "의회 인클로저",
            "role": "18C 중엽 확산",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "rail",
            "label": "철도·공장",
            "role": "상하수도·도로",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "open",
            "to": "act"
          },
          {
            "from": "act",
            "to": "rail"
          }
        ],
        "highlight": [
          "rail"
        ]
      },
      "takeaway": "**철도·공장**이 토지를 일자리에 이었다",
      "narration": "19세기의 철도·공장과 상하수도·도로는 토지를 도시의 일자리와 시장에 연결했다.",
      "mentions": [
        "철도·공장",
        "상하수도·도로"
      ]
    },
    {
      "label": "지가",
      "title": "편익이 값에 들어간다",
      "subtitle": "규칙도 함께",
      "diagram": {
        "nodes": [
          {
            "id": "open",
            "label": "열린 경작지",
            "role": "띠 모양 밭",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "act",
            "label": "의회 인클로저",
            "role": "18C 중엽 확산",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "rail",
            "label": "철도·공장",
            "role": "통근 단축",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "price",
            "label": "건물 수익",
            "role": "지가 상승",
            "x": 2,
            "y": 224,
            "tone": "accent"
          },
          {
            "id": "rule",
            "label": "구획·용도·세금",
            "role": "개발 여부",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "open",
            "to": "act"
          },
          {
            "from": "act",
            "to": "rail"
          },
          {
            "from": "rail",
            "to": "price"
          }
        ],
        "highlight": [
          "price",
          "rule"
        ]
      },
      "takeaway": "편익은 **건물 수익**과 **지가 상승**이 된다",
      "narration": "통근 단축과 늘어난 고객의 편익은 건물 수익과 지가 상승이 됐고, 구획·용도·세금 규칙은 개발 여부를 정했다.",
      "mentions": [
        "통근 단축",
        "건물 수익",
        "지가 상승",
        "구획·용도·세금"
      ]
    }
  ]
};

export const COSTS_SPEC: ShortExplainerSpec = {
  id: "hi-lr-need",
  "tag": "5절 흐름",
  "question": "무엇을 함께 셀까?",
  "scenes": [
    {
      "label": "효율",
      "title": "밭을 모으면 쉬워지는 일",
      "subtitle": "농업의 이득",
      "diagram": {
        "nodes": [
          {
            "id": "merge",
            "label": "밭 모으기",
            "role": "구획 통합",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "gain",
            "label": "관리 개선",
            "role": "윤작·배수·기계",
            "x": 158,
            "y": 150,
            "tone": "store"
          }
        ],
        "edges": [],
        "highlight": [
          "gain"
        ]
      },
      "takeaway": "**밭 모으기**는 **관리 개선**을 낳을 수 있다",
      "narration": "밭 모으기를 하면 윤작·배수·가축 관리와 기계 사용 같은 관리 개선이 쉬워질 수 있다.",
      "mentions": [
        "밭 모으기",
        "관리 개선"
      ]
    },
    {
      "label": "잃음",
      "title": "권리를 잃은 사람",
      "subtitle": "작은 경작지",
      "diagram": {
        "nodes": [
          {
            "id": "merge",
            "label": "밭 모으기",
            "role": "구획 통합",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "gain",
            "label": "관리 개선",
            "role": "윤작·배수·기계",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "lost",
            "label": "권리 상실",
            "role": "공동 이용권",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "move",
            "label": "임금 노동",
            "role": "또는 이주",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "merge",
            "to": "lost"
          },
          {
            "from": "lost",
            "to": "move"
          }
        ],
        "highlight": [
          "lost",
          "move"
        ]
      },
      "takeaway": "**권리 상실**은 **임금 노동**이나 이주로 이어진다",
      "narration": "권리 상실을 겪은 사람은 임금 노동을 찾거나 이주해야 한다.",
      "mentions": [
        "권리 상실",
        "임금 노동",
        "이주"
      ]
    },
    {
      "label": "비용",
      "title": "새로 떠안는 비용",
      "subtitle": "이주 뒤",
      "diagram": {
        "nodes": [
          {
            "id": "merge",
            "label": "밭 모으기",
            "role": "구획 통합",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "gain",
            "label": "관리 개선",
            "role": "윤작·배수·기계",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "lost",
            "label": "권리 상실",
            "role": "공동 이용권",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "move",
            "label": "임금 노동",
            "role": "또는 이주",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "cost",
            "label": "새 비용",
            "role": "집·교통·돌봄",
            "x": 2,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "merge",
            "to": "lost"
          },
          {
            "from": "lost",
            "to": "move"
          }
        ],
        "highlight": [
          "cost"
        ]
      },
      "takeaway": "**새 비용**까지 세어야 결과가 보인다",
      "narration": "새 집·교통·돌봄의 새 비용을 부담할 수 있다.",
      "mentions": [
        "새 비용",
        "집·교통·돌봄"
      ]
    },
    {
      "label": "도시",
      "title": "재개발에서도 같다",
      "subtitle": "최고 가격의 함정",
      "diagram": {
        "nodes": [
          {
            "id": "redo",
            "label": "도시 재개발",
            "role": "가치·세수 증가",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "tenant",
            "label": "기존 세입자",
            "role": "보증금·영업권",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "cost",
            "label": "최고 가격",
            "role": "좋은 사용 아님",
            "x": 158,
            "y": 2,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "redo",
            "to": "tenant",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "tenant",
          "cost"
        ]
      },
      "takeaway": "**최고 가격**이 가장 좋은 사용은 아니다",
      "narration": "도시 재개발로 가치가 늘어도 기존 세입자의 보증금·영업권은 자동으로 보전되지 않는다. 최고 가격은 좋은 사용과 다른 판단이다.",
      "mentions": [
        "도시 재개발",
        "기존 세입자",
        "최고 가격"
      ]
    }
  ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-lr-name",
  "tag": "6절 흐름",
  "question": "세 이름은 무엇일까?",
  "scenes": [
    {
      "label": "사용권",
      "title": "정해진 사용의 권리",
      "subtitle": "공동지",
      "diagram": {
        "nodes": [
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·연료·통행",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "land",
            "label": "공동지",
            "role": "남의 땅·관리지",
            "x": 158,
            "y": 150,
            "tone": "store"
          }
        ],
        "edges": [],
        "highlight": [
          "commons"
        ]
      },
      "takeaway": "**공동 이용권**은 정해진 사용의 권리다",
      "narration": "공동 토지의 공동 이용권은 방목·연료·통행처럼 정해진 사용을 할 권리다.",
      "mentions": [
        "공동 이용권",
        "방목"
      ]
    },
    {
      "label": "재배분",
      "title": "측량해 다시 나눈다",
      "subtitle": "법정 인클로저",
      "diagram": {
        "nodes": [
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·연료·통행",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "land",
            "label": "공동지",
            "role": "남의 땅·관리지",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "act",
            "label": "법정 인클로저",
            "role": "측량·재배분",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "act"
          }
        ],
        "highlight": [
          "act"
        ]
      },
      "takeaway": "**법정 인클로저**는 경계를 새로 세운다",
      "narration": "법정 인클로저는 흩어진 밭과 공동지를 측량해 개인 구획으로 다시 나눈 제도 변화다.",
      "mentions": [
        "법정 인클로저",
        "측량"
      ]
    },
    {
      "label": "지대화",
      "title": "접근의 편익이 값이 된다",
      "subtitle": "위치",
      "diagram": {
        "nodes": [
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·연료·통행",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "land",
            "label": "공동지",
            "role": "남의 땅·관리지",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "act",
            "label": "법정 인클로저",
            "role": "측량·재배분",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "access",
            "label": "접근 개선",
            "role": "도로·철도·시장",
            "x": 158,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "loc",
            "label": "위치 지대화",
            "role": "지가·임대료",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "act"
          },
          {
            "from": "access",
            "to": "loc"
          }
        ],
        "highlight": [
          "loc"
        ]
      },
      "takeaway": "**위치 지대화**는 자리의 권리에 값이 붙는 것",
      "narration": "접근 개선의 이익이 지가와 임대료에 반영되는 것이 위치 지대화다.",
      "mentions": [
        "접근 개선",
        "위치 지대화"
      ]
    },
    {
      "label": "리카도",
      "title": "땅의 차이가 지대",
      "subtitle": "1·2·3등급",
      "diagram": {
        "nodes": [
          {
            "id": "commons",
            "label": "공동 이용권",
            "role": "방목·연료·통행",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "land",
            "label": "공동지",
            "role": "남의 땅·관리지",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "act",
            "label": "법정 인클로저",
            "role": "측량·재배분",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "access",
            "label": "접근 개선",
            "role": "도로·철도·시장",
            "x": 158,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "loc",
            "label": "위치 지대화",
            "role": "지가·임대료",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "g3",
            "label": "3등급 땅",
            "role": "80쿼터, 기준",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "r1",
            "label": "1·2등급 지대",
            "role": "20·10쿼터",
            "x": 2,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "commons",
            "to": "act"
          },
          {
            "from": "access",
            "to": "loc"
          },
          {
            "from": "g3",
            "to": "r1",
            "dir": "none"
          }
        ],
        "highlight": [
          "g3",
          "r1"
        ]
      },
      "takeaway": "**3등급 땅**까지 갈면 **1·2등급 지대**가 생긴다",
      "narration": "100·90·80쿼터 사례에서 80쿼터를 내는 3등급 땅까지 경작되면 1·2등급 지대는 20·10쿼터다. 마지막에 경작된 3등급 땅은 지대를 내지 않는다.",
      "mentions": [
        "3등급 땅",
        "1·2등급 지대",
        "80쿼터",
        "20·10쿼터"
      ]
    }
  ]
};

export const PATH_SPEC: ShortExplainerSpec = {
  id: "hi-lr-mech",
  "tag": "7절 흐름",
  "question": "장부는 어디로 이어질까?",
  "scenes": [
    {
      "label": "밭",
      "title": "구획이 커진다",
      "subtitle": "농가의 갈림",
      "diagram": {
        "nodes": [
          {
            "id": "cut",
            "label": "구획 확대",
            "role": "공동 이용 축소",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "more",
            "label": "일부 농가",
            "role": "생산 증가",
            "x": 158,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "less",
            "label": "일부 가구",
            "role": "보조 수단 상실",
            "x": 2,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "cut",
            "to": "more"
          },
          {
            "from": "cut",
            "to": "less"
          }
        ],
        "highlight": [
          "cut"
        ]
      },
      "takeaway": "**구획 확대**의 결과는 가구마다 다르다",
      "narration": "구획 확대 뒤 일부 농가는 생산을 늘리고 일부 가구는 생계 보조 수단을 잃는다.",
      "mentions": [
        "구획 확대",
        "일부 농가",
        "일부 가구"
      ]
    },
    {
      "label": "노동",
      "title": "현금을 벌어야 한다",
      "subtitle": "노동 공급",
      "diagram": {
        "nodes": [
          {
            "id": "cut",
            "label": "구획 확대",
            "role": "공동 이용 축소",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "more",
            "label": "일부 농가",
            "role": "생산 증가",
            "x": 158,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "less",
            "label": "일부 가구",
            "role": "보조 수단 상실",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "work",
            "label": "현금 벌이",
            "role": "계절 노동·이주",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "cut",
            "to": "more"
          },
          {
            "from": "cut",
            "to": "less"
          },
          {
            "from": "less",
            "to": "work"
          }
        ],
        "highlight": [
          "work"
        ]
      },
      "takeaway": "**현금 벌이**가 늘면 노동 공급이 달라진다",
      "narration": "토지 밖에서 현금 벌이를 해야 하는 사람이 늘면 계절 노동·이주의 공급도 달라진다.",
      "mentions": [
        "현금 벌이",
        "계절 노동·이주"
      ]
    },
    {
      "label": "도시",
      "title": "수요와 임대료",
      "subtitle": "좋은 위치",
      "diagram": {
        "nodes": [
          {
            "id": "less",
            "label": "일부 가구",
            "role": "보조 수단 상실",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "work",
            "label": "현금 벌이",
            "role": "계절 노동·이주",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "city",
            "label": "도시 수요",
            "role": "상점·주택",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "rent",
            "label": "임대료",
            "role": "좋은 곳에서 오름",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "less",
            "to": "work"
          },
          {
            "from": "work",
            "to": "city"
          },
          {
            "from": "city",
            "to": "rent"
          }
        ],
        "highlight": [
          "city",
          "rent"
        ]
      },
      "takeaway": "**도시 수요**가 늘면 **임대료**가 오를 수 있다",
      "narration": "도시 수요가 늘고 교통과 기반시설이 좋은 곳은 임대료가 오를 수 있다.",
      "mentions": [
        "도시 수요",
        "임대료"
      ]
    },
    {
      "label": "갈림",
      "title": "같은 상승, 다른 장부",
      "subtitle": "소유자·세입자",
      "diagram": {
        "nodes": [
          {
            "id": "rent",
            "label": "임대료",
            "role": "좋은 곳에서 오름",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "owner",
            "label": "소유자",
            "role": "자산 가치 얻음",
            "x": 158,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "tenant",
            "label": "세입자",
            "role": "더 벌어야 함",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "rent",
            "to": "owner"
          },
          {
            "from": "rent",
            "to": "tenant"
          }
        ],
        "highlight": [
          "owner",
          "tenant"
        ]
      },
      "takeaway": "**소유자**와 **세입자**의 장부는 반대다",
      "narration": "소유자는 상승분을 자산 가치로 얻고, 세입자는 같은 곳을 계속 쓰려면 더 벌어야 한다. 그 상승이 임대료다.",
      "mentions": [
        "소유자",
        "세입자",
        "임대료"
      ]
    }
  ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-lr-src",
  "tag": "8절 흐름",
  "question": "기록은 무엇을 말할까?",
  "scenes": [
    {
      "label": "규모",
      "title": "법률의 수와 면적",
      "subtitle": "1604~1914년",
      "diagram": {
        "nodes": [
          {
            "id": "acts",
            "label": "의회 법률",
            "role": "5,200건 초과",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "area",
            "label": "잉글랜드 면적",
            "role": "약 680만 에이커",
            "x": 158,
            "y": 150,
            "tone": "store"
          }
        ],
        "edges": [],
        "highlight": [
          "acts",
          "area"
        ]
      },
      "takeaway": "**의회 법률**은 1604~1914년에 **5,200건 초과**",
      "narration": "1604~1914년 의회 법률이 된 법안은 5,200건 초과, 관련 면적은 약 680만 에이커다.",
      "mentions": [
        "의회 법률",
        "5,200건 초과",
        "680만 에이커"
      ]
    },
    {
      "label": "논쟁",
      "title": "확실한 것과 갈리는 것",
      "subtitle": "18세기 말 이후",
      "diagram": {
        "nodes": [
          {
            "id": "acts",
            "label": "의회 법률",
            "role": "5,200건 초과",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "area",
            "label": "잉글랜드 면적",
            "role": "약 680만 에이커",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "yield",
            "label": "생산성 향상",
            "role": "의심이 적다",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "move",
            "label": "노동자 이주",
            "role": "견해가 갈린다",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "yield",
            "to": "move",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "yield",
          "move"
        ]
      },
      "takeaway": "**생산성 향상**과 **노동자 이주**는 따로 판단한다",
      "narration": "생산성 향상에는 의심이 적지만 노동자 이주를 얼마나 밀어냈는지는 견해가 갈린다.",
      "mentions": [
        "생산성 향상",
        "노동자 이주"
      ]
    },
    {
      "label": "절차",
      "title": "1801년 통합법의 묶음",
      "subtitle": "41 Geo. 3 c. 109",
      "diagram": {
        "nodes": [
          {
            "id": "acts",
            "label": "의회 법률",
            "role": "5,200건 초과",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "area",
            "label": "잉글랜드 면적",
            "role": "약 680만 에이커",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "yield",
            "label": "생산성 향상",
            "role": "의심이 적다",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "move",
            "label": "노동자 이주",
            "role": "견해가 갈린다",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "oath",
            "label": "위원 선서",
            "role": "측량·평가 앞",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "award",
            "label": "배분 결정서",
            "role": "함께 등록",
            "x": 2,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "oath",
            "to": "award"
          }
        ],
        "highlight": [
          "oath",
          "award"
        ]
      },
      "takeaway": "**위원 선서**와 **배분 결정서**가 한 묶음이다",
      "narration": "개별 법률의 위원은 위원 선서를 해야 측량·평가 권한을 쓴다. 선서와 임명서는 배분 결정서와 함께 등록한다.",
      "mentions": [
        "위원 선서",
        "측량·평가",
        "배분 결정서"
      ]
    }
  ]
};

export const COURSE_SPEC: ShortExplainerSpec = {
  id: "hi-lr-lse",
  "tag": "9절 흐름",
  "question": "위치를 무엇으로 묻나?",
  "scenes": [
    {
      "label": "토지",
      "title": "토지는 움직이지 않는다",
      "subtitle": "산업화 이후",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "이동하지 않음",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "link",
            "label": "연결의 변화",
            "role": "사람·기업·교통",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [],
        "highlight": [
          "link"
        ]
      },
      "takeaway": "**연결의 변화**가 위치의 수익을 바꾼다",
      "narration": "토지는 그대로지만 사람·기업·교통의 연결이 달라지면 위치의 수익이 바뀐다.",
      "mentions": [
        "토지",
        "연결의 변화"
      ]
    },
    {
      "label": "네 축",
      "title": "네 갈래 비교",
      "subtitle": "LSE EH308",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "이동하지 않음",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "link",
            "label": "연결의 변화",
            "role": "사람·기업·교통",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "city",
            "label": "도시 성장",
            "role": "국가 시장",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "gap",
            "label": "제조업 집적",
            "role": "지역 불평등",
            "x": 158,
            "y": 2,
            "tone": "accent"
          }
        ],
        "edges": [],
        "highlight": [
          "city",
          "gap"
        ]
      },
      "takeaway": "**도시 성장**·국가 시장·**제조업 집적**·지역 불평등",
      "narration": "과정은 도시 성장, 국가 시장, 제조업 집적, 지역 불평등으로 나눠 묻는다.",
      "mentions": [
        "도시 성장",
        "국가 시장",
        "제조업 집적",
        "지역 불평등"
      ]
    },
    {
      "label": "연결",
      "title": "시대는 달라도 같은 질문",
      "subtitle": "농촌과 도시",
      "diagram": {
        "nodes": [
          {
            "id": "land",
            "label": "토지",
            "role": "이동하지 않음",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "link",
            "label": "연결의 변화",
            "role": "사람·기업·교통",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "two",
            "label": "두 장부",
            "role": "생산 증가·손실",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "redo",
            "label": "도시 재개발",
            "role": "인클로저와 다름",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [],
        "highlight": [
          "two"
        ]
      },
      "takeaway": "**두 장부**를 따로 적는 질문은 함께 쓴다",
      "narration": "인클로저와 도시 재개발은 다르지만, 생산 증가와 기존 이용자의 손실을 두 장부에 적는 질문은 같다.",
      "mentions": [
        "인클로저",
        "도시 재개발",
        "두 장부"
      ]
    }
  ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-lr-lim",
  "tag": "10절 흐름",
  "question": "어디까지 말할 수 있나?",
  "scenes": [
    {
      "label": "잉글랜드",
      "title": "확인한 범위",
      "subtitle": "의회 법률",
      "diagram": {
        "nodes": [
          {
            "id": "eng",
            "label": "잉글랜드",
            "role": "의회 법률 절차",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "scope",
            "label": "확인한 것",
            "role": "이 절차까지",
            "x": 158,
            "y": 150,
            "tone": "store"
          }
        ],
        "edges": [],
        "highlight": [
          "eng"
        ]
      },
      "takeaway": "확인한 것은 **잉글랜드**의 절차다",
      "narration": "이 글이 확인한 것은 잉글랜드 의회 법률의 절차까지다.",
      "mentions": [
        "잉글랜드",
        "절차"
      ]
    },
    {
      "label": "다른 곳",
      "title": "겹치는 권리가 다르다",
      "subtitle": "나라마다",
      "diagram": {
        "nodes": [
          {
            "id": "eng",
            "label": "잉글랜드",
            "role": "의회 법률 절차",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "scope",
            "label": "확인한 것",
            "role": "이 절차까지",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "who",
            "label": "다른 권리",
            "role": "마을·씨족·국가",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "how",
            "label": "다른 절차",
            "role": "식민 조사·수용",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [],
        "highlight": [
          "who",
          "how"
        ]
      },
      "takeaway": "**다른 권리**와 **다른 절차**를 섞지 않는다",
      "narration": "마을·씨족·국가·종교기관의 다른 권리와 식민 토지조사·수용 같은 다른 절차는 같지 않다.",
      "mentions": [
        "다른 권리",
        "다른 절차"
      ]
    },
    {
      "label": "밖의 값",
      "title": "가격으로 안 잡히는 것",
      "subtitle": "잃은 20",
      "diagram": {
        "nodes": [
          {
            "id": "eng",
            "label": "잉글랜드",
            "role": "의회 법률 절차",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "scope",
            "label": "확인한 것",
            "role": "이 절차까지",
            "x": 158,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "who",
            "label": "다른 권리",
            "role": "마을·씨족·국가",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "how",
            "label": "다른 절차",
            "role": "식민 조사·수용",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "use",
            "label": "사용 가치",
            "role": "안전망·돌봄",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "eng",
            "to": "use"
          }
        ],
        "highlight": [
          "use"
        ]
      },
      "takeaway": "**사용 가치**까지 조사해야 분배가 보인다",
      "narration": "잃은 20도 시장가격만으로 다 잡히지 않는다. 생계 안전망·돌봄·통행의 사용 가치를 조사해야 한다.",
      "mentions": [
        "사용 가치"
      ]
    }
  ]
};
