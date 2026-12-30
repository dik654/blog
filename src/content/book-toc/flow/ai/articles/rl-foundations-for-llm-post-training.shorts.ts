// 장면 1 problem, 장면 2 return, 장면 3 on-vs-off-policy, 장면 4 policy-gradient, 장면 5 credit-assignment
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/rl-foundations-for-llm-post-training. 장 층(chapter:alignment)의 "RLHF" 칸에서 갈라진 곁가지다. 주인공은 5-step trajectory의 선택 다섯이고 숫자는 모두 글의 값이다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "정렬"], origin: { x: 222, y: 99 } } as const;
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rl-credit",
  tag: "RL 기초",
  question: "+1은 누구의 몫일까?",
  scenes: chain("다섯 선택", [
    ["개요", "끝에서 받은 +1을 앞의 다섯 선택에 돌려줘야 한다", "1절 · RLHF 칸에서 갈라짐", "끝에만 +1", [["RLHF", "점수로 고치기"], ["reward +1", "끝에 한 번"]], "**다섯 선택**의 몫을 정하는 것이 RL의 질문이다", "13장 정렬 흐름의 RLHF 칸은 점수를 따라 정책을 고친다고만 했다. 여기서 갈라져 그 안쪽을 본다. token을 고른 다섯 선택이 있고 마지막에만 reward +1이 붙는다."],
    ["return", "마지막 보상 1에 0.9를 네 번 곱하면 0.6561이다", "2절 · γ=0.9", "reward 0,0,0,0,1", [["return G", "G₁ 0.656"]], "첫 선택의 누적 보상인 **return G**는 약 0.656이다", "마지막 선택이 받는 보상은 1이고 앞의 네 선택은 각각 0을 받는다. 뒤에서부터 0.9씩 곱해 누적 보상인 return G를 구하면 1, 0.9, 0.81, 0.729, 0.6561 순이다. 첫 선택에는 0.6561이 남는다."],
    ["데이터", "이 다섯 선택을 누가 만들었는지부터 가른다", "3절 · on-policy와 off-policy", "누가 만든 길", [["데이터 출처", "지금 정책?"]], "**데이터 출처**에 따라 다시 쓸 수 있는 횟수가 갈린다", "지금 배우는 정책이 만든 길이면 on-policy이고, 과거 정책의 길도 쓰면 off-policy다. 과거 길을 다시 쓰면 재사용은 늘지만, 데이터 출처가 지금 정책과 멀수록 왜곡 위험도 커진다."],
    ["기울기", "고른 행동의 로그 확률 기울기에 누적 보상을 곱한다", "4절 · policy gradient theorem", "고른 확률", [["log-prob", "return 가중"]], "첫 선택에서는 **log-prob**의 기울기에 0.6561을 곱한다", "토큰을 하나 뽑은 결과를 그대로 미분하는 대신 정책이 그 토큰에 매긴 로그 확률인 log-prob를 미분한다. REINFORCE는 이렇게 구한 기울기에 그때부터의 누적 보상을 곱한다. 각 선택의 기여를 더하고 여러 표본에서 평균을 낸다."],
    ["몫", "첫 선택이 결과에 얼마나 기여했는지는 할인만으로 알 수 없다", "5절 · 긴 길에서의 한계", "길이 5와 20", [["남는 몫", "20걸음 0.135"]], "20번 선택하면 첫 선택에 **남는 몫**은 약 0.135다", "끝에서만 1을 받는다면 첫 선택에 남는 몫은 다섯 걸음에서 0.9의 네제곱, 스무 걸음에서 0.9의 열아홉제곱이다. 각각 약 0.656과 0.135다. 이렇게 할인하면 시간상 거리는 반영해도 어느 선택이 결정적이었는지는 알 수 없다."],
  ], ZOOM),
};
