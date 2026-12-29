import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·picture·source 절은 본문의 기존 그림이 절 첫 그림을 맡는다. */

/** 1절 가격 차이 */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-sam-over",
  tag: "1절 가격 차이",
  question: "차이 6은 어디서 올까?",
  scenes: [
    {
      label: "두 시장",
      title: "곡물값이 6만큼 다르다",
      subtitle: "설명용 가정",
      diagram: {
        nodes: [
          { id: "a", label: "A시장", role: "곡물값 10", x: 2, y: 2, tone: "base" },
          { id: "b", label: "B시장", role: "곡물값 16", x: 158, y: 2, tone: "base" },
          { id: "diff", label: "두 값 차이", role: "16−10=6", x: 2, y: 76, tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        highlight: ["a", "b", "diff"],
      },
      takeaway: "**A시장**과 **B시장**의 **두 값 차이**는 6이다",
      narration: "(가정) 내륙 A시장의 곡물값은 10, 항구 B시장은 16이다. 상인이 볼 수 있는 두 값 차이는 6이다.",
      mentions: ["A시장", "B시장", "두 값 차이"],
    },
    {
      label: "운송",
      title: "운송비가 차이의 일부를 채운다",
      subtitle: "철도 운송비 2",
      diagram: {
        nodes: [
          { id: "a", label: "A시장", role: "곡물값 10", x: 2, y: 2, tone: "base" },
          { id: "b", label: "B시장", role: "곡물값 16", x: 158, y: 2, tone: "base" },
          { id: "diff", label: "두 값 차이", role: "16−10=6", x: 2, y: 76, tone: "accent" },
          { id: "rail", label: "철도 운송", role: "운송비 2", x: 2, y: 150, tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "diff", to: "rail" }],
        highlight: ["rail"],
      },
      takeaway: "**철도 운송**에 2가 든다",
      narration: "철도 운송비가 2라면 상인은 A에서 사서 B로 보낼 수 있다. 하지만 철도 운송만으로 차이가 정해지지는 않는다.",
      mentions: ["철도 운송"],
    },
    {
      label: "나머지",
      title: "차이는 운송비와 같아지지 않는다",
      subtitle: "남는 조건",
      diagram: {
        nodes: [
          { id: "a", label: "A시장", role: "곡물값 10", x: 2, y: 2, tone: "base" },
          { id: "b", label: "B시장", role: "곡물값 16", x: 158, y: 2, tone: "base" },
          { id: "diff", label: "두 값 차이", role: "16−10=6", x: 2, y: 76, tone: "accent" },
          { id: "rail", label: "철도 운송", role: "운송비 2", x: 2, y: 150, tone: "accent" },
          { id: "left", label: "남는 조건", role: "세금·손실·독점", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "diff", to: "rail" }, { from: "rail", to: "left", dir: "none" }],
        highlight: ["left"],
      },
      takeaway: "**남는 조건**이 있으면 차이는 2로 좁혀지지 않는다",
      narration: "세금과 손실, 독점 같은 남는 조건이 있으면 가격 차이가 정확히 2가 되지는 않는다.",
      mentions: ["남는 조건"],
    },
  ],
};

/** 5절 편익과 목적 */
export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-sa-need",
  tag: "5절 편익과 목적",
  question: "한 점수로 합칠까?",
  scenes: [
    {
      label: "편익",
      title: "철도가 줄이는 것",
      subtitle: "운송비와 가격 차이",
      diagram: {
        nodes: [
          { id: "rail", label: "철도", role: "운송비 절감", x: 2, y: 2, tone: "accent" },
          { id: "gain", label: "편익", role: "교역·일부 소득", x: 158, y: 2, tone: "store" },
          { id: "price", label: "지역 가격", role: "차이 감소", x: 158, y: 76, tone: "base" },
        ],
        edges: [{ from: "rail", to: "gain" }, { from: "gain", to: "price" }],
        highlight: ["gain", "price"],
      },
      takeaway: "**철도**는 **편익**을 만들 수 있다",
      narration: "철도는 운송비와 지역 가격 차이를 줄인다. 교역과 일부 실질소득이 느는 것이 편익이다.",
      mentions: ["철도", "편익", "지역 가격"],
    },
    {
      label: "설계",
      title: "같은 노선에 담긴 목적",
      subtitle: "누구에게 유리한가",
      diagram: {
        nodes: [
          { id: "rail", label: "철도", role: "운송비 절감", x: 2, y: 2, tone: "accent" },
          { id: "gain", label: "편익", role: "교역·일부 소득", x: 158, y: 2, tone: "store" },
          { id: "price", label: "지역 가격", role: "차이 감소", x: 158, y: 76, tone: "base" },
          { id: "aim", label: "설계 목적", role: "군사·수출", x: 2, y: 76, tone: "warn" },
          { id: "inv", label: "투자자", role: "보증 수익", x: 2, y: 150, tone: "warn" },
        ],
        edges: [{ from: "rail", to: "gain" }, { from: "gain", to: "price" }, { from: "rail", to: "aim", dir: "none" }, { from: "aim", to: "inv", dir: "none" }],
        highlight: ["aim", "inv"],
      },
      takeaway: "**설계 목적**과 **투자자**의 수익도 함께 본다",
      narration: "노선과 요금, 조달, 보증 수익은 제국의 군사·수출이라는 설계 목적과 투자자에게 유리하게 짜일 수 있다.",
      mentions: ["설계 목적", "투자자"],
    },
    {
      label: "따로",
      title: "한 효과가 다른 효과를 지우지 않는다",
      subtitle: "행위자별 추적",
      diagram: {
        nodes: [
          { id: "rail", label: "철도", role: "운송비 절감", x: 2, y: 2, tone: "accent" },
          { id: "gain", label: "편익", role: "교역·일부 소득", x: 158, y: 2, tone: "store" },
          { id: "price", label: "지역 가격", role: "차이 감소", x: 158, y: 76, tone: "base" },
          { id: "aim", label: "설계 목적", role: "군사·수출", x: 2, y: 76, tone: "warn" },
          { id: "inv", label: "투자자", role: "보증 수익", x: 2, y: 150, tone: "warn" },
          { id: "acct", label: "행위자별", role: "이익과 비용", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "rail", to: "gain" }, { from: "gain", to: "price" }, { from: "rail", to: "aim", dir: "none" }, { from: "aim", to: "inv", dir: "none" }, { from: "inv", to: "acct", dir: "none" }],
        highlight: ["acct"],
      },
      takeaway: "**행위자별**로 이익과 비용을 따로 적는다",
      narration: "생산자, 소비자, 납세자, 노동자를 행위자별로 나눠 각자에게 생긴 이익과 비용을 적는다.",
      mentions: ["행위자별"],
    },
  ],
};

/** 6절 세 이름 */
export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-sam-name",
  tag: "6절 세 이름",
  question: "세 전환의 이름은?",
  scenes: [
    {
      label: "통합",
      title: "길과 법이 지역 시장을 잇는다",
      subtitle: "식민 시장 통합",
      diagram: {
        nodes: [
          { id: "integ", label: "시장 통합", role: "교통·법·무역", x: 2, y: 2, tone: "accent" },
          { id: "w1", label: "식민 통치", role: "불균등 배분", x: 158, y: 2, tone: "warn" },
          { id: "loc", label: "지역 시장", role: "서로 연결", x: 2, y: 76, tone: "base" },
        ],
        edges: [{ from: "w1", to: "integ" }, { from: "integ", to: "loc" }],
        highlight: ["integ"],
      },
      takeaway: "**시장 통합**은 수익과 권력을 고르게 나누지 않는다",
      narration: "식민 통치 아래 교통과 법, 무역이 지역 시장을 이은 과정이 시장 통합이다. 수익과 권력은 ‘불균등 배분’으로 갈렸다.",
      mentions: ["시장 통합", "식민 통치", "불균등 배분", "지역 시장"],
    },
    {
      label: "개발",
      title: "국가가 산업 구조를 바꾸려 한다",
      subtitle: "개발국가",
      diagram: {
        nodes: [
          { id: "integ", label: "시장 통합", role: "교통·법·무역", x: 2, y: 2, tone: "accent" },
          { id: "w1", label: "식민 통치", role: "불균등 배분", x: 158, y: 2, tone: "warn" },
          { id: "loc", label: "지역 시장", role: "서로 연결", x: 2, y: 76, tone: "base" },
          { id: "dev", label: "개발국가", role: "투자·허가", x: 2, y: 150, tone: "accent" },
          { id: "w2", label: "독립 뒤", role: "산업 구조", x: 158, y: 150, tone: "base" },
        ],
        edges: [{ from: "w1", to: "integ" }, { from: "integ", to: "loc" }, { from: "w2", to: "dev" }],
        highlight: ["dev"],
      },
      takeaway: "**개발국가**는 독립 뒤의 국가 역할이다",
      narration: "독립 뒤 공공 투자와 허가, 금융, 무역 정책으로 산업 구조를 바꾸려 한 국가가 개발국가다.",
      mentions: ["개발국가", "독립 뒤", "산업 구조"],
    },
    {
      label: "자유화",
      title: "공식 배분을 줄인다",
      subtitle: "외환 자유화",
      diagram: {
        nodes: [
          { id: "integ", label: "시장 통합", role: "교통·법·무역", x: 2, y: 2, tone: "accent" },
          { id: "w1", label: "식민 통치", role: "불균등 배분", x: 158, y: 2, tone: "warn" },
          { id: "loc", label: "지역 시장", role: "서로 연결", x: 2, y: 76, tone: "base" },
          { id: "dev", label: "개발국가", role: "투자·허가", x: 2, y: 150, tone: "accent" },
          { id: "w2", label: "독립 뒤", role: "산업 구조", x: 158, y: 150, tone: "base" },
          { id: "fx", label: "외환 자유화", role: "시장 환율", x: 2, y: 224, tone: "accent" },
          { id: "w3", label: "자본 이동", role: "전면 개방 아님", x: 158, y: 224, tone: "muted" },
        ],
        edges: [{ from: "w1", to: "integ" }, { from: "integ", to: "loc" }, { from: "w2", to: "dev" }, { from: "fx", to: "w3", dir: "none" }],
        highlight: ["fx"],
      },
      takeaway: "**외환 자유화**는 자본 이동의 전면 개방이 아니다",
      narration: "외환 자유화는 공식 배분을 줄이고 시장 환율과 경상 거래의 교환을 넓힌다. 자본 이동까지 한 번에 여는 것은 아니다.",
      mentions: ["외환 자유화", "시장 환율", "자본 이동"],
    },
  ],
};

/** 7절 이어지는 장부 */
export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-sam-mech",
  tag: "7절 이어지는 장부",
  question: "14 뒤에는 무엇이 올까?",
  scenes: [
    {
      label: "시장",
      title: "거래가 시장을 넓힌다",
      subtitle: "도착 비용 14",
      diagram: {
        nodes: [
          { id: "arr", label: "도착 14", role: "한 건의 거래", x: 2, y: 2, tone: "base" },
          { id: "mk", label: "생산·소비", role: "넓은 시장", x: 158, y: 2, tone: "store" },
          { id: "tax", label: "국가 수입", role: "세금 1", x: 2, y: 76, tone: "accent" },
        ],
        edges: [{ from: "arr", to: "mk" }, { from: "arr", to: "tax" }],
        highlight: ["mk"],
      },
      takeaway: "**도착 14**의 거래는 **생산·소비**에 닿는다",
      narration: "도착 14라면 생산·소비 양쪽에 길이 열린다. 생산자는 넓은 시장을 얻고 소비자는 늘어난 공급의 혜택을 볼 수 있으며, 국가 수입도 생긴다.",
      mentions: ["도착 14", "생산·소비", "국가 수입"],
    },
    {
      label: "나뉨",
      title: "세금과 상인 몫이 갈린다",
      subtitle: "1과 2",
      diagram: {
        nodes: [
          { id: "arr", label: "도착 14", role: "한 건의 거래", x: 2, y: 2, tone: "base" },
          { id: "mk", label: "생산·소비", role: "넓은 시장", x: 158, y: 2, tone: "store" },
          { id: "tax", label: "국가 수입", role: "세금 1", x: 2, y: 76, tone: "accent" },
          { id: "mer", label: "상인 여지", role: "2", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "arr", to: "mk" }, { from: "arr", to: "tax" }],
        highlight: ["tax", "mer"],
      },
      takeaway: "**상인 여지** 2는 시장 조건에 달렸다",
      narration: "세금 1은 국가 수입이 된다. 상인 여지 2는 경쟁과 독점, 신용 조건에 따라 달라진다.",
      mentions: ["국가 수입", "상인 여지"],
    },
    {
      label: "배정",
      title: "부족한 외화를 어디에 쓸까",
      subtitle: "독립 뒤",
      diagram: {
        nodes: [
          { id: "arr", label: "도착 14", role: "한 건의 거래", x: 2, y: 2, tone: "base" },
          { id: "mk", label: "생산·소비", role: "넓은 시장", x: 158, y: 2, tone: "store" },
          { id: "tax", label: "국가 수입", role: "세금 1", x: 2, y: 76, tone: "accent" },
          { id: "mer", label: "상인 여지", role: "2", x: 158, y: 76, tone: "accent" },
          { id: "fxa", label: "외화 배정", role: "수입 기계 우선", x: 2, y: 150, tone: "accent" },
          { id: "oth", label: "다른 기업", role: "투입 부족", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "arr", to: "mk" }, { from: "arr", to: "tax" }, { from: "fxa", to: "oth", dir: "none" }],
        highlight: ["fxa", "oth"],
      },
      takeaway: "**외화 배정**에서 밀린 **다른 기업**은 투입이 모자란다",
      narration: "독립 뒤 정부가 수입 기계에 외화 배정을 앞세우면 선택 산업은 자랄 수 있지만 다른 기업은 투입을 구하기 어렵다.",
      mentions: ["외화 배정", "다른 기업"],
    },
    {
      label: "전환",
      title: "규칙이 바뀌면 신호도 바뀐다",
      subtitle: "1991년 뒤",
      diagram: {
        nodes: [
          { id: "arr", label: "도착 14", role: "한 건의 거래", x: 2, y: 2, tone: "base" },
          { id: "mk", label: "생산·소비", role: "넓은 시장", x: 158, y: 2, tone: "store" },
          { id: "tax", label: "국가 수입", role: "세금 1", x: 2, y: 76, tone: "accent" },
          { id: "mer", label: "상인 여지", role: "2", x: 158, y: 76, tone: "accent" },
          { id: "fxa", label: "외화 배정", role: "수입 기계 우선", x: 2, y: 150, tone: "accent" },
          { id: "oth", label: "다른 기업", role: "투입 부족", x: 158, y: 150, tone: "warn" },
          { id: "rule", label: "1991 뒤", role: "환율·수입 규칙", x: 2, y: 224, tone: "accent" },
          { id: "risk", label: "함께 변화", role: "신호·외화 위험", x: 158, y: 224, tone: "base" },
        ],
        edges: [{ from: "arr", to: "mk" }, { from: "arr", to: "tax" }, { from: "fxa", to: "oth", dir: "none" }, { from: "fxa", to: "rule" }, { from: "rule", to: "risk" }],
        highlight: ["rule", "risk"],
      },
      takeaway: "**1991 뒤**에는 가격 신호와 위험이 함께 달라진다",
      narration: "1991 뒤 환율과 수입 규칙이 바뀌면서 가격 신호와 외화 위험에 함께 변화가 온다.",
      mentions: ["1991 뒤", "함께 변화"],
    },
  ],
};

/** 9절 RBI 연표 */
export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-sam-comp",
  tag: "9절 RBI 연표",
  question: "언제 무엇이 바뀌었나?",
  scenes: [
    {
      label: "계획",
      title: "첫 시기는 계획경제다",
      subtitle: "RBI 구분",
      diagram: {
        nodes: [
          { id: "p1", label: "계획경제", role: "1950년대", x: 2, y: 2, tone: "base" },
          { id: "p2", label: "은행 확대", role: "1968~1985", x: 158, y: 2, tone: "base" },
          { id: "ctl", label: "금융 통제", role: "시기마다 다름", x: 2, y: 76, tone: "muted" },
        ],
        edges: [{ from: "p1", to: "p2" }],
        highlight: ["p1", "p2"],
      },
      takeaway: "**계획경제**와 **은행 확대**를 다른 시기로 둔다",
      narration: "RBI 역사 자료는 1950년대 계획경제를 두고, 1968~1985년은 은행 국유화와 은행 확대의 시기로 나눈다. 금융 통제는 시기마다 달랐다.",
      mentions: ["계획경제", "은행 확대", "금융 통제"],
    },
    {
      label: "전환",
      title: "자유화와 위기를 나눈다",
      subtitle: "1985~1991",
      diagram: {
        nodes: [
          { id: "p1", label: "계획경제", role: "1950년대", x: 2, y: 2, tone: "base" },
          { id: "p2", label: "은행 확대", role: "1968~1985", x: 158, y: 2, tone: "base" },
          { id: "ctl", label: "금융 통제", role: "시기마다 다름", x: 2, y: 76, tone: "muted" },
          { id: "p3", label: "초기 자유화", role: "1985~1991", x: 158, y: 76, tone: "accent" },
          { id: "p4", label: "위기와 개혁", role: "1991", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "p1", to: "p2" }, { from: "p2", to: "p3" }, { from: "p3", to: "p4" }],
        highlight: ["p3", "p4"],
      },
      takeaway: "**초기 자유화** 뒤에 **위기와 개혁**이 온다",
      narration: "1985~1991년 초기 자유화 다음에 1991년의 외환 위기와 개혁이 따로 놓인다.",
      mentions: ["초기 자유화", "위기와 개혁"],
    },
    {
      label: "환율",
      title: "두 환율에서 하나로",
      subtitle: "외환시장 개관",
      diagram: {
        nodes: [
          { id: "p1", label: "계획경제", role: "1950년대", x: 2, y: 2, tone: "base" },
          { id: "p2", label: "은행 확대", role: "1968~1985", x: 158, y: 2, tone: "base" },
          { id: "ctl", label: "금융 통제", role: "시기마다 다름", x: 2, y: 76, tone: "muted" },
          { id: "p3", label: "초기 자유화", role: "1985~1991", x: 158, y: 76, tone: "accent" },
          { id: "p4", label: "위기와 개혁", role: "1991", x: 158, y: 150, tone: "warn" },
          { id: "f1", label: "이중 환율", role: "1992년 3월", x: 2, y: 224, tone: "accent" },
          { id: "f2", label: "단일 환율", role: "1993년 3월 1일", x: 158, y: 224, tone: "accent" },
        ],
        edges: [{ from: "p1", to: "p2" }, { from: "p2", to: "p3" }, { from: "p3", to: "p4" }, { from: "f1", to: "f2" }],
        highlight: ["f1", "f2"],
      },
      takeaway: "**이중 환율**은 1993년 **단일 환율**로 바뀐다",
      narration: "1992년 3월 이중 환율을 쓰는 LERMS가 들어왔고, 1993년 3월 1일부터 시장 수급으로 정해지는 단일 환율이 대체했다.",
      mentions: ["이중 환율", "단일 환율"],
    },
  ],
};

/** 10절 남는 분배 */
export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-sam-limit",
  tag: "10절 남는 분배",
  question: "평균이 놓치는 것은?",
  scenes: [
    {
      label: "평균",
      title: "평균은 올라도",
      subtitle: "누구의 소득인가",
      diagram: {
        nodes: [
          { id: "avg", label: "평균 소득", role: "지역 값 상승", x: 2, y: 2, tone: "base" },
          { id: "l1", label: "토지 없는 이", role: "노동의 몫", x: 158, y: 2, tone: "warn" },
          { id: "l2", label: "여성 무급", role: "자료 밖 노동", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "avg", to: "l1", dir: "none" }],
        highlight: ["l1", "l2"],
      },
      takeaway: "**평균 소득**은 **토지 없는 이**의 몫을 말해 주지 않는다",
      narration: "평균 소득이 늘어도 토지 없는 이의 처지와 여성 무급 노동은 다르게 움직일 수 있다.",
      mentions: ["평균 소득", "토지 없는 이", "여성 무급"],
    },
    {
      label: "접근",
      title: "출신과 이주가 가른다",
      subtitle: "다른 손실",
      diagram: {
        nodes: [
          { id: "avg", label: "평균 소득", role: "지역 값 상승", x: 2, y: 2, tone: "base" },
          { id: "l1", label: "토지 없는 이", role: "노동의 몫", x: 158, y: 2, tone: "warn" },
          { id: "l2", label: "여성 무급", role: "자료 밖 노동", x: 158, y: 76, tone: "warn" },
          { id: "l3", label: "카스트·종교", role: "직업 접근", x: 2, y: 76, tone: "warn" },
          { id: "l4", label: "분할 난민", role: "잃은 것", x: 2, y: 150, tone: "warn" },
        ],
        edges: [{ from: "avg", to: "l1", dir: "none" }],
        highlight: ["l3", "l4"],
      },
      takeaway: "**분할 난민**의 손실은 평균 밖에 있을 수 있다",
      narration: "카스트·종교에 따른 직업 접근과 분할 난민의 손실도 따로 움직이며, 공식 시장 밖 생산은 자료에서 빠진다.",
      mentions: ["카스트·종교", "분할 난민"],
    },
    {
      label: "판정",
      title: "부르기 전에 밝힐 것",
      subtitle: "비교 조건",
      diagram: {
        nodes: [
          { id: "avg", label: "평균 소득", role: "지역 값 상승", x: 2, y: 2, tone: "base" },
          { id: "l1", label: "토지 없는 이", role: "노동의 몫", x: 158, y: 2, tone: "warn" },
          { id: "l2", label: "여성 무급", role: "자료 밖 노동", x: 158, y: 76, tone: "warn" },
          { id: "l3", label: "카스트·종교", role: "직업 접근", x: 2, y: 76, tone: "warn" },
          { id: "l4", label: "분할 난민", role: "잃은 것", x: 2, y: 150, tone: "warn" },
          { id: "l5", label: "반사실", role: "지역·기간", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "avg", to: "l1", dir: "none" }, { from: "l4", to: "l5", dir: "none" }],
        highlight: ["l5"],
      },
      takeaway: "성공과 실패를 말하기 전에 **반사실**을 밝힌다",
      narration: "어느 시기를 전부 성공이나 실패로 부르기 전에 비교 지역·기간과 행위자, 반사실을 밝힌다.",
      mentions: ["반사실", "지역·기간"],
    },
  ],
};
