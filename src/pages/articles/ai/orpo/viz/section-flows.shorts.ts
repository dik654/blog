import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/orpo의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
type Box = readonly [label: string, role: string];
type Scene = readonly [label: string, title: string, subtitle: string, protagonistRole: string, added: readonly Box[], takeaway: string, narration: string];
const SLOTS = [
  [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 주인공에서 시작하는 한 길. 장면마다 그 장면의 상자만 끝에 더한다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  const boxes: Box[] = [];
  return scenes.map(([label, title, subtitle, role, added, takeaway, narration]) => {
    boxes.push(...added);
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: added.length ? "base" : "accent" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      const fresh = i >= boxes.length - added.length;
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: fresh ? "accent" : "base" });
    });
    const edges = boxes.map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
    const last = edges[edges.length - 1];
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges,
        pulses: last ? [{ ...last, kind: "request" as const }] : [],
        highlight: [nodes[nodes.length - 1].id],
        ...(zoom ? { zoom } : {}),
      },
      takeaway,
      narration,
      mentions: [protagonist, ...boxes.map(([boxLabel]) => boxLabel)].filter((m) => text.includes(norm(m))),
    };
  });
}

/* pair-contract */
export const ORPO_PAIR: ShortExplainerSpec = {
  id: "orpo-pair",
  tag: "2절 쌍",
  question: "쌍이 왜 필요할까?",
  scenes: chain("응답 쌍", [
    ["예시", "한 예시에 두 답이 함께 들어간다", "같은 질문", "chosen·rejected", [["한 예시", "질문과 두 답"], ["두 답", "같은 질문"]], "**한 예시**에는 두 답이 다 있어야 한다", "응답 쌍이 빠지면 안 된다. 한 예시에는 같은 질문의 chosen과 rejected가 들어간다."],
    ["모방", "chosen의 token loss를 줄인다", "첫 번째 신호", "chosen을 따라감", [["chosen NLL", "token 모방"]], "**chosen NLL**은 모방만 맡는다", "chosen NLL은 더 나은 답을 잘 만들게 한다. 그것만으로는 rejected와의 간격을 따로 벌리지 않는다."],
    ["분리", "두 답의 odds를 견준다", "두 번째 신호", "rejected도 사용", [["odds 분리", "λ로 비중"]], "**odds 분리**가 간격을 만든다", "두 답의 odds를 비교하는 odds 분리 항을 λ 비중으로 더한다."],
  ]),
};

/* evaluation */
export const ORPO_EVAL: ShortExplainerSpec = {
  id: "orpo-eval",
  tag: "4절 평가",
  question: "정말 절약될까?",
  scenes: chain("응답 쌍", [
    ["절약", "reference forward 하나가 사라진다", "비용의 일부", "학습 pair", [["절약", "기준 모델 통과"], ["reference", "forward 없음"]], "**절약**은 reference forward에 한정된다", "응답 쌍을 학습할 때 기준 모델 forward가 없어지는 것이 절약이다."],
    ["남음", "optimizer state와 activation은 남는다", "절반이 아닐 수 있다", "같은 policy", [["남는 비용", "optimizer 등"]], "**남는 비용** 때문에 절반이라 말할 수 없다", "학습하는 policy의 optimizer state, activation, checkpointing 비용은 남는 비용이다."],
    ["비교", "같은 조건에서 품질까지 잰다", "큰 모델은 다시 검증", "같은 base·budget", [["비교 항목", "품질·안전"]], "**비교 항목**에 안전성 퇴보도 넣는다", "같은 base와 token budget에서 비교 항목인 memory, 시간, 품질, 안전성을 함께 본다."],
  ]),
};
