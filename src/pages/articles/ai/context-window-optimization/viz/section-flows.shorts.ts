import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #budget, #relevance, #compression의 절 머리 흐름. 숫자는 그 절의 값이다. */
type Edge = { from: string; to: string };

/** 앞에서부터 count개 칸을 보이고 마지막 칸을 켠다. */
function upto(all: readonly ShortNode[], edges: readonly Edge[], count: number) {
  const nodes = all.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const shown = edges.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = shown[shown.length - 1];
  return { nodes, edges: shown, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: [nodes[count - 1].id] };
}

const BUDGET: readonly ShortNode[] = [
  { id: "ctl", label: "지시와 질문", role: "8k + 4k", x: C[0], y: R[0] },
  { id: "evd", label: "근거와 기록", role: "40+30+20k", x: C[1], y: R[0] },
  { id: "out", label: "답 몫", role: "16k 예약", x: C[0], y: R[1] },
  { id: "sum", label: "합계", role: "118k", x: C[1], y: R[1] },
  { id: "head", label: "남는 여유", role: "10k", x: C[1], y: R[2] },
];
const BUDGET_EDGES: readonly Edge[] = [
  { from: "ctl", to: "evd" },
  { from: "ctl", to: "out" },
  { from: "out", to: "sum" },
  { from: "sum", to: "head" },
];

export const CW_BUDGET: ShortExplainerSpec = {
  id: "cw-budget",
  tag: "장부",
  question: "128k에 다 들어가나?",
  scenes: [
    {
      label: "입력",
      title: "지시·질문·근거·기록을 센다",
      subtitle: "실제 직렬화한 token으로",
      diagram: upto(BUDGET, BUDGET_EDGES, 3),
      takeaway: "**근거와 기록**이 입력의 대부분이다",
      narration: "지시와 질문은 12k이고, 근거와 기록은 검색 40k, 기록 30k, 도구 결과 20k다.",
      mentions: ["지시와 질문", "근거와 기록"],
      textOnly: ["12k"],
    },
    {
      label: "답 몫",
      title: "답 자리 16k를 먼저 넣는다",
      subtitle: "생성 전에 예약",
      diagram: upto(BUDGET, BUDGET_EDGES, 4),
      takeaway: "**답 몫**도 창 안의 항이다",
      narration: "답 몫 16k를 장부의 한 항으로 넣어야 context가 답 자리를 먹지 않는다.",
      mentions: ["답 몫", "16k"],
    },
    {
      label: "판정",
      title: "118k를 쓰고 10k가 남는다",
      subtitle: "용량 통과일 뿐이다",
      diagram: upto(BUDGET, BUDGET_EDGES, 5),
      takeaway: "**남는 여유**는 품질을 말해 주지 않는다",
      narration: "합계는 118k이고 남는 여유는 10k다. 0 이상이면 들어간다는 뜻이지 답이 좋다는 뜻은 아니다.",
      mentions: ["합계", "남는 여유", "118k", "10k"],
    },
  ],
};

const REL: readonly ShortNode[] = [
  { id: "hit", label: "맞는 조각", role: "1개 그대로", x: C[0], y: R[0] },
  { id: "nine", label: "무관 9개", role: "비율 10%", x: C[1], y: R[0] },
  { id: "nineteen", label: "무관 19개", role: "비율 5%", x: C[1], y: R[1] },
  { id: "noise", label: "noise", role: "attention 분산", x: C[0], y: R[2] },
  { id: "dil", label: "dilution", role: "비율 하락", x: C[1], y: R[2] },
];
const REL_EDGES: readonly Edge[] = [
  { from: "hit", to: "nine" },
  { from: "nine", to: "nineteen" },
  { from: "nineteen", to: "noise" },
  { from: "nineteen", to: "dil" },
];

export const CW_RELEVANCE: ShortExplainerSpec = {
  id: "cw-relevance",
  tag: "비율",
  question: "길면 더 정확할까?",
  scenes: [
    {
      label: "9개",
      title: "맞는 조각 하나에 무관한 9개",
      subtitle: "관련 비율 10%",
      diagram: upto(REL, REL_EDGES, 3),
      takeaway: "**맞는 조각**의 비중은 10%다",
      narration: "맞는 조각 하나와 무관 9개가 함께 있으면 관련 비율은 10%다.",
      mentions: ["맞는 조각", "무관 9개", "10%"],
    },
    {
      label: "19개",
      title: "길이만 늘려도 비율이 반이 된다",
      subtitle: "맞는 조각은 그대로",
      diagram: upto(REL, REL_EDGES, 4),
      takeaway: "**무관 19개**면 비율은 5%다",
      narration: "맞는 조각은 그대로 두고 무관 19개로 늘리면 비율은 5%로 내려간다.",
      mentions: ["무관 19개", "5%"],
    },
    {
      label: "두 이름",
      title: "방해와 희석을 나눠 부른다",
      subtitle: "noise와 dilution",
      diagram: upto(REL, REL_EDGES, 5),
      takeaway: "**dilution**은 해로운 내용이 없어도 생긴다",
      narration: "noise는 무관한 조각이 attention을 나눠 갖는 것이고, dilution은 전체가 길어져 비율이 낮아지는 것이다.",
      mentions: ["noise", "dilution", "attention"],
    },
  ],
};

const CUT: readonly ShortNode[] = [
  { id: "items", label: "context", role: "예산 초과", x: C[0], y: R[0] },
  { id: "rank", label: "가치 순위", role: "task 기준", x: C[1], y: R[0] },
  { id: "sum", label: "요약·추출", role: "근거·기록", x: C[1], y: R[1] },
  { id: "tok", label: "token 삭제", role: "지시 압축", x: C[0], y: R[1] },
  { id: "check", label: "필수 근거", role: "남았는지", x: C[0], y: R[2] },
  { id: "reject", label: "복원·거부", role: "빠졌으면", x: C[1], y: R[2] },
];
const CUT_EDGES: readonly Edge[] = [
  { from: "items", to: "rank" },
  { from: "rank", to: "sum" },
  { from: "sum", to: "tok" },
  { from: "tok", to: "check" },
  { from: "check", to: "reject" },
];

export const CW_COMPRESS: ShortExplainerSpec = {
  id: "cw-compress",
  tag: "압축",
  question: "모자라면 무엇부터?",
  scenes: [
    {
      label: "순위",
      title: "넘치면 항목의 가치를 먼저 매긴다",
      subtitle: "안 넘치면 그대로 통과",
      diagram: upto(CUT, CUT_EDGES, 3),
      takeaway: "**가치 순위**는 task 관련성으로 매긴다",
      narration: "context가 예산을 넘으면 task 기준으로 가치 순위를 매긴다.",
      mentions: ["context", "가치 순위"],
    },
    {
      label: "두 압축",
      title: "근거는 요약하고 지시는 token을 지운다",
      subtitle: "층이 다른 두 방법",
      diagram: upto(CUT, CUT_EDGES, 4),
      takeaway: "**요약·추출**과 **token 삭제**는 다른 방법이다",
      narration: "낮은 순위의 근거와 기록은 요약·추출로 줄이고, 남은 지시와 질문은 token 삭제로 압축한다.",
      mentions: ["요약·추출", "token 삭제"],
    },
    {
      label: "확인",
      title: "필수 근거가 빠지면 되돌린다",
      subtitle: "압축은 잃을 수 있다",
      diagram: upto(CUT, CUT_EDGES, 6),
      takeaway: "**필수 근거**가 없으면 복원하거나 거부한다",
      narration: "압축 뒤 필수 근거 목록을 확인하고, 빠졌으면 복원·거부한다.",
      mentions: ["필수 근거", "복원·거부"],
    },
  ],
};
