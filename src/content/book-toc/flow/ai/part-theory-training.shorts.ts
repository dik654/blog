import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 4부 어떻게 학습시키나) 흐름. 권 층 4부 장면(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로가 "1권 이론 › 학습시키기"이다.
 * 본문 대응: 책 목차 원장 4부의 두 장(training-stages → alignment)과 장 요약. 12장은 llm-training-stages·supervised-fine-tuning 글의 첫 부분을 읽었고,
 * 13장(alignment)은 글을 읽지 않고 장 제목·요약과 글 제목(RLHF, DPO)에서만 근거를 얻었다. 그래서 13장 칸의 말은 그 범위 안에서 짧게 쓴다.
 * 무대 틀: 주인공 ‘코딩 요청’은 첫 칸(C0·R0)의 분홍 원 점이고, 장 상자는 같은 굽는 길(C1·R0, C1·R1)에 같은 모양·색으로 놓는다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기"], origin: { x: 66, y: 173 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "코딩 요청", role, x: C[0], y: R[0], tone });
const K1 = (tone: ShortNode["tone"] = "muted", role = "단계마다 바뀌는 것"): ShortNode => ({ id: "c1", label: "학습 단계", role, x: C[1], y: R[0], tone });
const K2 = (tone: ShortNode["tone"] = "muted", role = "선호를 학습 신호로"): ShortNode => ({ id: "c2", label: "정렬", role, x: C[1], y: R[1], tone });

export const THEORY_TRAINING_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-theory-training",
  tag: "4부 학습",
  question: "코딩 모델은 두 장에서 무엇을 배울까?",
  scenes: [
    {
      label: "코딩 요청",
      title: "코딩 요청에 잘 답하려면 모델은 무엇을 배워야 할까?",
      subtitle: "부의 흐름: 학습 단계를 나누고, 사람의 선호를 학습 신호로 바꾼다",
      diagram: { nodes: [REQ("한 건의 요청"), K1(), K2()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**코딩 요청**을 예로 학습 단계마다 쓰는 자료를 비교한다",
      narration: "코딩 요청에 답할 모델을 가르칠 때는 학습 단계에 따라 다음 토큰을 예측할 말뭉치와 시범 답안이 필요하다. 정렬 단계에서는 두 답을 비교한 사람의 선택도 활용할 수 있다.",
      mentions: ["코딩 요청", "학습 단계", "정렬"],
    },
    {
      label: "12장",
      title: "사전학습부터 미세조정까지 단계가 나뉘는 이유를 본다",
      subtitle: "12장 · 학습 단계와 시범 답안으로 하는 미세조정",
      diagram: {
        nodes: [REQ("말뭉치로 시작"), K1("accent"), K2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**학습 단계**는 무엇을 바꾸는지로 나뉜다",
      narration: "코딩 요청에 답할 능력이 말뭉치, 시연 응답, 실행 환경 중 어디에서 생기는지 학습 단계별로 구분한다. 시연 응답으로 미세조정하는 SFT 예시에서는 질문을 읽되 답의 토큰만 채점한다.",
      mentions: ["학습 단계", "코딩 요청"],
    },
    {
      label: "13장",
      title: "사람의 비교와 평가를 보상이나 손실로 바꿔 모델을 고친다",
      subtitle: "13장 · 두 답에 대한 선호를 쓰는 RLHF와 DPO",
      diagram: {
        nodes: [REQ("A를 B보다 선호"), K1(), K2("accent")],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**정렬**은 선호를 학습 신호로 바꾼다",
      narration: "같은 코딩 요청에 답이 두 개 있고 사람이 A를 B보다 낫다고 골랐다고 하자. 정렬 방법 중 RLHF는 이 선택을 보상 모델에 가르치고, DPO는 선택한 답과 다른 답의 확률을 기준 모델과 비교해 학습한다.",
      mentions: ["정렬", "코딩 요청"],
    },
  ],
};
