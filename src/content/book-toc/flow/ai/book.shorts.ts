import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 책 층(AI 책 전체) 흐름. 요청 하나(속이 빈 분홍 원)가 네 권을 차례로 지나간다.
 * 본문 대응: 책 목차 원장(src/content/book-toc/ai.ts)의 네 권 순서(theory → inference → agents → build)와 권마다의 질문.
 * 무대 틀: 요청 하나는 왼쪽 위(C0·R0), 권 상자는 오른쪽 위에서 시계 방향으로 굽는 길(1권 C1·R0, 2권 C1·R1, 3권 C0·R1, 4권 C0·R2)에 놓는다.
 * 권 층(volume-inference)과 아래 층이 이 틀(요청 하나의 자리, 상자 모양·색)을 이어받는다.
 */
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const V1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v1", label: "1권 이론", role: "토큰 하나 계산", x: C[1], y: R[0], tone });
const V2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v2", label: "2권 추론", role: "GPU에서 계산", x: C[1], y: R[1], tone });
const V3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v3", label: "3권 에이전트", role: "루프로 되돌아옴", x: C[0], y: R[1], tone });
const V4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v4", label: "4권 만들기", role: "모델·데이터 제작", x: C[0], y: R[2], tone });

export const AI_BOOK_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-ai-book",
  tag: "AI 책 전체",
  question: "AI는 질문에 어떻게 답하고, 그 능력을 어떻게 배울까?",
  scenes: [
    {
      label: "출발",
      title: "사용자가 보낸 질문 한 줄에서 시작한다",
      subtitle: "모델의 계산, 서버의 응답, 도구 사용과 모델 학습",
      diagram: { nodes: [REQ("사용자의 질문"), V1(), V2(), V3(), V4()], highlight: ["req"] },
      takeaway: "**요청 하나**로 모델이 답하는 과정을 살펴본다",
      narration: "사용자가 보낸 질문 한 줄을 요청 하나라고 하자. 1권 이론에서 다음 토큰을 어떻게 고르는지 보고, 서버에서 답을 보내는 과정과 도구를 쓰는 과정으로 넘어간다. 4권 만들기에서는 그 답을 낼 모델을 어떻게 가르치는지 살펴본다.",
      mentions: ["요청 하나", "1권 이론", "4권 만들기"],
    },
    {
      label: "1권",
      title: "질문을 토큰 번호로 바꾸고 다음 토큰 하나를 고른다",
      subtitle: "1권 이론 · 계산과 학습을 다루는 여섯 부",
      diagram: {
        nodes: [REQ("토큰 번호로 바뀜"), V1("accent"), V2(), V3(), V4()],
        edges: [{ from: "req", to: "v1" }],
        pulses: [{ from: "req", to: "v1", kind: "request" }],
        highlight: ["v1"],
      },
      takeaway: "**1권 이론**은 요청을 토큰으로 바꿔 다음 토큰을 고른다",
      narration: "1권 이론의 출발점은 문장으로 된 요청 하나다. 모델은 토큰 번호를 받아 다음 토큰마다 점수를 낸다. 그중 하나를 고른 뒤에는 모델이 이런 계산을 어떻게 배웠는지 살펴본다.",
      mentions: ["1권 이론", "요청 하나"],
    },
    {
      label: "2권",
      title: "서버는 질문을 받아 GPU로 계산하고 답을 나눠 보낸다",
      subtitle: "2권 추론 · 서버 한 대에서 운영까지 네 부",
      diagram: {
        nodes: [REQ("질문의 토큰 번호"), V1(), V2("accent"), V3(), V4()],
        edges: [{ from: "req", to: "v2" }],
        pulses: [{ from: "req", to: "v2", kind: "request" }],
        highlight: ["v2"],
      },
      takeaway: "**2권 추론**은 같은 요청을 서버에서 계산해 내보낸다",
      narration: "2권 추론에서는 같은 질문으로 서버의 동작을 본다. 서버는 요청 하나에 담긴 입력 토큰을 읽고 답을 한 토큰씩 이어 쓴다. GPU에서 계산한 결과를 스트림으로 보내는 동안 걸린 시간과 메모리 사용량도 잰다.",
      mentions: ["2권 추론", "요청 하나"],
    },
    {
      label: "3권",
      title: "모델이 도구를 부르면 그 결과를 다음 입력에 붙인다",
      subtitle: "3권 에이전트 · 도구 사용에서 검증까지 다섯 부",
      diagram: {
        nodes: [REQ("도구 결과 붙음"), V1(), V2(), V3("accent"), V4()],
        edges: [{ from: "v2", to: "v3", dir: "both" }],
        pulses: [{ from: "v2", to: "v3", kind: "request" }],
        highlight: ["v3"],
      },
      takeaway: "**3권 에이전트**는 도구 결과를 다음 입력에 붙인다",
      narration: "3권 에이전트에서는 실패한 테스트를 고쳐 달라는 요청을 다룬다. 모델이 도구 호출을 제안하면 프로그램이 실행하고 도구 결과를 다음 입력에 붙인다. 모델은 그 결과를 보고 다음 행동을 고르거나 답을 마친다.",
      mentions: ["3권 에이전트", "도구 결과"],
    },
    {
      label: "4권",
      title: "과제에 맞는 모델을 만들고 새 자료로 검증한다",
      subtitle: "4권 만들기 · 자료 준비부터 직접 구현까지 일곱 부",
      diagram: {
        nodes: [REQ("지나온 요청", "muted"), V1(), V2(), V3(), V4("accent"), { id: "made", label: "만든 모델", role: "과제에 맞게 학습", x: C[1], y: R[2], tone: "store" }],
        edges: [{ from: "v4", to: "made", label: "만듦" }],
        pulses: [{ from: "v4", to: "made", kind: "payload" }],
        highlight: ["v4", "made"],
      },
      takeaway: "**4권 만들기**는 모델을 직접 만들고 데이터로 검증한다",
      narration: "4권 만들기에서는 모델을 어떻게 준비하는지 거슬러 올라간다. 표 한 행에 예측을 붙이고 처음 만든 모델과 새 후보를 같은 조건에서 비교한다. 사진을 분류하거나 문서를 찾을 때는 각 과제에 맞게 모델과 평가 방법을 정한다.",
      mentions: ["4권 만들기", "만든 모델"],
    },
  ],
};
