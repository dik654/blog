import type { ShortExplainerSpec, ShortNode, ShortDiagram } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

// 2부 최적화 칸에서 출발한다. 처음 세 글은 같은 θ=3에서 따로 출발하므로
// 앞 규칙의 결과를 다음 규칙의 입력으로 잇지 않는다. 8.4에서 Adam이 보관할 값을 센다.
const slots: ShortNode[] = [
  { id: "start", label: "매개변수 θ", role: "시작값 3", x: C[0], y: R[0] },
  { id: "sgd", label: "경사하강", role: "이번 기울기", x: C[1], y: R[0] },
  { id: "momentum", label: "모멘텀", role: "지난 방향까지", x: C[1], y: R[1] },
  { id: "adam", label: "Adam", role: "제곱도 기억", x: C[0], y: R[1] },
  { id: "bytes", label: "학습 메모리", role: "남길 값의 크기", x: C[0], y: R[2] },
];
function change(index: number, input: string, output: string): ShortDiagram {
  const nodes = slots.map((node, i): ShortNode => ({
    ...node,
    role: i === index ? output : i === 0 ? input : index === 4 && i === 3 ? "하나당 16B" : node.role,
    tone: i === index ? "accent" : i === 0 || (index === 4 && i === 3) ? "base" : "muted",
  }));
  const edges = index === 4
    ? [{ from: "start", to: "adam" }, { from: "adam", to: "bytes" }]
    : index ? [{ from: "start", to: slots[index].id }] : [];
  return {
    nodes, edges, pulses: edges.map((edge) => ({ ...edge, kind: "request" })),
    highlight: [slots[index].id],
    zoom: { path: ["1권 이론", "왜 되나", "최적화"], origin: { x: 222, y: 247 } },
  };
}
export const OPTIMIZATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-optimization",
  tag: "8장 최적화",
  question: "다음 값을 정하려면 무엇을 기억해야 할까?",
  scenes: [
    {
      label: "출발", title: "같은 3에서 시작해 세 규칙을 살펴본다",
      subtitle: "각 글에서 기울기의 예시는 달라진다",
      diagram: change(0, "", "시작값 3"),
      takeaway: "**매개변수 θ**를 고칠 때 기억할 값은 규칙마다 다르다",
      narration: "매개변수 θ의 시작값 3을 세 가지 방식으로 고쳐 보자. 경사하강은 이번 기울기를 쓴다. 모멘텀은 지난 방향까지 기억하고 Adam은 제곱도 기억한다. 마지막에는 학습 메모리를 센다.",
      mentions: ["매개변수 θ", "시작값 3", "경사하강", "모멘텀", "Adam", "학습 메모리"],
    },
    {
      label: "경사하강", title: "여덟 자료의 기울기를 평균하면 4다",
      subtitle: "8.1절 · 학습률 0.1로 한 걸음",
      diagram: change(1, "평균 기울기 4", "3 → 2.6"),
      takeaway: "**경사하강**으로 3에서 0.4를 빼면 2.6이다",
      narration: "자료 두 개의 기울기 합이 4, 여섯 개의 합이 28이다. 합계 32를 8로 나눠 평균 기울기 4를 얻는다. 경사하강으로 매개변수 θ를 3에서 2.6으로 옮긴다.",
      mentions: ["경사하강", "평균 기울기 4", "매개변수 θ", "2.6"],
    },
    {
      label: "모멘텀", title: "기울기가 음수로 바뀌어도 기록은 양수다",
      subtitle: "8.2절 · 앞선 두 번의 영향",
      diagram: change(2, "기울기 1, 1, −1", "3 → 2.639"),
      takeaway: "**모멘텀**에 남은 0.71 때문에 마지막에도 θ가 줄어든다",
      narration: "기울기 1, 1, −1을 차례로 받는다. 앞선 기록을 0.9배씩 남기는 모멘텀은 1에서 1.9로, 다시 0.71로 바뀐다. 매개변수 θ는 3에서 출발해 2.639에 도달한다.",
      mentions: ["모멘텀", "기울기 1, 1, −1", "매개변수 θ", "2.639"],
    },
    {
      label: "Adam", title: "기울기 2와 −2를 제곱하면 둘 다 4다",
      subtitle: "8.3절 · 방향과 크기를 따로 기억하기",
      diagram: change(3, "기울기 2, −2", "3 → 약 2.905263"),
      takeaway: "**Adam**은 부호가 남는 기록과 제곱한 기록을 함께 쓴다",
      narration: "기울기 2, −2는 부호가 반대지만 제곱은 같다. Adam은 두 종류의 평균으로 걸음을 정한다. 매개변수 θ를 3에서 약 2.9로 줄였다가 약 2.905263으로 조금 키운다.",
      mentions: ["Adam", "기울기 2, −2", "매개변수 θ", "2.905263"],
    },
    {
      label: "메모리", title: "매개변수당 16B씩, 1,000개에 16,000B가 든다",
      subtitle: "8.4절 · 혼합 정밀도 Adam의 예",
      diagram: change(4, "1,000개", "모델 상태 16,000B"),
      takeaway: "**학습 메모리**에는 모델 상태 외에 중간 출력도 들어간다",
      narration: "이번 Adam 구성은 매개변수마다 가중치와 기울기, 정밀한 원본과 두 평균을 보관한다. 다섯 값을 합치면 16B다. 매개변수 1,000개에 16,000B가 든다. 학습 메모리를 셀 때는 이 모델 상태에 중간 출력과 작업 공간을 더한다.",
      mentions: ["Adam", "1,000개", "학습 메모리", "16,000B"],
    },
  ].map(withBranches("optimization")),
};
