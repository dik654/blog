import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 4부 12장 ‘학습 단계와 미세조정’ 흐름. 부 층 12장 칸(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로는 "1권 이론 › 학습시키기 › 학습 단계"이다.
 * 장면 i ↔ 본문 절: 12.1 llm-training-stages, 12.2 supervised-fine-tuning (맨 앞 장면은 도입, target null).
 * 숫자는 해당 글에 있는 값이다: 12.1은 코딩 요청 하나가 거치는 네 단계(사전학습, 이어 학습, 사후 학습, 실행 환경)와 code 비중 10%를 40%로 올리는 이어 학습,
 * 12.2는 prompt는 읽고 response 토큰만 채점하는 mask 0과 1.
 * 주인공 ‘코딩 요청’은 4부의 첫 칸 C0·R0에 있는 분홍 원 점이고, 이 장에서는 말뭉치에서 학습되고 시연 응답으로 조정되는 한 건의 요청이다.
 * 무대 틀: 상자 3개를 처음부터 모두 놓는다(코딩 요청 C0·R0 → 학습 단계 C1·R0 → SFT C1·R1). 장면은 도입 1 + 글 2 = 3개이고, 켜진 칸만 accent로 누적한다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "학습 단계"], origin: { x: 222, y: 25 } } as const;

const REQ = (role: string): ShortNode => ({ id: "req", label: "코딩 요청", role, x: C[0], y: R[0], tone: "base" });
const STAGES = (tone: ShortNode["tone"], role = "단계별 변화"): ShortNode => ({ id: "stages", label: "학습 단계", role, x: C[1], y: R[0], tone });
const SFT = (tone: ShortNode["tone"], role = "응답 토큰만 채점"): ShortNode => ({ id: "sft", label: "SFT", role, x: C[1], y: R[1], tone });

export const TRAINING_STAGES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-training-stages",
  tag: "12장 단계",
  question: "코딩 모델은 단계마다 무엇을 배울까?",
  scenes: ([
    {
      label: "코딩 요청",
      title: "코딩 요청 하나가 단계를 거치며 모델의 어느 부분을 바꾸는지 본다",
      subtitle: "장의 흐름: 단계를 나누고, 응답을 보여 주며 가르치는 길을 본다",
      diagram: { nodes: [REQ("한 건의 요청"), STAGES("muted"), SFT("muted")], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**코딩 요청**이 학습 단계를 지나 SFT로 이어진다",
      narration: "3부까지 만든 모델은 다음 토큰 확률을 낸다. 이 장은 같은 코딩 능력이 말뭉치, 시연 응답, 실행 환경 중 어느 단계에서 생기는지 나누고, 그다음 시연 응답으로 가르치는 SFT를 따라간다.",
      mentions: ["코딩 요청", "학습 단계", "SFT"],
    },
    {
      label: "학습 단계",
      title: "같은 코딩 능력도 말뭉치, 선호, 실행 환경이 바꾸는 자리가 다르다",
      subtitle: "12.1절 · 사전학습에서 실행 환경까지 네 단계",
      diagram: {
        nodes: [REQ("말뭉치로 시작"), STAGES("accent", "code 10% → 40%"), SFT("muted")],
        edges: [{ from: "req", to: "stages" }],
        pulses: [{ from: "req", to: "stages", kind: "request" }],
        zoom: ZOOM,
        highlight: ["stages"],
      },
      takeaway: "**학습 단계**는 누가 무엇을 바꾸는지로 나눈다",
      narration: "코딩 요청 하나를 네 단계로 따라간다. 사전학습은 다음 토큰 예측으로 가중치를 바꾸고, 이어 학습은 같은 목표를 두고 code 비중을 올린 말뭉치(code 10% → 40%)를 더 본다. 사후 학습은 좋은 답과 선호로 행동을 조정하고, 실행 환경은 학습된 모델에 shell을 연결할 뿐 가중치를 바꾸지 않는다. 이 지도에서 시연 응답으로 가르치는 칸이 SFT다.",
      mentions: ["학습 단계", "코딩 요청", "code 10% → 40%"],
    },
    {
      label: "SFT",
      title: "프롬프트는 읽되 응답 토큰만 정답으로 채점한다",
      subtitle: "12.2절 · 시연 응답을 응답 토큰 학습으로 바꾸기",
      diagram: {
        nodes: [REQ("프롬프트+응답"), STAGES("muted", "code 10% → 40%"), SFT("accent", "응답 토큰만 mask 1")],
        edges: [{ from: "req", to: "stages" }, { from: "stages", to: "sft" }],
        pulses: [{ from: "stages", to: "sft", kind: "request" }],
        zoom: ZOOM,
        highlight: ["sft"],
      },
      takeaway: "**SFT**는 응답 토큰의 확률만 높인다",
      narration: "사후 학습의 첫 방법이 시연 응답이다. 프롬프트와 원하는 응답을 이어 붙인(프롬프트+응답) 열에서 프롬프트 토큰은 읽기만 하고 mask 0으로 두며, 응답 토큰만 mask 1로 채점해 확률을 높인다. 다음 글에서는 정답 응답 하나가 아니라 같은 프롬프트의 두 응답 사이의 선호를 학습 신호로 바꾼다.",
      mentions: ["SFT", "프롬프트+응답", "응답 토큰만 mask 1"],
      textOnly: ["mask 0"],
    },
  ] satisfies ShortScene[]).map(withBranches("training-stages")),
};
