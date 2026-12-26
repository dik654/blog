import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/classification-metrics의 절 머리 흐름 그림. 절 안 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 숫자는 해당 절 본문의 가정 값이다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 장면마다 상자 하나가 더 붙는다. 첫 장면은 두 상자, 마지막 장면은 네 상자다. */
function chain(boxes: readonly Box[], steps: readonly Step[]) {
  return steps.map(([label, title, subtitle, takeaway, narration], k) => {
    const nodes: ShortNode[] = boxes.slice(0, k + 2).map(([name, role], i) => ({ ...SLOTS[i], label: name, role, tone: i === k + 1 ? "accent" : "base" }));
    const edges = nodes.slice(1).map((node, i) => ({ from: SLOTS[i].id, to: node.id }));
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [SLOTS[k + 1].id] },
      takeaway,
      narration,
      mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
    };
  });
}

export const CL_THRESHOLD: ShortExplainerSpec = {
  id: "clh-threshold",
  tag: "3절 문턱",
  question: "비용은 어떻게 세나?",
  scenes: chain(
    [["확률 p", "모델의 보고"], ["문턱 τ", "넘으면 alert"], ["오류 종류", "FN과 FP"], ["평균 비용", "unit당"]],
    [
      ["행동", "확률을 문턱과 견줘 행동을 만든다", "p ≥ τ", "**확률 p**가 **문턱 τ**를 넘으면 행동한다", "확률 p 하나만으로는 행동이 없다. 문턱 τ를 정해야 alert가 결정된다."],
      ["오류", "행동이 결과와 어긋난 종류를 센다", "놓침과 잘못 울림", "**오류 종류**마다 가격이 다르다", "문턱 τ가 낸 행동을 실제 결과와 견주면 오류 종류가 FN인지 FP인지 갈린다."],
      ["비용", "종류별 비용을 곱해 평균한다", "20 대 1", "**평균 비용**으로 문턱을 견준다", "오류 종류마다 비용을 곱해 모든 unit에서 평균 비용을 낸다."],
    ],
  ),
};

export const CL_REPORT: ShortExplainerSpec = {
  id: "clh-report",
  tag: "4절 보고",
  question: "무엇을 따로 적나?",
  scenes: chain(
    [["순서 열", "AUC와 비율"], ["확률 열", "Brier 등"], ["행동 열", "문턱과 건수"], ["부분 집단", "수와 guardrail"]],
    [
      ["순서", "순서와 확률은 다른 열이다", "서로 바꿔 쓰지 않음", "**순서 열**과 **확률 열**을 나눠 적는다", "순서 열에는 AUC를, 확률 열에는 Brier와 reliability를 적는다."],
      ["행동", "문턱 뒤의 결과는 또 다른 열이다", "alert 수까지", "**행동 열**에는 문턱과 비용을 적는다", "확률 열이 좋아도 행동 열의 confusion과 alert 수는 따로 봐야 한다."],
      ["집단", "전체 숫자 옆에 부분 집단을 둔다", "표본 수 함께", "**부분 집단**의 수를 함께 남긴다", "행동 열의 전체 값에 부분 집단별 표본 수와 guardrail을 덧붙인다."],
    ],
  ),
};
