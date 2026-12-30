// 장면 1 overview, 장면 2 paper-trail, 장면 3 calendar, 장면 4 load-rate, 장면 5 where-10mw, 장면 6 pass-rate, 장면 7 supply-refusal, 장면 8 hoarding, 장면 9 transmission, 장면 10 year-2027
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-grid-impact-assessment-korea(2권 4부 16장). 장 층(chapter:datacenter-korea)의 "전력 심사" 칸(C1·R0)을 확대한 그림이다.
 * 계약은 .ops-logs/flow_ch47_contract.md. 주인공 "센터 계획"(속이 빈 분홍 원)는 장 층과 같은 C0·R0에 있고, 첫 장면은 장 그림의 "전력 심사" 장면 상태에서 시작한다.
 * 본문 절(10개, 순서 그대로): 위 주석의 목록과 같다. 확인한 것(sources)·예측 질문 끝 절은 장면이 없다.
 * 숫자는 모두 글에 있는 값이다. 110%는 설명용 가정, 90MW·45MW와 678건은 보도 기준이다.
 */
const ZOOM = { path: ["2권 추론", "한국 계약", "전력 심사"], origin: { x: 222, y: 25 } } as const;

type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** 안쪽 상자가 차례로 놓이는 여섯 자리. 새 상자는 항상 다음 자리를 쓰고, 앞의 둘만 남긴다. */
const RING = [
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

const STEPS: readonly Spec[] = [
  ["계약 전력", "45MW만 통과"],
  ["서류", "다섯 장"],
  ["달력", "여유 0 (가정)"],
  ["변압기", "110% (가정)", "warn"],
  ["시행령 25조", "10MW 이상"],
  ["통과율", "33%와 1.7%"],
  ["공급 거부", "사전 요청 3년"],
  ["통보서", "양도 불가"],
  ["송전선", "21년 걸림", "warn"],
  ["AI 특별법", "2027년 3월"],
];

/** 장면 i: 센터 계획 → 전력 심사 → 앞의 상자 최대 둘 → 이번에 더한 상자(i번째). */
function scene(i: number, label: string, title: string, subtitle: string, reqRole: string, takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "req", label: "센터 계획", role: reqRole, x: C[0], y: R[0], tone: "base" },
    { id: "grid", label: "전력 심사", role: "10MW 이상", x: C[1], y: R[0], tone: "base" },
  ];
  const from = Math.max(0, i - 2);
  for (let j = from; j <= i; j += 1) {
    const [name, role, tone] = STEPS[j];
    nodes.push({ id: `s${j}`, label: name, role, ...RING[j % RING.length], tone: j === i ? tone ?? "accent" : "base" });
  }
  const edges = [{ from: "req", to: "grid" }];
  for (let j = from; j <= i; j += 1) {
    // 자리가 한 바퀴 돌아 마지막에서 처음으로 넘어가는 선은 가로질러서 긋지 않는다.
    if (j > from && j % RING.length !== 0) edges.push({ from: `s${j - 1}`, to: `s${j}` });
    else if (j === from && j % RING.length < 2) edges.push({ from: "grid", to: `s${j}` });
  }
  const last = `s${i}`;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: "req", to: "grid", kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-grid",
  tag: "16장 전력 심사",
  question: "10MW 이상 전기는 어떻게?",
  scenes: [
    scene(0, "90MW", "90MW 건물에 계약은 45MW였다", "1절 · 건물보다 늦는 전기", "전기가 먼저", "**센터 계획**을 세울 때 **계약 전력**부터 확인한다", "센터 계획을 세울 때는 전기부터 확보해야 한다. 보도에 따르면 90MW로 지은 평촌의 센터가 계약 전력은 45MW만 받았고, 10MW 이상은 전력 심사를 거쳐야 한다.", ["센터 계획", "계약 전력", "전력 심사"]),
    scene(1, "서류", "서류 다섯 장이 한 줄로 이어진다", "2절 · 앞 장의 값을 뒤 장이 받는다", "서류를 냄", "**서류**는 한전 요청부터 사용 신청까지 **다섯 장**이다", "전력 심사의 서류는 공급 요청, 기술검토 회신, 평가서, 심의 결과 통지, 사용 신청의 다섯 장이고 앞 장의 값이 뒤 장에 그대로 이어진다.", ["서류", "다섯 장", "전력 심사"]),
    scene(2, "달력", "사용일에서 거꾸로 세면 여유가 0이다", "3절 · 100MW 센터의 달력", "T에서 거꾸로", "거꾸로 센 **달력**은 **여유 0**이다", "100MW 센터를 가정하고 사용 예정일에서 거꾸로 세면, 조문의 기한과 가정한 공사를 이어 붙인 달력의 여유 0이 드러난다.", ["달력", "여유 0"]),
    scene(3, "부하율", "점수가 높아도 변압기가 넘치면 탈락", "4절 · 신청 규모가 탈락선", "40MW 신청", "가정에서는 **변압기** **110%**라 탈락한다", "가정으로 기존 70MW에 40MW를 더 신청하면 변압기 한 대가 고장 날 때 부하율이 110%가 되어 점수와 상관없이 떨어진다.", ["변압기", "110%"]),
    scene(4, "10MW", "10MW는 법이 아니라 시행령에 있다", "5절 · 대상 규모를 찾는 자리", "8MW → 12MW", "**10MW 이상**은 **시행령 25조**가 정한다", "법 제23조는 규모를 대통령령에 맡기고, 시행령 25조가 10MW 이상으로 정한다. 8MW에서 12MW로 늘려도 대상이 된다.", ["10MW 이상", "시행령 25조"]),
    scene(5, "통과율", "통과율은 분모에 따라 갈린다", "6절 · 무엇을 무엇으로 나눴나", "분모 확인", "**통과율** **33%와 1.7%**는 분모가 다르다", "정부의 33%는 통과한 27건이 분모이고, 보도의 1.7%는 신청 건수가 분모다. 통과율은 분모를 함께 적어야 비교된다.", ["통과율", "33%와 1.7%"]),
    scene(6, "공급 거부", "한전이 거부할 수 있는 근거가 있다", "7절 · 전기사업법 시행령", "3년 전 요청", "**공급 거부** 사유에는 **사전 요청** 미이행이 있다", "한전은 정당한 사유가 있을 때 공급 거부를 할 수 있고, 100MW는 사전 요청을 3년 전까지 해야 한다. 계통 기준을 못 지켜도 거절할 수 있다.", ["공급 거부", "사전 요청"]),
    scene(7, "선점", "통보서는 넘길 수 없고 1년짜리다", "8절 · 자리만 잡는 신청 막기", "자리 선점", "**통보서**는 **양도 불가**에 1년 유효다", "자리만 잡아 두는 신청을 막도록 통보서는 받은 사람에게만 효력이 있는 양도 불가 문서이고, 유효기간은 1년이며 불가피하면 한 번 연장할 수 있다.", ["통보서", "양도 불가"]),
    scene(8, "송전선", "선로가 없으면 서류로 못 푼다", "9절 · 10년 단위의 공사", "자리 없음", "**송전선** 하나가 착수부터 **21년** 걸렸다", "변전소에 자리가 없으면 송전선을 새로 깔아야 한다. 북당진-신탕정 선로는 착수부터 운전까지 21년 걸렸고 전력망 특별법에는 센터 공급용 유형이 없다.", ["송전선", "21년"]),
    scene(9, "2027년", "2027년 3월에 규칙이 바뀐다", "10절 · AI 데이터센터 특별법", "앞으로의 규칙", "**AI 특별법**은 **2027년 3월**에 시행된다", "AI 특별법이 2027년 3월 시행되면 비수도권 AI 센터는 평가 대상에서 빠지지만 면제 용량은 시행령에 달렸고, 수도권은 일괄처리 기한이 남는다.", ["AI 특별법", "2027년 3월"]),
  ],
};
