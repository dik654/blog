import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·mechanism 절은 기존 그림이 절 첫 그림을 맡는다. 주인공은 "기록 한 줄"이다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-cp-over",
  tag: "1절 가게의 잉여",
  question: "누가 정하고 받을까?",
  scenes: [
    {
      label: "장부",
      title: "100명의 가게에 30이 남았다",
      subtitle: "매출과 비용(가정)",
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
            id: "sales",
            label: "매출",
            role: "140",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "cost",
            label: "비용",
            role: "110",
            x: 158,
            y: 76,
            tone: "base"
          }
        ],
        edges: [
          {
            from: "sales",
            to: "record"
          },
          {
            from: "sales",
            to: "cost",
            dir: "none"
          }
        ],
        highlight: [
          "cost"
        ]
      },
      takeaway: "**매출** 140에서 **비용** 110을 뺀 것이 30이다",
      narration: "(가정) 매출 140에서 비용 110을 빼면 기록 한 줄에 남는 잉여는 30이다.",
      mentions: [
        "기록 한 줄",
        "매출",
        "비용"
      ]
    },
    {
      label: "나눔",
      title: "30은 세 곳으로 간다",
      subtitle: "적립·교육·배당",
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
            x: 158,
            y: 2,
            tone: "base"
          },
          {
            id: "div",
            label: "배당",
            role: "15",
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
            from: "fund",
            to: "div",
            dir: "none"
          }
        ],
        highlight: [
          "div"
        ]
      },
      takeaway: "**적립·교육** 12와 3, **배당** 15다",
      narration: "(가정) 기록 한 줄의 30은 공동 적립 12와 교육 3, 곧 적립·교육의 몫과 이용 실적에 따른 배당 15로 나뉜다.",
      mentions: [
        "기록 한 줄",
        "적립·교육",
        "배당"
      ]
    },
    {
      label: "이용",
      title: "많이 쓴 만큼 돌려받는다",
      subtitle: "12 ÷ 120",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "A의 이용 12",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "all",
            label: "전체 거래",
            role: "120",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "a",
            label: "A의 배당",
            role: "1.5",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "all"
          },
          {
            from: "all",
            to: "a"
          }
        ],
        highlight: [
          "a"
        ]
      },
      takeaway: "**전체 거래**의 10%를 쓴 사람이 받는 **A의 배당**은 1.5다",
      narration: "(가정) 전체 거래 120 가운데 12를 쓴 사람의 기록 한 줄에는 A의 배당 1.5가 적힌다. 출자액 비율만 따르지 않는다.",
      mentions: [
        "기록 한 줄",
        "전체 거래",
        "A의 배당"
      ]
    }
  ]
};

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-coop-box",
  tag: "2절 네 권리",
  question: "회원은 무엇을 가질까?",
  scenes: [
    {
      label: "조합원",
      title: "누가 주된 조합원인가",
      subtitle: "세 종류",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "조합원 명부",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "buy",
            label: "소비자조합",
            role: "사는 사람",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "make",
            label: "생산자조합",
            role: "함께 파는 이",
            x: 158,
            y: 76,
            tone: "base"
          },
          {
            id: "work",
            label: "노동자조합",
            role: "일하는 사람",
            x: 158,
            y: 150,
            tone: "base"
          }
        ],
        edges: [
          {
            from: "record",
            to: "buy"
          },
          {
            from: "buy",
            to: "make",
            dir: "none"
          },
          {
            from: "make",
            to: "work",
            dir: "none"
          }
        ],
        highlight: [
          "work"
        ]
      },
      takeaway: "**소비자조합**, **생산자조합**, **노동자조합**",
      narration: "기록 한 줄에 오르는 사람은 다르다. 소비자조합은 사는 사람, 생산자조합은 함께 파는 생산자, 노동자조합은 일하는 사람이 주된 조합원이다.",
      mentions: [
        "기록 한 줄",
        "소비자조합",
        "생산자조합",
        "노동자조합"
      ]
    },
    {
      label: "표",
      title: "자본을 내고 표는 보통 한 장",
      subtitle: "총회의 선택",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "출자와 한 표",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "cap",
            label: "자본 출자",
            role: "조합원이 냄",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "vote",
            label: "1인 1표",
            role: "이사·규칙",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "cap"
          },
          {
            from: "cap",
            to: "vote"
          }
        ],
        highlight: [
          "vote"
        ]
      },
      takeaway: "**자본 출자**를 해도 표는 보통 **1인 1표**다",
      narration: "기록 한 줄의 조합원은 자본 출자를 하지만 보통 1인 1표로 이사와 중요한 규칙을 정한다.",
      mentions: [
        "기록 한 줄",
        "자본 출자",
        "1인 1표"
      ]
    },
    {
      label: "돈",
      title: "남은 돈은 모두 현금이 아니다",
      subtitle: "세 갈래",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "남은 돈",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "fund",
            label: "적립금",
            role: "손실에 대비",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "div",
            label: "이용 배당",
            role: "이용한 만큼",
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
            from: "fund",
            to: "div",
            dir: "none"
          }
        ],
        highlight: [
          "fund",
          "div"
        ],
        marks: [
          {
            x: 144,
            y: 206,
            text: "교육·공동 목적의 몫"
          }
        ]
      },
      takeaway: "**적립금**과 **이용 배당**은 다른 몫이다",
      narration: "기록 한 줄의 남은 돈은 손실을 견딜 적립금, 교육·공동 목적, 이용 배당으로 나뉜다.",
      mentions: [
        "기록 한 줄",
        "적립금",
        "이용 배당"
      ]
    },
    {
      label: "외부",
      title: "바깥 돈이 커지면 장치가 필요하다",
      subtitle: "자율성과 통제",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "바깥의 투자금",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "out",
            label: "외부 투자금",
            role: "커지면",
            x: 2,
            y: 76,
            tone: "warn"
          },
          {
            id: "guard",
            label: "보호 장치",
            role: "자율·민주",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "out"
          },
          {
            from: "out",
            to: "guard"
          }
        ],
        highlight: [
          "out",
          "guard"
        ]
      },
      takeaway: "**외부 투자금**이 크면 **보호 장치**가 필요하다",
      narration: "기록 한 줄에 외부 투자금이 커지면 자율성과 민주 통제를 지킬 보호 장치가 필요하다.",
      mentions: [
        "기록 한 줄",
        "외부 투자금",
        "보호 장치"
      ]
    }
  ]
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-coop-hist",
  tag: "4절 조합의 연혁",
  question: "어디서 어디로 갔나?",
  scenes: [
    {
      label: "앞선 일",
      title: "산업화 전에도 함께 모았다",
      subtitle: "상호부조",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "공동의 약속",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "old",
            label: "상호부조",
            role: "공동 작업·저축",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "shop",
            label: "소비자조합",
            role: "19세기 규칙",
            x: 158,
            y: 76,
            tone: "base"
          }
        ],
        edges: [
          {
            from: "record",
            to: "old"
          },
          {
            from: "old",
            to: "shop"
          }
        ],
        highlight: [
          "old"
        ]
      },
      takeaway: "**상호부조** 뒤에 **소비자조합**의 규칙이 섰다",
      narration: "기록 한 줄 같은 약속은 산업화 전의 상호부조에도 있었다. 19세기 소비자조합은 품질·가격·배당 규칙을 표준화했다.",
      mentions: [
        "기록 한 줄",
        "상호부조",
        "소비자조합"
      ]
    },
    {
      label: "로치데일",
      title: "28명의 장인이 세운 조합",
      subtitle: "ICA 역사 안내",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "1844년의 명부",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "roch",
            label: "로치데일",
            role: "장인 28명",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "ica",
            label: "ICA 창립",
            role: "1895.8.19",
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
            text: "정체성 선언 1995년"
          }
        ]
      },
      takeaway: "**로치데일** 1844년, **ICA 창립** 1895년, **정체성 선언** 1995년",
      narration: "기록 한 줄에 1844년을 적는다. ICA는 로치데일 장인들의 조합을 첫 근대 협동조합 사업체로 꼽는다. ICA 창립은 1895년, 정체성 선언은 1995년이다.",
      mentions: [
        "기록 한 줄",
        "로치데일",
        "ICA 창립",
        "정체성 선언"
      ]
    },
    {
      label: "형태",
      title: "무엇을 함께 하느냐에 따라",
      subtitle: "세 갈래",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "함께 하는 일",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "farm",
            label: "농업조합",
            role: "구매·판매",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "credit",
            label: "신용조합",
            role: "저축·대출",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "farm"
          },
          {
            from: "farm",
            to: "credit",
            dir: "none"
          }
        ],
        highlight: [
          "credit"
        ],
        marks: [
          {
            x: 144,
            y: 206,
            text: "상호보험: 위험 분담"
          }
        ]
      },
      takeaway: "**농업조합**, **신용조합**, **상호보험**",
      narration: "기록 한 줄의 일은 갈래마다 다르다. 농업조합은 공동 구매·판매, 신용조합은 저축과 대출, 상호보험은 위험 공동부담을 조직했다.",
      mentions: [
        "기록 한 줄",
        "농업조합",
        "신용조합",
        "상호보험"
      ]
    },
    {
      label: "확대",
      title: "넓어졌지만 국가가 쥐면 약해졌다",
      subtitle: "20세기",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "넓어진 조합",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "wide",
            label: "새 분야",
            role: "주택·보건 등",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "state",
            label: "국가 통제",
            role: "사실상 강제",
            x: 158,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "wide"
          },
          {
            from: "wide",
            to: "state",
            dir: "none"
          }
        ],
        highlight: [
          "state"
        ],
        marks: [
          {
            x: 144,
            y: 172,
            text: "자율성 약화"
          }
        ]
      },
      takeaway: "**국가 통제**가 강하면 **자율성 약화**가 온다",
      narration: "기록 한 줄은 주택·전기 같은 새 분야로 갔고 탈식민 국가의 농촌 신용 통로도 됐다. 다만 국가 통제나 강제 가입은 자율성 약화를 낳았다.",
      mentions: [
        "기록 한 줄",
        "새 분야",
        "국가 통제",
        "자율성 약화"
      ]
    }
  ]
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-coop-need",
  tag: "5절 모이는 이유",
  question: "왜 함께 모일까?",
  scenes: [
    {
      label: "혼자",
      title: "각자 팔면 정하는 쪽은 구매자",
      subtitle: "작은 농가",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "농가의 판매",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "buyer",
            label: "구매자",
            role: "가격·규격",
            x: 2,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "buyer"
          }
        ],
        highlight: [
          "buyer"
        ]
      },
      takeaway: "각자 팔면 **구매자**가 정하기 쉽다",
      narration: "기록 한 줄이 작은 농가의 판매라면 구매자가 가격과 규격을 정하기 쉽다.",
      mentions: [
        "기록 한 줄",
        "구매자"
      ]
    },
    {
      label: "모임",
      title: "함께 선별·저장·판매",
      subtitle: "규모와 정보",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "농가의 판매",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "pool",
            label: "공동 판매",
            role: "규모·정보",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "power",
            label: "협상력",
            role: "높일 수 있음",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "pool"
          },
          {
            from: "pool",
            to: "power"
          }
        ],
        highlight: [
          "pool",
          "power"
        ]
      },
      takeaway: "**공동 판매**는 **협상력**을 높일 수 있다",
      narration: "기록 한 줄을 모아 공동 판매를 하면 규모와 정보가 쌓여 협상력을 높일 수 있다.",
      mentions: [
        "기록 한 줄",
        "공동 판매",
        "협상력"
      ]
    },
    {
      label: "금융",
      title: "먼 금융기관과 회원 저축",
      subtitle: "지역의 대출",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "회원의 저축",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "save",
            label: "회원 저축",
            role: "지역에 모음",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "loan",
            label: "대출",
            role: "바탕이 됨",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "save"
          },
          {
            from: "save",
            to: "loan"
          }
        ],
        highlight: [
          "loan"
        ]
      },
      takeaway: "**회원 저축**이 **대출**의 바탕이 될 수 있다",
      narration: "금융기관이 먼 지역에서는 기록 한 줄의 회원 저축이 대출의 바탕이 될 수 있다.",
      mentions: [
        "기록 한 줄",
        "회원 저축",
        "대출"
      ]
    },
    {
      label: "새 문제",
      title: "모인 뒤에 생기는 위험",
      subtitle: "형식과 참여",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "조합의 장부",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "low",
            label: "참여 부족",
            role: "정보 독점",
            x: 2,
            y: 76,
            tone: "warn"
          },
          {
            id: "cap",
            label: "자본 부족",
            role: "투자 놓침",
            x: 158,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "low"
          },
          {
            from: "low",
            to: "cap",
            dir: "none"
          }
        ],
        highlight: [
          "low",
          "cap"
        ],
        marks: [
          {
            x: 144,
            y: 206,
            text: "가입 막기: 기존 회원이"
          }
        ]
      },
      takeaway: "**참여 부족**, **자본 부족**, **가입 막기**",
      narration: "기록 한 줄 뒤에는 참여 부족으로 인한 정보 독점, 투자 시기를 놓치는 자본 부족, 새 회원의 가입 막기 같은 문제가 있다.",
      mentions: [
        "기록 한 줄",
        "참여 부족",
        "자본 부족",
        "가입 막기"
      ]
    }
  ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-coop-name",
  tag: "6절 세 도구",
  question: "규칙을 뭐라 부를까?",
  scenes: [
    {
      label: "통제",
      title: "쓰는 사람이 정한다",
      subtitle: "조합원 통제",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "조합의 규칙",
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
          }
        ],
        edges: [
          {
            from: "record",
            to: "ctl"
          }
        ],
        highlight: [
          "ctl"
        ]
      },
      takeaway: "**조합원 통제**는 총회와 선거로 작동한다",
      narration: "기록 한 줄의 첫 이름은 조합원 통제다. 이용하는 구성원이 총회와 선거로 정책과 이사를 정한다.",
      mentions: [
        "기록 한 줄",
        "조합원 통제"
      ]
    },
    {
      label: "배당",
      title: "투자금보다 거래한 양",
      subtitle: "이용고 배당",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "거래의 기록",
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
            tone: "base"
          },
          {
            id: "div",
            label: "이용고 배당",
            role: "거래한 양",
            x: 158,
            y: 76,
            tone: "accent"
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
          "div"
        ]
      },
      takeaway: "**이용고 배당**은 거래한 양이 기준이다",
      narration: "기록 한 줄에 적힌 거래한 양이 이용고 배당의 기준이다. 투자금보다 이용이 먼저다.",
      mentions: [
        "기록 한 줄",
        "이용고 배당"
      ]
    },
    {
      label: "적립",
      title: "탈퇴해도 가져가지 못하는 돈",
      subtitle: "분할할 수 없는 적립금",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "남는 자본",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "fund",
            label: "분할불가 적립",
            role: "손실·장기",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "law",
            label: "나라별 규칙",
            role: "세금·외부자본",
            x: 158,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "fund"
          },
          {
            from: "fund",
            to: "law",
            dir: "none"
          }
        ],
        highlight: [
          "fund",
          "law"
        ]
      },
      takeaway: "**분할불가 적립**의 조건은 **나라별 규칙**이 정한다",
      narration: "기록 한 줄에 남는 분할불가 적립은 손실 흡수와 장기 목적의 자본이다. 적립·세금·외부자본의 나라별 규칙이 다르니 이름만으로 같은 계약이라 볼 수 없다.",
      mentions: [
        "기록 한 줄",
        "분할불가 적립",
        "나라별 규칙"
      ]
    }
  ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-coop-src",
  tag: "8절 ICA 원문",
  question: "한 표의 기준은?",
  scenes: [
    {
      label: "모임",
      title: "자발적으로 모인 사람들",
      subtitle: "ICA의 정의",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "ICA의 정의",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "who",
            label: "자발적 모임",
            role: "공통의 필요",
            x: 2,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "who"
          }
        ],
        highlight: [
          "who"
        ]
      },
      takeaway: "**자발적 모임**에서 정의가 시작한다",
      narration: "기록 한 줄에는 공통의 경제·사회·문화적 필요를 위한 자발적 모임이 적힌다.",
      mentions: [
        "기록 한 줄",
        "자발적 모임"
      ]
    },
    {
      label: "두 축",
      title: "함께 갖고 민주적으로 통제",
      subtitle: "한 정의",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "ICA의 정의",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "joint",
            label: "공동 소유",
            role: "함께 가짐",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "demo",
            label: "민주 통제",
            role: "1인 1표",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "joint"
          },
          {
            from: "joint",
            to: "demo",
            dir: "none"
          }
        ],
        highlight: [
          "demo"
        ]
      },
      takeaway: "**공동 소유**와 **민주 통제**가 함께 선다",
      narration: "기록 한 줄의 기업은 공동 소유와 민주 통제 아래 있다. 1차 협동조합에서는 조합원이 1인 1표를 갖는다.",
      mentions: [
        "기록 한 줄",
        "공동 소유",
        "민주 통제",
        "1인 1표"
      ]
    },
    {
      label: "확인",
      title: "원칙이 성과를 보장하지는 않는다",
      subtitle: "실제 작동",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "원칙과 현실",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "acct",
            label: "회계·정관",
            role: "회의까지",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "run",
            label: "실제 작동",
            role: "확인해야 함",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "acct"
          },
          {
            from: "acct",
            to: "run"
          }
        ],
        highlight: [
          "run"
        ]
      },
      takeaway: "원칙은 **회계·정관**에서 **실제 작동**을 확인한다",
      narration: "기록 한 줄의 원칙이 곧 성과는 아니다. 공개 가입과 교육 같은 원칙의 실제 작동을 회계·정관·회의에서 확인한다.",
      mentions: [
        "기록 한 줄",
        "회계·정관",
        "실제 작동"
      ]
    }
  ]
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-coop-ilo",
  tag: "9절 ILO 권고",
  question: "정책은 어디까지?",
  scenes: [
    {
      label: "범위",
      title: "모든 경제 부문의 조합",
      subtitle: "권고 193호",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "권고 193호",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "all",
            label: "모든 부문",
            role: "경제 활동",
            x: 2,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "all"
          }
        ],
        highlight: [
          "all"
        ]
      },
      takeaway: "조합은 **모든 부문**에서 활동한다",
      narration: "기록 한 줄의 권고 193호는 협동조합이 모든 부문에서 활동한다고 정리한다.",
      mentions: [
        "기록 한 줄",
        "권고 193호",
        "모든 부문"
      ]
    },
    {
      label: "정부",
      title: "법과 정책의 도움",
      subtitle: "자율성·금융",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "권고 193호",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "gov",
            label: "정부",
            role: "법·정책",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "help",
            label: "돕는 일",
            role: "자율·금융",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "gov"
          },
          {
            from: "gov",
            to: "help"
          }
        ],
        highlight: [
          "help"
        ]
      },
      takeaway: "**정부**가 할 일은 **돕는 일**이다",
      narration: "기록 한 줄은 정부에 돕는 일을 권한다. 법과 정책으로 자율성과 경쟁·금융 접근을 돕는 것이다.",
      mentions: [
        "기록 한 줄",
        "정부",
        "돕는 일"
      ]
    },
    {
      label: "경계",
      title: "지원해도 조합원의 조직",
      subtitle: "판단의 선",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "지원의 경계",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "self",
            label: "조합원 조직",
            role: "스스로 세움",
            x: 2,
            y: 76,
            tone: "accent"
          },
          {
            id: "name",
            label: "보조금·명칭",
            role: "증거가 아님",
            x: 158,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "self"
          },
          {
            from: "self",
            to: "name",
            dir: "none"
          }
        ],
        highlight: [
          "self",
          "name"
        ]
      },
      takeaway: "**보조금·명칭**만으로는 통제를 알 수 없다",
      narration: "기록 한 줄의 경계는 조합원 조직이라는 점이다. 보조금·명칭만으로 실제 회원 통제와 이용 편익이 있다고 판단하지 않는다.",
      mentions: [
        "기록 한 줄",
        "조합원 조직",
        "보조금·명칭"
      ]
    }
  ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-coop-lim",
  tag: "10절 읽는 경계",
  question: "무엇을 더 볼까?",
  scenes: [
    {
      label: "업종",
      title: "업종마다 역할과 위험이 다르다",
      subtitle: "다섯 갈래",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "조합의 종류",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "kind",
            label: "업종·법률",
            role: "역할·위험",
            x: 2,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "kind"
          }
        ],
        highlight: [
          "kind"
        ]
      },
      takeaway: "**업종·법률**에 따라 조합은 다르다",
      narration: "기록 한 줄이 소비자·농업·금융·노동자·주택 가운데 어디냐, 곧 업종·법률에 따라 역할과 위험이 다르다.",
      mentions: [
        "기록 한 줄",
        "업종·법률"
      ]
    },
    {
      label: "예외",
      title: "표와 위험의 다른 설계",
      subtitle: "연합과 채권자",
      diagram: {
        nodes: [
          {
            id: "record",
            label: "기록 한 줄",
            role: "표와 위험",
            x: 2,
            y: 2,
            tone: "accent"
          },
          {
            id: "fed",
            label: "연합조합",
            role: "다른 표 설계",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "debt",
            label: "외부 채권자",
            role: "표 없이 위험",
            x: 158,
            y: 76,
            tone: "warn"
          }
        ],
        edges: [
          {
            from: "record",
            to: "fed"
          },
          {
            from: "fed",
            to: "debt",
            dir: "none"
          }
        ],
        highlight: [
          "debt"
        ]
      },
      takeaway: "**연합조합**의 표와 **외부 채권자**의 위험",
      narration: "기록 한 줄의 1인 1표도 연합조합과 보조 조직에서는 다르게 설계될 수 있다. 외부 채권자는 의결권 없이 손실 위험을 진다.",
      mentions: [
        "기록 한 줄",
        "연합조합",
        "외부 채권자"
      ]
    },
    {
      label: "측정",
      title: "같은 기간에 여러 값을",
      subtitle: "가정을 넘어",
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
            id: "price",
            label: "가격·임금",
            role: "품질·적립",
            x: 2,
            y: 76,
            tone: "base"
          },
          {
            id: "join",
            label: "탈퇴·가입",
            role: "경영 참여",
            x: 158,
            y: 76,
            tone: "accent"
          }
        ],
        edges: [
          {
            from: "record",
            to: "price"
          },
          {
            from: "price",
            to: "join",
            dir: "none"
          }
        ],
        highlight: [
          "join"
        ]
      },
      takeaway: "**가격·임금**과 **탈퇴·가입**을 같은 기간에 본다",
      narration: "기록 한 줄의 30과 1.5는 가정이다. 실제 비교에는 가격·임금, 서비스 품질, 적립금, 탈퇴·가입, 경영 참여를 같은 기간에 재야 한다.",
      mentions: [
        "기록 한 줄",
        "가격·임금",
        "탈퇴·가입"
      ]
    }
  ]
};
