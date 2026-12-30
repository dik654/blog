import type { ShortExplainerSpec, ShortDiagram, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

const nodes: ShortNode[] = [
  { id: "sequence", label: "입력 순서", role: "1 → 0 → 1", x: C[0], y: R[0] },
  { id: "state", label: "상태 갱신", role: "앞의 값을 전달", x: C[1], y: R[0] },
  { id: "bptt", label: "시간 역전파", role: "기울기는 반대로", x: C[1], y: R[1] },
  { id: "lstm", label: "LSTM", role: "기억을 조절", x: C[0], y: R[1] },
  { id: "translate", label: "번역", role: "한 토큰씩 출력", x: C[0], y: R[2] },
];

function show(
  active: string,
  roles: Record<string, string> = {},
  edges: ShortDiagram["edges"] = [],
): ShortDiagram {
  return {
    nodes: nodes.map((node) => ({
      ...node,
      role: roles[node.id] ?? node.role,
      tone: node.id === active ? "accent" : roles[node.id] || node.id === "sequence" ? "base" : "muted",
    })),
    edges,
    pulses: edges.map(({ from, to }) => ({ from, to, kind: to === "bptt" && from === "lstm" ? "payload" : "request" })),
    marks: active === "state" ? [{ x: 222, y: 62, text: "셋째 ≈ 0.654", tone: "accent" }] : undefined,
    highlight: [active],
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "순환 신경망"], origin: { x: 222, y: 25 } },
  };
}

export const RECURRENT_MODELS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-recurrent", tag: "20장 순환 신경망",
  question: "한 번에 한 글자씩 읽는 신경망은 앞에서 읽은 내용을 어디에 남길까?",
  scenes: [
    {
      label: "순서", title: "앞에서 읽은 값이 뒤의 계산에 들어간다",
      subtitle: "어텐션 이전의 순차 모델",
      diagram: show("sequence"),
      takeaway: "**입력 순서**를 따라 상태가 달라진다",
      narration: "입력 순서를 따라가며 상태 갱신을 살핀다. 시간 역전파를 거쳐 기억을 조절하는 LSTM을 배우고, 한 문장을 읽어 다른 문장으로 바꾸는 번역에 써 본다.",
      mentions: ["입력 순서", "상태 갱신", "시간 역전파", "LSTM", "번역"],
    },
    {
      label: "상태", title: "두 번째 입력이 0이어도 상태는 0이 아니다",
      subtitle: "20.1절 · 숫자 세 개를 읽는 예",
      diagram: show("state", { state: "0.462 → 0.354" }, [{ from: "sequence", to: "state" }]),
      takeaway: "**상태 갱신**에는 이전 값도 쓰인다",
      narration: "입력 순서는 1, 0, 1이다. 처음 1을 읽으면 상태는 약 0.462다. 그다음 0을 읽어도 상태 갱신에 앞의 값이 들어가 약 0.354가 된다. 마지막 1을 읽은 뒤에는 약 0.654가 남는다.",
      mentions: ["입력 순서", "상태 갱신", "0.462", "0.354", "0.654"],
    },
    {
      label: "학습", title: "세 시점에서 쓴 가중치의 기울기를 모은다",
      subtitle: "20.2절 · 기여분을 2, −1, 3으로 둔 예",
      diagram: show("bptt", {
        sequence: "세 시점", state: "같은 가중치 공유", bptt: "2 − 1 + 3 = 4",
      }, [
        { from: "sequence", to: "state" },
        { from: "state", to: "bptt" },
      ]),
      takeaway: "**시간 역전파**로 기울기 4를 얻는다",
      narration: "상태 갱신에 같은 가중치를 세 번 썼다. 시간 역전파로 구한 기여분이 각각 2, −1, 3이라면 기울기는 4다. 먼 시점으로 돌아갈수록 신호가 약해질 수도 있다.",
      mentions: ["상태 갱신", "시간 역전파", "4"],
    },
    {
      label: "기억", title: "기억 2에서 1을 남기고 0.375를 더한다",
      subtitle: "20.3절 · 셀 하나의 계산",
      diagram: show("lstm", {
        sequence: "이전 기억 2", state: "절반인 1을 남김", lstm: "1 + 0.375 = 1.375",
      }, [
        { from: "sequence", to: "state" },
        { from: "lstm", to: "bptt", label: "기울기" },
      ]),
      takeaway: "**LSTM**은 무엇을 남기고 쓸지 조절한다",
      narration: "LSTM 셀에 2가 있었다고 하자. 절반을 남긴 뒤 0.375를 더하면 1.375가 된다. 시간 역전파에서는 이 계산을 거슬러 앞 시점으로 기울기를 보낸다.",
      mentions: ["시간 역전파", "LSTM", "1.375"],
    },
    {
      label: "번역", title: "Thank you를 읽고 고마워요를 만든다",
      subtitle: "20.4절 · 길이가 다른 두 문장",
      diagram: show("translate", {
        sequence: "Thank you", state: "인코더 끝 상태", lstm: "끝 상태 전달", translate: "고마워 → 요",
      }, [
        { from: "sequence", to: "state" },
        { from: "lstm", to: "translate" },
      ]),
      takeaway: "**번역**에서는 원문의 마지막 상태가 새 문장의 출발점이다",
      narration: "LSTM을 쓰는 번역 예에서 인코더는 Thank you를 읽고 마지막 상태를 넘긴다. 디코더는 고마워, 요를 차례로 내고 종료 기호를 고른다. 긴 원문의 어느 부분을 다시 볼지가 어텐션으로 이어진다.",
      mentions: ["LSTM", "번역", "고마워", "요"],
    },
  ].map(withBranches("recurrent-models")),
};
