import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·picture·mechanism·comparison 절은 기존 그림이 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-ag-over",
  "tag": "남은 곡물",
  "question": "남으면 국가가 될까?",
  "scenes": [
    {
      "label": "남음",
      "title": "곡물이 남는 것만으로는 모자란다",
      "subtitle": "수확 뒤",
      "diagram": {
        "nodes": [
          {
            "id": "grain",
            "label": "남은 곡물",
            "role": "수확 뒤",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "state",
            "label": "국가",
            "role": "바로는 아님",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "grain",
            "to": "state",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "grain",
          "state"
        ]
      },
      "takeaway": "**남은 곡물**이 있어도 **국가**가 바로 생기지 않는다",
      "narration": "남은 곡물이 있다고 국가가 곧바로 생기지는 않는다.",
      "mentions": [
        "남은 곡물",
        "국가"
      ]
    },
    {
      "label": "보관",
      "title": "모으고 썩기 전에 갈무리한다",
      "subtitle": "두 조건",
      "diagram": {
        "nodes": [
          {
            "id": "grain",
            "label": "남은 곡물",
            "role": "수확 뒤",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "state",
            "label": "국가",
            "role": "바로는 아님",
            "x": 158,
            "y": 150,
            "tone": "warn"
          },
          {
            "id": "keep",
            "label": "모아 보관",
            "role": "썩기 전에",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "grain",
            "to": "keep"
          }
        ],
        "highlight": [
          "keep"
        ]
      },
      "takeaway": "**모아 보관**할 수 있어야 한다",
      "narration": "남은 곡물은 한곳에 모을 수 있어야 하고 썩기 전에 보관해야 한다.",
      "mentions": [
        "남은 곡물",
        "모아 보관",
        "썩기 전에"
      ]
    },
    {
      "label": "기록",
      "title": "적고 따르게 해야 한다",
      "subtitle": "또 두 조건",
      "diagram": {
        "nodes": [
          {
            "id": "grain",
            "label": "남은 곡물",
            "role": "수확 뒤",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "state",
            "label": "국가",
            "role": "바로는 아님",
            "x": 158,
            "y": 150,
            "tone": "warn"
          },
          {
            "id": "keep",
            "label": "모아 보관",
            "role": "썩기 전에",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "write",
            "label": "기록",
            "role": "낸 양·받을 몫",
            "x": 2,
            "y": 224,
            "tone": "accent"
          },
          {
            "id": "rule",
            "label": "권한",
            "role": "따르게 함",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "grain",
            "to": "keep"
          },
          {
            "from": "keep",
            "to": "write"
          },
          {
            "from": "rule",
            "to": "write"
          }
        ],
        "highlight": [
          "write",
          "rule"
        ]
      },
      "takeaway": "**기록**과 그것을 따르게 할 **권한**이 붙어야 한다",
      "narration": "누가 내고 받을지 적는 기록과, 그 기록을 따르게 하는 권한까지 있어야 한다.",
      "mentions": [
        "기록",
        "권한"
      ]
    }
  ]
};
export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-ag-need",
  "tag": "규모와 시간",
  "question": "기억으로 될까?",
  "scenes": [
    {
      "label": "열 가구",
      "title": "오늘 모아 저녁에 나눈다",
      "subtitle": "작은 규모 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "few",
            "label": "열 가구",
            "role": "오늘 모음",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "mem",
            "label": "서로의 기억",
            "role": "저녁에 나눔",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "few",
            "to": "mem"
          }
        ],
        "highlight": [
          "few",
          "mem"
        ]
      },
      "takeaway": "**열 가구**는 **서로의 기억**으로 충분하다",
      "narration": "열 가구가 오늘 모아 저녁에 나누는 일은 서로의 기억으로 처리할 수 있다.",
      "mentions": [
        "열 가구",
        "서로의 기억"
      ]
    },
    {
      "label": "백 가구",
      "title": "몇 달 뒤 다른 사람에게 준다",
      "subtitle": "큰 규모 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "few",
            "label": "열 가구",
            "role": "오늘 모음",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "mem",
            "label": "서로의 기억",
            "role": "저녁에 나눔",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "many",
            "label": "100가구",
            "role": "수확기에 냄",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "mark",
            "label": "표시",
            "role": "몇 달 뒤 지급",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "few",
            "to": "mem"
          },
          {
            "from": "many",
            "to": "mark"
          }
        ],
        "highlight": [
          "many",
          "mark"
        ]
      },
      "takeaway": "**100가구**의 약속은 **표시**가 이어 준다",
      "narration": "100가구가 낸 것을 몇 달 뒤 여러 직무에 지급하면 낸 사람과 받는 사람이 달라 약속을 이을 표시가 필요하다.",
      "mentions": [
        "100가구",
        "표시",
        "몇 달 뒤"
      ]
    },
    {
      "label": "통제",
      "title": "계산 장치는 감시 장치도 된다",
      "subtitle": "기록의 다른 면",
      "diagram": {
        "nodes": [
          {
            "id": "few",
            "label": "열 가구",
            "role": "오늘 모음",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "mem",
            "label": "서로의 기억",
            "role": "저녁에 나눔",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "many",
            "label": "100가구",
            "role": "수확기에 냄",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "mark",
            "label": "표시",
            "role": "몇 달 뒤 지급",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "watch",
            "label": "감시",
            "role": "미납·책임",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "few",
            "to": "mem"
          },
          {
            "from": "many",
            "to": "mark"
          },
          {
            "from": "mark",
            "to": "watch"
          }
        ],
        "highlight": [
          "watch"
        ]
      },
      "takeaway": "**표시**는 **감시**의 범위도 넓힌다",
      "narration": "표시가 있으면 누가 미납했는지, 창고 차이를 누구 책임으로 돌릴지 비교할 수 있어 감시가 넓어진다.",
      "mentions": [
        "표시",
        "감시",
        "미납"
      ]
    }
  ]
};
export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-ag-name",
  "tag": "네 이름",
  "question": "무엇이라 부를까?",
  "scenes": [
    {
      "label": "잉여",
      "title": "필요한 몫을 빼고 남은 것",
      "subtitle": "생산물",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "필요분 뺀 몫",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "use",
            "label": "먼저 뺄 것",
            "role": "소비·다음 생산",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "use",
            "to": "s",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "s",
          "use"
        ]
      },
      "takeaway": "**잉여**의 크기는 필요량을 어떻게 보느냐에 달렸다",
      "narration": "잉여는 현재 소비와 다음 생산에 ‘필요분 뺀 몫’이다. 무엇을 필요량으로 볼지에 따라 크기가 달라진다.",
      "mentions": [
        "잉여",
        "필요분 뺀 몫"
      ]
    },
    {
      "label": "공납",
      "title": "정기적으로 내는 것",
      "subtitle": "생산물이나 노동",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "필요분 뺀 몫",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "use",
            "label": "먼저 뺄 것",
            "role": "소비·다음 생산",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "t",
            "label": "공납",
            "role": "정기적으로 냄",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "use",
            "to": "s",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "t"
        ]
      },
      "takeaway": "**공납**은 자발적 적립과 같은 말이 아니다",
      "narration": "가구나 지역이 지배 조직에 ‘정기적으로 냄’이 공납의 뜻이다. 자발적 공동 적립과는 뭉뚱그리지 않는다.",
      "mentions": [
        "공납",
        "정기적으로 냄"
      ]
    },
    {
      "label": "회계",
      "title": "들고 남을 수로 적는다",
      "subtitle": "장부의 절차",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "필요분 뺀 몫",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "use",
            "label": "먼저 뺄 것",
            "role": "소비·다음 생산",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "t",
            "label": "공납",
            "role": "정기적으로 냄",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "a",
            "label": "회계",
            "role": "들고 남 기록",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "chk",
            "label": "실사",
            "role": "실물 확인",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "use",
            "to": "s",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "a",
            "to": "chk",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "a",
          "chk"
        ]
      },
      "takeaway": "**회계**의 숫자는 **실사**로 확인해야 한다",
      "narration": "회계는 들고 나는 것을 기록하는 절차다. 장부가 실제 물건과 맞는지는 실사로 실물 확인을 해야 안다.",
      "mentions": [
        "회계",
        "실사",
        "실물 확인"
      ]
    },
    {
      "label": "권한",
      "title": "누가 받을지 정하고 집행한다",
      "subtitle": "결정하는 힘",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "필요분 뺀 몫",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "use",
            "label": "먼저 뺄 것",
            "role": "소비·다음 생산",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "t",
            "label": "공납",
            "role": "정기적으로 냄",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "a",
            "label": "회계",
            "role": "들고 남 기록",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "chk",
            "label": "실사",
            "role": "실물 확인",
            "x": 158,
            "y": 224,
            "tone": "base"
          },
          {
            "id": "p",
            "label": "배분 권한",
            "role": "정하고 집행",
            "x": 2,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "use",
            "to": "s",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "a",
            "to": "chk",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "p",
            "to": "a"
          }
        ],
        "highlight": [
          "p"
        ]
      },
      "takeaway": "**배분 권한**의 효율과 정당성은 따로 판단한다",
      "narration": "누가 저장물을 받을지 정하고 집행하는 힘이 배분 권한이다. 효율과 정당성은 별도의 판단이다.",
      "mentions": [
        "배분 권한",
        "정하고 집행"
      ]
    }
  ]
};
export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-ag-src",
  "tag": "점토판",
  "question": "어디까지 읽힐까?",
  "scenes": [
    {
      "label": "표시",
      "title": "점토판에 남은 것",
      "subtitle": "젬데트 나스르기",
      "diagram": {
        "nodes": [
          {
            "id": "tab",
            "label": "점토판",
            "role": "메트 소장",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "num",
            "label": "수 표시",
            "role": "원형 자국",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "grain",
            "label": "곡물 기호",
            "role": "그림 문자",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "tab",
            "to": "num",
            "dir": "none"
          },
          {
            "from": "tab",
            "to": "grain",
            "dir": "none"
          }
        ],
        "highlight": [
          "num",
          "grain"
        ]
      },
      "takeaway": "**점토판**에는 **수 표시**와 **곡물 기호**가 있다",
      "narration": "메트 소장 점토판에는 원형의 수 표시와 곡물 그림 문자인 곡물 기호가 있다.",
      "mentions": [
        "점토판",
        "수 표시",
        "곡물 기호"
      ]
    },
    {
      "label": "해석",
      "title": "가능성이 높다는 설명",
      "subtitle": "미술관의 판단",
      "diagram": {
        "nodes": [
          {
            "id": "tab",
            "label": "점토판",
            "role": "메트 소장",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "num",
            "label": "수 표시",
            "role": "원형 자국",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "grain",
            "label": "곡물 기호",
            "role": "그림 문자",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "say",
            "label": "인도·배분",
            "role": "가능성 높음",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "tab",
            "to": "num",
            "dir": "none"
          },
          {
            "from": "tab",
            "to": "grain",
            "dir": "none"
          },
          {
            "from": "tab",
            "to": "say"
          }
        ],
        "highlight": [
          "say"
        ]
      },
      "takeaway": "**인도·배분** 기록일 **가능성**이 높다",
      "narration": "미술관은 보리와 에머밀의 인도·배분을 기록했을 가능성이 높다고 설명한다.",
      "mentions": [
        "인도·배분",
        "가능성"
      ]
    },
    {
      "label": "경계",
      "title": "동사가 없어 확정은 어렵다",
      "subtitle": "증거가 아닌 것",
      "diagram": {
        "nodes": [
          {
            "id": "tab",
            "label": "점토판",
            "role": "메트 소장",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "num",
            "label": "수 표시",
            "role": "원형 자국",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "grain",
            "label": "곡물 기호",
            "role": "그림 문자",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "say",
            "label": "인도·배분",
            "role": "가능성 높음",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "verb",
            "label": "동사 없는 기록",
            "role": "해석 불확실",
            "x": 2,
            "y": 150,
            "tone": "warn"
          },
          {
            "id": "no",
            "label": "왕의 세금",
            "role": "증거 아님",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "tab",
            "to": "num",
            "dir": "none"
          },
          {
            "from": "tab",
            "to": "grain",
            "dir": "none"
          },
          {
            "from": "tab",
            "to": "say"
          },
          {
            "from": "say",
            "to": "verb",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "verb",
          "no"
        ]
      },
      "takeaway": "**동사 없는 기록**이라 거래를 확정하기 어렵다",
      "narration": "초기 문서에는 동사가 없어 해석이 불확실하다. 100가구의 납부나 왕의 세금에 대해서라면 이 유물은 ‘증거 아님’이다.",
      "mentions": [
        "동사 없는 기록",
        "왕의 세금",
        "증거 아님"
      ]
    }
  ]
};
export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-ag-lim",
  "tag": "인과의 경계",
  "question": "잉여가 국가를 만들까?",
  "scenes": [
    {
      "label": "여지",
      "title": "잉여는 여지를 살릴 뿐",
      "subtitle": "걷기 좋은 대상",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "전문 노동 부양",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "g",
            "label": "곡물",
            "role": "걷고 쌓기 쉬움",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "s",
            "to": "g",
            "dir": "none"
          }
        ],
        "highlight": [
          "s",
          "g"
        ]
      },
      "takeaway": "**잉여**는 여지를 주고 **곡물**은 걷기 쉬울 수 있다",
      "narration": "잉여는 전문 노동 부양의 여지를 주고, 곡물은 걷고 쌓기 쉬워서 좋은 대상이 될 수 있다.",
      "mentions": [
        "잉여",
        "곡물",
        "전문 노동 부양"
      ]
    },
    {
      "label": "다른 길",
      "title": "모두 같은 국가는 아니었다",
      "subtitle": "비교 사례",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "전문 노동 부양",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "g",
            "label": "곡물",
            "role": "걷고 쌓기 쉬움",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "o",
            "label": "다른 조직",
            "role": "목축·교역 중심",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "s",
            "to": "g",
            "dir": "none"
          },
          {
            "from": "s",
            "to": "o",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "o"
        ]
      },
      "takeaway": "**다른 조직**을 만든 곳도 있다",
      "narration": "농업 잉여가 있는 모든 사회가 같은 국가를 만들지는 않았고 목축·교역 중심의 다른 조직도 있었다.",
      "mentions": [
        "다른 조직",
        "목축·교역 중심"
      ]
    },
    {
      "label": "순서",
      "title": "시간 순서는 인과가 아니다",
      "subtitle": "더 필요한 것",
      "diagram": {
        "nodes": [
          {
            "id": "s",
            "label": "잉여",
            "role": "전문 노동 부양",
            "x": 2,
            "y": 2,
            "tone": "store"
          },
          {
            "id": "g",
            "label": "곡물",
            "role": "걷고 쌓기 쉬움",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "o",
            "label": "다른 조직",
            "role": "목축·교역 중심",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "t",
            "label": "함께 성장",
            "role": "문자·도시 등",
            "x": 2,
            "y": 224,
            "tone": "warn"
          },
          {
            "id": "n",
            "label": "더 필요",
            "role": "비교·연대",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "s",
            "to": "g",
            "dir": "none"
          },
          {
            "from": "s",
            "to": "o",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "t",
            "to": "n",
            "dir": "none"
          }
        ],
        "highlight": [
          "t",
          "n"
        ]
      },
      "takeaway": "**함께 성장**만으로 원인을 정할 수 없다",
      "narration": "문자·도시 등이 함께 성장해도 어느 하나가 혼자 만들었다고 하려면 비교·연대가 더 필요하다.",
      "mentions": [
        "함께 성장",
        "비교·연대"
      ]
    }
  ]
};
