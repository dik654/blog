// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림. 9장(채무와 배분) 장 그림의 "청산과 회생" 칸(222,99)을 확대한다. 주인공은 "기록 한 줄"이고 금액은 글의 가정이다. */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-insol-art",
  "tag": "청산과 회생",
  "question": "50은 얼마나 돌아올까?",
  "scenes": [
    {
      "label": "질문",
      "title": "빌려준 50은 얼마나 돌아올까",
      "subtitle": "1절 · 빚 100과 공장",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "일반채권 50",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "first",
            "label": "앞선 청구",
            "role": "40 + 10",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "plant",
            "label": "공장 자산",
            "role": "70",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "first",
            "to": "plant",
            "dir": "none"
          },
          {
            "from": "record",
            "to": "plant",
            "dir": "none"
          }
        ],
        "highlight": [
          "first",
          "plant"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "채무와 배분",
            "청산과 회생"
          ],
          "origin": {
            "x": 222,
            "y": 99
          }
        }
      },
      "takeaway": "**앞선 청구**까지 빚은 100, 공장 자산은 70이다",
      "narration": "(가정) 기록 한 줄은 회사에 빌려준 일반채권 50이다. 담보 40과 우선청구 10이라는 앞선 청구까지 합치면 빚은 100인데 공장 자산은 70뿐이다.",
      "mentions": [
        "기록 한 줄",
        "앞선 청구",
        "공장 자산"
      ]
    },
    {
      "label": "구조",
      "title": "회사의 재산을 따로 놓고 본다",
      "subtitle": "2절 · 두 갈래",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "회사에 청구",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "asset",
            "label": "회사 재산",
            "role": "주주와 구분",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "liq",
            "label": "청산",
            "role": "팔고 닫음",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "reorg",
            "label": "재조정",
            "role": "계약을 다시",
            "x": 158,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "asset"
          },
          {
            "from": "asset",
            "to": "liq"
          },
          {
            "from": "asset",
            "to": "reorg"
          }
        ],
        "highlight": [
          "asset"
        ]
      },
      "takeaway": "**회사 재산**을 놓고 **청산**과 **재조정**이 갈린다",
      "narration": "기록 한 줄의 청구 상대는 주주 개인이 아니라 회사다. 지급불능이 오면 회사 재산을 팔고 닫는 청산과, 계약과 만기를 다시 짜는 재조정이라는 두 길이 있다.",
      "mentions": [
        "기록 한 줄",
        "회사 재산",
        "청산",
        "재조정"
      ]
    },
    {
      "label": "몫",
      "title": "같은 50이 15가 되거나 35가 된다",
      "subtitle": "3절 · 두 장부의 계산",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "50 중 얼마?",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "liq",
            "label": "청산 65",
            "role": "일반 몫 15",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "reorg",
            "label": "재조정 95",
            "role": "일반 몫 35",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "liq"
          },
          {
            "from": "record",
            "to": "reorg"
          }
        ],
        "highlight": [
          "liq",
          "reorg"
        ]
      },
      "takeaway": "**청산 65**에서는 30%, **재조정 95**에서는 70%다",
      "narration": "(가정) 청산 65에서 앞선 50을 주면 기록 한 줄에는 15가 돌아온다. 재조정 95에서 새 자금 10과 앞선 50을 주면 35가 남는다.",
      "mentions": [
        "기록 한 줄",
        "청산 65",
        "재조정 95"
      ]
    },
    {
      "label": "연혁",
      "title": "실패를 처리하는 법이 생긴 길",
      "subtitle": "4절 · 상인에서 국경까지",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "거래의 약속",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "uk",
            "label": "영국 회사법",
            "role": "1855·1856년",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "us",
            "label": "미국 11편",
            "role": "1978년",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "uk"
          },
          {
            "from": "uk",
            "to": "us",
            "dir": "none",
            "dashed": true
          }
        ],
        "highlight": [
          "uk",
          "us"
        ]
      },
      "takeaway": "**영국 회사법**과 **미국 11편**은 시대도 나라도 다르다",
      "narration": "기록 한 줄 같은 약속이 늘면서 규칙도 자랐다. 영국 회사법은 1855년과 1856년에, 오늘의 도산법전인 미국 11편은 1978년에 나왔다.",
      "mentions": [
        "기록 한 줄",
        "영국 회사법",
        "미국 11편"
      ]
    },
    {
      "label": "중지",
      "title": "먼저 뜯어 가면 공장이 조각난다",
      "subtitle": "5절 · 잠시 멈추기",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "50을 추심",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "grab",
            "label": "따로 압류",
            "role": "공장이 조각남",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "stay",
            "label": "중지",
            "role": "추심을 멈춤",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "grab"
          },
          {
            "from": "grab",
            "to": "stay"
          }
        ],
        "highlight": [
          "grab",
          "stay"
        ]
      },
      "takeaway": "**중지**는 **따로 압류**하는 경쟁을 멈춘다",
      "narration": "기록 한 줄의 주인이 남보다 먼저 따로 압류하면 공장은 주문을 끝내지 못할 수 있다. 중지는 그 경쟁을 멈추고 두 가치를 견줄 시간을 만든다.",
      "mentions": [
        "기록 한 줄",
        "따로 압류",
        "중지"
      ]
    },
    {
      "label": "이름",
      "title": "세 가지 이름을 붙인다",
      "subtitle": "6절 · 용어",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "일반채권 50",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "person",
            "label": "법인격",
            "role": "회사가 주체",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "stay",
            "label": "집단 절차",
            "role": "함께 처리",
            "x": 158,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "going",
            "label": "계속기업가치",
            "role": "살려 두면 95",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "person"
          },
          {
            "from": "person",
            "to": "stay"
          },
          {
            "from": "stay",
            "to": "going",
            "dir": "none"
          }
        ],
        "highlight": [
          "person",
          "going"
        ]
      },
      "takeaway": "**법인격**, **집단 절차**, **계속기업가치**",
      "narration": "기록 한 줄이 향하는 회사의 지위가 법인격이다. 여러 청구를 모아 다루는 것이 집단 절차이고, 사업을 살려 둘 때의 값이 계속기업가치다.",
      "mentions": [
        "기록 한 줄",
        "법인격",
        "집단 절차",
        "계속기업가치"
      ]
    },
    {
      "label": "절차",
      "title": "청구가 새 지급표로 바뀌는 길",
      "subtitle": "7절 · 중지에서 배분까지",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "일반으로 분류",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "stay",
            "label": "중지·분류",
            "role": "네 등급",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "value",
            "label": "가치 평가",
            "role": "70과 95",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "vote",
            "label": "투표·심사",
            "role": "이행·청산",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "stay"
          },
          {
            "from": "stay",
            "to": "value"
          },
          {
            "from": "value",
            "to": "vote"
          }
        ],
        "highlight": [
          "value",
          "vote"
        ]
      },
      "takeaway": "**투표·심사**를 지나 **이행·청산**으로 갈린다",
      "narration": "기록 한 줄은 중지·분류를 거쳐 일반채권 칸에 놓인다. 가치 평가와 투표·심사 뒤 계획을 지키면 이행, 실패하면 청산이다.",
      "mentions": [
        "기록 한 줄",
        "중지·분류",
        "가치 평가",
        "투표·심사"
      ]
    },
    {
      "label": "지침",
      "title": "국제 지침이 묶은 한 절차",
      "subtitle": "8절 · UNCITRAL",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "참여하는 채권",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "guide",
            "label": "UNCITRAL",
            "role": "중지·새 자금",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "fail",
            "label": "청산 전환",
            "role": "재조정 실패 때",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "guide",
            "to": "fail"
          }
        ],
        "highlight": [
          "guide",
          "fail"
        ]
      },
      "takeaway": "**UNCITRAL** 지침은 **청산 전환**까지 잇는다",
      "narration": "기록 한 줄의 주인도 절차에 참여한다. UNCITRAL 입법지침은 중지와 새 자금 같은 요소를 두고, 재조정이 실패하면 청산 전환을 권한다.",
      "mentions": [
        "기록 한 줄",
        "UNCITRAL",
        "청산 전환"
      ]
    },
    {
      "label": "문턱",
      "title": "미국 11장의 두 문턱",
      "subtitle": "9절 · 금액과 인원",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "등급 수락?",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "amount",
            "label": "금액 3분의 2",
            "role": "이상 찬성",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "head",
            "label": "인원 과반",
            "role": "투표자 기준",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "amount"
          },
          {
            "from": "amount",
            "to": "head",
            "dir": "none"
          }
        ],
        "highlight": [
          "amount",
          "head"
        ]
      },
      "takeaway": "**금액 3분의 2**와 **인원 과반**을 모두 넘어야 한다",
      "narration": "기록 한 줄이 손상된 등급에 있다면 투표한 채권자를 기준으로 금액 3분의 2 이상과 인원 과반이 모두 찬성해야 등급 수락이 된다.",
      "mentions": [
        "기록 한 줄",
        "금액 3분의 2",
        "인원 과반",
        "등급 수락"
      ]
    },
    {
      "label": "한계",
      "title": "나라가 바뀌면 순위도 바뀐다",
      "subtitle": "10절 · 옮겨 읽는 경계",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "15·35는 가정",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "law",
            "label": "나라별 순위",
            "role": "현행법 확인",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "who",
            "label": "누가 운영?",
            "role": "미국·영국 차이",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "law",
            "dir": "none"
          }
        ],
        "highlight": [
          "law",
          "who"
        ]
      },
      "takeaway": "**나라별 순위**는 현행법에서 확인한다",
      "narration": "기록 한 줄의 15나 35는 가정이다. 실제 몫은 나라별 순위와 법원 관행에 따라 다르고, 절차 중 누가 운영하는지도 미국과 영국이 갈린다.",
      "mentions": [
        "기록 한 줄",
        "나라별 순위",
        "누가 운영",
        "미국",
        "영국"
      ]
    }
  ]
};
