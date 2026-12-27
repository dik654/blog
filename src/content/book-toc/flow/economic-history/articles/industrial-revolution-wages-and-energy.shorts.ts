// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림. 장 그림(2장 산업과 외채)의 "기계 선택" 칸(222,25)을 확대한다. 주인공은 "기록 한 줄", 비용 수는 글의 가정이다. */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-ind-art",
  "tag": "기계 선택",
  "question": "그 기계를 왜 샀을까?",
  "scenes": [
    {
      "label": "질문",
      "title": "무엇이 나왔나보다 왜 샀는가",
      "subtitle": "1절 · 발명과 채택",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "기계를 샀다",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "price",
            "label": "살 이유",
            "role": "가격과 선택",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "price",
            "dir": "none"
          }
        ],
        "highlight": [
          "price"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "산업과 외채",
            "기계 선택"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**살 이유**는 발명 목록만으로 보이지 않는다",
      "narration": "기록 한 줄에 기계를 샀다고 적혀 있다면 다음 물음은 살 이유다. 노동이 싸고 연료가 비싼 곳에서는 사람 일을 줄이는 기계도 손해일 수 있다.",
      "mentions": [
        "기록 한 줄",
        "살 이유"
      ]
    },
    {
      "label": "고리",
      "title": "가격에서 생활까지 한 고리",
      "subtitle": "2절 · 세 자리",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "기계를 샀다",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "price",
            "label": "가격과 시장",
            "role": "절감액 결정",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "firm",
            "label": "공장과 기술",
            "role": "생산 방식",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "home",
            "label": "가구와 도시",
            "role": "생활 수준",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "price",
            "to": "firm"
          },
          {
            "from": "firm",
            "to": "home"
          }
        ],
        "highlight": [
          "firm",
          "home"
        ]
      },
      "takeaway": "**공장과 기술**의 변화가 곧 **가구와 도시**의 몫은 아니다",
      "narration": "가격과 시장이 절감액을 정하면 공장과 기술이 바뀐다. 가구와 도시가 그 결과를 겪지만, 늘어난 몫이 임금으로 갈지는 따로 정해진다.",
      "mentions": [
        "가격과 시장",
        "공장과 기술",
        "가구와 도시"
      ]
    },
    {
      "label": "비용",
      "title": "사람 10명과 기계, 어느 쪽이 쌀까",
      "subtitle": "3절 · 가정 비용표",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "주급 10과 6",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "person",
            "label": "사람 10명",
            "role": "100 또는 60",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "machine",
            "label": "기계와 4명",
            "role": "90 또는 74",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "person",
            "to": "machine",
            "dir": "none"
          }
        ],
        "highlight": [
          "person",
          "machine"
        ]
      },
      "takeaway": "**기계와 4명**은 주급 10에선 싸고 6에선 비싸다",
      "narration": "(가정) 사람 10명의 비용은 주급 10이면 100, 6이면 60이다. 기계와 4명은 90과 74라서 10을 아끼던 선택이 14를 더 쓰는 선택으로 바뀐다.",
      "mentions": [
        "사람 10명",
        "기계와 4명"
      ]
    },
    {
      "label": "두 장부",
      "title": "기업의 10과 노동자의 6명",
      "subtitle": "4절 · 따로 적기",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "주급 10",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "person",
            "label": "사람 10명",
            "role": "100",
            "x": 2,
            "y": 76,
            "tone": "muted"
          },
          {
            "id": "machine",
            "label": "기계와 4명",
            "role": "90",
            "x": 158,
            "y": 76,
            "tone": "muted"
          },
          {
            "id": "firmbook",
            "label": "기업 장부",
            "role": "10 절감",
            "x": 2,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "workbook",
            "label": "노동자 장부",
            "role": "6명의 소득",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "person",
            "to": "firmbook",
            "dir": "none"
          },
          {
            "from": "machine",
            "to": "workbook",
            "dir": "none"
          }
        ],
        "highlight": [
          "firmbook",
          "workbook"
        ]
      },
      "takeaway": "**기업 장부**의 10 뒤에 **노동자 장부**가 따로 있다",
      "narration": "기업 장부에는 비용이 100에서 90으로 준 것이 보인다. 노동자 장부에는 남은 4명의 임금과 6명의 소득, 노동 시간, 집세까지 적어야 한다.",
      "mentions": [
        "기업 장부",
        "노동자 장부"
      ]
    },
    {
      "label": "전달",
      "title": "늘어난 생산이 생활에 닿는 길",
      "subtitle": "5절 · 몫을 정하는 것",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "생활은?",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "prod",
            "label": "늘어난 생산",
            "role": "이윤이 먼저",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "wage",
            "label": "살 수 있는 양",
            "role": "조건이 정함",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "workbook",
            "label": "노동자 장부",
            "role": "임금·물가",
            "x": 158,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "prod",
            "to": "wage",
            "dashed": true
          },
          {
            "from": "wage",
            "to": "workbook",
            "dir": "none"
          }
        ],
        "highlight": [
          "prod",
          "wage"
        ]
      },
      "takeaway": "**늘어난 생산**이 **살 수 있는 양**으로 바로 가지 않는다",
      "narration": "늘어난 생산은 처음에 이윤과 설비 투자로 갈 수 있다. 살 수 있는 양은 소유, 노동시장, 조직, 식품과 주거비에 달려 있다.",
      "mentions": [
        "늘어난 생산",
        "살 수 있는 양"
      ]
    },
    {
      "label": "이름",
      "title": "네 가지 이름을 붙인다",
      "subtitle": "6절 · 용어",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "네 이름",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "factor",
            "label": "요소 가격",
            "role": "주급·석탄",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "save",
            "label": "노동 절약",
            "role": "10명→4명",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "prod",
            "label": "생산성",
            "role": "한 명당 산출",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "wage",
            "label": "실질임금",
            "role": "살 수 있는 양",
            "x": 158,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "factor",
            "to": "save"
          },
          {
            "from": "prod",
            "to": "wage",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "factor",
          "save"
        ]
      },
      "takeaway": "**요소 가격**이 **노동 절약** 기술의 손익을 가른다",
      "narration": "요소 가격은 노동과 에너지 한 단위의 값이고 노동 절약 기술은 같은 생산을 적은 노동으로 한다. 생산성과 실질임금은 서로 다른 지표다.",
      "mentions": [
        "요소 가격",
        "노동 절약",
        "생산성",
        "실질임금"
      ]
    },
    {
      "label": "문턱",
      "title": "주급 8.33에서 갈린다",
      "subtitle": "7절 · 손익 문턱",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "주급 w",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "factor",
            "label": "사람 방식",
            "role": "10w",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "save",
            "label": "기계 방식",
            "role": "50+4w",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "line",
            "label": "손익 문턱",
            "role": "w≈8.33",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "coal",
            "label": "석탄비 35",
            "role": "w≈11.67",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "factor",
            "to": "line",
            "dir": "none"
          },
          {
            "from": "save",
            "to": "coal",
            "dir": "none"
          }
        ],
        "highlight": [
          "line",
          "coal"
        ]
      },
      "takeaway": "**석탄비 35**면 **손익 문턱**이 11.67로 오른다",
      "narration": "(가정) 사람 방식 10w와 기계 방식 50+4w를 견주면 손익 문턱은 주급 8.33이다. 석탄비 35에서는 11.67이 된다.",
      "mentions": [
        "사람 방식",
        "기계 방식",
        "손익 문턱",
        "석탄비 35"
      ]
    },
    {
      "label": "원 논문",
      "title": "앨런의 고임금·싼 에너지 설명",
      "subtitle": "8절 · 연구의 가설",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "18세기 영국",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "trade",
            "label": "교역·제국",
            "role": "가격의 배경",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "allen",
            "label": "앨런의 설명",
            "role": "고임금·싼 연료",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "line",
            "label": "손익 문턱",
            "role": "8.33은 가정",
            "x": 158,
            "y": 150,
            "tone": "muted"
          }
        ],
        "edges": [
          {
            "from": "trade",
            "to": "allen"
          },
          {
            "from": "allen",
            "to": "line",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "allen",
          "trade"
        ]
      },
      "takeaway": "**앨런의 설명**은 가설이고 8.33은 실측이 아니다",
      "narration": "앨런의 설명은 높은 임금과 싼 에너지가 노동을 아끼는 기술을 돈이 되게 했고, 그 가격 구조는 교역·제국과 이어진다는 것이다. 손익 문턱 8.33은 가정 모델의 값이다.",
      "mentions": [
        "앨런의 설명",
        "교역·제국",
        "손익 문턱"
      ]
    },
    {
      "label": "속도",
      "title": "산출 146, 실질임금 112",
      "subtitle": "9절 · 1780=100",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "1780~1840",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "allen",
            "label": "노동자당 산출",
            "role": "146",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "trade",
            "label": "실질임금",
            "role": "112",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "가구 소득",
            "role": "지역별 차이",
            "x": 158,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "trade",
            "to": "house",
            "dir": "none"
          }
        ],
        "highlight": [
          "allen",
          "trade"
        ]
      },
      "takeaway": "**노동자당 산출**이 46% 늘 때 **실질임금**은 12% 올랐다",
      "narration": "1780년을 100으로 놓으면 1840년 노동자당 산출은 146, 실질임금은 112다. 가구 소득은 지역에 따라서도 크게 갈렸다.",
      "mentions": [
        "노동자당 산출",
        "실질임금",
        "가구 소득"
      ]
    },
    {
      "label": "한계",
      "title": "영국 하나로 법칙을 만들지 않는다",
      "subtitle": "10절 · 남은 반론",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "영국 사례",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "allen",
            "label": "보편 법칙",
            "role": "아니다",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "fork",
            "label": "대분기 논쟁",
            "role": "석탄·신대륙",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "data",
            "label": "임금 자료",
            "role": "반론이 있다",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "allen",
            "dir": "none"
          }
        ],
        "highlight": [
          "fork",
          "data"
        ]
      },
      "takeaway": "**보편 법칙**이 아니라 따져 볼 설명 축이다",
      "narration": "영국 사례는 보편 법칙이 아니다. 대분기 논쟁은 석탄과 신대륙 자원을 묻고, 임금 자료에는 런던 건축업 임금과 손방적을 둔 반론이 있다.",
      "mentions": [
        "보편 법칙",
        "대분기 논쟁",
        "임금 자료"
      ]
    }
  ]
};
