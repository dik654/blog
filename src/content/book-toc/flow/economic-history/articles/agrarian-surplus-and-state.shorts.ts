// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/agrarian-surplus-and-state. 장 그림(1장 곡물과 교역)의 "곡물 배분" 칸(222,25)을 확대한다.
 * 주인공은 "기록 한 줄". 1200자루 사례의 수는 글의 가정이다.
 */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-ag-art",
  "tag": "곡물 배분",
  "question": "남은 곡물은 누가 나눌까?",
  "scenes": [
    {
      "label": "질문",
      "title": "남은 곡물보다 누가 세고 나누는가",
      "subtitle": "1절 · 남은 곡물 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "1200자루",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "모아 갈무리",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "따르게 함",
            "x": 2,
            "y": 76,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "record",
            "to": "store",
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          }
        ],
        "highlight": [
          "store",
          "power"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**창고**에 모아도 **배분 권한**이 따로 있어야 한다",
      "narration": "(가정) 곡물 1200자루를 적은 기록 한 줄을 따라간다. 창고에 모아 갈무리하는 일과, 기록을 따르게 하는 배분 권한은 따로 있어야 한다.",
      "mentions": [
        "기록 한 줄",
        "1200자루",
        "창고",
        "배분 권한"
      ]
    },
    {
      "label": "고리",
      "title": "수확·저장·기록·배분은 한 고리다",
      "subtitle": "2절 · 네 가지 일",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "들고 남",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "생산 가구",
            "role": "일부를 냄",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "몫을 정함",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "보관",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "book",
            "label": "장부",
            "role": "양을 적음",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "house",
            "to": "store"
          },
          {
            "from": "store",
            "to": "book",
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          }
        ],
        "highlight": [
          "house",
          "book"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**생산 가구**가 낸 곡물이 **창고**와 **장부**를 지난다",
      "narration": "생산 가구가 곡물 일부를 내면 창고가 보관하고, 장부가 들고 남을 적고, 배분 권한이 몫을 정한다.",
      "mentions": [
        "생산 가구",
        "창고",
        "장부",
        "배분 권한"
      ]
    },
    {
      "label": "1200자루",
      "title": "1200자루를 약속별로 나눈다",
      "subtitle": "3절 · 수치 사례 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "1200자루",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "생산 가구",
            "role": "100가구×12",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "몫을 정함",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "1200자루",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "book",
            "label": "장부",
            "role": "잔량 50",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "claim",
            "label": "약속한 몫",
            "role": "1150자루",
            "x": 158,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "house",
            "to": "store"
          },
          {
            "from": "store",
            "to": "book",
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          },
          {
            "from": "book",
            "to": "claim",
            "dir": "none"
          }
        ],
        "highlight": [
          "claim",
          "book"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**약속한 몫** 1150을 빼면 **장부**에 50이 남는다",
      "narration": "(가정) 100가구×12자루인 1200자루에서 종자 100, 비상 50, 지급 1000, 곧 약속한 몫 1150자루를 빼면 장부 잔량 50이다.",
      "mentions": [
        "100가구×12",
        "1200자루",
        "약속한 몫",
        "1150자루",
        "장부"
      ]
    },
    {
      "label": "세 층",
      "title": "창고의 양과 장부의 권리는 다르다",
      "subtitle": "4절 · 세 층의 숫자 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "세 층",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "생산 가구",
            "role": "100가구×12",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "몫을 정함",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "실물 1180",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "book",
            "label": "장부",
            "role": "기록 1200",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "claim",
            "label": "약속한 몫",
            "role": "약속 1150",
            "x": 158,
            "y": 150,
            "tone": "base"
          }
        ],
        "edges": [
          {
            "from": "house",
            "to": "store"
          },
          {
            "from": "store",
            "to": "book",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          },
          {
            "from": "book",
            "to": "claim",
            "dir": "none"
          }
        ],
        "highlight": [
          "store",
          "book",
          "claim"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**실물 1180**, **기록 1200**, **약속 1150**은 다른 대상이다",
      "narration": "실물 1180은 창고에서 센 곡물이고 기록 1200은 지난 거래이며 약속 1150은 앞으로의 배분이다.",
      "mentions": [
        "실물 1180",
        "기록 1200",
        "약속 1150"
      ]
    },
    {
      "label": "기억",
      "title": "시간이 길면 기억만으로 못 버틴다",
      "subtitle": "5절 · 몇 달 뒤 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "표시로 남음",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "생산 가구",
            "role": "낸 사람",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "몫을 정함",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "몇 달 보관",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "book",
            "label": "장부",
            "role": "감시도 넓힘",
            "x": 2,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "claim",
            "label": "약속한 몫",
            "role": "받는 사람",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "extra",
            "label": "담당자",
            "role": "바뀔 수 있음",
            "x": 158,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "house",
            "to": "store"
          },
          {
            "from": "store",
            "to": "book",
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          },
          {
            "from": "book",
            "to": "claim",
            "dir": "none"
          },
          {
            "from": "extra",
            "to": "claim",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "extra",
          "book"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**담당자**가 바뀌어도 약속을 이을 표시가 필요하다",
      "narration": "낸 사람과 받는 사람이 다르고 담당자도 바뀔 수 있어 표시로 남음이 필요하다. 장부는 감시도 넓힘에 쓰인다.",
      "mentions": [
        "담당자",
        "표시로 남음",
        "감시도 넓힘",
        "낸 사람",
        "받는 사람"
      ]
    },
    {
      "label": "이름",
      "title": "네 가지에 이름을 붙인다",
      "subtitle": "6절 · 잉여·공납·회계·권한",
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
            "id": "house",
            "label": "생산 가구",
            "role": "공납",
            "x": 158,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "집행하는 힘",
            "x": 2,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "잉여",
            "x": 158,
            "y": 76,
            "tone": "accent"
          },
          {
            "id": "book",
            "label": "장부",
            "role": "회계",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "house",
            "to": "store"
          },
          {
            "from": "store",
            "to": "book",
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          }
        ],
        "highlight": [
          "house",
          "store",
          "book",
          "power"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**공납**·**잉여**·**회계**·**배분 권한**은 서로 다르다",
      "narration": "정기적으로 내는 공납, 필요한 몫을 뺀 잉여, 들고 남을 적는 회계, 결정을 집행하는 힘인 배분 권한을 구분한다.",
      "mentions": [
        "공납",
        "잉여",
        "회계",
        "배분 권한",
        "집행하는 힘"
      ]
    },
    {
      "label": "추적",
      "title": "같은 1200자루가 실사까지 간다",
      "subtitle": "7절 · 실사 (가정)",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "1200자루",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "house",
            "label": "생산 가구",
            "role": "12자루씩",
            "x": 158,
            "y": 2,
            "tone": "base"
          },
          {
            "id": "power",
            "label": "배분 권한",
            "role": "배분 결정",
            "x": 2,
            "y": 76,
            "tone": "base"
          },
          {
            "id": "store",
            "label": "창고",
            "role": "실사 1180",
            "x": 158,
            "y": 76,
            "tone": "warn"
          },
          {
            "id": "book",
            "label": "장부",
            "role": "잔량 50",
            "x": 2,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "claim",
            "label": "약속한 몫",
            "role": "실물 30",
            "x": 158,
            "y": 150,
            "tone": "warn"
          },
          {
            "id": "gap",
            "label": "차이 20",
            "role": "원인 모름",
            "x": 2,
            "y": 224,
            "tone": "warn"
          },
          {
            "id": "extra",
            "label": "후보 넷",
            "role": "손실·오차 등",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "house",
            "to": "store"
          },
          {
            "from": "store",
            "to": "book",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "power",
            "to": "store"
          },
          {
            "from": "claim",
            "to": "gap",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "gap",
            "to": "extra",
            "dir": "none"
          }
        ],
        "highlight": [
          "gap",
          "extra"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**차이 20**은 장부만으로 원인을 못 가린다",
      "narration": "실사 1180이면 실물 30이라 차이 20이 난다. 후보 넷은 보관 손실, 측정 오차, 기록 오류, 승인되지 않은 반출이다.",
      "mentions": [
        "차이 20",
        "실사 1180",
        "실물 30",
        "후보 넷"
      ]
    },
    {
      "label": "점토판",
      "title": "점토판에는 동사가 없다",
      "subtitle": "8절 · 기원전 3100~2900년 무렵",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "실제 유물",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "book",
            "label": "점토판",
            "role": "수 표시·곡물",
            "x": 2,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "claim",
            "label": "해석",
            "role": "배분 가능성",
            "x": 158,
            "y": 150,
            "tone": "base"
          },
          {
            "id": "gap",
            "label": "동사 없음",
            "role": "거래 미확정",
            "x": 2,
            "y": 224,
            "tone": "warn"
          }
        ],
        "edges": [
          {
            "from": "book",
            "to": "claim",
            "dir": "none"
          },
          {
            "from": "book",
            "to": "gap",
            "dashed": true,
            "dir": "none"
          }
        ],
        "highlight": [
          "book",
          "gap"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**점토판**의 **해석**은 가능성까지다",
      "narration": "메트 소장 점토판의 수 표시·곡물 그림에서 배분 가능성은 읽히지만, 동사 없음 때문에 거래 미확정이다.",
      "mentions": [
        "점토판",
        "배분 가능성",
        "동사 없음",
        "거래 미확정"
      ]
    },
    {
      "label": "비교",
      "title": "합계 관행이 국가를 말하진 않는다",
      "subtitle": "9절 · 여러 장부",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "여러 장부",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "book",
            "label": "점토판",
            "role": "앞 항목 뒤 합계",
            "x": 2,
            "y": 150,
            "tone": "store"
          },
          {
            "id": "claim",
            "label": "배급 단위",
            "role": "N1 = 한 달",
            "x": 158,
            "y": 150,
            "tone": "accent"
          },
          {
            "id": "gap",
            "label": "기록 조직",
            "role": "성격 미확정",
            "x": 2,
            "y": 224,
            "tone": "warn"
          },
          {
            "id": "extra",
            "label": "더 볼 자료",
            "role": "인장·토지 등",
            "x": 158,
            "y": 224,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "book",
            "to": "claim",
            "dir": "none"
          },
          {
            "from": "gap",
            "to": "extra",
            "dir": "none"
          }
        ],
        "highlight": [
          "claim",
          "gap",
          "extra"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**기록 조직**의 성격은 **더 볼 자료**가 있어야 안다",
      "narration": "여러 장부는 앞 항목 뒤 합계 관행을 보이고 N1 = 한 달 배급이라고 읽는 견해도 있다. 기록 조직이 사원인지 궁정인지는 인장·토지 등 더 볼 자료가 필요하다.",
      "mentions": [
        "N1 = 한 달",
        "기록 조직",
        "더 볼 자료",
        "인장·토지"
      ]
    },
    {
      "label": "한계",
      "title": "잉여가 곧 국가는 아니다",
      "subtitle": "10절 · 한 줄 인과",
      "diagram": {
        "nodes": [
          {
            "id": "record",
            "label": "기록 한 줄",
            "role": "확정의 끝",
            "x": 2,
            "y": 2,
            "tone": "accent"
          },
          {
            "id": "store",
            "label": "농업 잉여",
            "role": "여지를 줌",
            "x": 158,
            "y": 76,
            "tone": "store"
          },
          {
            "id": "claim",
            "label": "국가",
            "role": "자동 아님",
            "x": 158,
            "y": 150,
            "tone": "warn"
          },
          {
            "id": "gap",
            "label": "함께 필요",
            "role": "측정·기록·권한",
            "x": 2,
            "y": 150,
            "tone": "accent"
          }
        ],
        "edges": [
          {
            "from": "store",
            "to": "claim",
            "dashed": true,
            "dir": "none"
          },
          {
            "from": "store",
            "to": "gap",
            "dir": "none"
          }
        ],
        "highlight": [
          "claim",
          "gap"
        ],
        "zoom": {
          "path": [
            "3권 경제사",
            "곡물과 교역",
            "곡물 배분"
          ],
          "origin": {
            "x": 222,
            "y": 25
          }
        }
      },
      "takeaway": "**국가**는 **농업 잉여**만으로 자동으로 생기지 않는다",
      "narration": "농업 잉여는 여지를 줌에 그치고 국가는 자동 아님이 맞다. 이 글이 확정하는 것은 물건을 오래 모아 나눌 때 측정·기록·권한이 함께 필요하다는 구조다.",
      "mentions": [
        "농업 잉여",
        "국가",
        "자동 아님",
        "측정·기록·권한"
      ]
    }
  ]
};
