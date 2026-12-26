/**
 * ai/agent-frameworks의 절 머리 흐름 그림. 기존 그림이 절 전체를 보이지 않는 checkpoint 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 환불 요청 하나(refund-8472)다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/* checkpoint 절 */
export const FW_CHECKPOINT: ShortExplainerSpec = {
  id: "fw-checkpoint",
  tag: "저장 지점",
  question: "멈춘 자리에 뭘 남길까?",
  scenes: [
    {
      label: "멈춤",
      title: "승인 대기에서 멈출 때 무엇을 남기나",
      subtitle: "실행 번호가 기록을 가리킨다",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "refund-8472", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "저장 지점", role: "thread_id로 찾음", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**저장 지점**은 **요청 하나**의 상태 사본이다",
      narration: "승인을 기다리며 멈추는 요청 하나는 thread_id refund-8472로 자기 저장 지점 기록을 찾는다. 저장 지점은 다음 줄 번호만 남기는 것이 아니다.",
      mentions: ["요청 하나", "저장 지점"],
    },
    {
      label: "담을 것",
      title: "값과 다음 node, 승인할 내용이 남는다",
      subtitle: "다른 worker가 복원할 수 있게",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "승인 대기", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "저장 지점", role: "값·다음 node", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "승인 근거", role: "주문·정책", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**저장 지점**에 **승인 근거**와 다음 node가 들어간다",
      narration: "저장 지점에는 request ID와 주문·정책 근거, 승인할 내용, 현재 phase와 다음 node가 복원 가능한 형태로 남는다. 이 묶음이 승인 근거다.",
      mentions: ["저장 지점", "승인 근거"],
    },
    {
      label: "빼는 것",
      title: "열린 연결은 저장하지 않고 다시 넣는다",
      subtitle: "stable ID와 data만 남긴다",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "새 worker", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "저장 지점", role: "stable ID", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "열린 연결", role: "다시 주입", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c", dashed: true }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**열린 연결**은 저장 대신 다시 주입한다",
      narration: "파일 핸들이나 DB 트랜잭션 같은 열린 연결은 다른 worker가 복원하기 어렵다. 저장 지점에는 stable ID와 필요한 data만 두고 연결은 실행 환경에서 다시 주입한다.",
      mentions: ["저장 지점", "열린 연결"],
    },
  ],
};
