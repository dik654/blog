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
    ["첫 칸", "첫 선택에는 0.656이 남는다", "γ를 네 번 곱한 값", "G₁=γ⁴", [["첫 선택", "0.656"]], "**첫 선택**도 0.656만큼의 신호를 받는다", "다섯 선택 사이에는 네 구간이 있다. 마지막 보상 1에 0.9를 네 번 곱하면 첫 선택의 누적 보상은 0.6561이다. 그림의 0.656은 반올림한 값이다. 정책은 누적 보상의 기댓값을 키우도록 학습한다."],
  ]),
};

/* policy-gradient */
export const RLF_PG: ShortExplainerSpec = {
  id: "rlf-pg",
  tag: "4절 기울기",
  question: "어떻게 미분할까?",
  scenes: chain("다섯 선택", [
    ["막힘", "토큰을 하나 고른 결과에 미분을 그대로 적용할 수 없다", "선택 결과는 이산적이다", "뽑은 뒤 평가", [["막힌 미분", "sampling"], ["sampling", "이산적"]], "**막힌 미분**은 뽑힌 토큰을 그대로 미분하려 할 때 생긴다", "정책이 바뀌면 각 토큰이 뽑힐 확률은 부드럽게 변할 수 있지만, 실제로 뽑힌 토큰은 다른 토큰으로 갑자기 바뀐다. 토큰 선택에서 막힌 미분을 어떻게 계산할 수 있을까?"],
    ["우회", "확률의 미분을 로그 확률의 미분으로 다시 쓴다", "로그 미분 항등식", "고른 action", [["log-prob", "θ로 미분"]], "**log-prob**의 기울기에 보상을 곱해 기댓값의 변화를 구한다", "양의 확률 p를 미분한 값은 p에 로그 확률의 기울기를 곱한 값과 같다. 이 식을 쓰면 뽑힌 토큰 대신 그 토큰에 준 로그 확률인 log-prob를 미분할 수 있다. 누적 보상은 이 기울기에 곱할 가중치로 남는다."],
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
