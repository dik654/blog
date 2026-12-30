// 장면 1 overview, 장면 2 power-confirmed, 장면 3 rack-kw, 장면 4 floor-load, 장면 5 liquid-boundary, 장면 6 tier, 장면 7 telecom, 장면 8 battery-zone, 장면 9 checklist
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-colocation-due-diligence-ai(2권 4부 16장). 장 층(chapter:datacenter-korea)의 "센터 고르기" 칸(C1·R1)을 확대한 그림이다.
 * 계약은 .ops-logs/flow_ch47_contract.md. 주인공 "센터 후보"(속이 빈 분홍 원)는 장 층과 같은 C0·R0에 있고, 첫 장면은 장 그림의 "센터 고르기" 장면 상태에서 시작한다.
 * 본문 절(9개, 순서 그대로): 위 주석의 목록과 같다. 확인한 것(sources)·예측 질문 끝 절은 장면이 없다.
 * 숫자는 모두 글에 있는 값이다. 100→80→50MW·384대·1,500kg·15% 등은 설명용 가정이다.
 */
const ZOOM = { path: ["2권 추론", "한국 계약", "센터 고르기"], origin: { x: 66, y: 99 } } as const;

type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** 안쪽 상자가 차례로 놓이는 다섯 자리. 새 상자는 항상 다음 자리를 쓰고, 앞의 둘만 남긴다. */
const RING = [
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

const STEPS: readonly Spec[] = [
  ["소개서", "100MW"],
  ["통보서", "1년·이름"],
  ["랙 전력", "평균과 상한"],
  ["바닥", "약 14.7kN"],
  ["수냉 경계", "책임 주체"],
  ["등급", "인증 여부"],
  ["관로", "둘 이상"],
  ["배터리", "선별 차단"],
  ["점검표", "협상 항목"],
];

/** 장면 i: 센터 후보 → 센터 고르기 → 앞의 상자 최대 둘 → 이번에 더한 상자(i번째). */
function scene(i: number, label: string, title: string, subtitle: string, reqRole: string, takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "req", label: "센터 후보", role: reqRole, x: C[0], y: R[0], tone: "base" },
    { id: "pick", label: "센터 고르기", role: "용량 기준", x: C[1], y: R[1], tone: "base" },
  ];
  const from = Math.max(0, i - 2);
  for (let j = from; j <= i; j += 1) {
    const [name, role, tone] = STEPS[j];
    nodes.push({ id: `s${j}`, label: name, role, ...RING[j % RING.length], tone: j === i ? tone ?? "accent" : "base" });
  }
  const edges = [{ from: "req", to: "pick" }];
  for (let j = from; j <= i; j += 1) {
    // 자리가 한 바퀴 돌아 마지막에서 처음으로 넘어가는 선은 가로질러서 긋지 않는다.
    if (j > from && j % RING.length !== 0) edges.push({ from: `s${j - 1}`, to: `s${j}` });
    else if (j === from && j % RING.length === 0) edges.push({ from: "pick", to: `s${j}` });
  }
  const last = `s${i}`;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: "req", to: "pick", kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-colo",
  tag: "16장 센터 고르기",
  question: "소개서를 어떻게 되물을까?",
  scenes: [
    scene(0, "100MW", "100MW라는 소개서가 먼저 온다", "1절 · MW의 종류", "AI 랙 입주", "**소개서**의 **100MW**는 어떤 용량일까", "AI 랙을 넣을 센터를 고를 때는 소개서의 100MW가 수전 용량인지 계약 전력인지 IT 부하인지부터 구분한다.", ["소개서", "100MW"]),
    scene(1, "전력 확정", "전기가 확정인지 통보서로 되묻는다", "2절 · 계약 값인가 신청 값인가", "통보서를 확인", "**통보서**의 **1년·이름**을 문서로 받는다", "전력을 확보했다는 말은 통보서로 되묻는다. 통보서의 1년·이름, 곧 유효기간과 사업자 이름을 확인하고 증설 평가도 묻는다.", ["통보서", "1년·이름"]),
    scene(2, "랙 전력", "랙당 kW는 평균인가 상한인가", "3절 · 10kW의 두 가지 뜻", "130kW 랙", "**랙 전력**의 **평균과 상한**을 구분한다", "랙 전력은 평균과 상한을 따로 묻는다. 랙당 10kW가 상한이면 130kW AI 랙을 넣을 수 없다(가정).", ["랙 전력", "평균과 상한"]),
    scene(3, "바닥", "바닥이 견딜 하중과 필요한 면적을 계산한다", "4절 · 1,500kg 가정", "바닥 하중", "**바닥**은 랙 1,500kg의 **14.7kN**을 받아야 한다", "바닥을 누르는 힘은 랙을 1,500kg으로 가정하면 약 14.7kN이고, 허용값 5kPa면 2.9㎡가 필요해 랙 수가 줄어든다.", ["바닥", "14.7kN"]),
    scene(4, "수냉", "수냉은 계약 문구가 막을 수 있다", "5절 · 누가 책임지나", "수냉 허용 여부", "**수냉 경계**마다 **책임 주체**를 확인한다", "랙 근처에서 물을 써도 되는지 계약서에서 확인한다. 수냉 경계마다 CDU 소유자와 누수 손해의 책임 주체를 문서에 적는다.", ["수냉 경계", "책임 주체"]),
    scene(5, "등급", "Tier III급은 인증서와 다르다", "6절 · 인증과 자체 평가", "냉각도 확인", "**등급**을 볼 때 **인증 여부**를 확인한다", "센터가 Tier III급이라고 하면 Uptime 인증 여부부터 확인한다. 자체 평가와 인증 등급을 구분하고 냉각까지 같은 수준인지 묻는다.", ["등급", "인증 여부"]),
    scene(6, "회선", "관로가 몇 갈래인지부터 묻는다", "7절 · 함께 끊기는가", "회선 경로", "**관로**가 물리적으로 **둘 이상**인지 본다", "회선이 서로 다른 관로 둘 이상을 지나는지 확인하고 통신사와 왕복 지연을 묻는다.", ["관로", "둘 이상"]),
    scene(7, "배터리", "배터리의 위치와 차단 범위를 받는다", "8절 · 화재와 정전", "차단 범위", "**배터리**는 **선별 차단** 범위를 문서로 받는다", "배터리 종류와 분리 여부, 불이 났을 때의 선별 차단 범위, 최근 화재안전점검 결과를 문서로 받는다.", ["배터리", "선별 차단"]),
    scene(8, "점검표", "답을 받지 못한 항목을 따로 모은다", "9절 · 문서로 받은 답", "미확인 조건", "**점검표**에 빈칸이 남으면 **협상 항목**에 넣는다", "점검표에 답을 모으고 빈칸은 협상 항목으로 남긴다. 항목별로 점수나 가중치를 매기지는 않는다.", ["점검표", "협상 항목"]),
  ],
};
