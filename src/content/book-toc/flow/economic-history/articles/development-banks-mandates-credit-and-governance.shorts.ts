// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림. 9장(채무와 배분) 장 그림의 "개발은행" 칸(66,173)을 확대한다. 주인공은 "기록 한 줄"이고 100·30·75·45는 글의 가정이다. */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-devbank-art",
  "tag": "개발은행",
  "question": "15는 모두 새 투자일까?",
  "scenes": [
    {
      "label": "빈칸",
      "title": "민간이 25 줄고 개발은행이 15 늘린다",
      "subtitle": "1절 · 빌린 돈의 장부",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "총 130→120",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "pb",
            "label": "민간 대출",
            "role": "100→75",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "db",
            "label": "개발은행",
            "role": "30→45",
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
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "채무와 배분",
            "개발은행이 늘린 15가 모두 새 투자일까"
          ],
          "origin": {
            "x": 66,
            "y": 173
          }
        }
      },
      "takeaway": "**개발은행**이 15를 더 내도 빈칸 10은 남는다",
      "narration": "(가정) 기록 한 줄에는 빌린 돈이 적혀 있다. 민간 대출은 100에서 75로 줄고 개발은행은 30에서 45로 늘려 합계가 130에서 120이 된다.",
      "mentions": [
        "기록 한 줄",
        "민간 대출",
        "개발은행"
      ]
    },
    {
      "label": "다섯 칸",
      "title": "개발은행 안을 다섯 칸으로 연다",
      "subtitle": "2절 · 임무에서 퇴출까지",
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
            "label": "임무·조달",
            "role": "대상과 돈",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "pick",
            "label": "선별·퇴출",
            "role": "손실 책임",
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
            "to": "pick"
          }
        ],
        "highlight": [
          "plan",
          "pick"
        ]
      },
      "takeaway": "**임무·조달** 뒤에 **선별·퇴출**이 온다",
      "narration": "기록 한 줄의 대출은 임무·조달에서 대상과 돈을 정한다. 선별·퇴출 쪽에서는 심사하고 손실 책임을 가르며 지원을 줄일 기준까지 세운다.",
      "mentions": [
        "기록 한 줄",
        "임무·조달",
        "선별·퇴출"
      ]
    },
    {
      "label": "뺄셈",
      "title": "순감소는 10이다",
      "subtitle": "3절 · 두 번의 뺄셈",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "순감소 10",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "cut",
            "label": "민간 −25",
            "role": "충격",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "add",
            "label": "개발 +15",
            "role": "추가일까?",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "cut",
            "to": "record"
          },
          {
            "from": "add",
            "to": "record"
          }
        ],
        "highlight": [
          "cut",
          "add"
        ]
      },
      "takeaway": "**민간 −25**와 **개발 +15**를 합치면 10이 준다",
      "narration": "(가정) 기록 한 줄에서 민간 −25와 개발 +15를 합치면 순감소 10이다. 다만 늘린 15가 모두 새 자금인지는 따로 확인해야 한다.",
      "mentions": [
        "기록 한 줄",
        "민간 −25",
        "개발 +15"
      ]
    },
    {
      "label": "연혁",
      "title": "개발은행의 임무는 바뀌어 왔다",
      "subtitle": "4절 · 복구에서 전환까지",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "긴 만기 자본",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "post",
            "label": "전후 복구",
            "role": "1944~1952년",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "again",
            "label": "다시 확대",
            "role": "2008년 뒤",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "post"
          },
          {
            "from": "post",
            "to": "again"
          }
        ],
        "highlight": [
          "post",
          "again"
        ]
      },
      "takeaway": "**전후 복구** 뒤 줄기도 했고 **다시 확대**됐다",
      "narration": "기록 한 줄 같은 긴 만기 대출을 맡는 기관은 전후 복구 때 세워졌다. 일부는 1980~1990년대에 줄거나 민영화됐고, 2008년 위기 뒤에는 위기 대응 대출이 다시 확대됐다.",
      "mentions": [
        "기록 한 줄",
        "전후 복구",
        "다시 확대"
      ]
    },
    {
      "label": "필요",
      "title": "민간만으로는 모이기 어려운 돈",
      "subtitle": "5절 · 필요와 위험",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "긴 대출",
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
            "id": "risk",
            "label": "정치 대출",
            "role": "손실 은폐",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "long",
            "to": "record"
          },
          {
            "from": "risk",
            "to": "record"
          }
        ],
        "highlight": [
          "long",
          "risk"
        ]
      },
      "takeaway": "**긴 회수**는 빈칸을, **정치 대출**은 낭비를 만든다",
      "narration": "기록 한 줄이 전력망처럼 긴 회수가 필요한 사업이면 민간 돈만으로는 모자랄 수 있다. 반대로 정치 대출이 끼면 자원이 낮은 생산성에 묶인다.",
      "mentions": [
        "기록 한 줄",
        "긴 회수",
        "정치 대출"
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
            "role": "대출 15",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "addi",
            "label": "추가성",
            "role": "없었다면?",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "cycle",
            "label": "경기대응",
            "role": "급감 완충",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "addi"
          },
          {
            "from": "record",
            "to": "cycle"
          }
        ],
        "highlight": [
          "addi",
          "cycle"
        ],
        "marks": [
          {
            "x": 144,
            "y": 206,
            "text": "셋째 이름: 임무·지배구조",
            "anchor": "middle"
          }
        ]
      },
      "takeaway": "**추가성**·**경기대응**·**지배구조**",
      "narration": "기록 한 줄의 15가 공공기관이 없었다면 생기지 않았을지를 묻는 말이 추가성이다. 급감 완충은 경기대응, 임무와 책임의 규칙은 지배구조다.",
      "mentions": [
        "기록 한 줄",
        "추가성",
        "경기대응",
        "지배구조"
      ]
    },
    {
      "label": "흐름",
      "title": "빌린 돈이 돌아오거나 손실이 된다",
      "subtitle": "7절 · 현금과 책임",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "기업의 대출",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "bank",
            "label": "개발은행",
            "role": "정부·채권 돈",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "loss",
            "label": "연체",
            "role": "자본·납세자",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "bank",
            "to": "record"
          },
          {
            "from": "record",
            "to": "loss"
          }
        ],
        "highlight": [
          "bank",
          "loss"
        ],
        "marks": [
          {
            "x": 144,
            "y": 206,
            "text": "상환금 → 새 대출 재원",
            "anchor": "middle"
          }
        ]
      },
      "takeaway": "**상환**은 다시 돌고 **연체**는 자본을 깎는다",
      "narration": "기록 한 줄의 대출은 정부·채권 자금을 받은 개발은행에서 기업으로 간다. 상환되면 새 재원이 되고, 연체되면 자본과 납세자 부담으로 내려간다.",
      "mentions": [
        "기록 한 줄",
        "정부·채권",
        "개발은행",
        "상환",
        "연체"
      ]
    },
    {
      "label": "조사",
      "title": "실제 조사는 따로 읽는다",
      "subtitle": "8절 · 2017년 조사",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "가정의 장부",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "half",
            "label": "절반이 확대",
            "role": "응답 64곳",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "undo",
            "label": "되돌림 41%",
            "role": "회복 뒤",
            "x": 158,
            "y": 76,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "half",
            "to": "undo"
          }
        ],
        "highlight": [
          "half",
          "undo"
        ]
      },
      "takeaway": "**절반이 확대**했고 **되돌림 41%**였다",
      "narration": "기록 한 줄의 가정과 실제 조사는 다르다. 2017년 조사에 응답 64곳 가운데 절반이 확대를 보고했고, 민간 신용 회복 뒤 조치를 거둔 되돌림 41%에 그쳤다.",
      "mentions": [
        "기록 한 줄",
        "응답 64곳",
        "절반이 확대",
        "되돌림 41%"
      ]
    },
    {
      "label": "조건",
      "title": "빈칸을 채우려면 조건이 붙는다",
      "subtitle": "9절 · 세계은행의 설명",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "신용 빈칸",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "mandate",
            "label": "분명한 임무",
            "role": "전제 하나",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "sound",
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
            "to": "sound",
            "dir": "none"
          }
        ],
        "highlight": [
          "mandate",
          "sound"
        ]
      },
      "takeaway": "**분명한 임무**와 **지배구조**가 전제다",
      "narration": "기록 한 줄이 신용 빈칸을 메우는 대출이라 해도 분명한 임무와 건전한 지배구조가 전제라고 세계은행은 강조한다.",
      "mentions": [
        "기록 한 줄",
        "신용 빈칸",
        "분명한 임무",
        "지배구조"
      ]
    },
    {
      "label": "경계",
      "title": "대출 증가가 곧 성공은 아니다",
      "subtitle": "10절 · 옮겨 읽는 경계",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "15는 가정",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "kind",
            "label": "기관 유형",
            "role": "조달·감독",
            "x": 2,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "later",
            "label": "여러 해 뒤",
            "role": "회수·성과",
            "x": 158,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "later"
          }
        ],
        "highlight": [
          "kind",
          "later"
        ]
      },
      "takeaway": "**기관 유형**과 **여러 해 뒤** 성과를 따진다",
      "narration": "기록 한 줄의 15는 가정이다. 기관 유형마다 조달과 감독이 다르고, 회수율과 투자 성과는 여러 해 뒤에야 드러난다.",
      "mentions": [
        "기록 한 줄",
        "기관 유형",
        "여러 해 뒤"
      ]
    }
  ]
};
