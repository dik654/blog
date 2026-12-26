/**
 * ai/multi-agent-implementation의 절 머리 흐름 그림. architecture·langgraph 절에 둔다(나머지 절은 기존 그림이 절 머리에 있다).
 * 구체물은 배포 후보 검토 요청 하나다. 숫자는 해당 절 본문의 예시 값이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/* architecture 절 */
export const MA_ARCH: ShortExplainerSpec = {
  id: "ma-arch",
  tag: "분해 계약",
  question: "누가 결과를 합칠까?",
  scenes: [
    {
      label: "계약",
      title: "worker가 받고 낼 것을 먼저 정한다",
      subtitle: "패턴보다 계약",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "배포 후보", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "worker", role: "입력·반환 형식", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**worker**의 입력과 반환을 먼저 정한다",
      narration: "패턴 이름을 고르기 전에 요청 하나를 나눠 맡을 worker가 무엇을 받아 무엇을 반환할지 계약한다.",
      mentions: ["요청 하나", "worker"],
    },
    {
      label: "제출",
      title: "답변 대신 검증 가능한 receipt를 낸다",
      subtitle: "task ID·hash·근거",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "배포 후보", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "worker", role: "범위 하나", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "receipt", role: "artifact·근거", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**receipt**가 있어야 원문을 다시 안 읽는다",
      narration: "worker는 task ID, input snapshot, artifact hash, 근거, 검증 결과를 담은 receipt를 낸다. coordinator는 schema와 충돌·누락만 확인한다.",
      mentions: ["worker", "receipt"],
    },
    {
      label: "합류",
      title: "필수 task와 전체 test를 함께 본다",
      subtitle: "10개 중 9개면 미완료",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "배포 후보", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "worker", role: "범위 하나", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "receipt", role: "필수 10개", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "join 판정", role: "9개면 미완료", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**join 판정**은 누락·충돌·전체 검사를 본다",
      narration: "필수 10개 중 9개만 성공하면 join 판정은 미완료다. receipt가 다 와도 같은 파일 충돌이나 전체 test 실패가 있으면 승인하지 않는다.",
      mentions: ["receipt", "join 판정"],
    },
  ],
};

/* langgraph 절 */
export const MA_LANGGRAPH: ShortExplainerSpec = {
  id: "ma-langgraph",
  tag: "상태 합치기",
  question: "겹쳐 쓰면 어떻게 될까?",
  scenes: [
    {
      label: "부분 반환",
      title: "노드는 바뀐 값만 돌려준다",
      subtitle: "reducer가 합친다",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "배포 후보", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "reducer", role: "값 합치기", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**reducer**가 노드의 새 값을 기존 값과 합친다",
      narration: "병렬 노드는 요청 하나의 상태 가운데 바뀐 값만 반환하고, 상태 항목마다 정한 reducer가 기존 값과 합친다.",
      mentions: ["요청 하나", "reducer"],
    },
    {
      label: "재시도",
      title: "같은 결과가 다시 와도 한 번만",
      subtitle: "작업 ID 키",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "t-02 재시도", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "reducer", role: "ID 집합", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "충돌", role: "다른 값이면", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c", dashed: true }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b", "c"],
      },
      takeaway: "**reducer**는 같은 ID의 다른 값을 **충돌**로 올린다",
      narration: "작업 ID를 키로 쓰는 reducer는 재시도로 같은 결과가 와도 한 번만 반영한다. 식별값이 다르면 조용히 덮지 않고 충돌로 처리한다.",
      mentions: ["reducer", "충돌"],
    },
    {
      label: "중단",
      title: "저장 경계 뒤에서는 노드가 다시 돈다",
      subtitle: "checkpoint는 경계만",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "중단 뒤 재개", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "checkpoint", role: "경계 상태", x: C[1], y: R[0], tone: "store" }, { id: "c", label: "작업 키", role: "한 번만 반영", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**checkpoint**는 노드 중간까지 저장하지 않는다",
      narration: "checkpoint는 경계의 상태만 저장하므로 재개하면 노드가 처음부터 돌 수 있다. DB 행과 outbox 이벤트에 같은 작업 키를 두어 두 번 반영을 막는다.",
      mentions: ["checkpoint", "작업 키"],
    },
  ],
};
