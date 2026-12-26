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
  question: "요청 하나는 네 권을 어떤 순서로 지나갈까?",
  scenes: [
    {
      label: "출발",
      title: "질문 한 줄이 요청 하나가 되어 길을 떠난다",
      subtitle: "큰 흐름: 책 전체를 요청 하나로 따라간다",
      diagram: { nodes: [REQ("사용자의 질문"), V1(), V2(), V3(), V4()], highlight: ["req"] },
      takeaway: "**요청 하나**가 네 권을 차례로 지나간다",
      narration: "사용자가 보낸 질문 한 줄을 요청 하나라고 부른다. 이 요청이 1권 이론에서 4권 만들기까지 지나가는 길이 책 전체의 흐름이다.",
      mentions: ["요청 하나", "1권 이론", "4권 만들기"],
    },
    {
      label: "1권",
      title: "1권: 질문 한 줄이 토큰 번호가 되고 다음 토큰 하나가 나온다",
      subtitle: "다음 층에서 확대: 1권의 여섯 부",
      diagram: {
        nodes: [REQ("토큰 번호로 바뀜"), V1("accent"), V2(), V3(), V4()],
        edges: [{ from: "req", to: "v1" }],
        pulses: [{ from: "req", to: "v1", kind: "request" }],
        highlight: ["v1"],
      },
      takeaway: "**1권 이론**은 요청을 토큰으로 바꿔 다음 토큰을 고른다",
      narration: "1권 이론에서 요청 하나는 문장이 토큰 번호로 바뀌고, 모델이 계산해 다음 토큰 하나를 고르는 데까지 간다. 모델이 어떻게 배우고 토큰 하나를 어떻게 계산하는지가 이 권의 질문이다.",
      mentions: ["1권 이론", "요청 하나"],
    },
    {
      label: "2권",
      title: "2권: 서버가 받아 GPU에서 계산하고 응답이 스트림으로 나간다",
      subtitle: "다음 층에서 확대: 2권의 네 부",
      diagram: {
        nodes: [REQ("서버가 받음"), V1(), V2("accent"), V3(), V4()],
        edges: [{ from: "v1", to: "v2", label: "서버로" }],
        pulses: [{ from: "v1", to: "v2", kind: "request" }],
        highlight: ["v2"],
      },
      takeaway: "**2권 추론**은 같은 요청을 서버에서 계산해 내보낸다",
      narration: "2권 추론에서 요청 하나는 서버가 받아 GPU에서 계산하고, 응답이 스트림으로 나가는 길을 지난다. 학습을 마친 모델을 어떻게 돌려서 응답을 내보내느냐가 이 권의 질문이다.",
      mentions: ["2권 추론", "요청 하나"],
    },
    {
      label: "3권",
      title: "3권: 같은 요청이 도구 결과와 함께 되돌아오는 루프가 된다",
      subtitle: "다음 층에서 확대: 3권의 다섯 부",
      diagram: {
        nodes: [REQ("도구 결과 붙음"), V1(), V2(), V3("accent"), V4()],
        edges: [{ from: "v2", to: "v3", dir: "both" }],
        pulses: [{ from: "v2", to: "v3", kind: "request" }],
        highlight: ["v3"],
      },
      takeaway: "**3권 에이전트**에서는 응답이 다시 요청이 되어 돈다",
      narration: "3권 에이전트에서는 모델에 도구와 실행 환경이 붙는다. 도구 결과가 돌아와 같은 요청 하나에 이어 붙으면 한 번의 응답이 아니라 루프가 된다.",
      mentions: ["3권 에이전트", "도구 결과"],
    },
    {
      label: "4권",
      title: "4권: 그 모델을 데이터로 직접 만들고 검증한다",
      subtitle: "다음 층에서 확대: 4권의 일곱 부",
      diagram: {
        nodes: [REQ("지나온 요청", "muted"), V1(), V2(), V3(), V4("accent"), { id: "made", label: "만든 모델", role: "처음 그 모델", x: C[1], y: R[2], tone: "store" }],
        edges: [{ from: "v4", to: "made", label: "만듦" }],
        pulses: [{ from: "v4", to: "made", kind: "payload" }],
        highlight: ["v4", "made"],
      },
      takeaway: "**4권 만들기**는 모델을 직접 만들고 데이터로 검증한다",
      narration: "요청 하나가 지나온 길의 처음에는 모델이 있다. 4권 만들기는 데이터를 읽고 기준선을 세우고 검증을 고정하며 모델을 직접 만드는 권이다. 그림의 만든 모델 상자는 그 결과를 하나로 줄여 그린 것이며, 4권의 부마다 만드는 모델은 서로 다르다.",
      mentions: ["4권 만들기", "만든 모델"],
    },
  ],
};
