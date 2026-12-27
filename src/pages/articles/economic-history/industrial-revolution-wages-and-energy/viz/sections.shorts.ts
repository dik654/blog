import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·picture·need·mechanism·comparison 절은 기존 그림이 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-ind-over",
  "tag": "1절 살 이유",
  "question": "기계는 왜 샀을까?",
  "scenes": [
    {
      "label": "목록",
      "title": "발명 이름만 늘어놓으면",
      "subtitle": "보이는 것",
      "diagram": {
        "nodes": [
          {
            "id": "list",
            "label": "발명 목록",
            "role": "증기·방적",
            "x": 2,
            "y": 2,
            "tone": "muted"
          },
          {
            "id": "gap",
            "label": "산 까닭",
            "role": "아직 빈칸",
            "x": 158,
            "y": 76,
            "tone": "muted"
          }
        ],
        "highlight": [
          "list"
        ]
      },
      "takeaway": "**발명 목록**은 무엇이 새로웠는지 알려 준다",
      "narration": "증기기관과 방적기를 적은 발명 목록은 무엇이 새로 나왔는지 알려 준다. 왜 샀는지는 말해 주지 않는다.",
      "mentions": [
        "발명 목록"
      ]
    },
    {
      "label": "가격",
      "title": "노동과 연료의 값을 본다",
      "subtitle": "살 이유",
      "diagram": {
        "nodes": [
          {
            "id": "list",
            "label": "발명 목록",
            "role": "증기·방적",
            "x": 2,
            "y": 2,
            "tone": "muted"
          },
          {
            "id": "cost",
            "label": "임금과 연료",
            "role": "서로 견줌",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "buy",
            "label": "살 이유",
            "role": "손익",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "cost",
            "to": "buy"
          }
        ],
        "highlight": [
          "cost",
          "buy"
        ]
      },
      "takeaway": "**임금과 연료** 값이 **살 이유**를 가른다",
      "narration": "임금과 연료의 값을 견줘야 살 이유가 보인다. 노동이 싸고 연료가 비싸면 사람 일을 줄여도 손해일 수 있다.",
      "mentions": [
        "임금과 연료",
        "살 이유"
      ]
    },
    {
      "label": "순서",
      "title": "투자에서 생활까지 따라간다",
      "subtitle": "읽는 순서",
      "diagram": {
        "nodes": [
          {
            "id": "list",
            "label": "발명 목록",
            "role": "증기·방적",
            "x": 2,
            "y": 2,
            "tone": "muted"
          },
          {
            "id": "cost",
            "label": "임금과 연료",
            "role": "출발점",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "buy",
            "label": "살 이유",
            "role": "투자",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "life",
            "label": "생활 수준",
            "role": "생산성 다음",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "cost",
            "to": "buy"
          },
          {
            "from": "buy",
            "to": "life"
          }
        ],
        "highlight": [
          "life"
        ]
      },
      "takeaway": "**살 이유** 다음에 **생활 수준**까지 읽는다",
      "narration": "살 이유에서 투자와 생산성을 거쳐 생활 수준까지 따라간다. 임금과 연료 하나로 모든 원인을 대신하지는 않는다.",
      "mentions": [
        "살 이유",
        "생활 수준",
        "임금과 연료"
      ]
    }
  ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-ind-names",
  "tag": "6절 네 이름",
  "question": "무엇을 구분할까?",
  "scenes": [
    {
      "label": "값",
      "title": "한 단위의 값",
      "subtitle": "요소 가격",
      "diagram": {
        "nodes": [
          {
            "id": "factor",
            "label": "요소 가격",
            "role": "10·15·35",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "unit",
            "label": "값의 예",
            "role": "주급 10",
            "x": 2,
            "y": 76,
            "tone": "base"
          }
        ],
        "highlight": [
          "factor"
        ]
      },
      "takeaway": "**요소 가격**은 한 단위의 값이다",
      "narration": "주급 10, 석탄 15, 기계 비용 35처럼 생산에 쓰는 것의 값이 요소 가격이다.",
      "mentions": [
        "요소 가격"
      ]
    },
    {
      "label": "방법",
      "title": "적은 노동으로 같은 생산",
      "subtitle": "노동 절약",
      "diagram": {
        "nodes": [
          {
            "id": "factor",
            "label": "요소 가격",
            "role": "10·15·35",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "unit",
            "label": "값의 예",
            "role": "주급 10",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "save",
            "label": "노동 절약",
            "role": "10명→4명",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "factor",
            "to": "save"
          }
        ],
        "highlight": [
          "save"
        ]
      },
      "takeaway": "**노동 절약** 기술은 투입 조합을 바꾼다",
      "narration": "노동 절약 기술은 10명 대신 기계와 4명이 만드는 방법이다. 요소 가격이 그 손익을 가른다.",
      "mentions": [
        "노동 절약",
        "요소 가격"
      ]
    },
    {
      "label": "산출",
      "title": "투입 한 단위의 산출",
      "subtitle": "생산성",
      "diagram": {
        "nodes": [
          {
            "id": "factor",
            "label": "요소 가격",
            "role": "10·15·35",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "save",
            "label": "노동 절약",
            "role": "10명→4명",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "prod",
            "label": "생산성",
            "role": "한 명당 산출",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "save",
            "to": "prod"
          }
        ],
        "highlight": [
          "prod"
        ]
      },
      "takeaway": "**생산성**은 임금이나 삶의 질이 아니다",
      "narration": "생산성은 투입 한 단위가 만드는 산출량이다. 임금이나 삶의 질과는 다른 지표다.",
      "mentions": [
        "생산성"
      ]
    },
    {
      "label": "구매력",
      "title": "받은 돈으로 살 수 있는 양",
      "subtitle": "실질임금",
      "diagram": {
        "nodes": [
          {
            "id": "factor",
            "label": "요소 가격",
            "role": "10·15·35",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "save",
            "label": "노동 절약",
            "role": "10명→4명",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "prod",
            "label": "생산성",
            "role": "한 명당 산출",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "wage",
            "label": "실질임금",
            "role": "생활비로 나눔",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "prod",
            "to": "wage",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "wage"
        ]
      },
      "takeaway": "**실질임금**은 **생산성**과 따로 잰다",
      "narration": "실질임금은 명목임금을 생활비 지수로 나눠 본다. 생산성이 올라도 같은 속도로 오른다는 보장은 없다.",
      "mentions": [
        "실질임금",
        "생산성"
      ]
    }
  ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-ind-source",
  "tag": "8절 원 논문",
  "question": "연구는 무엇을 말할까?",
  "scenes": [
    {
      "label": "가격",
      "title": "임금은 높고 에너지는 싸다",
      "subtitle": "앨런의 출발",
      "diagram": {
        "nodes": [
          {
            "id": "wage",
            "label": "높은 임금",
            "role": "18세기 영국",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "energy",
            "label": "싼 에너지",
            "role": "석탄",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "highlight": [
          "wage",
          "energy"
        ]
      },
      "takeaway": "**높은 임금**과 **싼 에너지**를 함께 본다",
      "narration": "앨런은 주로 남성 건축 노동자의 임금 계열에 기대어 높은 임금과 싼 에너지를 함께 본다.",
      "mentions": [
        "높은 임금",
        "싼 에너지"
      ]
    },
    {
      "label": "기술",
      "title": "노동을 대신하는 기술이 돈이 된다",
      "subtitle": "채택 유인",
      "diagram": {
        "nodes": [
          {
            "id": "wage",
            "label": "높은 임금",
            "role": "18세기 영국",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "energy",
            "label": "싼 에너지",
            "role": "석탄",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "tech",
            "label": "대체 기술",
            "role": "수익성",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "wage",
            "to": "tech"
          }
        ],
        "highlight": [
          "tech"
        ]
      },
      "takeaway": "**대체 기술**이 돈이 되는 가격이라는 설명이다",
      "narration": "자본과 에너지로 사람 일을 대신하는 대체 기술은 이 가격에서 수익성이 생겼다는 설명이다.",
      "mentions": [
        "대체 기술"
      ]
    },
    {
      "label": "배경",
      "title": "가격 구조도 배경이 있다",
      "subtitle": "교역과 제국",
      "diagram": {
        "nodes": [
          {
            "id": "wage",
            "label": "높은 임금",
            "role": "18세기 영국",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "energy",
            "label": "싼 에너지",
            "role": "석탄",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "tech",
            "label": "대체 기술",
            "role": "수익성",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "trade",
            "label": "교역·제국",
            "role": "가격의 뿌리",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "wage",
            "to": "tech"
          },
          {
            "from": "trade",
            "to": "tech",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "trade"
        ]
      },
      "takeaway": "**교역·제국**이 가격 구조와 이어진다",
      "narration": "앨런은 이 가격 구조가 국제 교역의 성공과 중상주의, 교역·제국의 결과였다고 잇는다. 우리 8.33은 실측값이 아니다.",
      "mentions": [
        "교역·제국"
      ]
    }
  ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-ind-limits",
  "tag": "10절 한계",
  "question": "어디까지 말할까?",
  "scenes": [
    {
      "label": "지역",
      "title": "지역마다 조건이 달랐다",
      "subtitle": "하나의 과정이 아님",
      "diagram": {
        "nodes": [
          {
            "id": "uk",
            "label": "영국 사례",
            "role": "한 지역",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "other",
            "label": "다른 지역",
            "role": "조건이 다름",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "uk",
            "to": "other",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "uk",
          "other"
        ]
      },
      "takeaway": "**영국 사례**는 그대로 복사되지 않았다",
      "narration": "영국 사례의 과정이 다른 지역에 그대로 복사된 것은 아니다. 다른 지역은 에너지, 노동, 재정, 토지 조건이 달랐다.",
      "mentions": [
        "영국 사례",
        "다른 지역"
      ]
    },
    {
      "label": "대분기",
      "title": "석탄과 신대륙을 묻는다",
      "subtitle": "포머랜츠",
      "diagram": {
        "nodes": [
          {
            "id": "uk",
            "label": "영국 사례",
            "role": "한 지역",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "other",
            "label": "다른 지역",
            "role": "양쯔강 하류",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "fork",
            "label": "대분기 논쟁",
            "role": "석탄·신대륙",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "other",
            "to": "fork",
            "dir": "none"
          }
        ],
        "highlight": [
          "fork"
        ]
      },
      "takeaway": "**대분기 논쟁**은 같은 석탄을 다르게 읽는다",
      "narration": "대분기 논쟁에서 포머랜츠는 양쯔강 하류와 견주며 석탄과 신대륙 자원이 겹친 단절을 말한다.",
      "mentions": [
        "대분기 논쟁",
        "양쯔강 하류"
      ]
    },
    {
      "label": "바깥",
      "title": "가격표 밖의 것도 있다",
      "subtitle": "비용 우위의 출처",
      "diagram": {
        "nodes": [
          {
            "id": "uk",
            "label": "영국 사례",
            "role": "한 지역",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "other",
            "label": "다른 지역",
            "role": "양쯔강 하류",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "fork",
            "label": "대분기 논쟁",
            "role": "석탄·신대륙",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "outside",
            "label": "가격표 바깥",
            "role": "노예제·식민지",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "uk",
            "to": "outside",
            "dir": "none"
          }
        ],
        "highlight": [
          "outside"
        ]
      },
      "takeaway": "**가격표 바깥**을 빼면 우위의 출처를 놓친다",
      "narration": "면화, 노예제와 식민지 시장, 지식과 숙련, 특허와 신용을 가격표 바깥으로 밀어내면 비용 우위의 출처를 놓친다.",
      "mentions": [
        "가격표 바깥",
        "노예제",
        "식민지"
      ]
    },
    {
      "label": "자료",
      "title": "임금 자료에도 반론이 있다",
      "subtitle": "전제 확인",
      "diagram": {
        "nodes": [
          {
            "id": "uk",
            "label": "영국 사례",
            "role": "한 지역",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "other",
            "label": "다른 지역",
            "role": "양쯔강 하류",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "fork",
            "label": "대분기 논쟁",
            "role": "석탄·신대륙",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "outside",
            "label": "가격표 바깥",
            "role": "노예제·식민지",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "data",
            "label": "임금 자료",
            "role": "반론 두 편",
            "x": 2,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "outside",
            "to": "data",
            "dir": "none"
          }
        ],
        "highlight": [
          "data"
        ]
      },
      "takeaway": "**임금 자료**도 확인해야 할 전제다",
      "narration": "임금 자료를 두고 스티븐슨은 런던 건축 노동자의 임금이 더 낮았다고 보고, 험프리스와 슈나이더는 손방적에 고임금이 없었다고 본다.",
      "mentions": [
        "임금 자료"
      ]
    }
  ]
};
