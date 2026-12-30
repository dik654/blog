import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·mechanism·comparison 절은 기존 그림이 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-insol-over",
  "tag": "1절 빚과 자산",
  "question": "멈출까, 돌릴까?",
  "scenes": [
    {
      "label": "장부",
      "title": "빚 100과 자산 70",
      "subtitle": "설명용 장부(가정)",
      "diagram": {
        "nodes": [
          {
            "id": "asset",
            "label": "회사 자산",
            "role": "70",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "debt",
            "label": "갚을 빚",
            "role": "40·10·50",
            "x": 2,
            "y": 2,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "asset",
            "to": "debt",
            "dir": "none"
          }
        ],
        "highlight": [
          "asset",
          "debt"
        ]
      },
      "takeaway": "**갚을 빚** 100이 **회사 자산** 70보다 많다",
      "narration": "(가정) 회사 자산은 70이고 갚을 빚은 담보 40, 우선 10, 일반 50이다.",
      "mentions": [
        "회사 자산",
        "갚을 빚"
      ]
    },
    {
      "label": "팔기",
      "title": "팔고 닫으면 15가 남는다",
      "subtitle": "청산",
      "diagram": {
        "nodes": [
          {
            "id": "debt",
            "label": "갚을 빚",
            "role": "40·10·50",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "asset",
            "label": "회사 자산",
            "role": "70",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "sell",
            "label": "팔고 닫기",
            "role": "비용 5",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "left",
            "label": "일반 몫 15",
            "role": "30%",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "asset",
            "to": "sell"
          },
          {
            "from": "sell",
            "to": "left"
          }
        ],
        "highlight": [
          "sell",
          "left"
        ]
      },
      "takeaway": "**팔고 닫기**에서는 **일반 몫 15**다",
      "narration": "(가정) 팔고 닫기를 택하면 비용 5를 빼고 앞선 50을 준 뒤 일반 몫 15가 남는다.",
      "mentions": [
        "팔고 닫기",
        "일반 몫 15"
      ]
    },
    {
      "label": "살리기",
      "title": "계속 돌리면 35를 줄 수 있다",
      "subtitle": "재조정",
      "diagram": {
        "nodes": [
          {
            "id": "debt",
            "label": "갚을 빚",
            "role": "40·10·50",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "asset",
            "label": "회사 자산",
            "role": "70",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "sell",
            "label": "팔고 닫기",
            "role": "비용 5",
            "x": 158,
            "y": 150,
            "tone": "muted"
          },
          {
            "id": "left",
            "label": "일반 몫 15",
            "role": "30%",
            "x": 2,
            "y": 150,
            "tone": "muted"
          },
          {
            "id": "run",
            "label": "계속 운영",
            "role": "가치 95",
            "x": 158,
            "y": 224,
            "tone": "accent"
          },
          {
            "id": "more",
            "label": "일반 몫 35",
            "role": "70%",
            "x": 2,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "asset",
            "to": "sell"
          },
          {
            "from": "sell",
            "to": "left"
          },
          {
            "from": "run",
            "to": "more"
          }
        ],
        "highlight": [
          "run",
          "more"
        ]
      },
      "takeaway": "**계속 운영**이 되면 **일반 몫 35**도 가능하다",
      "narration": "주문과 기술을 살려 계속 운영할 가치가 95라는 가정에서는 일반 몫 35를 돌려줄 수 있다.",
      "mentions": [
        "계속 운영",
        "일반 몫 35"
      ]
    }
  ]
};

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-insol-box",
  "tag": "2절 회사의 구조",
  "question": "무엇을 나눠 보나?",
  "scenes": [
    {
      "label": "법인",
      "title": "회사는 주주와 다른 당사자",
      "subtitle": "별도의 재산",
      "diagram": {
        "nodes": [
          {
            "id": "co",
            "label": "회사",
            "role": "재산과 빚",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "owner",
            "label": "주주",
            "role": "출자한 사람",
            "x": 2,
            "y": 2,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "owner",
            "to": "co",
            "label": "출자"
          }
        ],
        "highlight": [
          "co"
        ]
      },
      "takeaway": "**회사**는 **주주**와 따로 재산을 갖는다",
      "narration": "회사는 주주 개인과 구분된 계약 당사자로 재산을 갖고 돈을 빌린다.",
      "mentions": [
        "회사",
        "주주"
      ]
    },
    {
      "label": "유한",
      "title": "손실은 보통 출자액 안에서 멈춘다",
      "subtitle": "유한책임",
      "diagram": {
        "nodes": [
          {
            "id": "owner",
            "label": "주주",
            "role": "출자한 사람",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "co",
            "label": "회사",
            "role": "재산과 빚",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "limit",
            "label": "유한책임",
            "role": "출자액까지",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "except",
            "label": "남는 책임",
            "role": "보증·사기",
            "x": 2,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "owner",
            "to": "co",
            "label": "출자"
          },
          {
            "from": "owner",
            "to": "limit",
            "dir": "none"
          },
          {
            "from": "limit",
            "to": "except",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "limit",
          "except"
        ]
      },
      "takeaway": "**유한책임**이 있어도 **남는 책임**이 있다",
      "narration": "유한책임은 보통 주주의 손실을 출자액 안에 묶는다. 회사 재산이나 보증·사기 책임처럼 남는 책임까지 없애지는 않는다.",
      "mentions": [
        "유한책임",
        "남는 책임",
        "주주"
      ]
    },
    {
      "label": "담보",
      "title": "담보는 특정 자산에 먼저 닿는다",
      "subtitle": "우선권",
      "diagram": {
        "nodes": [
          {
            "id": "co",
            "label": "회사",
            "role": "재산과 빚",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "lien",
            "label": "담보",
            "role": "특정 자산",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "lender",
            "label": "담보채권자",
            "role": "먼저 받음",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "co",
            "to": "lien"
          },
          {
            "from": "lien",
            "to": "lender"
          }
        ],
        "highlight": [
          "lien",
          "lender"
        ]
      },
      "takeaway": "**담보**는 특정 자산의 우선권을 정한다",
      "narration": "담보를 잡은 담보채권자는 그 특정 자산에서 먼저 받을 권리를 가진다.",
      "mentions": [
        "담보",
        "담보채권자"
      ]
    },
    {
      "label": "지급불능",
      "title": "멈춘 뒤 두 길 중 하나",
      "subtitle": "지급불능 뒤",
      "diagram": {
        "nodes": [
          {
            "id": "co",
            "label": "회사",
            "role": "지급불능",
            "x": 158,
            "y": 2,
            "tone": "warn"
          },
          {
            "id": "stop",
            "label": "개별 회수",
            "role": "잠시 멈춤",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "two",
            "label": "두 갈래",
            "role": "청산·재조정",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "co",
            "to": "stop"
          },
          {
            "from": "stop",
            "to": "two"
          }
        ],
        "highlight": [
          "stop",
          "two"
        ]
      },
      "takeaway": "**개별 회수**를 멈추고 **청산**이나 **재조정**을 고른다",
      "narration": "지급불능이 오면 개별 회수를 잠시 멈추고 같은 순위의 채권을 함께 다룬다. 영업의 가치가 더 크면 청산 대신 재조정을 택한다.",
      "mentions": [
        "개별 회수",
        "청산",
        "재조정"
      ]
    }
  ]
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-insol-pic",
  "tag": "4절 법의 연혁",
  "question": "규칙은 왜 자랐나?",
  "scenes": [
    {
      "label": "교역",
      "title": "장거리 거래가 약속의 규칙을 키웠다",
      "subtitle": "장거리 교역",
      "diagram": {
        "nodes": [
          {
            "id": "trade",
            "label": "장거리 교역",
            "role": "상인의 약속",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "tools",
            "label": "어음·대리",
            "role": "보험·동업",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "trade",
            "to": "tools"
          }
        ],
        "highlight": [
          "tools"
        ]
      },
      "takeaway": "**장거리 교역**이 **어음·대리** 같은 규칙을 키웠다",
      "narration": "장거리 교역은 어음·대리·보험·동업 규칙을 키웠다.",
      "mentions": [
        "장거리 교역",
        "어음·대리"
      ]
    },
    {
      "label": "회사법",
      "title": "큰 사업이 별도 법인격을 요구했다",
      "subtitle": "1855 · 1856년",
      "diagram": {
        "nodes": [
          {
            "id": "trade",
            "label": "장거리 교역",
            "role": "상인의 약속",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "tools",
            "label": "어음·대리",
            "role": "보험·동업",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "big",
            "label": "철도와 공장",
            "role": "여러 투자자",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "act",
            "label": "영국 회사법",
            "role": "1855·1856",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "trade",
            "to": "tools"
          },
          {
            "from": "tools",
            "to": "big"
          },
          {
            "from": "big",
            "to": "act"
          }
        ],
        "highlight": [
          "big",
          "act"
        ]
      },
      "takeaway": "**철도와 공장**의 자본 모집이 법을 요구했다",
      "narration": "철도와 공장은 여러 투자자의 돈을 모았다. 영국 회사법은 1855년 유한책임법을 거쳐 1856년 주식회사법으로 설립과 규율을 묶었다.",
      "mentions": [
        "철도와 공장",
        "영국 회사법"
      ]
    },
    {
      "label": "범위",
      "title": "처벌에서 청산과 재조정으로",
      "subtitle": "19세기 이후",
      "diagram": {
        "nodes": [
          {
            "id": "act",
            "label": "영국 회사법",
            "role": "1855·1856",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "jail",
            "label": "처벌·감금",
            "role": "실패한 채무자",
            "x": 2,
            "y": 150,
            "tone": "muted"
          },
          {
            "id": "wide",
            "label": "청산·면책",
            "role": "사업 재조정",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "jail",
            "to": "wide"
          }
        ],
        "highlight": [
          "jail",
          "wide"
        ]
      },
      "takeaway": "**처벌·감금** 중심에서 **청산·면책**으로 넓어졌다",
      "narration": "19세기 이후 여러 나라는 처벌·감금 중심의 처리에서 청산·면책과 살아 있는 사업의 재조정으로 범위를 넓혔다.",
      "mentions": [
        "처벌·감금",
        "청산·면책"
      ]
    },
    {
      "label": "현대",
      "title": "법전과 모델법",
      "subtitle": "1978 · 1997년",
      "diagram": {
        "nodes": [
          {
            "id": "wide",
            "label": "청산·면책",
            "role": "사업 재조정",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "us",
            "label": "미국 11편",
            "role": "1978년",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "model",
            "label": "국경 간 도산",
            "role": "1997 모델법",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "us",
            "to": "model",
            "dir": "none",
            "dashed": true
          },
          {
            "from": "model",
            "to": "wide",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "us",
          "model"
        ]
      },
      "takeaway": "**국경 간 도산**은 1997년 모델법이 나왔다",
      "narration": "미국 11편은 1978년에 제정돼 청산을 7장, 재조정을 11장에 두었다. 국경 간 도산에는 UNCITRAL이 1997년 모델법을 채택했다.",
      "mentions": [
        "미국 11편",
        "국경 간 도산"
      ]
    }
  ]
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-insol-need",
  "tag": "5절 중지",
  "question": "왜 잠시 멈추나?",
  "scenes": [
    {
      "label": "압류",
      "title": "각자 빨리 가져가면",
      "subtitle": "개별 추심",
      "diagram": {
        "nodes": [
          {
            "id": "cred",
            "label": "채권자들",
            "role": "각자 압류",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "plant",
            "label": "살아 있는 공장",
            "role": "조각난다",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "cred",
            "to": "plant"
          }
        ],
        "highlight": [
          "plant"
        ]
      },
      "takeaway": "**채권자들**이 따로 압류하면 공장이 조각난다",
      "narration": "채권자들이 기계·재고·계좌를 따로 압류하면 살아 있는 공장은 주문을 끝내지 못한다.",
      "mentions": [
        "채권자들",
        "살아 있는 공장"
      ]
    },
    {
      "label": "중지",
      "title": "잠시 멈추고 두 값을 견준다",
      "subtitle": "중지와 공동 절차",
      "diagram": {
        "nodes": [
          {
            "id": "cred",
            "label": "채권자들",
            "role": "각자 압류",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "plant",
            "label": "살아 있는 공장",
            "role": "주문을 이어감",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "stay",
            "label": "중지",
            "role": "추심을 멈춤",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "cmp",
            "label": "두 가치 비교",
            "role": "청산 대 계속",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "cred",
            "to": "stay"
          },
          {
            "from": "stay",
            "to": "cmp"
          }
        ],
        "highlight": [
          "stay",
          "cmp"
        ]
      },
      "takeaway": "**중지**가 **두 가치 비교**의 시간을 만든다",
      "narration": "중지와 공동 절차는 압류 경쟁을 멈추고 두 가치 비교를 할 시간을 만든다. 미국 1978년 법 362조에서는 신청서 제출만으로 걸린다.",
      "mentions": [
        "중지",
        "두 가치 비교"
      ]
    },
    {
      "label": "지연",
      "title": "살릴 수 없는데 붙잡으면",
      "subtitle": "반대쪽 위험",
      "diagram": {
        "nodes": [
          {
            "id": "stay",
            "label": "중지",
            "role": "추심을 멈춤",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "cmp",
            "label": "두 가치 비교",
            "role": "청산 대 계속",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "dead",
            "label": "회생 가능성",
            "role": "없으면 손실↑",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "stay",
            "to": "cmp"
          },
          {
            "from": "cmp",
            "to": "dead",
            "dashed": true
          }
        ],
        "highlight": [
          "dead"
        ]
      },
      "takeaway": "**회생 가능성**이 없다면 결정을 미룰수록 손실이 커진다",
      "narration": "사업을 다시 일으킬 수 없는 회사라면 결정을 미루는 동안에도 손실과 비용이 쌓인다.",
      "mentions": [
        "회생 가능성"
      ]
    },
    {
      "label": "설계",
      "title": "그래서 함께 정해 둔다",
      "subtitle": "절차의 장치",
      "diagram": {
        "nodes": [
          {
            "id": "stay",
            "label": "중지",
            "role": "추심을 멈춤",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "cmp",
            "label": "두 가치 비교",
            "role": "청산 대 계속",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "start",
            "label": "시작 기준",
            "role": "새 자금 순위",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "fail",
            "label": "청산 전환",
            "role": "투표·확인 뒤",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "stay",
            "to": "cmp"
          },
          {
            "from": "start",
            "to": "fail",
            "dir": "none"
          }
        ],
        "highlight": [
          "start",
          "fail"
        ]
      },
      "takeaway": "**시작 기준**부터 **청산 전환**까지 함께 설계한다",
      "narration": "시작 기준, 새 자금의 순위, 채권자 투표와 법원 확인, 계획 실패 때의 청산 전환을 함께 설계해야 한다.",
      "mentions": [
        "시작 기준",
        "새 자금",
        "청산 전환"
      ]
    }
  ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-insol-name",
  "tag": "6절 세 이름",
  "question": "무엇이라 부르나?",
  "scenes": [
    {
      "label": "법인격",
      "title": "첫째, 누가 재산의 주체인가",
      "subtitle": "법인격",
      "diagram": {
        "nodes": [
          {
            "id": "member",
            "label": "구성원",
            "role": "주주 등",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "person",
            "label": "법인격",
            "role": "회사가 주체",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "member",
            "to": "person",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "person"
        ]
      },
      "takeaway": "**법인격**은 회사를 **구성원**과 구분한다",
      "narration": "법인격은 회사가 구성원과 구분돼 재산·채무·계약의 주체가 되는 지위다.",
      "mentions": [
        "법인격",
        "구성원"
      ]
    },
    {
      "label": "절차",
      "title": "둘째, 여러 청구를 어디서 다루나",
      "subtitle": "집단적 도산절차",
      "diagram": {
        "nodes": [
          {
            "id": "member",
            "label": "구성원",
            "role": "주주 등",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "person",
            "label": "법인격",
            "role": "회사가 주체",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "claims",
            "label": "여러 채권자",
            "role": "개별 추심",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "proc",
            "label": "집단 절차",
            "role": "한데 모음",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "claims",
            "to": "proc"
          }
        ],
        "highlight": [
          "claims",
          "proc"
        ]
      },
      "takeaway": "**집단 절차**는 같은 순위의 청구를 함께 다룬다",
      "narration": "집단 절차는 여러 채권자의 개별 추심을 한데 모아 같은 순위의 청구를 함께 다루는 규칙이다.",
      "mentions": [
        "여러 채권자",
        "집단 절차"
      ]
    },
    {
      "label": "가치",
      "title": "셋째, 살려 둔 사업의 값",
      "subtitle": "계속기업가치",
      "diagram": {
        "nodes": [
          {
            "id": "proc",
            "label": "집단 절차",
            "role": "한데 모음",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "parts",
            "label": "따로 판 값",
            "role": "기계·재고",
            "x": 2,
            "y": 224,
            "tone": "base"
          },
          {
            "id": "going",
            "label": "계속기업가치",
            "role": "주문·인력·조직",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "proc",
            "to": "going"
          },
          {
            "from": "parts",
            "to": "going",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "parts",
          "going"
        ]
      },
      "takeaway": "**계속기업가치**는 **따로 판 값**이 아니다",
      "narration": "계속기업가치는 기계·재고를 따로 판 값이 아니라 주문·인력·조직을 유지해 앞으로 만들 수 있는 가치다.",
      "mentions": [
        "계속기업가치",
        "따로 판 값"
      ]
    }
  ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-insol-src",
  "tag": "8절 국제 지침",
  "question": "지침은 무엇을 묶나?",
  "scenes": [
    {
      "label": "시작",
      "title": "언제 열고 무엇을 지키나",
      "subtitle": "개시와 중지",
      "diagram": {
        "nodes": [
          {
            "id": "open",
            "label": "개시 기준",
            "role": "표준화",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "stay",
            "label": "중지",
            "role": "재산 보호",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "open",
            "to": "stay"
          }
        ],
        "highlight": [
          "open",
          "stay"
        ]
      },
      "takeaway": "**개시 기준** 다음에 **중지**로 재산을 지킨다",
      "narration": "입법지침은 표준화된 개시 기준과 재산을 지키는 중지를 핵심 요소로 둔다.",
      "mentions": [
        "개시 기준",
        "중지"
      ]
    },
    {
      "label": "진행",
      "title": "돈과 참여",
      "subtitle": "새 자금과 채권자",
      "diagram": {
        "nodes": [
          {
            "id": "open",
            "label": "개시 기준",
            "role": "표준화",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "stay",
            "label": "중지",
            "role": "재산 보호",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "money",
            "label": "새 자금",
            "role": "개시 뒤 금융",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "join",
            "label": "채권자 참여",
            "role": "빠른 재조정",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "open",
            "to": "stay"
          },
          {
            "from": "stay",
            "to": "join"
          },
          {
            "from": "money",
            "to": "join"
          }
        ],
        "highlight": [
          "money",
          "join"
        ]
      },
      "takeaway": "**새 자금**과 **채권자 참여**가 재조정을 받친다",
      "narration": "절차를 연 뒤의 새 자금과 채권자 참여, 신속한 재조정도 핵심 요소다.",
      "mentions": [
        "새 자금",
        "채권자 참여"
      ]
    },
    {
      "label": "실패",
      "title": "재조정이 실패하면",
      "subtitle": "청산 전환",
      "diagram": {
        "nodes": [
          {
            "id": "money",
            "label": "새 자금",
            "role": "개시 뒤 금융",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "join",
            "label": "채권자 참여",
            "role": "빠른 재조정",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "fail",
            "label": "청산 전환",
            "role": "면책·종료 규칙",
            "x": 158,
            "y": 224,
            "tone": "accent"
          },
          {
            "id": "law",
            "label": "각 나라 법",
            "role": "순위·투표",
            "x": 2,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "join",
            "to": "fail",
            "dashed": true
          }
        ],
        "highlight": [
          "fail",
          "law"
        ]
      },
      "takeaway": "**청산 전환**까지 권하되 순위는 **각 나라 법**이 정한다",
      "narration": "재조정이 실패하면 청산 전환을 하도록 권한다. 지침은 법전이 아니어서 실제 순위와 투표 요건은 각 나라 법에서 확인해야 한다.",
      "mentions": [
        "청산 전환",
        "각 나라 법"
      ]
    }
  ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-insol-lim",
  "tag": "10절 경계",
  "question": "어디까지 옮겨 읽나?",
  "scenes": [
    {
      "label": "차이",
      "title": "같은 말도 나라마다 다르다",
      "subtitle": "권리의 순위",
      "diagram": {
        "nodes": [
          {
            "id": "claims",
            "label": "다섯 권리",
            "role": "담보·노동 등",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "nation",
            "label": "나라마다",
            "role": "다르게 처리",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "practice",
            "label": "법원 관행",
            "role": "속도·감정·정보",
            "x": 158,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "claims",
            "to": "nation"
          },
          {
            "from": "nation",
            "to": "practice",
            "dir": "none"
          }
        ],
        "highlight": [
          "nation",
          "practice"
        ]
      },
      "takeaway": "**나라마다** 순위가 다르고 **법원 관행**도 다르다",
      "narration": "담보권·노동채권·세금·환경책임·주주 권리는 나라마다 다르게 다룬다. 법문이 비슷해도 법원 관행이 결과를 바꾼다.",
      "mentions": [
        "나라마다",
        "법원 관행"
      ]
    },
    {
      "label": "미국",
      "title": "미국 11장에서는 누가 운영하나",
      "subtitle": "점유 채무자",
      "diagram": {
        "nodes": [
          {
            "id": "nation",
            "label": "나라마다",
            "role": "다르게 처리",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "us",
            "label": "미국 11장",
            "role": "기존 경영진",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "trustee",
            "label": "관재인",
            "role": "사유 있으면",
            "x": 158,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "us",
            "to": "trustee",
            "dashed": true
          }
        ],
        "highlight": [
          "us",
          "trustee"
        ]
      },
      "takeaway": "**미국 11장**은 기존 경영진이 계속 운영한다",
      "narration": "미국 11장에서는 기존 경영진이 점유 채무자로 회사를 운영하고, 사기·중대한 경영 실패 같은 사유가 있으면 법원이 관재인을 임명한다.",
      "mentions": [
        "미국 11장",
        "관재인"
      ]
    },
    {
      "label": "영국",
      "title": "영국 회사관리에서는 누가 운영하나",
      "subtitle": "관리인",
      "diagram": {
        "nodes": [
          {
            "id": "us",
            "label": "미국 11장",
            "role": "기존 경영진",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "uk",
            "label": "영국 회사관리",
            "role": "자격 있는 관리인",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "us",
            "to": "uk",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "uk"
        ]
      },
      "takeaway": "**영국 회사관리**는 자격 있는 사람이 맡는다",
      "narration": "영국 회사관리에서는 도산실무가 자격이 있는 사람만 관리인이 될 수 있고, 업무·사업·재산 관리에 필요한 일을 한다. 미국 11장과 갈리는 점이다.",
      "mentions": [
        "영국 회사관리",
        "관리인",
        "미국 11장"
      ]
    },
    {
      "label": "효과",
      "title": "유한책임의 효과를 읽을 때",
      "subtitle": "함께 볼 것",
      "diagram": {
        "nodes": [
          {
            "id": "uk",
            "label": "영국 회사관리",
            "role": "자격 있는 관리인",
            "x": 158,
            "y": 224,
            "tone": "muted"
          },
          {
            "id": "limit",
            "label": "유한책임",
            "role": "투자·창업",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "price",
            "label": "금리·담보",
            "role": "피해자 보호",
            "x": 158,
            "y": 2,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "limit",
            "to": "price",
            "dir": "none"
          }
        ],
        "highlight": [
          "limit",
          "price"
        ]
      },
      "takeaway": "**유한책임**의 효과는 **금리·담보**와 함께 본다",
      "narration": "유한책임이 투자와 창업을 늘렸다는 설명은 금리·담보와 피해자 보호를 함께 봐야 한다. 실제 회수액 판단에는 전문가의 최신 자료가 필요하다.",
      "mentions": [
        "유한책임",
        "금리·담보",
        "피해자 보호"
      ]
    }
  ]
};
