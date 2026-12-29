import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case 절은 기존 IncomeLedgerViz가 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-lab-over",
  "tag": "1절 한 달 장부",
  "question": "다치면 얼마가 남을까?",
  "scenes": [
    {
      "label": "월급",
      "title": "보험료를 내고 평소를 산다",
      "subtitle": "평소 달",
      "diagram": {
        "nodes": [
          {
            "id": "pay",
            "label": "월급",
            "role": "100",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "use",
            "label": "평소",
            "role": "쓸 돈 95",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "pay",
            "to": "use",
            "label": "−5"
          }
        ],
        "highlight": [
          "pay",
          "use"
        ]
      },
      "takeaway": "**월급** 100에서 5를 내면 **평소**에는 95를 쓴다",
      "narration": "(가정) 노동자가 월급 100에서 사회보험료 5를 내고 평소 95를 쓴다.",
      "mentions": [
        "월급",
        "평소"
      ]
    },
    {
      "label": "사고",
      "title": "사고로 소득 40을 잃는다",
      "subtitle": "급여 전",
      "diagram": {
        "nodes": [
          {
            "id": "pay",
            "label": "월급",
            "role": "100",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "use",
            "label": "평소",
            "role": "쓸 돈 95",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "loss",
            "label": "사고",
            "role": "소득 −40",
            "x": 2,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "pay",
            "to": "use",
            "label": "−5"
          },
          {
            "from": "pay",
            "to": "loss"
          }
        ],
        "highlight": [
          "loss"
        ]
      },
      "takeaway": "**사고**는 소득 40을 앗아 간다",
      "narration": "업무상 사고로 소득 40을 잃는다.",
      "mentions": [
        "사고"
      ]
    },
    {
      "label": "급여",
      "title": "25를 받아도 충격은 남는다",
      "subtitle": "남는 15",
      "diagram": {
        "nodes": [
          {
            "id": "pay",
            "label": "월급",
            "role": "100",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "use",
            "label": "평소",
            "role": "쓸 돈 95",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "loss",
            "label": "사고",
            "role": "소득 −40",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "ben",
            "label": "급여",
            "role": "+25",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "left",
            "label": "남은 충격",
            "role": "15",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "pay",
            "to": "use",
            "label": "−5"
          },
          {
            "from": "pay",
            "to": "loss"
          },
          {
            "from": "loss",
            "to": "ben"
          },
          {
            "from": "ben",
            "to": "left"
          }
        ],
        "highlight": [
          "ben",
          "left"
        ]
      },
      "takeaway": "**급여** 25를 받아도 **남은 충격** 15는 그대로다",
      "narration": "제도가 급여 25를 지급하면 그달의 남은 충격은 15로 줄지만 사라지지는 않는다.",
      "mentions": [
        "급여",
        "남은 충격"
      ]
    }
  ]
};

export const BLACKBOX_SPEC: ShortExplainerSpec = {
  id: "hi-lab-box",
  "tag": "2절 나누어 보기",
  "question": "임금만 보면 될까?",
  "scenes": [
    {
      "label": "임금",
      "title": "같은 임금도 살림은 다를 수 있다",
      "subtitle": "가격과 생활",
      "diagram": {
        "nodes": [
          {
            "id": "wage",
            "label": "임금",
            "role": "시간의 값",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "life",
            "label": "실제 생활",
            "role": "위험·물가",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "wage",
            "to": "life"
          }
        ],
        "highlight": [
          "wage",
          "life"
        ]
      },
      "takeaway": "**임금**이 같아도 **실제 생활**은 다를 수 있다",
      "narration": "임금은 노동시간의 가격이다. 실제 생활은 근무시간과 사고 위험, 해고 가능성, 통근·돌봄 비용, 물가와 주거비에도 달렸다.",
      "mentions": [
        "임금",
        "실제 생활"
      ]
    },
    {
      "label": "교섭",
      "title": "혼자 정하기 어려운 조건",
      "subtitle": "함께 협상",
      "diagram": {
        "nodes": [
          {
            "id": "wage",
            "label": "임금",
            "role": "시간의 값",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "life",
            "label": "실제 생활",
            "role": "위험·물가",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "union",
            "label": "단체교섭",
            "role": "함께 협상",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "wage",
            "to": "life"
          },
          {
            "from": "union",
            "to": "wage"
          }
        ],
        "highlight": [
          "union"
        ]
      },
      "takeaway": "**단체교섭**은 임금·시간·안전을 함께 정한다",
      "narration": "노동조합과 단체교섭은 개별 노동자가 혼자 정하기 어려운 임금·시간·안전을 함께 협상하는 제도다.",
      "mentions": [
        "단체교섭"
      ]
    },
    {
      "label": "급여",
      "title": "고용주를 넘어 위험을 나눈다",
      "subtitle": "사회보험과 조세",
      "diagram": {
        "nodes": [
          {
            "id": "wage",
            "label": "임금",
            "role": "시간의 값",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "life",
            "label": "실제 생활",
            "role": "위험·물가",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "union",
            "label": "단체교섭",
            "role": "함께 협상",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "ben",
            "label": "사회 급여",
            "role": "위험 분산",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "wage",
            "to": "life"
          },
          {
            "from": "union",
            "to": "wage"
          },
          {
            "from": "ben",
            "to": "life"
          }
        ],
        "highlight": [
          "ben"
        ]
      },
      "takeaway": "**사회 급여**는 위험을 여러 사람과 시기로 나눈다",
      "narration": "사회보험과 조세를 재원으로 한 사회 급여는 지금의 고용주를 넘어 위험을 여러 사람과 여러 시기로 나눈다.",
      "mentions": [
        "사회 급여"
      ]
    }
  ]
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-lab-pic",
  "tag": "4절 제도의 흐름",
  "question": "보호는 언제 따라왔나?",
  "scenes": [
    {
      "label": "공장",
      "title": "공장이 문제를 드러냈다",
      "subtitle": "산업화",
      "diagram": {
        "nodes": [
          {
            "id": "factory",
            "label": "공장 노동",
            "role": "임금 노동",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "harm",
            "label": "드러난 문제",
            "role": "산재·빈곤",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "factory",
            "to": "harm"
          }
        ],
        "highlight": [
          "factory",
          "harm"
        ]
      },
      "takeaway": "**공장 노동**이 넓어지며 **드러난 문제**가 있다",
      "narration": "산업화는 공장 시간과 임금 노동을 넓혔고 산업재해와 아동 노동, 도시 빈곤을 드러냈다.",
      "mentions": [
        "공장 노동",
        "드러난 문제"
      ]
    },
    {
      "label": "최소선",
      "title": "조직과 법이 최소선을 만든다",
      "subtitle": "조합·선거권",
      "diagram": {
        "nodes": [
          {
            "id": "factory",
            "label": "공장 노동",
            "role": "임금 노동",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "harm",
            "label": "드러난 문제",
            "role": "산재·빈곤",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "law",
            "label": "조합·노동법",
            "role": "최소선",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "factory",
            "to": "harm"
          },
          {
            "from": "harm",
            "to": "law"
          }
        ],
        "highlight": [
          "law"
        ]
      },
      "takeaway": "**조합·노동법**이 협상의 **최소선**을 만들었다",
      "narration": "노동자 조직과 선거권 확대, 노동법은 노동시간·안전과 협상의 최소선을 만들었다.",
      "mentions": [
        "조합·노동법",
        "최소선"
      ]
    },
    {
      "label": "보험",
      "title": "위험마다 보험이 늘었다",
      "subtitle": "19세기 말 이후",
      "diagram": {
        "nodes": [
          {
            "id": "harm",
            "label": "드러난 문제",
            "role": "산재·빈곤",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "law",
            "label": "조합·노동법",
            "role": "최소선",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "질병·노령",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "post",
            "label": "전후 확대",
            "role": "의료·연금",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "harm",
            "to": "law"
          },
          {
            "from": "law",
            "to": "ins"
          },
          {
            "from": "ins",
            "to": "post"
          }
        ],
        "highlight": [
          "ins",
          "post"
        ]
      },
      "takeaway": "**사회보험** 뒤에 **전후 확대**가 이어졌다",
      "narration": "19세기 말 이후 여러 나라에서 질병·산재·노령·실업 보험이 늘었고, 제2차 세계대전 뒤 의료·연금·가족 급여가 확대됐다.",
      "mentions": [
        "사회보험",
        "전후 확대"
      ]
    },
    {
      "label": "새 형태",
      "title": "고용에 묶인 보호의 빈칸",
      "subtitle": "새 노동 형태",
      "diagram": {
        "nodes": [
          {
            "id": "ins",
            "label": "사회보험",
            "role": "질병·노령",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "post",
            "label": "전후 확대",
            "role": "의료·연금",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "gap",
            "label": "플랫폼 노동",
            "role": "보호 빈칸",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "ins",
            "to": "post"
          },
          {
            "from": "post",
            "to": "gap",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "gap"
        ]
      },
      "takeaway": "**플랫폼 노동**에서 **보호 빈칸**이 다시 드러났다",
      "narration": "파견·자영업·플랫폼 노동이 커지면서 고용관계에 묶인 보호의 빈칸이 다시 드러났다.",
      "mentions": [
        "플랫폼 노동",
        "보호 빈칸"
      ]
    }
  ]
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-lab-need",
  "tag": "5절 실제 보장",
  "question": "예산이 크면 충분할까?",
  "scenes": [
    {
      "label": "총액",
      "title": "같은 지출액, 다른 수급권",
      "subtitle": "조건",
      "diagram": {
        "nodes": [
          {
            "id": "total",
            "label": "지출 총액",
            "role": "같은 금액",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "rule",
            "label": "수급권",
            "role": "가입·가구",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "total",
            "to": "rule"
          }
        ],
        "highlight": [
          "total",
          "rule"
        ]
      },
      "takeaway": "**지출 총액**이 같아도 **수급권**은 다를 수 있다",
      "narration": "같은 지출액이어도 가입 기간과 고용 형태, 가구 상태에 따라 수급권이 다를 수 있다.",
      "mentions": [
        "지출 총액",
        "수급권"
      ]
    },
    {
      "label": "틈",
      "title": "법의 급여와 손의 현금 사이",
      "subtitle": "절차와 시점",
      "diagram": {
        "nodes": [
          {
            "id": "total",
            "label": "지출 총액",
            "role": "같은 금액",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "rule",
            "label": "수급권",
            "role": "가입·가구",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "late",
            "label": "지급 틈",
            "role": "절차·지연",
            "x": 2,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "total",
            "to": "rule"
          },
          {
            "from": "rule",
            "to": "late"
          }
        ],
        "highlight": [
          "late"
        ]
      },
      "takeaway": "**지급 틈**이 생기면 위기 때 쓸 현금이 없다",
      "narration": "신청 절차가 어렵거나 지급이 늦으면 법에 적힌 급여와 위기 때 쓸 수 있는 현금 사이에 지급 틈이 생긴다.",
      "mentions": [
        "지급 틈"
      ]
    },
    {
      "label": "부담",
      "title": "낸 사람과 지는 사람",
      "subtitle": "세 칸 장부",
      "diagram": {
        "nodes": [
          {
            "id": "payer",
            "label": "법적 납부자",
            "role": "사업주",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "bear",
            "label": "실제 부담",
            "role": "옮겨 갈 수",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "late",
            "label": "지급 틈",
            "role": "절차·지연",
            "x": 2,
            "y": 76,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "payer",
            "to": "bear",
            "dashed": true
          }
        ],
        "highlight": [
          "payer",
          "bear"
        ]
      },
      "takeaway": "**법적 납부자**와 **실제 부담**은 같지 않을 수 있다",
      "narration": "사업주가 법적 납부자여도 보험료의 일부는 임금·가격·고용을 통해 다른 사람에게 옮겨 갈 수 있다.",
      "mentions": [
        "법적 납부자",
        "실제 부담"
      ]
    }
  ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-lab-names",
  "tag": "6절 세 이름",
  "question": "무엇에 이름을 붙일까?",
  "scenes": [
    {
      "label": "결정",
      "title": "기준을 함께 정한다",
      "subtitle": "첫째 이름",
      "diagram": {
        "nodes": [
          {
            "id": "org",
            "label": "노사 조직",
            "role": "함께 참여",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "set",
            "label": "임금 결정",
            "role": "시간·안전",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "org",
            "to": "set"
          }
        ],
        "highlight": [
          "org",
          "set"
        ]
      },
      "takeaway": "**노사 조직**이 함께 정하면 집단적 **임금 결정**이다",
      "narration": "집단적 임금 결정은 노동자와 사용자 조직이 임금·시간·안전 기준을 함께 정하는 과정이다.",
      "mentions": [
        "노사 조직",
        "임금 결정"
      ]
    },
    {
      "label": "분담",
      "title": "함께 내고 겪은 사람이 받는다",
      "subtitle": "둘째 이름",
      "diagram": {
        "nodes": [
          {
            "id": "org",
            "label": "노사 조직",
            "role": "함께 참여",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "set",
            "label": "임금 결정",
            "role": "시간·안전",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "pool",
            "label": "위험분담",
            "role": "내고 받기",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "event",
            "label": "겪은 사람",
            "role": "정한 급여",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "org",
            "to": "set"
          },
          {
            "from": "pool",
            "to": "event"
          }
        ],
        "highlight": [
          "pool",
          "event"
        ]
      },
      "takeaway": "**위험분담**은 **겪은 사람**에게 정해진 급여를 준다",
      "narration": "사회보험 위험분담은 여러 사람이 보험료나 세금을 내고 질병·실업·노령 같은 사건을 겪은 사람에게 정해진 급여를 지급하는 제도다.",
      "mentions": [
        "위험분담",
        "겪은 사람"
      ]
    },
    {
      "label": "충분성",
      "title": "있는지보다 얼마나 메우나",
      "subtitle": "셋째 이름",
      "diagram": {
        "nodes": [
          {
            "id": "pool",
            "label": "위험분담",
            "role": "내고 받기",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "event",
            "label": "겪은 사람",
            "role": "정한 급여",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "enough",
            "label": "충분성",
            "role": "손실 대비",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "pool",
            "to": "event"
          },
          {
            "from": "event",
            "to": "enough"
          }
        ],
        "highlight": [
          "enough"
        ]
      },
      "takeaway": "**충분성**은 대상·수준·조건·기간을 본다",
      "narration": "보장의 충분성은 제도의 존재만 묻지 않고 대상자 비율, 급여 수준, 받을 조건과 기간이 생활 손실을 얼마나 메우는지 본다.",
      "mentions": [
        "충분성"
      ]
    }
  ]
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-lab-mech",
  "tag": "7절 돈의 길",
  "question": "보험료는 어디로 갈까?",
  "scenes": [
    {
      "label": "모임",
      "title": "셋이 낸 돈이 모인다",
      "subtitle": "납부",
      "diagram": {
        "nodes": [
          {
            "id": "payers",
            "label": "노·사·정",
            "role": "돈을 냄",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "fund",
            "label": "기금·예산",
            "role": "모임",
            "x": 158,
            "y": 76,
            "tone": "store"
          }
        ],
        "edges": [
          {
            "from": "payers",
            "to": "fund"
          }
        ],
        "highlight": [
          "payers",
          "fund"
        ]
      },
      "takeaway": "**노·사·정**이 낸 돈이 **기금·예산**에 모인다",
      "narration": "노동자·사용자·정부가 낸 돈은 보험 기금이나 예산에 모인다.",
      "mentions": [
        "노·사·정",
        "기금·예산"
      ]
    },
    {
      "label": "급여",
      "title": "급여가 소비의 급락을 줄인다",
      "subtitle": "지출",
      "diagram": {
        "nodes": [
          {
            "id": "payers",
            "label": "노·사·정",
            "role": "돈을 냄",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "fund",
            "label": "기금·예산",
            "role": "모임",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "house",
            "label": "가구 소비",
            "role": "급락 완화",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "local",
            "label": "지역 고용",
            "role": "번짐 완화",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "payers",
            "to": "fund"
          },
          {
            "from": "fund",
            "to": "house",
            "label": "급여"
          },
          {
            "from": "house",
            "to": "local"
          }
        ],
        "highlight": [
          "house",
          "local"
        ]
      },
      "takeaway": "**가구 소비**를 받치면 **지역 고용**의 충격도 줄 수 있다",
      "narration": "사고·실업·질병·노령 때 나가는 급여는 가구 소비의 급락을 줄여 지역 상점과 지역 고용에 번지는 충격도 줄일 수 있다.",
      "mentions": [
        "가구 소비",
        "지역 고용",
        "급여"
      ]
    },
    {
      "label": "압박",
      "title": "불황과 고령화가 장부를 흔든다",
      "subtitle": "다시 정할 일",
      "diagram": {
        "nodes": [
          {
            "id": "fund",
            "label": "기금·예산",
            "role": "모임",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "house",
            "label": "가구 소비",
            "role": "급락 완화",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "down",
            "label": "불황",
            "role": "납부↓청구↑",
            "x": 2,
            "y": 224,
            "tone": "warn"
          },
          {
            "id": "age",
            "label": "고령화",
            "role": "비율 변화",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "fund",
            "to": "house",
            "label": "급여"
          },
          {
            "from": "down",
            "to": "age",
            "dir": "none"
          }
        ],
        "highlight": [
          "down",
          "age"
        ]
      },
      "takeaway": "**불황**과 **고령화**는 재원을 다시 정하게 한다",
      "narration": "경기가 나쁘면 납부는 줄고 청구는 늘 수 있다. 고령화와 비정규 노동이 커지면 부담자와 수급자의 수, 급여 기준, 재원 조합을 다시 정해야 한다.",
      "mentions": [
        "불황",
        "고령화"
      ]
    }
  ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-lab-src",
  "tag": "8절 연구 범위",
  "question": "평균임금이면 될까?",
  "scenes": [
    {
      "label": "과정",
      "title": "네 부분으로 나눈 과정",
      "subtitle": "LSE EH442",
      "diagram": {
        "nodes": [
          {
            "id": "lse",
            "label": "LSE 과정",
            "role": "네 부분",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "long",
            "label": "임금·기술",
            "role": "장기 흐름",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "lse",
            "to": "long"
          }
        ],
        "highlight": [
          "lse",
          "long"
        ]
      },
      "takeaway": "**LSE 과정**은 **임금·기술**의 장기 흐름을 다룬다",
      "narration": "LSE의 노동시장 역사 과정은 인적·물적 자본과 장기 임금·생산성·기술 채택을 다룬다.",
      "mentions": [
        "LSE 과정",
        "임금·기술"
      ]
    },
    {
      "label": "이주",
      "title": "이동과 격차도 함께",
      "subtitle": "다른 축",
      "diagram": {
        "nodes": [
          {
            "id": "lse",
            "label": "LSE 과정",
            "role": "네 부분",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "long",
            "label": "임금·기술",
            "role": "장기 흐름",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "move",
            "label": "국제 이주",
            "role": "이민자 경험",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "gap",
            "label": "불평등",
            "role": "성별·인종",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "lse",
            "to": "long"
          },
          {
            "from": "lse",
            "to": "move"
          }
        ],
        "highlight": [
          "move",
          "gap"
        ]
      },
      "takeaway": "**국제 이주**와 **불평등**이 다른 부분이다",
      "narration": "같은 과정은 국제 이주와 이민자의 경험, 지역·성별·인종에 따른 불평등과 이동성도 다룬다.",
      "mentions": [
        "국제 이주",
        "불평등"
      ]
    },
    {
      "label": "주의",
      "title": "평균만 보고 결론내지 않는다",
      "subtitle": "확인할 것",
      "diagram": {
        "nodes": [
          {
            "id": "long",
            "label": "임금·기술",
            "role": "장기 흐름",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "gap",
            "label": "불평등",
            "role": "성별·인종",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "check",
            "label": "확인할 것",
            "role": "무급·시간",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "long",
            "to": "gap",
            "dir": "none"
          },
          {
            "from": "gap",
            "to": "check"
          }
        ],
        "highlight": [
          "check"
        ]
      },
      "takeaway": "**확인할 것** 없이 몫이 고르다고 하지 않는다",
      "narration": "임금 자료의 구성과 노동시간, 무급 노동은 따로 확인해야 한다. 평균임금이 올라도 특정 집단의 장벽과 불안은 남을 수 있다.",
      "mentions": [
        "확인할 것"
      ]
    }
  ]
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-lab-ilo",
  "tag": "9절 최저기준",
  "question": "같은 이름이면 같을까?",
  "scenes": [
    {
      "label": "위험",
      "title": "아홉 분야를 둔다",
      "subtitle": "1952년",
      "diagram": {
        "nodes": [
          {
            "id": "ilo",
            "label": "ILO 102호",
            "role": "1952년",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "nine",
            "label": "아홉 분야",
            "role": "위험 목록",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "ilo",
            "to": "nine"
          }
        ],
        "highlight": [
          "ilo",
          "nine"
        ]
      },
      "takeaway": "**ILO 102호**는 **아홉 분야**를 둔다",
      "narration": "1952년에 채택된 ILO 협약 102호는 의료·질병·실업·노령·산재·가족·출산·장애·유족의 아홉 분야를 둔다.",
      "mentions": [
        "ILO 102호",
        "아홉 분야"
      ]
    },
    {
      "label": "최저선",
      "title": "네 가지 최저선",
      "subtitle": "대상과 급여",
      "diagram": {
        "nodes": [
          {
            "id": "ilo",
            "label": "ILO 102호",
            "role": "1952년",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "nine",
            "label": "아홉 분야",
            "role": "위험 목록",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "floor",
            "label": "최저선",
            "role": "대상·기간",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "ilo",
            "to": "nine"
          },
          {
            "from": "nine",
            "to": "floor"
          }
        ],
        "highlight": [
          "floor"
        ]
      },
      "takeaway": "**최저선**은 대상·급여·조건·기간에 둔다",
      "narration": "대상 범위, 급여의 충분성, 받을 조건과 지급 기간의 최저선을 제시한다.",
      "mentions": [
        "최저선"
      ]
    },
    {
      "label": "방식",
      "title": "달성하는 길은 여럿이다",
      "subtitle": "나라마다",
      "diagram": {
        "nodes": [
          {
            "id": "floor",
            "label": "최저선",
            "role": "대상·기간",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "ways",
            "label": "세 방식",
            "role": "보편·부조",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "real",
            "label": "실제 보장",
            "role": "나라별 차이",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "ways",
            "to": "floor"
          },
          {
            "from": "floor",
            "to": "real"
          }
        ],
        "highlight": [
          "ways",
          "real"
        ]
      },
      "takeaway": "**세 방식**으로 채워도 **실제 보장**은 다를 수 있다",
      "narration": "국가는 보편 급여, 사회보험, 사회부조 등으로 기준을 달성할 수 있다. 같은 이름의 제도라도 실제 보장률과 급여는 다르다.",
      "mentions": [
        "세 방식",
        "실제 보장"
      ]
    }
  ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-lab-lim",
  "tag": "10절 빈칸",
  "question": "누가 빠졌을까?",
  "scenes": [
    {
      "label": "기준",
      "title": "정규 임금을 기준으로 지었다",
      "subtitle": "제도의 틀",
      "diagram": {
        "nodes": [
          {
            "id": "base",
            "label": "정규 임금",
            "role": "기준",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "late",
            "label": "늦거나 제외",
            "role": "농민·가사",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "base",
            "to": "late",
            "dashed": true
          }
        ],
        "highlight": [
          "base",
          "late"
        ]
      },
      "takeaway": "**정규 임금** 기준은 누군가를 **늦거나 제외**했다",
      "narration": "정규 임금 노동을 기준으로 만든 제도는 농민·자영업자·가사 노동자·이주 노동자와 비공식 노동을 늦게 포함하거나 제외했다.",
      "mentions": [
        "정규 임금",
        "늦거나 제외"
      ]
    },
    {
      "label": "자격",
      "title": "시민권과 거주도 갈랐다",
      "subtitle": "접근 조건",
      "diagram": {
        "nodes": [
          {
            "id": "base",
            "label": "정규 임금",
            "role": "기준",
            "x": 2,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "late",
            "label": "늦거나 제외",
            "role": "농민·가사",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "right",
            "label": "시민·거주",
            "role": "접근 갈림",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "base",
            "to": "late",
            "dashed": true
          },
          {
            "from": "late",
            "to": "right",
            "dir": "none"
          }
        ],
        "highlight": [
          "right"
        ]
      },
      "takeaway": "**시민·거주** 자격도 급여 접근을 갈랐다",
      "narration": "시민권과 거주 자격도 급여 접근을 갈랐다.",
      "mentions": [
        "시민·거주"
      ]
    },
    {
      "label": "함께",
      "title": "급여만으로는 모자란다",
      "subtitle": "함께 볼 것",
      "diagram": {
        "nodes": [
          {
            "id": "late",
            "label": "늦거나 제외",
            "role": "농민·가사",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "safe",
            "label": "예방 규제",
            "role": "위험 작업",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "voice",
            "label": "발언·서비스",
            "role": "급여와 함께",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "late",
            "to": "safe",
            "dir": "none"
          },
          {
            "from": "safe",
            "to": "voice",
            "dir": "none"
          }
        ],
        "highlight": [
          "safe",
          "voice"
        ]
      },
      "takeaway": "**예방 규제**와 **발언·서비스**를 급여와 함께 본다",
      "narration": "현금급여가 충격을 줄여도 낮은 임금과 위험한 작업을 정당화하지 않는다. 예방 규제, 노동자의 발언권, 공공서비스를 함께 봐야 한다.",
      "mentions": [
        "예방 규제",
        "발언·서비스"
      ]
    }
  ]
};
