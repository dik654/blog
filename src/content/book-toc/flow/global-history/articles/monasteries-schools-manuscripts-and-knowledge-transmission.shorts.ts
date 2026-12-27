// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림. 2장 길과 지식 그림의 "필사와 배움" 칸(C0·R1)을 확대한다.
 * 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이고 자원 숫자는 글의 설명용 가정이다.
 */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-mo-art",
  "tag": "필사와 배움",
 "question": "다음 책은 누가 베낄까?",
 "scenes": [
  {
   "label": "생활 기반",
   "title": "책 한 권 뒤에 생활이 있다",
   "subtitle": "(가정) 운영 자원 100",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원 100",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "배움터",
      "role": "읽고 베낌",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "book",
      "label": "문헌",
      "role": "세대를 건넘",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "school",
      "to": "book"
     }
    ],
    "highlight": [
     "school",
     "book"
    ],
    "pulses": [
     {
      "from": "school",
      "to": "book",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**문헌**은 책만으로 세대를 건너지 못했다",
   "narration": "(가정) 자원 100을 적은 기록 한 줄을 따라간다. 문헌이 오래 남으려면 배움터에 사람이 모여 읽고 베껴야 했다.",
   "mentions": [
    "기록 한 줄",
    "자원 100",
    "문헌",
    "배움터"
   ]
  },
  {
   "label": "다섯 흐름",
   "title": "후원부터 여행까지 이어진다",
   "subtitle": "수업과 여행 사이",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "다섯 흐름",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "배움터",
      "role": "읽고 베낌",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌",
      "role": "세대를 건넘",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "후원자",
      "role": "식량·건물·재료",
      "x": 158,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "책과 질문",
      "x": 158,
      "y": 224,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     }
    ],
    "highlight": [
     "patron",
     "travel"
    ],
    "pulses": [
     {
      "from": "patron",
      "to": "school",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**후원자**의 자원이 끊기면 활동도 끊길 수 있다",
   "narration": "후원자가 식량과 재료를 대고, 여행자는 다른 언어의 책과 질문을 가져왔다가 배운 것을 다시 옮긴다.",
   "mentions": [
    "후원자",
    "여행자",
    "식량",
    "재료"
   ]
  },
  {
   "label": "배분",
   "title": "100을 다섯 몫으로 나눈다",
   "subtitle": "45 + 20 + 15 + 15 + 5",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "45·20·15·15·5",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "배움터",
      "role": "읽고 베낌",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌",
      "role": "세대를 건넘",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "후원자",
      "role": "식량·건물·재료",
      "x": 158,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "책과 질문",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "숙식",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "재료·작업 15",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "school",
      "to": "live"
     },
     {
      "from": "copy",
      "to": "book"
     }
    ],
    "highlight": [
     "live",
     "copy"
    ],
    "pulses": [
     {
      "from": "copy",
      "to": "book",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**숙식** 45가 가장 큰 몫이다",
   "narration": "(가정) 숙식 45와 필사 15 말고도 수업에 20, 건물·보관에 15, 여행자와 번역에 5를 쓴다. 기록 한 줄의 합은 100이다.",
   "mentions": [
    "숙식",
    "필사",
    "45",
    "15",
    "20",
    "5"
   ]
  },
  {
   "label": "이동",
   "title": "기관이 사라져도 길은 남을 수 있다",
   "subtitle": "사본과 학자의 이동",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "사본을 따라",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "배움터",
      "role": "읽고 베낌",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌",
      "role": "세대를 건넘",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "후원자",
      "role": "식량·건물·재료",
      "x": 158,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "책과 질문",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "숙식",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "재료·작업 15",
      "x": 2,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "other",
      "label": "다른 도시",
      "role": "교육을 이어감",
      "x": 2,
      "y": 224,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "school",
      "to": "live"
     },
     {
      "from": "copy",
      "to": "book"
     },
     {
      "from": "travel",
      "to": "other"
     }
    ],
    "highlight": [
     "other"
    ],
    "pulses": [
     {
      "from": "travel",
      "to": "other",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**다른 도시**로 간 사본이 교육을 이을 수 있다",
   "narration": "여행한 학자와 흩어진 사본은 다른 도시에서 교육을 이어 갈 수 있다. 건물이 남았다고 같은 제도가 이어졌다고 단정할 수는 없다.",
   "mentions": [
    "다른 도시",
    "사본",
    "교육"
   ]
  },
  {
   "label": "문턱",
   "title": "누구나 들어올 수는 없었다",
   "subtitle": "신분·언어·비용의 문턱",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "누가 배웠나",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "배움터",
      "role": "신분·언어·비용",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "book",
      "label": "문헌",
      "role": "세대를 건넘",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "후원자",
      "role": "주제에도 영향",
      "x": 158,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "책과 질문",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "숙식",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "재료·작업 15",
      "x": 2,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "other",
      "label": "다른 도시",
      "role": "교육을 이어감",
      "x": 2,
      "y": 224,
      "tone": "base"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "school",
      "to": "live"
     },
     {
      "from": "copy",
      "to": "book"
     },
     {
      "from": "travel",
      "to": "other"
     }
    ],
    "highlight": [
     "school",
     "patron"
    ]
   },
   "takeaway": "**후원자**는 시설과 함께 주제에도 영향을 준다",
   "narration": "입학은 신분·언어·비용 등에 따라 달랐다. 후원자는 시설과 시간을 대면서 가르칠 주제에도 영향을 주었다.",
   "mentions": [
    "후원자",
    "신분",
    "언어",
    "비용",
    "주제"
   ]
  },
  {
   "label": "이름",
   "title": "조직·매체·자원에 이름을 붙인다",
   "subtitle": "서로 기대지만 같지 않다",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "세 개념",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "book",
      "label": "문헌 전승",
      "role": "주석·번역",
      "x": 158,
      "y": 150,
      "tone": "accent"
     },
     {
      "id": "patron",
      "label": "학술 후원",
      "role": "자원을 대는 일",
      "x": 158,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "책과 질문",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "숙식",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "재료·작업 15",
      "x": 2,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "other",
      "label": "다른 도시",
      "role": "교육을 이어감",
      "x": 2,
      "y": 224,
      "tone": "base"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "school",
      "to": "live"
     },
     {
      "from": "copy",
      "to": "book"
     },
     {
      "from": "travel",
      "to": "other"
     }
    ],
    "highlight": [
     "school",
     "book",
     "patron"
    ],
    "pulses": [
     {
      "from": "school",
      "to": "book",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**학술 후원**이 커도 누군가를 배제할 수 있다",
   "narration": "제도화된 학습, 문헌 전승, 학술 후원은 서로 기대지만 같지 않다. 건물이 없어도 교사와 문헌은 옮겨 갈 수 있다.",
   "mentions": [
    "제도화된 학습",
    "문헌 전승",
    "학술 후원"
   ]
  },
  {
   "label": "감축",
   "title": "후원 100이 70으로 줄면",
   "subtitle": "숙식을 지키면 25 (가정)",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "후원 70",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌 전승",
      "role": "주석·번역",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "학술 후원",
      "role": "자원을 대는 일",
      "x": 158,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "5 → 0",
      "x": 158,
      "y": 224,
      "tone": "accent"
     },
     {
      "id": "live",
      "label": "숙식",
      "role": "45 유지",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "15 → 0",
      "x": 2,
      "y": 150,
      "tone": "accent"
     },
     {
      "id": "other",
      "label": "다른 도시",
      "role": "교사가 옮김",
      "x": 2,
      "y": 224,
      "tone": "base"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "school",
      "to": "live"
     },
     {
      "from": "copy",
      "to": "book"
     },
     {
      "from": "travel",
      "to": "other"
     }
    ],
    "highlight": [
     "copy",
     "travel"
    ],
    "pulses": [
     {
      "from": "travel",
      "to": "other",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**필사**와 여행을 없애도 10이 모자란다",
   "narration": "(가정) 후원 70에서 숙식 45를 지키며 필사와 여행을 없애도 계획은 80이다. 건물 수리까지 미뤄야 하고, 교사가 옮겨 가면 내용 일부는 살아남는다.",
   "mentions": [
    "후원 70",
    "숙식",
    "필사",
    "교사"
   ]
  },
  {
   "label": "날란다",
   "title": "날란다의 건물이 남긴 흔적",
   "subtitle": "약 800년의 조직된 전달",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "남은 흔적",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌 전승",
      "role": "주석·번역",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "학술 후원",
      "role": "자원을 대는 일",
      "x": 158,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "5 → 0",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "숙식",
      "role": "45 유지",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "15 → 0",
      "x": 2,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "nalanda",
      "label": "날란다",
      "role": "약 800년",
      "x": 2,
      "y": 224,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "school",
      "to": "live"
     },
     {
      "from": "copy",
      "to": "book"
     }
    ],
    "highlight": [
     "nalanda"
    ]
   },
   "takeaway": "**날란다**는 현대 대학과 같은 조직이 아니었다",
   "narration": "날란다 유적의 주거·교육 건물은 약 800년 동안 조직적으로 지식을 전한 제도 공간을 보여 준다.",
   "mentions": [
    "날란다",
    "약 800년"
   ]
  },
  {
   "label": "팀북투",
   "title": "팀북투는 시장이 함께 떠받쳤다",
   "subtitle": "15~16세기의 배움터",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "비교한 기록",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌 전승",
      "role": "주석·번역",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "학술 후원",
      "role": "자원을 대는 일",
      "x": 158,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "5 → 0",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "copy",
      "label": "필사",
      "role": "15 → 0",
      "x": 2,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "nalanda",
      "label": "날란다",
      "role": "약 800년",
      "x": 2,
      "y": 224,
      "tone": "accent"
     },
     {
      "id": "timbuktu",
      "label": "팀북투",
      "role": "원고 거래·시장",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     },
     {
      "from": "copy",
      "to": "book"
     }
    ],
    "highlight": [
     "timbuktu",
     "nalanda"
    ]
   },
   "takeaway": "**팀북투**와 날란다는 형식과 후원이 다르다",
   "narration": "팀북투에서는 원고 거래와 시장이 배움을 함께 떠받쳤다. 날란다와 견줄 때는 사람과 문헌을 받친 생활 기반을 묻는다.",
   "mentions": [
    "팀북투",
    "날란다",
    "원고 거래",
    "시장"
   ]
  },
  {
   "label": "한계",
   "title": "기록 밖에도 지식이 있었다",
   "subtitle": "보존되기 쉬운 것의 치우침",
   "diagram": {
    "zoom": {
     "path": [
      "2권 세계사",
      "길과 지식",
      "후원이 줄면 다음 세대의 책은 누가 베낄까"
     ],
     "origin": {
      "x": 66,
      "y": 99
     }
    },
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "남은 것만",
      "x": 2,
      "y": 2,
      "tone": "accent"
     },
     {
      "id": "school",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌 전승",
      "role": "주석·번역",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "학술 후원",
      "role": "자원을 대는 일",
      "x": 158,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "travel",
      "label": "여행자",
      "role": "5 → 0",
      "x": 158,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "nalanda",
      "label": "날란다",
      "role": "약 800년",
      "x": 2,
      "y": 224,
      "tone": "base"
     },
     {
      "id": "timbuktu",
      "label": "팀북투",
      "role": "원고 거래·시장",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "outside",
      "label": "기록 밖",
      "role": "구술·장인·농민",
      "x": 2,
      "y": 150,
      "tone": "warn"
     }
    ],
    "edges": [
     {
      "from": "patron",
      "to": "school"
     },
     {
      "from": "school",
      "to": "book"
     },
     {
      "from": "book",
      "to": "travel"
     }
    ],
    "highlight": [
     "outside"
    ]
   },
   "takeaway": "**기록 밖** 지식까지 물어야 다양성을 안다",
   "narration": "단단한 건물과 권위 있는 문헌은 남기 쉽다. 구술 전승과 장인의 기술, 농민의 지식은 기록 밖에 남기 쉽다.",
   "mentions": [
    "기록 밖",
    "구술",
    "장인",
    "농민"
   ]
  }
 ]
};
