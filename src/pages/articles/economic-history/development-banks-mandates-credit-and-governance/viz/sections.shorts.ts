import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·mechanism 절은 기존 그림이 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-over",
  "tag": "1절 대출 장부",
  "question": "빈칸은 다 메워질까?",
  "scenes": [
    {
      "label": "위기 전",
      "title": "빌린 돈은 130이다",
      "subtitle": "설명용 장부(가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "총 130",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "pb",
            "label": "민간 대출",
            "role": "100",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "db",
            "label": "개발은행",
            "role": "30",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "pb",
            "to": "record"
          },
          {
            "from": "db",
            "to": "record"
          }
        ],
        "highlight": [
          "pb",
          "db"
        ]
      },
      "takeaway": "**민간 대출** 100과 **개발은행** 30",
      "narration": "(가정) 위기 전 기록 한 줄에는 민간 대출 100과 개발은행 30이 적혀 있다.",
      "mentions": [
        "기록 한 줄",
        "민간 대출",
        "개발은행"
      ]
    },
    {
      "label": "위기 뒤",
      "title": "총대출은 120이 된다",
      "subtitle": "25 줄고 15 늘고",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "총 120",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "pb",
            "label": "민간 대출",
            "role": "75",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "db",
            "label": "개발은행",
            "role": "45",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "gap",
            "label": "남은 빈칸",
            "role": "10",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "pb",
            "to": "record"
          },
          {
            "from": "db",
            "to": "record"
          }
        ],
        "highlight": [
          "gap"
        ]
      },
      "takeaway": "**남은 빈칸**은 10이다",
      "narration": "(가정) 민간 대출이 75로 줄고 개발은행이 45로 늘면 기록 한 줄의 남은 빈칸은 10이다.",
      "mentions": [
        "기록 한 줄",
        "민간 대출",
        "개발은행",
        "남은 빈칸"
      ]
    },
    {
      "label": "물음",
      "title": "국유은행이 많으면 좋을까",
      "subtitle": "함께 물을 것",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "총 120",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "new",
            "label": "채운 것?",
            "role": "바꾼 것?",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "who",
            "label": "손실·개입",
            "role": "누가 감당?",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "new"
          },
          {
            "from": "record",
            "to": "who"
          }
        ],
        "highlight": [
          "new",
          "who"
        ]
      },
      "takeaway": "**채운 것**인지, **손실·개입**은 누구 몫인지",
      "narration": "이 장부만으로는 결론이 나지 않는다. 기록 한 줄의 돈이 시장의 빈칸을 채운 것인지 민간이 할 대출을 바꾼 것인지, 손실·개입은 누가 감당하는지 물어야 한다.",
      "mentions": [
        "기록 한 줄",
        "채운 것",
        "바꾼 것",
        "손실·개입"
      ]
    }
  ]
};

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-box",
  "tag": "2절 다섯 칸",
  "question": "돈은 어떤 칸을 지날까?",
  "scenes": [
    {
      "label": "임무",
      "title": "무엇을 지원할지 정한다",
      "subtitle": "첫째·둘째 칸",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "대출 후보",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "plan",
            "label": "정책 임무",
            "role": "지원 대상",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "fund",
            "label": "자금 조달",
            "role": "비용·만기",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "plan"
          },
          {
            "from": "plan",
            "to": "fund"
          }
        ],
        "highlight": [
          "plan",
          "fund"
        ]
      },
      "takeaway": "**정책 임무**와 **자금 조달**",
      "narration": "기록 한 줄은 먼저 정책 임무가 정한 대상이어야 한다. 자금 조달은 출자·채권·예금·보증 등이고 비용과 만기가 다르다.",
      "mentions": [
        "기록 한 줄",
        "정책 임무",
        "자금 조달"
      ]
    },
    {
      "label": "심사",
      "title": "심사하고 손실을 나눈다",
      "subtitle": "셋째·넷째 칸",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "대출 한 건",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "plan",
            "label": "정책 임무",
            "role": "지원 대상",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "fund",
            "label": "자금 조달",
            "role": "비용·만기",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "pick",
            "label": "선별",
            "role": "상환·편익",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "loss",
            "label": "손실 부담",
            "role": "자본·재정",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "plan"
          },
          {
            "from": "plan",
            "to": "fund"
          },
          {
            "from": "fund",
            "to": "pick",
            "dir": "none"
          },
          {
            "from": "pick",
            "to": "loss"
          }
        ],
        "highlight": [
          "pick",
          "loss"
        ]
      },
      "takeaway": "**선별** 뒤의 연체는 **손실 부담**이 된다",
      "narration": "기록 한 줄은 선별에서 상환 능력과 공공 편익을 함께 본다. 연체가 나면 손실 부담이 자본·충당금·재정으로 돌아간다.",
      "mentions": [
        "기록 한 줄",
        "선별",
        "손실 부담"
      ]
    },
    {
      "label": "퇴출",
      "title": "언제 줄일지도 정한다",
      "subtitle": "다섯째 칸",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "위기 지원",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "exit",
            "label": "퇴출",
            "role": "회복 뒤 줄임",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "perk",
            "label": "상시 특혜",
            "role": "기준이 없으면",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "exit"
          },
          {
            "from": "exit",
            "to": "perk"
          }
        ],
        "highlight": [
          "exit",
          "perk"
        ]
      },
      "takeaway": "**퇴출** 기준이 없으면 **상시 특혜**가 될 수 있다",
      "narration": "기록 한 줄이 위기 지원이라면 신용 회복 뒤에 줄일 퇴출 기준이 필요하다. 없으면 임시 완충이 상시 특혜가 될 수 있다.",
      "mentions": [
        "기록 한 줄",
        "퇴출",
        "상시 특혜"
      ]
    }
  ]
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-time",
  "tag": "4절 임무의 변천",
  "question": "임무는 어떻게 바뀌었나?",
  "scenes": [
    {
      "label": "19~20세기",
      "title": "긴 만기 자본을 모은다",
      "subtitle": "토지·농업에서 복구까지",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "긴 만기 돈",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "farm",
            "label": "농업 금융",
            "role": "19세기",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "ind",
            "label": "산업·복구",
            "role": "20세기",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "farm"
          },
          {
            "from": "farm",
            "to": "ind"
          }
        ],
        "highlight": [
          "farm",
          "ind"
        ]
      },
      "takeaway": "**농업 금융**에서 **산업·복구**로",
      "narration": "기록 한 줄 같은 긴 만기 자본을 19세기에는 농업 금융기관과 우편저축이, 20세기에는 산업·복구 기관이 모았다.",
      "mentions": [
        "기록 한 줄",
        "농업 금융",
        "산업·복구"
      ]
    },
    {
      "label": "전후",
      "title": "전쟁 뒤에 세운 은행들",
      "subtitle": "1944~1952년",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "재건 자금",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "ibrd",
            "label": "IBRD",
            "role": "1944년 7월",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "kfw",
            "label": "KfW·BNDE",
            "role": "1948·1952년",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "ibrd"
          },
          {
            "from": "record",
            "to": "kfw"
          }
        ],
        "highlight": [
          "ibrd",
          "kfw"
        ]
      },
      "takeaway": "**IBRD**, **KfW**, **BNDE**가 차례로 섰다",
      "narration": "기록 한 줄의 재건 자금을 맡을 기관으로 1944년 IBRD, 1948년 KfW, 1952년 BNDE가 만들어졌다.",
      "mentions": [
        "기록 한 줄",
        "IBRD",
        "KfW",
        "BNDE"
      ]
    },
    {
      "label": "자유화",
      "title": "줄이거나 민영화하기도 했다",
      "subtitle": "1980~1990년대",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "정책 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "why",
            "label": "부실·정치",
            "role": "축소의 이유",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "cut",
            "label": "축소·민영",
            "role": "1980~90년대",
            "x": 158,
            "y": 76,
            "tone": "muted"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "why"
          },
          {
            "from": "why",
            "to": "cut"
          }
        ],
        "highlight": [
          "why",
          "cut"
        ]
      },
      "takeaway": "**부실·정치**를 이유로 **축소·민영**이 있었다",
      "narration": "기록 한 줄 같은 정책 대출은 부실·정치 대출을 이유로 1980~1990년대 금융 자유화 때 축소·민영을 겪기도 했다.",
      "mentions": [
        "기록 한 줄",
        "부실·정치",
        "축소·민영"
      ]
    },
    {
      "label": "다시",
      "title": "위기 뒤 다시 커졌다",
      "subtitle": "2008년 이후",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "정책 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "again",
            "label": "경기대응",
            "role": "2008·팬데믹",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "green",
            "label": "기후·디지털",
            "role": "새 임무",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "again"
          },
          {
            "from": "again",
            "to": "green"
          }
        ],
        "highlight": [
          "again",
          "green"
        ]
      },
      "takeaway": "**경기대응**이 커지고 **기후·디지털**이 더해졌다",
      "narration": "2008년 위기와 팬데믹 뒤 기록 한 줄 같은 경기대응 대출·보증이 다시 커졌고, 최근에는 기후·디지털 전환이 새 임무가 됐다.",
      "mentions": [
        "기록 한 줄",
        "경기대응",
        "기후·디지털"
      ]
    }
  ]
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-need",
  "tag": "5절 필요와 실패",
  "question": "왜 필요하고 어떻게 틀릴까?",
  "scenes": [
    {
      "label": "긴 회수",
      "title": "한 기업이 다 가져가지 못한다",
      "subtitle": "긴 만기와 외부효과",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "긴 사업",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "long",
            "label": "긴 회수",
            "role": "전력망·철도",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "spill",
            "label": "외부효과",
            "role": "사회가 누림",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "long"
          },
          {
            "from": "record",
            "to": "spill"
          }
        ],
        "highlight": [
          "long",
          "spill"
        ]
      },
      "takeaway": "**긴 회수**와 **외부효과**는 돈을 머뭇거리게 한다",
      "narration": "기록 한 줄이 전력망·철도·연구개발 대출이면 긴 회수가 걸리고, 외부효과의 편익을 한 기업이 다 받지 못한다.",
      "mentions": [
        "기록 한 줄",
        "긴 회수",
        "외부효과"
      ]
    },
    {
      "label": "새 기업",
      "title": "담보와 기록이 모자란다",
      "subtitle": "세 가지 도구",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "새 기업",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "thin",
            "label": "빈칸",
            "role": "담보·기록",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "tool",
            "label": "개발은행",
            "role": "보증·공동금융",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "thin"
          },
          {
            "from": "thin",
            "to": "tool"
          }
        ],
        "highlight": [
          "thin",
          "tool"
        ]
      },
      "takeaway": "**개발은행**은 **빈칸**을 줄일 수 있다",
      "narration": "기록 한 줄이 새 중소기업의 것이면 담보와 거래 기록의 빈칸이 있다. 개발은행은 보증·장기대출·공동금융으로 이를 줄일 수 있다.",
      "mentions": [
        "기록 한 줄",
        "빈칸",
        "개발은행"
      ]
    },
    {
      "label": "실패",
      "title": "정부 보증이 위험을 없애지는 않는다",
      "subtitle": "필요한 안전장치",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "묶인 자원",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "pol",
            "label": "정치 개입",
            "role": "손실 은폐",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "guard",
            "label": "안전장치",
            "role": "심사·퇴출 검토",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "pol",
            "to": "record"
          },
          {
            "from": "record",
            "to": "guard"
          }
        ],
        "highlight": [
          "pol",
          "guard"
        ]
      },
      "takeaway": "**정치 개입**에는 **안전장치**가 필요하다",
      "narration": "정치 개입이나 손실 은폐는 기록 한 줄의 돈을 생산성 낮은 기업에 묶는다. 임무·독립 심사·공개 같은 안전장치와 퇴출 검토가 필요하다.",
      "mentions": [
        "기록 한 줄",
        "정치 개입",
        "안전장치",
        "퇴출 검토"
      ]
    }
  ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-names",
  "tag": "6절 세 이름",
  "question": "무엇을 더했을까?",
  "scenes": [
    {
      "label": "추가성",
      "title": "없었다면 생겼을까",
      "subtitle": "첫 번째 이름",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "대출 15",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "without",
            "label": "공공 없이",
            "role": "생겼을까?",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "addi",
            "label": "추가성",
            "role": "새로 더한 몫",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "without"
          },
          {
            "from": "without",
            "to": "addi"
          }
        ],
        "highlight": [
          "addi"
        ]
      },
      "takeaway": "**추가성**은 **공공 없이**를 따져 본 몫이다",
      "narration": "기록 한 줄의 15가 공공 없이도 같은 크기와 때에 생겼을 대출인지 묻는다. 그렇지 않은 부분이 추가성이다.",
      "mentions": [
        "기록 한 줄",
        "공공 없이",
        "추가성"
      ]
    },
    {
      "label": "경기대응",
      "title": "줄어들 때 늘린다",
      "subtitle": "두 번째 이름",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "위기의 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fall",
            "label": "민간 위축",
            "role": "신용 감소",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "cycle",
            "label": "경기대응",
            "role": "대출·보증",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "fall",
            "to": "record"
          },
          {
            "from": "cycle",
            "to": "record"
          }
        ],
        "highlight": [
          "cycle"
        ]
      },
      "takeaway": "**경기대응**은 **민간 위축**을 완충한다",
      "narration": "민간 위축으로 신용이 급히 줄 때 기록 한 줄에 대출·보증을 더해 완충하는 행동이 경기대응 금융이다.",
      "mentions": [
        "기록 한 줄",
        "민간 위축",
        "경기대응"
      ]
    },
    {
      "label": "지배구조",
      "title": "누가 정하고 누가 책임지나",
      "subtitle": "세 번째 이름",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "대출의 규칙",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "rule",
            "label": "임무",
            "role": "문제·위험",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "gov",
            "label": "지배구조",
            "role": "권한·공개",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "rule"
          },
          {
            "from": "rule",
            "to": "gov"
          }
        ],
        "highlight": [
          "rule",
          "gov"
        ],
        "marks": [
          {
            "x": 144,
            "y": 206,
            "text": "총대출 증가 ≠ 추가성의 증명",
            "anchor": "middle"
          }
        ]
      },
      "takeaway": "**총대출 증가**만으로는 아무것도 증명되지 않는다",
      "narration": "기록 한 줄을 누가 어떤 임무로 결정하고 감독할지 묶은 것이 지배구조다. 총대출 증가만으로 추가성과 공공 편익을 증명할 수 없다.",
      "mentions": [
        "기록 한 줄",
        "임무",
        "지배구조",
        "총대출 증가"
      ]
    }
  ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-db-src",
  "tag": "8절 2017년 조사",
  "question": "실제 조사는 무엇을 말하나?",
  "scenes": [
    {
      "label": "응답",
      "title": "64곳 가운데 절반",
      "subtitle": "세계은행 조사",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "조사 결과",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "all",
            "label": "응답 64곳",
            "role": "개발은행",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "half",
            "label": "절반",
            "role": "대출·보증↑",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "all",
            "to": "half"
          }
        ],
        "highlight": [
          "all",
          "half"
        ]
      },
      "takeaway": "**응답 64곳**의 **절반**이 늘렸다고 보고됐다",
      "narration": "기록 한 줄로 옮기면, 2017년 조사에 응답 64곳 가운데 절반이 2007~2008년 위기 때 대출이나 보증을 늘렸다고 보고서는 전한다.",
      "mentions": [
        "기록 한 줄",
        "응답 64곳",
        "절반"
      ]
    },
    {
      "label": "과거",
      "title": "두 증가율은 따로 읽는다",
      "subtitle": "2007~2009년",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "과거 조사",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "db",
            "label": "표본 은행",
            "role": "평균 36%↑",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "pc",
            "label": "민간신용",
            "role": "10%↑",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "db",
            "to": "pc",
            "dir": "none"
          }
        ],
        "highlight": [
          "db",
          "pc"
        ]
      },
      "takeaway": "**표본 은행** 36%, **민간신용** 10% 증가",
      "narration": "과거 조사의 기록 한 줄은 2007~2009년 표본 은행 대출 평균 36% 증가와 조사국 민간신용 10% 증가다.",
      "mentions": [
        "기록 한 줄",
        "표본 은행",
        "민간신용"
      ]
    },
    {
      "label": "되돌림",
      "title": "회복 뒤에 거둔 곳은 41%",
      "subtitle": "남은 한계",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "위기 조치",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "undo",
            "label": "되돌림",
            "role": "41%뿐",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "limit",
            "label": "인과 아님",
            "role": "정의도 다름",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "undo"
          },
          {
            "from": "undo",
            "to": "limit",
            "dir": "none"
          }
        ],
        "highlight": [
          "undo",
          "limit"
        ]
      },
      "takeaway": "**되돌림**은 41%뿐이고 **인과**의 증거는 아니다",
      "narration": "민간 대출이 회복된 뒤 경기대응 조치의 되돌림은 41%뿐이었다. 기록 한 줄의 수치는 인과효과가 아니며 기관마다 정의도 다르다.",
      "mentions": [
        "기록 한 줄",
        "되돌림",
        "인과"
      ]
    }
  ]
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-comp",
  "tag": "9절 조건",
  "question": "어떤 조건이 붙을까?",
  "scenes": [
    {
      "label": "역할",
      "title": "민간이 덜 주는 곳을 맡는다",
      "subtitle": "세계은행의 설명",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "부족한 신용",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "gap",
            "label": "민간 부족",
            "role": "가계·기업",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "dfi",
            "label": "개발금융",
            "role": "신용·역량",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "gap",
            "to": "dfi"
          }
        ],
        "highlight": [
          "gap",
          "dfi"
        ]
      },
      "takeaway": "**개발금융**은 **민간 부족**을 맡을 수 있다",
      "narration": "기록 한 줄의 가계나 기업에 민간 부족이 있으면 개발금융 기관이 신용과 역량 지원을 맡을 수 있다고 세계은행은 설명한다.",
      "mentions": [
        "기록 한 줄",
        "민간 부족",
        "개발금융"
      ]
    },
    {
      "label": "전제",
      "title": "역할에는 전제가 있다",
      "subtitle": "위기의 경기대응",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "위기 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "mandate",
            "label": "분명한 임무",
            "role": "잘 정할 것",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "gov",
            "label": "지배구조",
            "role": "건전할 것",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "mandate"
          },
          {
            "from": "mandate",
            "to": "gov",
            "dir": "none"
          }
        ],
        "highlight": [
          "mandate",
          "gov"
        ]
      },
      "takeaway": "**분명한 임무**와 **지배구조**가 전제다",
      "narration": "기록 한 줄 같은 위기 대출로 경기대응 역할을 했더라도, 분명한 임무와 건전한 지배구조가 전제라고 강조한다.",
      "mentions": [
        "기록 한 줄",
        "분명한 임무",
        "지배구조"
      ]
    },
    {
      "label": "확인",
      "title": "말 한마디로는 부족하다",
      "subtitle": "사례마다 확인",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "개별 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "why",
            "label": "고칠 문제",
            "role": "정보·만기",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "out",
            "label": "밀어내기",
            "role": "민간자금",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "why"
          },
          {
            "from": "why",
            "to": "out",
            "dir": "none"
          }
        ],
        "highlight": [
          "why",
          "out"
        ],
        "marks": [
          {
            "x": 144,
            "y": 206,
            "text": "보조금·위험 공개 여부",
            "anchor": "middle"
          }
        ]
      },
      "takeaway": "**고칠 문제**와 **밀어내기**를 사례마다 본다",
      "narration": "시장실패라는 말만으로 기록 한 줄을 정당화할 수 없다. 고칠 문제, 보조금·위험의 공개, 민간자금 밀어내기 여부를 확인한다.",
      "mentions": [
        "기록 한 줄",
        "고칠 문제",
        "공개",
        "밀어내기"
      ]
    }
  ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-lim",
  "tag": "10절 경계",
  "question": "어디까지 같이 볼까?",
  "scenes": [
    {
      "label": "유형",
      "title": "이름이 비슷해도 다르다",
      "subtitle": "조달과 감독",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "어느 기관?",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "bank",
            "label": "국유 상업",
            "role": "예금을 받음",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "other",
            "label": "기금·보증",
            "role": "다자은행도",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "bank"
          },
          {
            "from": "record",
            "to": "other"
          }
        ],
        "highlight": [
          "bank",
          "other"
        ]
      },
      "takeaway": "**국유 상업**과 **기금·보증** 기관은 다르다",
      "narration": "기록 한 줄을 빌려준 곳이 국유 상업은행인지, 기금·보증 기관이나 다자개발은행인지에 따라 조달과 감독이 다르다.",
      "mentions": [
        "기록 한 줄",
        "국유 상업",
        "기금·보증"
      ]
    },
    {
      "label": "수단",
      "title": "대출이 아닌 것도 있다",
      "subtitle": "섞지 않기",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "어떤 수단?",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "cb",
            "label": "중앙은행",
            "role": "유동성 공급",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "sub",
            "label": "재정",
            "role": "보조금",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [],
        "highlight": [
          "cb",
          "sub"
        ]
      },
      "takeaway": "**중앙은행** 유동성과 **재정** 보조금은 다른 수단",
      "narration": "기록 한 줄이 중앙은행의 유동성이나 재정의 보조금이라면 개발은행 대출과 같은 수단이 아니다.",
      "mentions": [
        "기록 한 줄",
        "중앙은행",
        "재정"
      ]
    },
    {
      "label": "시간",
      "title": "성과는 늦게 드러난다",
      "subtitle": "여러 해 뒤",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "위기 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "now",
            "label": "단기 고용",
            "role": "지켰을 수도",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "later",
            "label": "장기 결과",
            "role": "부실 연장?",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "now"
          },
          {
            "from": "now",
            "to": "later"
          }
        ],
        "highlight": [
          "now",
          "later"
        ]
      },
      "takeaway": "**단기 고용**과 **장기 결과**는 다를 수 있다",
      "narration": "기록 한 줄이 단기 고용을 지켰어도 장기 결과는 부실기업의 연장일 수 있다. 회수율과 성과는 여러 해 뒤에 나타난다.",
      "mentions": [
        "기록 한 줄",
        "단기 고용",
        "장기 결과"
      ]
    }
  ]
};
