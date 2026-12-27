// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림. 장 그림(5장 생계와 위험)의 "사회보험" 칸(66,173)을 확대한다. 주인공은 "기록 한 줄", 수는 글의 가정이다. */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-lab-art",
  "tag": "사회보험",
  "question": "다친 달, 얼마를 쓸까?",
  "scenes": [
    {
      "label": "질문",
      "title": "월급 100에서 다친 달의 돈을 센다",
      "subtitle": "1절 · 한 달 장부",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "월급 100",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "쓸 수 있는 돈",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "hurt",
            "label": "다친 달",
            "role": "쓸 돈 60?",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "hurt"
          }
        ],
        "highlight": [
          "hurt"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "생계와 위험",
            "사회보험"
          ],
          "origin": {
            "x": 66,
            "y": 173
          }
        }
      },
      "takeaway": "**사회보험** 급여가 없으면 **다친 달**의 돈은 줄어든다",
      "narration": "기록 한 줄에 월급 100이라고 적혀 있다. 업무상 사고로 소득이 40 줄면 급여가 들어오기 전의 다친 달에는 쓸 돈이 60일 수 있다. 사회보험은 이 틈을 얼마나 메울까?",
      "mentions": [
        "기록 한 줄",
        "다친 달",
        "사회보험"
      ]
    },
    {
      "label": "고용",
      "title": "한 거래 안의 가격과 권리를 나눈다",
      "subtitle": "2절 · 네 가지",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "고용 계약",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "cond",
            "label": "임금·조건",
            "role": "시간·안전",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "bargain",
            "label": "협상력",
            "role": "함께 정함",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "급여",
            "x": 2,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "cond"
          },
          {
            "from": "cond",
            "to": "bargain",
            "dir": "none"
          }
        ],
        "highlight": [
          "cond",
          "bargain"
        ]
      },
      "takeaway": "**임금·조건**과 **협상력**, **사회보험** 급여는 서로 다른 칸이다",
      "narration": "고용 계약 한 건에는 임금·조건이 담긴다. 협상력은 이를 누가 함께 정하는지를 가르고, 사회보험 같은 급여는 지금의 고용주를 넘어 위험을 나눈다.",
      "mentions": [
        "임금·조건",
        "협상력",
        "사회보험",
        "고용 계약"
      ]
    },
    {
      "label": "장부",
      "title": "평소 95를 쓰던 사람이 85를 쓴다",
      "subtitle": "3절 · 가정 장부",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "보험료 5",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "normal",
            "label": "평소",
            "role": "100−5=95",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "after",
            "label": "사고 뒤",
            "role": "60+25=85",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "급여 25",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "normal"
          },
          {
            "from": "normal",
            "to": "after",
            "dir": "none"
          },
          {
            "from": "ins",
            "to": "after"
          }
        ],
        "highlight": [
          "normal",
          "after"
        ]
      },
      "takeaway": "**사고 뒤** 85는 **평소**보다 10 적다",
      "narration": "(가정) 평소에는 보험료 5를 내고 95를 쓴다. 사고 뒤에는 소득이 60으로 줄고 급여 25를 받아 85를 쓴다. 손실 40 가운데 15는 남는다.",
      "mentions": [
        "평소",
        "사고 뒤",
        "보험료 5",
        "급여 25"
      ]
    },
    {
      "label": "연표",
      "title": "보호는 한꺼번에 생기지 않았다",
      "subtitle": "4절 · 제도의 순서",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "공장 임금",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "union",
            "label": "노조·노동법",
            "role": "최소선",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "1883년부터",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "platform",
            "label": "플랫폼 노동",
            "role": "보호 빈칸",
            "x": 158,
            "y": 150,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "union"
          },
          {
            "from": "ins",
            "to": "platform",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "union",
          "platform"
        ]
      },
      "takeaway": "**노조·노동법** 뒤에도 **플랫폼 노동**의 빈칸이 드러난다",
      "narration": "산업화로 공장 임금 노동이 늘자 노조·노동법이 최소선을 만들었고, 독일의 사회보험은 1883년부터 도입됐다. 플랫폼 노동 같은 새 형태에서는 보호의 빈칸이 다시 드러난다.",
      "mentions": [
        "노조·노동법",
        "1883년부터",
        "플랫폼 노동",
        "공장 임금"
      ]
    },
    {
      "label": "조건",
      "title": "예산보다 누가 언제 받는지를 본다",
      "subtitle": "5절 · 실제 보장",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "지출 총액",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "rule",
            "label": "수급 조건",
            "role": "누가 언제",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "burden",
            "label": "실제 부담",
            "role": "옮겨 갈 수",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "받는 급여",
            "x": 2,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "rule"
          }
        ],
        "highlight": [
          "rule",
          "burden"
        ]
      },
      "takeaway": "**수급 조건**과 **실제 부담**은 따로 적는다",
      "narration": "지출 총액이 같아도 수급 조건은 다를 수 있다. 사업주가 낸 보험료의 실제 부담은 일부가 다른 사람에게 옮겨 갈 수 있으니, 받는 급여와 함께 따로 적는다.",
      "mentions": [
        "지출 총액",
        "수급 조건",
        "실제 부담",
        "받는 급여"
      ]
    },
    {
      "label": "이름",
      "title": "세 제도에 이름을 붙인다",
      "subtitle": "6절 · 용어",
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
            "id": "wageset",
            "label": "임금 결정",
            "role": "집단으로",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "위험분담",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "enough",
            "label": "충분성",
            "role": "메운 정도",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "wageset",
            "to": "enough",
            "dir": "none"
          }
        ],
        "highlight": [
          "wageset",
          "enough"
        ]
      },
      "takeaway": "**임금 결정**, **위험분담**, **충분성**은 다른 질문이다",
      "narration": "집단적 임금 결정은 기준을 함께 정하는 과정이고, 사회보험의 위험분담은 여럿이 내어 사건을 겪은 사람에게 주는 것이다. 충분성은 손실을 얼마나 메우는지 묻는다.",
      "mentions": [
        "임금 결정",
        "위험분담",
        "충분성"
      ]
    },
    {
      "label": "기금",
      "title": "보험료 5가 기금을 거쳐 소비를 받친다",
      "subtitle": "7절 · 돈의 길",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "보험료 5",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fund",
            "label": "기금·예산",
            "role": "돈이 모임",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "spend",
            "label": "가구 소비",
            "role": "급락 완화",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "ins",
            "label": "사회보험",
            "role": "급여 지급",
            "x": 2,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "fund"
          },
          {
            "from": "fund",
            "to": "spend"
          }
        ],
        "highlight": [
          "fund",
          "spend"
        ]
      },
      "takeaway": "**기금·예산**을 지난 급여가 **가구 소비**의 급락을 줄인다",
      "narration": "노동자·사용자·정부가 낸 돈이 기금·예산에 모여 급여 지급으로 나가고, 가구 소비의 급락을 줄일 수 있다. 불황에는 납부가 줄고 청구가 늘 수 있다.",
      "mentions": [
        "기금·예산",
        "가구 소비",
        "급여 지급"
      ]
    },
    {
      "label": "연구",
      "title": "평균임금 뒤의 격차까지 본다",
      "subtitle": "8절 · LSE 과정",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "임금 자료",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "lse",
            "label": "LSE 과정",
            "role": "네 부분",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "gap",
            "label": "남는 격차",
            "role": "성별·인종",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "lse"
          },
          {
            "from": "lse",
            "to": "gap"
          }
        ],
        "highlight": [
          "lse",
          "gap"
        ]
      },
      "takeaway": "**LSE 과정**은 **남는 격차**도 함께 다룬다",
      "narration": "LSE 과정은 임금과 생산성, 기술, 이주와 불평등을 네 부분으로 나눈다. 임금 자료의 평균이 올라도 남는 격차가 있을 수 있다.",
      "mentions": [
        "LSE 과정",
        "남는 격차",
        "임금 자료"
      ]
    },
    {
      "label": "기준",
      "title": "아홉 위험마다 조건을 따로 본다",
      "subtitle": "9절 · 1952년 협약",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "급여 25",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "ilo",
            "label": "ILO 102호",
            "role": "아홉 위험",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "floor",
            "label": "최저선",
            "role": "대상·기간",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "ilo",
            "dir": "none"
          },
          {
            "from": "ilo",
            "to": "floor"
          }
        ],
        "highlight": [
          "ilo",
          "floor"
        ]
      },
      "takeaway": "**ILO 102호**는 **아홉 위험**의 **최저선**을 둔다",
      "narration": "1952년 ILO 102호는 아홉 위험을 두고 대상 범위와 급여가 충분한지, 받을 조건과 기간의 최저선을 제시한다. 기록의 급여 25는 설명용 값이지 이 협약의 기준이 아니다.",
      "mentions": [
        "ILO 102호",
        "아홉 위험",
        "최저선",
        "급여 25"
      ]
    },
    {
      "label": "한계",
      "title": "장부에서 빠진 사람이 있다",
      "subtitle": "10절 · 남은 빈칸",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "정규 임금",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "out",
            "label": "늦은 사람",
            "role": "농민·이주",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "prevent",
            "label": "예방·발언",
            "role": "함께 본다",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "out",
            "dir": "none",
            "dashed": true
          },
          {
            "from": "out",
            "to": "prevent",
            "dir": "none"
          }
        ],
        "highlight": [
          "out",
          "prevent"
        ]
      },
      "takeaway": "**늦은 사람**과 **예방·발언**까지 봐야 생활의 안전을 안다",
      "narration": "정규 임금을 기준으로 한 제도는 농민이나 이주 노동자를 늦게 넣거나 뺐다. 급여만으로는 부족하니 예방·발언과 공공서비스도 함께 본다.",
      "mentions": [
        "늦은 사람",
        "예방·발언",
        "정규 임금"
      ]
    }
  ]
};
