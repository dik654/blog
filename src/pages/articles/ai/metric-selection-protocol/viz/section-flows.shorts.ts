import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/metric-selection-protocol의 절 머리 흐름 그림. 숫자와 조건은 해당 절 본문의 값이다. */
type Step = readonly [box: string, role: string, title: string, takeaway: string, narration: string];

/** 구체물 아래로 상자가 놓이는 순서(지그재그). */
const SLOTS = [[C[1], R[1]], [C[0], R[2]], [C[1], R[3]], [C[0], R[3]]] as const;

/** 구체물 하나에서 시작해 장면마다 상자 하나를 잇는다. */
function scenes(subtitle: string, object: readonly [string, string], steps: readonly Step[]) {
  return steps.map(([box, , title, takeaway, narration], index) => {
    const nodes: ShortNode[] = [
      { id: "obj", label: object[0], role: object[1], x: C[0], y: R[0], tone: "store" },
      ...steps.slice(0, index + 1).map(([label, role], i): ShortNode => ({
        id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === index ? "accent" : "base",
      })),
    ];
    const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
    const last = edges[edges.length - 1];
    return {
      label: box,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [`n${index}`] },
      takeaway,
      narration,
      mentions: [box],
    };
  });
}

export const MSP_RECEIPT: ShortExplainerSpec = {
  id: "msp-receipt",
  tag: "4절 승인",
  question: "승인까지 무엇을 하나?",
  scenes: scenes("4절 · 선택 뒤", ["release-27", "후보 P17"], [
    ["기록 고정", "P17과 규칙", "고른 정책과 규칙을 적어 고정", "**기록 고정**은 outer-v3를 보기 전에 한다", "기록 고정에서는 P17과 후보 집합, 승인 규칙을 출시 결정 기록에 적는다."],
    ["혼동행렬", "recall·비용", "1,000건을 네 칸으로 센다", "**혼동행렬**에서 recall 0.85와 비용 41", "혼동행렬에서 전체 recall 0.85와 비용 41이 나온다."],
    ["재표집 구간", "95% 경계", "표본 변동을 구간으로 잰다", "**재표집 구간**의 p95 상한은 99ms다", "재표집 구간은 실행과 사례를 다시 뽑아 만든 95% 경계다."],
    ["승인 판정", "셋 다 통과", "불리한 경계 셋을 본다", "**승인 판정**은 하나만 실패해도 거절이다", "승인 판정은 비용, recall, p95의 불리한 경계가 모두 통과하는지 본다."],
  ]),
};
