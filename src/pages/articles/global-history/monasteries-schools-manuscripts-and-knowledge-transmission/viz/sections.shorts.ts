import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. 숫자는 본문의 설명용 가정과 사료 연대 그대로다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-mo-over",
  "tag": "1절 생활 기반",
 "question": "책은 무엇에 기댔을까?",
 "scenes": [
  {
   "label": "장소",
   "title": "사람을 모으는 장소",
   "subtitle": "사원·수도원·서원",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "문헌 뒤를 봄",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "place",
      "label": "배움터",
      "role": "읽고 외움",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "place"
     }
    ],
    "highlight": [
     "place"
    ],
    "pulses": [
     {
      "from": "record",
      "to": "place",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**배움터**는 사람을 모아 읽게 했다",
   "narration": "사원·수도원·마드라사·서원·도서관 같은 배움터는 사람을 모아 읽고 외우고 논쟁하고 베껴 쓰게 했다.",
   "mentions": [
    "배움터"
   ]
  },
  {
   "label": "조건",
   "title": "숙식과 재료가 든다",
   "subtitle": "보관 공간과 여행자",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "문헌 뒤를 봄",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "place",
      "label": "배움터",
      "role": "읽고 외움",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "need",
      "label": "생활 조건",
      "role": "숙식·재료·보관",
      "x": 158,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "place"
     },
     {
      "from": "place",
      "to": "need"
     }
    ],
    "highlight": [
     "need"
    ],
    "pulses": [
     {
      "from": "place",
      "to": "need",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**생활 조건**이 있어야 가르침이 이어진다",
   "narration": "교사와 학생이 있어야 하고 필사 재료와 숙식, 보관 공간, 먼 여행자를 받는 제도까지 필요했다. 이것이 생활 조건이다.",
   "mentions": [
    "생활 조건",
    "숙식",
    "재료",
    "보관"
   ]
  },
  {
   "label": "전달",
   "title": "그래야 책이 오래 남는다",
   "subtitle": "(가정) 자원 100",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원 100",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "place",
      "label": "배움터",
      "role": "읽고 외움",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "need",
      "label": "생활 조건",
      "role": "숙식·재료·보관",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "book",
      "label": "문헌",
      "role": "오래 남는 책",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "place"
     },
     {
      "from": "place",
      "to": "need"
     },
     {
      "from": "need",
      "to": "book"
     }
    ],
    "highlight": [
     "book"
    ],
    "pulses": [
     {
      "from": "need",
      "to": "book",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**문헌**은 생활 기반과 함께 남는다",
   "narration": "(가정) 운영 자원 100을 나누는 사례로 문헌이 남는 물질 조건을 따라간다. 실제 기관의 예산은 아니다.",
   "mentions": [
    "문헌",
    "자원 100"
   ]
  }
 ]
};

export const FLOWS_SPEC: ShortExplainerSpec = {
  id: "hi-mo-flows",
  "tag": "2절 다섯 흐름",
 "question": "자원은 어디로 흐를까?",
 "scenes": [
  {
   "label": "후원",
   "title": "자원이 먼저 들어온다",
   "subtitle": "식량과 건물 수리",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원이 온다",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "in",
      "label": "후원",
      "role": "토지·기부·선물",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "in"
     }
    ],
    "highlight": [
     "in"
    ],
    "pulses": [
     {
      "from": "record",
      "to": "in",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**후원**은 식량과 건물 수리에 들어간다",
   "narration": "토지 수입과 기부, 왕실 후원, 상인의 선물이 식량과 건물 수리에 들어간다.",
   "mentions": [
    "후원",
    "토지",
    "기부",
    "선물"
   ]
  },
  {
   "label": "배움",
   "title": "가르치고 베낀다",
   "subtitle": "그리고 다른 지역으로",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원이 온다",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "in",
      "label": "후원",
      "role": "토지·기부·선물",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "work",
      "label": "수업과 필사",
      "role": "토론·베끼기",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "move",
      "label": "여행자",
      "role": "책·질문·번역",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "in"
     },
     {
      "from": "in",
      "to": "work"
     },
     {
      "from": "work",
      "to": "move"
     }
    ],
    "highlight": [
     "work",
     "move"
    ],
    "pulses": [
     {
      "from": "work",
      "to": "move",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**여행자**가 배운 내용을 다시 옮긴다",
   "narration": "교사와 학생, 필사자가 수업과 필사를 이어 가고, 여행자는 다른 언어의 책과 질문을 가져온다.",
   "mentions": [
    "여행자",
    "수업과 필사",
    "책",
    "질문"
   ]
  },
  {
   "label": "끊김",
   "title": "한 장소는 끊길 수 있다",
   "subtitle": "퍼져 있으면 일부 생존",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "일부는 남음",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "in",
      "label": "후원",
      "role": "토지·기부·선물",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "work",
      "label": "수업과 필사",
      "role": "토론·베끼기",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "move",
      "label": "여행자",
      "role": "책·질문·번역",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "risk",
      "label": "끊김",
      "role": "전쟁·화재·기후",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "in"
     },
     {
      "from": "in",
      "to": "work"
     },
     {
      "from": "work",
      "to": "move"
     },
     {
      "from": "move",
      "to": "risk"
     }
    ],
    "highlight": [
     "risk"
    ]
   },
   "takeaway": "**끊김** 뒤에도 퍼진 사본은 일부 살아남는다",
   "narration": "후원자가 바뀌거나 전쟁·화재·기후가 닥치면 끊길 수 있다. 무엇을 베낄지 고르는 사이 다른 목소리가 사라질 수도 있다.",
   "mentions": [
    "끊김",
    "전쟁",
    "화재",
    "기후"
   ]
  }
 ]
};

export const CASE_SPEC: ShortExplainerSpec = {
  id: "hi-mo-case",
  "tag": "3절 운영 자원",
 "question": "100은 어디에 쓸까?",
 "scenes": [
  {
   "label": "숙식",
   "title": "가장 큰 몫은 생활",
   "subtitle": "(가정) 100 가운데 45",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원 100",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "식사와 거처",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "live"
     }
    ],
    "highlight": [
     "live"
    ],
    "pulses": [
     {
      "from": "record",
      "to": "live",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**식사와 거처**에 45가 먼저 든다",
   "narration": "(가정) 학생과 교사의 식사와 거처에 45를 쓴다. 기록 한 줄에 적은 자원 100의 가장 큰 몫이다.",
   "mentions": [
    "식사와 거처",
    "45",
    "자원 100"
   ]
  },
  {
   "label": "나머지",
   "title": "네 가지가 55를 나눈다",
   "subtitle": "35 + 20 = 55 (가정)",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원 100",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "식사와 거처",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "class",
      "label": "수업·필사",
      "role": "20 + 15",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "space",
      "label": "건물·이동",
      "role": "15 + 5",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "live"
     },
     {
      "from": "live",
      "to": "class"
     },
     {
      "from": "class",
      "to": "space"
     }
    ],
    "highlight": [
     "class",
     "space"
    ],
    "pulses": [
     {
      "from": "class",
      "to": "space",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**수업·필사**와 건물·이동이 55를 쓴다",
   "narration": "수업과 토론 20에 필사 15, 건물·보관 15에 여행자와 번역 5를 더한다.",
   "mentions": [
    "수업·필사",
    "건물·이동",
    "20",
    "15",
    "5"
   ]
  },
  {
   "label": "감소",
   "title": "후원이 70이 되면",
   "subtitle": "70 − 45 = 25",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "자원 100",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "live",
      "label": "식사와 거처",
      "role": "자원 45",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "class",
      "label": "수업·필사",
      "role": "20 + 15",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "space",
      "label": "건물·이동",
      "role": "15 + 5",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "cut",
      "label": "후원 70",
      "role": "남는 것 25",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "live"
     },
     {
      "from": "live",
      "to": "class"
     },
     {
      "from": "class",
      "to": "space"
     },
     {
      "from": "space",
      "to": "cut"
     }
    ],
    "highlight": [
     "cut"
    ],
    "pulses": [
     {
      "from": "space",
      "to": "cut",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**후원 70**에서 숙식을 빼면 25만 남는다",
   "narration": "후원 70에서 숙식 45를 유지하면 25가 남는다. 필사부터 줄이면 다음 세대의 사본이 줄 수 있다.",
   "mentions": [
    "후원 70",
    "25"
   ]
  }
 ]
};

export const MOVE_SPEC: ShortExplainerSpec = {
  id: "hi-mo-move",
  "tag": "4절 이동과 지속",
 "question": "기관이 없으면 끝일까?",
 "scenes": [
  {
   "label": "기관",
   "title": "기관은 사라질 수 있다",
   "subtitle": "지식의 길은 따로",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "한 곳의 배움",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "inst",
      "label": "한 기관",
      "role": "사라질 수 있음",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "inst"
     }
    ],
    "highlight": [
     "inst"
    ]
   },
   "takeaway": "**한 기관**이 곧 지식 전체는 아니다",
   "narration": "한 기관이 사라지는 일과 그곳의 지식이 사라지는 일은 나눠서 봐야 한다.",
   "mentions": [
    "한 기관"
   ]
  },
  {
   "label": "이동",
   "title": "사람과 사본이 옮긴다",
   "subtitle": "다른 도시의 교육",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "사본을 따라",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "inst",
      "label": "한 기관",
      "role": "사라질 수 있음",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "people",
      "label": "학자·사본",
      "role": "흩어져 이동",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "city",
      "label": "다른 도시",
      "role": "교육을 이어감",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "inst"
     },
     {
      "from": "inst",
      "to": "people"
     },
     {
      "from": "people",
      "to": "city"
     }
    ],
    "highlight": [
     "people",
     "city"
    ],
    "pulses": [
     {
      "from": "people",
      "to": "city",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**학자·사본**이 다른 도시에서 잇는다",
   "narration": "여행한 학자와 흩어진 사본이 다른 도시에서 교육을 이어 갈 수 있다.",
   "mentions": [
    "학자·사본",
    "다른 도시"
   ]
  },
  {
   "label": "반대",
   "title": "건물이 남아도 다를 수 있다",
   "subtitle": "언어·후원·입학 규칙",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "지속을 따짐",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "inst",
      "label": "한 기관",
      "role": "사라질 수 있음",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "people",
      "label": "학자·사본",
      "role": "흩어져 이동",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "city",
      "label": "다른 도시",
      "role": "교육을 이어감",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "rule",
      "label": "남은 건물",
      "role": "규칙은 바뀔 수도",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "inst"
     },
     {
      "from": "inst",
      "to": "people"
     },
     {
      "from": "people",
      "to": "city"
     },
     {
      "from": "city",
      "to": "rule"
     }
    ],
    "highlight": [
     "rule"
    ]
   },
   "takeaway": "**남은 건물**만으로 제도의 지속을 말할 수 없다",
   "narration": "남은 건물이 있어도 수업 언어나 후원, 입학 규칙이 바뀌었다면 같은 제도로 보기 어렵다.",
   "mentions": [
    "남은 건물",
    "규칙"
   ]
  }
 ]
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-mo-door",
  "tag": "5절 지식의 경계",
 "question": "누가 배울 수 있었나?",
 "scenes": [
  {
   "label": "문턱",
   "title": "입학에는 조건이 있었다",
   "subtitle": "추천과 비용도",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "누가 배웠나",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "gate",
      "label": "입학 문턱",
      "role": "신분·성별·언어",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "gate"
     }
    ],
    "highlight": [
     "gate"
    ],
    "pulses": [
     {
      "from": "record",
      "to": "gate",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**입학 문턱**은 사람마다 달랐다",
   "narration": "입학 문턱은 종교적 지위, 성별, 신분, 언어, 추천, 비용에 따라 달랐다.",
   "mentions": [
    "입학 문턱",
    "신분",
    "성별",
    "언어"
   ]
  },
  {
   "label": "밖",
   "title": "수업 밖에도 지식이 있다",
   "subtitle": "구술 전승",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "누가 배웠나",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "gate",
      "label": "입학 문턱",
      "role": "신분·성별·언어",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "outside",
      "label": "수업 밖",
      "role": "가정·시장·작업장",
      "x": 158,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "gate"
     },
     {
      "from": "gate",
      "to": "outside"
     }
    ],
    "highlight": [
     "outside"
    ]
   },
   "takeaway": "**수업 밖**에서도 많은 지식이 만들어졌다",
   "narration": "수업 밖의 가정·시장·작업장과 구술 전승도 지식을 만들었다. 높은 논쟁이 있었다고 누구나 참여한 것은 아니다.",
   "mentions": [
    "수업 밖",
    "가정",
    "시장",
    "작업장"
   ]
  },
  {
   "label": "권력",
   "title": "후원과 마을에 기댄다",
   "subtitle": "상업·정치와 연결",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "경계를 따짐",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "gate",
      "label": "입학 문턱",
      "role": "신분·성별·언어",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "outside",
      "label": "수업 밖",
      "role": "가정·시장·작업장",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "patron",
      "label": "후원자",
      "role": "주제에 영향",
      "x": 158,
      "y": 150,
      "tone": "accent"
     },
     {
      "id": "village",
      "label": "주변 마을",
      "role": "노동과 세금",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "gate"
     },
     {
      "from": "gate",
      "to": "outside"
     },
     {
      "from": "outside",
      "to": "patron"
     },
     {
      "from": "patron",
      "to": "village"
     }
    ],
    "highlight": [
     "patron",
     "village"
    ],
    "pulses": [
     {
      "from": "village",
      "to": "patron",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**후원자**는 허용되는 논쟁에도 영향을 준다",
   "narration": "후원자는 시설과 시간을 대며 주제에 영향을 준다. 학습 기관은 주변 마을의 노동과 세금에도 기댔다.",
   "mentions": [
    "후원자",
    "주변 마을",
    "노동",
    "세금"
   ]
  }
 ]
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-mo-name",
  "tag": "6절 세 이름",
 "question": "조직과 지식은 같을까?",
 "scenes": [
  {
   "label": "조직",
   "title": "교육을 반복하는 구조",
   "subtitle": "평가 규칙까지",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "이름 붙이기",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "inst",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "inst"
     }
    ],
    "highlight": [
     "inst"
    ]
   },
   "takeaway": "**제도화된 학습**은 반복되는 구조다",
   "narration": "사람·장소·시간표·자원과 평가 규칙을 반복해 교육을 잇는 구조가 제도화된 학습이다.",
   "mentions": [
    "제도화된 학습",
    "장소",
    "규칙"
   ]
  },
  {
   "label": "매체",
   "title": "내용이 세대를 건넌다",
   "subtitle": "복사·암송부터",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "이름 붙이기",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "inst",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "text",
      "label": "문헌 전승",
      "role": "주석·번역·보관",
      "x": 158,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "inst"
     },
     {
      "from": "inst",
      "to": "text"
     }
    ],
    "highlight": [
     "text"
    ],
    "pulses": [
     {
      "from": "inst",
      "to": "text",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**문헌 전승**은 내용이 건너가는 과정이다",
   "narration": "복사·암송·주석·번역·보관을 거쳐 내용이 세대와 지역을 건너는 과정이 문헌 전승이다.",
   "mentions": [
    "문헌 전승",
    "주석",
    "번역",
    "보관"
   ]
  },
  {
   "label": "자원",
   "title": "누가 비용을 대는가",
   "subtitle": "셋은 같지 않다",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "셋을 구분",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "inst",
      "label": "제도화된 학습",
      "role": "사람·장소·규칙",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "text",
      "label": "문헌 전승",
      "role": "주석·번역·보관",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "fund",
      "label": "학술 후원",
      "role": "자원을 댐",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "inst"
     },
     {
      "from": "inst",
      "to": "text"
     },
     {
      "from": "text",
      "to": "fund"
     }
    ],
    "highlight": [
     "fund"
    ]
   },
   "takeaway": "**학술 후원**이 커도 배제는 생길 수 있다",
   "narration": "권력자·종교 공동체·상인·토지 수입이 자원을 대는 관계가 학술 후원이다. 오래 갔다고 내용이 안 변한 것은 아니다.",
   "mentions": [
    "학술 후원",
    "자원"
   ]
  }
 ]
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-mo-nal",
  "tag": "8절 날란다",
 "question": "건물은 무엇을 말할까?",
 "scenes": [
  {
   "label": "유적",
   "title": "유적의 연대",
   "subtitle": "기원전 3세기~서기 13세기",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "UNESCO 설명",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "site",
      "label": "날란다 유적",
      "role": "사원·승원",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "site"
     }
    ],
    "highlight": [
     "site"
    ],
    "pulses": [
     {
      "from": "record",
      "to": "site",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**날란다 유적**에는 주거와 교육 건물이 있다",
   "narration": "UNESCO는 날란다 유적의 사원·승원과 주거·교육 건물을 설명한다. 연대는 기원전 3세기부터 서기 13세기까지다.",
   "mentions": [
    "날란다 유적",
    "사원",
    "승원"
   ]
  },
  {
   "label": "전달",
   "title": "지식을 전한 기간",
   "subtitle": "유적 연대와는 다른 값",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "UNESCO 설명",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "site",
      "label": "날란다 유적",
      "role": "사원·승원",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "time",
      "label": "약 800년",
      "role": "조직된 전달",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "shape",
      "label": "건물 배치",
      "role": "교육·거주·종교",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "site"
     },
     {
      "from": "site",
      "to": "time"
     },
     {
      "from": "time",
      "to": "shape"
     }
    ],
    "highlight": [
     "time",
     "shape"
    ]
   },
   "takeaway": "**약 800년**은 조직적으로 전한 기간이다",
   "narration": "지식을 조직적으로 전한 기간은 약 800년이다. 건물 배치와 변화는 교육·거주·종교가 결합한 공간을 보여 준다.",
   "mentions": [
    "약 800년",
    "건물 배치"
   ]
  },
  {
   "label": "범위",
   "title": "대학이라 부르면 놓친다",
   "subtitle": "불확실성은 남긴다",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "범위를 나눔",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "site",
      "label": "날란다 유적",
      "role": "사원·승원",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "time",
      "label": "약 800년",
      "role": "조직된 전달",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "shape",
      "label": "건물 배치",
      "role": "교육·거주·종교",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "unknown",
      "label": "남는 질문",
      "role": "입학과 생활",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "site"
     },
     {
      "from": "site",
      "to": "time"
     },
     {
      "from": "time",
      "to": "shape"
     },
     {
      "from": "shape",
      "to": "unknown"
     }
    ],
    "highlight": [
     "unknown"
    ]
   },
   "takeaway": "**남는 질문**을 유적이 모두 답하지는 않는다",
   "narration": "학과·학위·국가 인가를 갖춘 현대 대학과 같다고 볼 수 없다. 입학과 생활에는 남는 질문이 있다.",
   "mentions": [
    "남는 질문",
    "입학",
    "생활"
   ]
  }
 ]
};

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-mo-tim",
  "tag": "9절 팀북투",
 "question": "시장이 배움을 받쳤나?",
 "scenes": [
  {
   "label": "배움터",
   "title": "여러 배움터",
   "subtitle": "15~16세기",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "UNESCO 설명",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "school",
      "label": "팀북투 배움터",
      "role": "상코레·쿠란 학교",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "school"
     }
    ],
    "highlight": [
     "school"
    ]
   },
   "takeaway": "**팀북투 배움터**는 한 곳이 아니었다",
   "narration": "UNESCO의 설명은 상코레 모스크의 학교와 여러 쿠란 학교, 곧 15~16세기의 팀북투 배움터를 함께 언급한다.",
   "mentions": [
    "팀북투 배움터",
    "상코레",
    "쿠란 학교"
   ]
  },
  {
   "label": "시장",
   "title": "원고와 물자가 오갔다",
   "subtitle": "소금·금·가축·곡물",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "UNESCO 설명",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "school",
      "label": "팀북투 배움터",
      "role": "상코레·쿠란 학교",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "market",
      "label": "원고 시장",
      "role": "원고를 거래",
      "x": 158,
      "y": 76,
      "tone": "accent"
     },
     {
      "id": "trade",
      "label": "교역",
      "role": "소금·금·가축",
      "x": 158,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "school"
     },
     {
      "from": "school",
      "to": "market"
     },
     {
      "from": "market",
      "to": "trade"
     }
    ],
    "highlight": [
     "market",
     "trade"
    ],
    "pulses": [
     {
      "from": "trade",
      "to": "market",
      "kind": "payload"
     }
    ]
   },
   "takeaway": "**원고 시장**은 교역 도시 안에 있었다",
   "narration": "원고 시장과 함께 소금·금·가축·곡물 교역이 다뤄진다. 종교 교육과 상업도시의 생활 기반은 떨어져 있지 않았다.",
   "mentions": [
    "원고 시장",
    "교역",
    "소금",
    "금"
   ]
  },
  {
   "label": "비교",
   "title": "날란다와 견줄 때",
   "subtitle": "같은 모형이 아니다",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "같은 질문",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "school",
      "label": "팀북투 배움터",
      "role": "상코레·쿠란 학교",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "market",
      "label": "원고 시장",
      "role": "원고를 거래",
      "x": 158,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "trade",
      "label": "교역",
      "role": "소금·금·가축",
      "x": 158,
      "y": 150,
      "tone": "base"
     },
     {
      "id": "nal",
      "label": "날란다",
      "role": "불교 학습",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "school"
     },
     {
      "from": "school",
      "to": "market"
     },
     {
      "from": "market",
      "to": "trade"
     },
     {
      "from": "trade",
      "to": "nal"
     }
    ],
    "highlight": [
     "nal"
    ]
   },
   "takeaway": "**날란다**와는 언어·후원·환경이 다르다",
   "narration": "날란다의 불교 학습과 팀북투의 이슬람 학습은 다르다. 사람과 문헌을 받친 생활 기반을 공통 질문으로 삼는다.",
   "mentions": [
    "날란다"
   ]
  }
 ]
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-mo-lim",
  "tag": "10절 한계",
 "question": "남은 것이 전부일까?",
 "scenes": [
  {
   "label": "보존",
   "title": "남기 쉬운 것이 있다",
   "subtitle": "단단한 건물",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "남은 사료",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "kept",
      "label": "남기 쉬운 것",
      "role": "건물·권위 문헌",
      "x": 2,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "kept"
     }
    ],
    "highlight": [
     "kept"
    ]
   },
   "takeaway": "**남기 쉬운 것**이 사회 전체는 아니다",
   "narration": "단단한 건물과 권위 있는 문헌은 남기 쉬운 것이다. 문헌 수와 사회 전체의 지식 다양성은 같은 값이 아니다.",
   "mentions": [
    "남기 쉬운 것",
    "건물",
    "문헌"
   ]
  },
  {
   "label": "빠짐",
   "title": "기록 밖의 지식",
   "subtitle": "여성·장인·농민",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "빠진 사람",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "kept",
      "label": "남기 쉬운 것",
      "role": "건물·권위 문헌",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "lost",
      "label": "남기 어려운 것",
      "role": "가정·장인·구술",
      "x": 158,
      "y": 76,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "kept"
     },
     {
      "from": "kept",
      "to": "lost"
     }
    ],
    "highlight": [
     "lost"
    ]
   },
   "takeaway": "**남기 어려운 것**도 지식이었다",
   "narration": "여성의 가정 교육, 장인의 기술, 농민의 생태 지식, 구술 전승은 남기 어려운 것에 든다.",
   "mentions": [
    "남기 어려운 것",
    "장인",
    "구술"
   ]
  },
  {
   "label": "이동",
   "title": "쇠퇴 뒤를 추적한다",
   "subtitle": "단절과 변형",
   "diagram": {
    "nodes": [
     {
      "id": "record",
      "label": "기록 한 줄",
      "role": "뒤를 추적",
      "x": 2,
      "y": 2,
      "tone": "base"
     },
     {
      "id": "kept",
      "label": "남기 쉬운 것",
      "role": "건물·권위 문헌",
      "x": 2,
      "y": 76,
      "tone": "base"
     },
     {
      "id": "lost",
      "label": "남기 어려운 것",
      "role": "가정·장인·구술",
      "x": 158,
      "y": 76,
      "tone": "warn"
     },
     {
      "id": "gold",
      "label": "황금기",
      "role": "뒤를 쇠퇴로?",
      "x": 158,
      "y": 150,
      "tone": "accent"
     },
     {
      "id": "path",
      "label": "옮겨 간 곳",
      "role": "사람·언어·도시",
      "x": 2,
      "y": 150,
      "tone": "accent"
     }
    ],
    "edges": [
     {
      "from": "record",
      "to": "kept"
     },
     {
      "from": "kept",
      "to": "lost"
     },
     {
      "from": "lost",
      "to": "gold"
     },
     {
      "from": "gold",
      "to": "path"
     }
    ],
    "highlight": [
     "path",
     "gold"
    ]
   },
   "takeaway": "**옮겨 간 곳**을 찾아야 변형이 보인다",
   "narration": "황금기라는 말은 뒤 시기를 쇠퇴로만 보게 할 수 있다. 지식이 옮겨 간 곳을 찾아야 단절과 변형을 함께 본다.",
   "mentions": [
    "황금기",
    "옮겨 간 곳"
   ]
  }
 ]
};
