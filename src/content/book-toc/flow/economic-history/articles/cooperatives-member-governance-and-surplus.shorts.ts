// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림. 9장(채무와 배분) 장 그림의 "조합의 배당" 칸(66,99)을 확대한다. 주인공은 "기록 한 줄"이고 금액은 글의 가정이다. */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-coop-art",
  tag: "조합의 배당",
  question: "남은 30은 누가 나눌까?",
  scenes: [
    {
      label: "질문",
      title: "출자액이 열 배여도 표는 한 장일 수 있다",
      subtitle: "1절 · 잉여 30",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "(가정) 잉여 30",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "vote",
            label: "총회 한 표",
            role: "출자 10배도",
            x: 158,
            y: 2,
            tone: "accent"
          },
          {
            id: "split",
            label: "세 몫",
            role: "12·3·15",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "vote"
          },
          {
            from: "vote",
            to: "split"
          }
        ],
        highlight: [
          "vote",
          "split"
        ],
        zoom: {
          path: [
            "3권 경제사",
            "채무와 배분",
            "조합의 배당"
          ],
          origin: {
            x: 66,
            y: 99
          }
        }
      },
      takeaway: "남은 30은 **총회 한 표**씩으로 정해 **세 몫**이 된다",
      narration: "(가정) 기록 한 줄은 조합원 100명의 가게에 남은 잉여 30이다. 출자를 열 배 한 사람도 총회 한 표를 갖고, 30은 12·3·15의 세 몫으로 나뉜다.",
      mentions: [
        "기록 한 줄",
        "총회 한 표",
        "세 몫"
      ]
    },
    {
      label: "네 권리",
      title: "회원이라는 말에 섞인 네 가지를 연다",
      subtitle: "2절 · 소유·표·적립·배당",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "회원의 장부",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "own",
            label: "이용자 소유",
            role: "쓰는 사람",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "vote",
            label: "1인 1표",
            role: "보통의 규칙",
            x: 158,
            y: 76,
            tone: "base"
          },
          {
            id: "fund",
            label: "공동 적립금",
            role: "손실에 대비",
            x: 2,
            y: 150,
            tone: "accent"
          },
          {
            id: "div",
            label: "이용고 배당",
            role: "이용한 만큼",
            x: 158,
            y: 150,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "own"
          },
          {
            from: "own",
            to: "vote",
            dir: "none"
          },
          {
            from: "own",
            to: "fund"
          },
          {
            from: "fund",
            to: "div",
            dir: "none"
          }
        ],
        highlight: [
          "fund",
          "div"
        ]
      },
      takeaway: "**이용자 소유**와 표, 적립, 배당은 따로 읽는다",
      narration: "기록 한 줄에는 네 가지가 섞여 있다. 이용자 소유, 보통 1인 1표, 공동 적립금, 그리고 이용고 배당이다.",
      mentions: [
        "기록 한 줄",
        "이용자 소유",
        "1인 1표",
        "공동 적립금",
        "이용고 배당"
      ]
    },
    {
      label: "계산",
      title: "잉여 30이 세 몫이 되고 A에게 1.5가 간다",
      subtitle: "3절 · 설명용 장부",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "(가정) 잉여 30",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "fund",
            label: "적립·교육",
            role: "12와 3",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "div",
            label: "배당 재원",
            role: "15",
            x: 158,
            y: 76,
            tone: "accent"
          },
          {
            id: "a",
            label: "A의 배당",
            role: "15의 10%",
            x: 158,
            y: 150,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "fund"
          },
          {
            from: "record",
            to: "div"
          },
          {
            from: "div",
            to: "a"
          }
        ],
        highlight: [
          "div",
          "a"
        ]
      },
      takeaway: "**배당 재원** 15의 10%, 곧 1.5가 **A의 배당**이다",
      narration: "(가정) 기록 한 줄의 30은 적립·교육 12와 3, 배당 재원 15로 나뉜다. 전체 이용액 120 가운데 12를 쓴 A의 배당은 15의 10%인 1.5다.",
      mentions: [
        "기록 한 줄",
        "적립·교육",
        "배당 재원",
        "A의 배당"
      ]
    },
    {
      label: "역사",
      title: "한 나라의 모형으로 묶지 않는다",
      subtitle: "4절 · 1844년부터",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "오래된 상호부조",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "roch",
            label: "로치데일",
            role: "1844년 28명",
            x: 158,
            y: 2,
            tone: "accent"
          },
          {
            id: "ica",
            label: "ICA 창립",
            role: "1895년 런던",
            x: 158,
            y: 76,
            tone: "base"
          }
        ],
        edges: [
          {
            from: "record",
            to: "roch"
          },
          {
            from: "roch",
            to: "ica"
          }
        ],
        highlight: [
          "roch"
        ],
        marks: [
          {
            x: 144,
            y: 206,
            text: "20세기: 주택·보건 등"
          }
        ]
      },
      takeaway: "**로치데일** 뒤에 **ICA 창립**이 왔고 조합은 넓게 퍼졌다",
      narration: "기록 한 줄 같은 상호부조는 산업화 전에도 있었다. ICA의 역사 안내는 1844년 로치데일의 장인 28명이 세운 조합을 첫 근대 협동조합 사업체로 꼽고, ICA 창립은 1895년이다. 20세기에는 주택과 보건에도 닿았다.",
      mentions: [
        "기록 한 줄",
        "로치데일",
        "ICA 창립"
      ]
    },
    {
      label: "필요",
      title: "모이면 생기는 힘과 새로 생기는 문제",
      subtitle: "5절 · 협상력과 통제",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "작은 농가의 판매",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "join",
            label: "공동 판매",
            role: "협상력 높임",
            x: 158,
            y: 76,
            tone: "accent"
          },
          {
            id: "risk",
            label: "참여 부족",
            role: "정보 독점",
            x: 158,
            y: 150,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "join"
          },
          {
            from: "join",
            to: "risk"
          }
        ],
        highlight: [
          "join",
          "risk"
        ],
        marks: [
          {
            x: 144,
            y: 250,
            text: "각자 팔면 구매자가 정함"
          }
        ]
      },
      takeaway: "**공동 판매**의 힘도 **참여 부족**이면 흔들린다",
      narration: "기록 한 줄이 작은 농가의 것이면 각자 팔 때 구매자가 가격을 정하기 쉽다. 공동 판매는 협상력을 높일 수 있지만, 참여 부족이면 이사회와 경영자가 정보를 독점할 수 있다.",
      mentions: [
        "기록 한 줄",
        "공동 판매",
        "참여 부족"
      ]
    },
    {
      label: "이름",
      title: "세 가지 도구에 이름을 붙인다",
      subtitle: "6절 · 표와 돈의 규칙",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "표와 돈의 규칙",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "ctl",
            label: "조합원 통제",
            role: "총회·선거",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "div",
            label: "이용고 배당",
            role: "거래한 양",
            x: 158,
            y: 76,
            tone: "base"
          }
        ],
        edges: [
          {
            from: "record",
            to: "ctl"
          },
          {
            from: "ctl",
            to: "div",
            dir: "none"
          }
        ],
        highlight: [
          "ctl"
        ],
        marks: [
          {
            x: 144,
            y: 172,
            text: "분할불가 적립: 개인 몫 아님"
          }
        ]
      },
      takeaway: "**조합원 통제**, 이용고 배당, **분할불가 적립**",
      narration: "기록 한 줄의 규칙은 셋으로 정리된다. 총회와 선거로 정하는 조합원 통제, 거래한 양에 따르는 이용고 배당, 탈퇴해도 가져갈 수 없는 분할불가 적립이다.",
      mentions: [
        "기록 한 줄",
        "조합원 통제",
        "이용고 배당",
        "분할불가 적립"
      ]
    },
    {
      label: "순환",
      title: "한 해의 이용이 다음 총회까지 돈다",
      subtitle: "7절 · 100명의 거래",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "출자하고 이용",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "books",
            label: "결산",
            role: "140 − 110",
            x: 158,
            y: 2,
            tone: "base"
          },
          {
            id: "meet",
            label: "총회",
            role: "30을 나눔",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "books"
          },
          {
            from: "books",
            to: "meet"
          }
        ],
        highlight: [
          "meet"
        ],
        marks: [
          {
            x: 144,
            y: 172,
            text: "세 몫 12·3·15"
          },
          {
            x: 144,
            y: 206,
            text: "다음 총회: 이사·규칙"
          }
        ]
      },
      takeaway: "**결산** 뒤 **총회**가 나누고 **다음 총회**가 다시 정한다",
      narration: "기록 한 줄은 조합원의 출자와 이용에서 시작한다. 경영진의 결산은 매출 140과 비용 110을 적고, 총회가 30을 세 몫으로 나눈다. 다음 총회는 이사와 규칙을 다시 정한다.",
      mentions: [
        "기록 한 줄",
        "결산",
        "총회",
        "세 몫",
        "다음 총회"
      ]
    },
    {
      label: "원문",
      title: "한 사람 한 표의 출처를 확인한다",
      subtitle: "8절 · ICA의 정의",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "총회의 한 표",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "ica",
            label: "ICA 정의",
            role: "협동조합 정체성",
            x: 158,
            y: 2,
            tone: "accent"
          },
          {
            id: "joint",
            label: "공동 소유",
            role: "민주 통제",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "ica"
          },
          {
            from: "ica",
            to: "joint"
          }
        ],
        highlight: [
          "ica"
        ],
        marks: [
          {
            x: 144,
            y: 172,
            text: "1차 조합은 1인 1표"
          }
        ]
      },
      takeaway: "**ICA 정의**는 **공동 소유**와 **민주 통제**를 함께 담는다",
      narration: "기록 한 줄에 붙은 한 표의 기준은 ICA 정의에서 확인한다. 공동 소유와 민주 통제를 한 문장에 넣고, 1차 협동조합에는 1인 1표를 둔다.",
      mentions: [
        "기록 한 줄",
        "ICA 정의",
        "공동 소유",
        "민주 통제"
      ]
    },
    {
      label: "정책",
      title: "운동의 원칙과 국가 정책의 경계",
      subtitle: "9절 · 권고 193호",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "회원이 세운 조직",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "ilo",
            label: "권고 193호",
            role: "ILO",
            x: 158,
            y: 2,
            tone: "accent"
          },
          {
            id: "gov",
            label: "정부의 몫",
            role: "자율성 돕기",
            x: 2,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "ilo",
            dir: "none"
          },
          {
            from: "record",
            to: "gov",
            dir: "none"
          }
        ],
        highlight: [
          "ilo",
          "gov"
        ],
        marks: [
          {
            x: 144,
            y: 172,
            text: "모든 부문에서 활동"
          }
        ]
      },
      takeaway: "**권고 193호**는 **모든 부문**의 자율 조직으로 본다",
      narration: "기록 한 줄의 조합을 ILO 권고 193호는 모든 부문에서 활동하는 자율 조직으로 본다. 정부의 몫은 법과 정책으로 자율성과 금융 접근을 돕는 일이다.",
      mentions: [
        "기록 한 줄",
        "권고 193호",
        "모든 부문",
        "정부의 몫"
      ]
    },
    {
      label: "한계",
      title: "이름만으로는 공정함을 알 수 없다",
      subtitle: "10절 · 옮겨 읽는 경계",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "30과 1.5는 가정",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "kind",
            label: "업종마다",
            role: "역할·위험 차이",
            x: 2,
            y: 76,
            tone: "warn"
          },
          {
            id: "check",
            label: "같은 기간 측정",
            role: "가격·참여 등",
            x: 158,
            y: 150,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "kind",
            dir: "none"
          },
          {
            from: "kind",
            to: "check",
            dir: "none"
          }
        ],
        highlight: [
          "kind",
          "check"
        ],
        marks: [
          {
            x: 144,
            y: 206,
            text: "외부 채권자도 위험"
          }
        ]
      },
      takeaway: "**업종마다** 다르니 **같은 기간 측정**으로 성과를 본다",
      narration: "기록 한 줄의 30과 1.5는 가정이다. 업종마다 조합원의 역할과 위험이 다르고, 외부 채권자는 의결권 없이 손실 위험을 진다. 실제 성과는 같은 기간 측정으로 견준다.",
      mentions: [
        "기록 한 줄",
        "업종마다",
        "외부 채권자",
        "같은 기간 측정"
      ]
    }
  ]
};
