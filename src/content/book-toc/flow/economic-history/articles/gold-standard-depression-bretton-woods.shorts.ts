// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/gold-standard-depression-bretton-woods.
 * 장 그림(산업과 외채)의 "금 교환 약속" 칸(222,99)을 확대한다. 주인공은 "기록 한 줄".
 * 금 100, 통화 500, 5:1, 지급 20은 글의 가정이다. 연대는 글에 있는 값만 쓴다.
 */
const ZOOM = { path: ["3권 경제사", "산업과 외채", "금 교환 약속"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string): ShortNode => N("rec", "기록 한 줄", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-gold-art",
  tag: "금 교환 약속",
  question: "부족한 20은 누가 감당할까?",
  scenes: [
    {
      label: "질문",
      title: "기준이 달러로 바뀌어도 조정은 남는다",
      subtitle: "1절 · 지급이 막힐 때",
      diagram: {
        nodes: [REC("금 100 (가정)"), N("pledge", "교환 약속", "정한 비율", C[1], R[0], "store"), N("out", "국외 지급", "막힐 때", C[0], R[1], "warn")],
        edges: [{ from: "rec", to: "pledge" }, { from: "out", to: "rec" }],
        zoom: ZOOM,
        highlight: ["rec", "pledge"],
      },
      takeaway: "**교환 약속**은 지급이 막힐 때 누가 바꿔야 하는지 묻게 한다",
      narration: "(가정) 금 100을 적은 기록 한 줄을 따라간다. 교환 약속을 둔 채 국외 지급이 막히면 누가 무엇을 바꿔야 할까?",
      mentions: ["기록 한 줄", "교환 약속", "국외 지급"],
    },
    {
      label: "연결",
      title: "지급 부족은 준비자산을 거쳐 국내로 온다",
      subtitle: "2절 · 네 가지 연결",
      diagram: {
        nodes: [
          REC("준비자산"),
          N("pledge", "교환 약속", "정한 비율", C[1], R[0], "store"),
          N("out", "국외 지급", "유입보다 큼", C[0], R[1], "warn"),
          N("home", "국내 조정", "금리·지출", C[1], R[1]),
        ],
        edges: [{ from: "out", to: "rec" }, { from: "rec", to: "pledge", dir: "none" }, { from: "out", to: "home" }],
        pulses: [{ from: "out", to: "home", kind: "request" }],
        zoom: ZOOM,
        highlight: ["out", "home"],
      },
      takeaway: "**국외 지급**이 유입보다 크면 **국내 조정** 압박이 온다",
      narration: "국외 지급이 유입보다 크면 기록 한 줄의 준비자산이 줄어든다. 교환 약속을 지키려면 금리를 올리거나 지출을 줄이는 국내 조정이 따를 수 있다.",
      mentions: ["국외 지급", "국내 조정", "기록 한 줄", "준비자산", "교환 약속"],
    },
    {
      label: "계산",
      title: "20이 나가면 금 100은 80이 된다",
      subtitle: "3절 · 작은 장부 (가정)",
      diagram: {
        nodes: [
          REC("금 100 → 80"),
          N("note", "발행 통화", "500 그대로", C[1], R[0], "store"),
          N("out", "국외 지급", "20", C[0], R[1], "warn"),
          N("ratio", "금 1당 통화", "5 → 6.25", C[1], R[1], "warn"),
        ],
        edges: [{ from: "out", to: "rec" }, { from: "note", to: "ratio" }],
        pulses: [{ from: "out", to: "rec", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["note", "ratio"],
      },
      takeaway: "**발행 통화**가 500이면 **금 1당 통화**는 6.25가 된다",
      narration: "(가정) 국외 지급 20을 금으로 내면 기록 한 줄의 금 100은 80이 된다. 발행 통화 500이 그대로라면 금 1당 통화는 5에서 6.25로 늘어난다.",
      mentions: ["국외 지급", "기록 한 줄", "발행 통화", "금 1당 통화"],
    },
    {
      label: "잠긴 값",
      title: "비율을 잠그면 다른 값이 움직인다",
      subtitle: "4절 · 5:1 고정",
      diagram: {
        nodes: [
          REC("금 80"),
          N("lock", "잠긴 비율", "5:1", C[1], R[0], "store"),
          N("move", "움직일 값", "수입·신용", C[1], R[1], "accent"),
          N("more", "그 밖의 값", "임금·차입 등", C[0], R[1]),
        ],
        edges: [{ from: "lock", to: "move" }, { from: "move", to: "more", dir: "none" }],
        pulses: [{ from: "lock", to: "move", kind: "request" }],
        zoom: ZOOM,
        highlight: ["lock", "move"],
      },
      takeaway: "**잠긴 비율** 대신 **움직일 값**이 비용을 받는다",
      narration: "비율 5:1은 잠긴 비율이라 움직일 수 없다. 부족분 20을 줄이려면 수입 수요, 국내 신용, 임금과 물가, 자본 이동, 외국 차입 같은 움직일 값이 바뀌어야 한다.",
      mentions: ["잠긴 비율", "움직일 값"],
    },
    {
      label: "맞바꿈",
      title: "신뢰가 강할수록 출구는 좁아질 수 있다",
      subtitle: "5절 · 고정의 양면",
      diagram: {
        nodes: [
          REC("약속을 유지"),
          N("trust", "환율 신뢰", "늘 수 있음", C[1], R[0], "store"),
          N("room", "정책 여지", "좁아질 수", C[1], R[1], "warn"),
          N("adj", "조정 가능", "지원·변경", C[0], R[1], "accent"),
        ],
        edges: [{ from: "rec", to: "trust" }, { from: "trust", to: "room" }, { from: "rec", to: "adj" }],
        zoom: ZOOM,
        highlight: ["room", "adj"],
      },
      takeaway: "**조정 가능**한 약속은 고정과 변동 사이에 선다",
      narration: "약속을 지키면 환율 신뢰는 늘 수 있지만 정책 여지는 좁아질 수 있다. 전후 설계자들이 둔 것은 지원과 변경이 가능한, 조정 가능한 약속이었다.",
      mentions: ["환율 신뢰", "정책 여지", "조정 가능"],
    },
    {
      label: "이름",
      title: "네 이름은 서로 다른 수단을 가리킨다",
      subtitle: "6절 · 용어",
      diagram: {
        nodes: [
          REC("금본위제"),
          N("deval", "평가절하", "공식 값 낮춤", C[1], R[0], "warn"),
          N("ctrl", "자본통제", "이동을 제한", C[0], R[1]),
          N("bw", "브레턴우즈", "달러 연결", C[1], R[1], "store"),
        ],
        edges: [{ from: "rec", to: "deval" }, { from: "rec", to: "ctrl" }, { from: "deval", to: "bw", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["deval", "ctrl"],
      },
      takeaway: "**평가절하**와 **자본통제**는 같은 수단이 아니다",
      narration: "금본위제의 기록 한 줄에 이름을 더 붙인다. 평가절하는 공식 값을 낮추고, 자본통제는 자산의 이동을 제한한다. 브레턴우즈는 달러를 금에 연결한 전후 체제다.",
      mentions: ["금본위제", "기록 한 줄", "평가절하", "자본통제", "브레턴우즈"],
    },
    {
      label: "세 제도",
      title: "같은 적자 20이 제도마다 다르게 간다",
      subtitle: "7절 · 처리 경로",
      diagram: {
        nodes: [
          REC("적자 20"),
          N("gold", "금 교환", "금 80·긴축", C[1], R[0], "store"),
          N("loan", "국제 대출", "20을 빌림", C[0], R[1], "accent"),
          N("float", "변동환율", "통화 값 하락", C[1], R[1], "warn"),
        ],
        edges: [{ from: "rec", to: "gold" }, { from: "rec", to: "loan" }, { from: "gold", to: "float", dir: "none", dashed: true }],
        pulses: [{ from: "rec", to: "loan", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["loan", "float"],
      },
      takeaway: "어느 길도 **적자 20**의 실물 차이를 없애지 않는다",
      narration: "적자 20은 금 교환 약속에서는 금 80과 긴축으로 간다. 국제 대출은 감소를 늦추고, 변동환율은 통화 값을 내린다.",
      mentions: ["적자 20", "금 교환", "금 80", "국제 대출", "변동환율"],
    },
    {
      label: "연표",
      title: "금본위를 떠난 시점은 나라마다 다르다",
      subtitle: "8절 · 1870~1930년대",
      diagram: {
        nodes: [
          REC("1870~80년대"),
          N("war", "1차 대전까지", "체제 지속", C[1], R[0], "store"),
          N("uk", "영국", "1931년 9월", C[0], R[1], "accent"),
          N("us", "미국", "1933년 4월", C[1], R[1], "accent"),
        ],
        edges: [{ from: "rec", to: "war" }, { from: "uk", to: "us", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["uk", "us"],
      },
      takeaway: "**영국**과 **미국**은 다른 때에 제약에서 벗어났다",
      narration: "주요 통화는 1870~80년대에 금본위제로 옮겨 가 1차 대전까지 이어졌다. 영국은 1931년 9월 금 교환을 중단했고, 미국은 1933년 4월에 금본위를 정지했다.",
      mentions: ["1870~80년대", "1차 대전까지", "영국", "미국", "1931년 9월", "1933년 4월"],
    },
    {
      label: "1944",
      title: "1944년에는 달러를 거쳐 금에 묶었다",
      subtitle: "9절 · 두 고리",
      diagram: {
        nodes: [
          REC("1944년 합의"),
          N("gold", "금", "달러와 연결", C[1], R[0], "store"),
          N("usd", "달러", "1971 태환 중단", C[1], R[1], "accent"),
          N("other", "다른 통화", "1973 변동환율", C[0], R[1], "accent"),
        ],
        edges: [{ from: "gold", to: "usd", dir: "both" }, { from: "usd", to: "other", dir: "both" }],
        zoom: ZOOM,
        highlight: ["usd", "other"],
      },
      takeaway: "**달러**의 태환 중단과 **다른 통화**의 변동은 다른 사건이다",
      narration: "1944년 합의는 달러를 금에, 다른 통화를 달러에 고정했다. 1971년에는 달러의 금 교환이 중단됐고, 1973년에는 주요 통화가 변동환율로 옮겨 갔다.",
      mentions: ["1944년 합의", "달러", "다른 통화"],
    },
    {
      label: "범위",
      title: "한 줄의 가정이 세계 전체는 아니다",
      subtitle: "10절 · 나라별 차이",
      diagram: {
        nodes: [
          REC("설명용 가정"),
          N("core", "유럽·북미", "주요 제도", C[1], R[0], "store"),
          N("colony", "식민지", "선택권 차이", C[0], R[1], "warn"),
          N("raw", "원자재국", "가격 충격", C[1], R[1], "warn"),
        ],
        edges: [{ from: "rec", to: "core", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["colony", "raw"],
      },
      takeaway: "**식민지**와 **원자재국**의 경험은 따로 봐야 한다",
      narration: "이 설명용 가정은 유럽·북미의 주요 제도만으로 세계를 말하지 않는다. 식민지와 원자재국은 통화 선택권, 가격 충격, 부채 구조가 달랐다.",
      mentions: ["설명용 가정", "유럽·북미", "식민지", "원자재국"],
    },
  ],
};
