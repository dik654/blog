import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/rl-foundations-for-llm-post-training의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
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

/* return */
export const RLF_RETURN: ShortExplainerSpec = {
  id: "rlf-return",
  tag: "2절 return",
  question: "어떻게 누적할까?",
  scenes: chain("다섯 선택", [
    ["끝", "마지막 step에서만 +1을 받는다", "reward 0,0,0,0,1", "끝에만 +1", [["마지막 선택", "G₅=1"], ["reward", "끝에서만"]], "**마지막 선택**의 return은 reward 그대로다", "다섯 선택 가운데 끝에서만 +1을 받으므로 마지막 선택의 값은 1이다."],
    ["거꾸로", "한 칸 앞으로 갈 때마다 0.9를 곱한다", "γ=0.9", "reward 0,0,0,0,1", [["그 앞 선택", "0.9, 0.81"]], "**그 앞 선택**으로 갈수록 값이 준다", "뒤에서부터 G_t = r_t + γ·G_(t+1)을 계산하면 그 앞 선택은 0.9, 또 앞은 0.81이 된다."],
    ["첫 칸", "첫 선택에는 0.656이 남는다", "γ를 네 번 곱한 값", "G₁=γ⁴", [["첫 선택", "0.656"]], "**첫 선택**도 0.656만큼의 신호를 받는다", "γ를 네 번 곱하면 첫 선택의 return은 0.656이다. policy는 이런 return의 기댓값을 키우려 한다."],
  ]),
};

/* policy-gradient */
export const RLF_PG: ShortExplainerSpec = {
  id: "rlf-pg",
  tag: "4절 기울기",
  question: "어떻게 미분할까?",
  scenes: chain("다섯 선택", [
    ["막힘", "뽑기 자체는 미분할 수 없다", "이산적인 sampling", "뽑은 뒤 평가", [["막힌 미분", "sampling"], ["sampling", "이산적"]], "**막힌 미분**을 돌아갈 길이 필요하다", "action을 뽑는 일은 이산적이라 return의 기댓값을 곧장 θ로 미분할 수 없다. 이것이 막힌 미분이다."],
    ["우회", "log 미분 항등식으로 식을 바꾼다", "theorem의 핵심", "고른 action", [["log-prob", "θ로 미분"]], "고른 action의 **log-prob**만 미분하면 된다", "기댓값의 gradient를 gradient의 기댓값으로 바꾸면 고른 action의 log-prob 기울기만 남는다."],
    ["갱신", "return을 곱해 한 번 갱신한다", "REINFORCE", "G_t가 무게", [["θ 갱신", "표본 평균"]], "return을 무게로 **θ 갱신**을 한다", "trajectory를 뽑아 시점마다 log-prob 기울기에 return을 곱해 더하면 θ 갱신 한 번이 된다."],
  ]),
};

/* credit-assignment */
export const RLF_CREDIT: ShortExplainerSpec = {
  id: "rlf-credit",
  tag: "5절 몫 나누기",
  question: "누가 원인일까?",
  scenes: chain("다섯 선택", [
    ["나누기", "return 하나를 여러 선택에 나눈다", "REINFORCE의 방식", "reward는 하나", [["시간 거리", "γ의 거듭제곱"], ["reward +1", "하나뿐"]], "몫은 **시간 거리**만 따라 정해진다", "끝의 reward 하나를 앞선 선택들에 나눌 때 return은 시간 거리만 본다."],
    ["길이", "길이 20이면 첫 몫이 0.135다", "같은 γ=0.9", "5걸음 0.656", [["20걸음", "0.135"]], "**20걸음**이면 첫 선택의 신호가 옅다", "다섯 걸음에서 0.656이던 첫 선택의 몫이 20걸음에서는 0.135로 줄어든다."],
    ["한계", "어느 선택이 원인인지는 남는다", "다음 글의 reward 설계", "원인은 모름", [["중간 보상", "다음 글"]], "**중간 보상**이 다음 글의 질문이다", "return은 실제 기여를 구분하지 못한다. 중간 보상을 어떻게 줄지는 다음 글에서 다룬다."],
  ]),
};
