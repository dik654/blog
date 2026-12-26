import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(2권 3부 클러스터를 짓는다) 흐름. 권 층 3부 장면(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로가 "2권 추론 › 클러스터"이다.
 * 본문 대응: 책 목차 원장 3부의 네 장(before-delivery → requirements-to-bom → scheduler-storage-node → facility-and-acceptance)과 장 요약.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)이고, 장 상자는 1·2부 그림과 같은 굽는 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓는다.
 * 네 장 칸의 가운데(40장 222·25, 41장 222·99, 42장 66·99, 43장 66·173)가 각 장 그림의 zoom.origin이다.
 */
const ZOOM = { path: ["2권 추론", "클러스터"], origin: { x: 66, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const K1 = (tone: ShortNode["tone"] = "muted", role = "건물 조건"): ShortNode => ({ id: "c1", label: "들이기 전", role, x: C[1], y: R[0], tone });
const K2 = (tone: ShortNode["tone"] = "muted", role = "일에서 장비로"): ShortNode => ({ id: "c2", label: "장비 목록", role, x: C[1], y: R[1], tone });
const K3 = (tone: ShortNode["tone"] = "muted", role = "일·데이터 배분"): ShortNode => ({ id: "c3", label: "고르기", role, x: C[0], y: R[1], tone });
const K4 = (tone: ShortNode["tone"] = "muted", role = "올리고 시험"): ShortNode => ({ id: "c4", label: "시설·검수", role, x: C[0], y: R[2], tone });

export const INFERENCE_BUILD_CLUSTER_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-part",
  tag: "3부 클러스터",
  question: "받을 곳은 어떻게 짓나?",
  scenes: [
    {
      label: "도착",
      title: "요청을 받을 클러스터가 아직 없다",
      subtitle: "부의 흐름: 확인하고 짓는다",
      diagram: { nodes: [REQ("받을 곳이 필요"), K1(), K2(), K3(), K4()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**를 받을 **클러스터**를 네 장에 걸쳐 짓는다",
      narration: "요청 하나를 여러 GPU로 처리하려면 그 GPU를 담을 클러스터가 있어야 한다. 3부는 들이기 전 확인, 장비 목록, 고르기, 시설·검수 순서로 그 자리를 만든다.",
      mentions: ["요청 하나", "클러스터", "들이기 전", "장비 목록", "고르기", "시설·검수"],
    },
    {
      label: "40장",
      title: "장비가 오기 전에 바닥·전력·냉각을 확인한다",
      subtitle: "다음 층에서 확대: 40장의 본문 글 두 편",
      diagram: {
        nodes: [REQ("놓을 자리 확인"), K1("accent"), K2(), K3(), K4()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**들이기 전**에 바꾸기 어려운 건물 조건부터 닫는다",
      narration: "서버는 바꾸기 쉽지만 바닥 허용치와 회로, 냉각 방식은 그렇지 않다. 들이기 전 장은 요청 하나를 처리할 장비가 놓일 자리의 조건부터 확인한다.",
      mentions: ["들이기 전", "요청 하나"],
    },
    {
      label: "41장",
      title: "돌릴 일에서 거꾸로 장비와 버전을 정한다",
      subtitle: "다음 층에서 확대: 41장의 본문 글 두 편",
      diagram: {
        nodes: [REQ("돌릴 일이 됨"), K1(), K2("accent", "장비와 버전"), K3(), K4()],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**장비 목록**은 서버 수에서 끝나지 않고 버전까지 맞춘다",
      narration: "건물 조건을 안 다음에는 요청 하나가 속한 일을 숫자로 적고, 거기서 장비 목록을 만든다. 장비가 같아도 소프트웨어 조합이 다르면 한 작업이 멈출 수 있어 버전까지 정한다.",
      mentions: ["장비 목록", "요청 하나", "버전"],
    },
    {
      label: "42장",
      title: "일을 나눠 주는 방식과 데이터 경로를 고른다",
      subtitle: "다음 층에서 확대: 42장의 본문 글 두 편",
      diagram: {
        nodes: [REQ("GPU를 배정받음"), K1(), K2(), K3("accent"), K4()],
        edges: [{ from: "c2", to: "c3" }],
        pulses: [{ from: "c2", to: "c3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c3"],
      },
      takeaway: "**고르기**는 어느 GPU에서 무엇을 읽으며 돌지 정한다",
      narration: "장비 수가 정해지면 누가 어느 GPU를 쓸지와 데이터를 어디서 읽을지를 정해야 한다. 고르기 장은 스케줄러와 스토리지, 노드 구성을 다룬다. 요청 하나를 처리할 프로세스도 여기서 자리를 얻는다.",
      mentions: ["고르기", "요청 하나", "GPU"],
    },
    {
      label: "43장",
      title: "랙에 올리고 시험한 뒤에야 넘겨받는다",
      subtitle: "다음 층에서 확대: 43장의 본문 글 두 편",
      diagram: {
        nodes: [REQ("받을 준비 확인"), K1(), K2(), K3(), K4("accent")],
        edges: [{ from: "c3", to: "c4" }],
        pulses: [{ from: "c3", to: "c4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c4"],
      },
      takeaway: "**시설·검수**를 통과해야 요청을 받는 클러스터가 된다",
      narration: "고른 장비를 랙에 올릴 때는 전력과 냉각을 다시 맞춘다. 시설·검수 장은 인수하기 전에 무엇을 시험할지 정하며, 이를 통과해야 요청 하나를 받을 준비가 끝난다.",
      mentions: ["시설·검수", "요청 하나"],
    },
  ],
};
