/**
 * ai/agent-runtime-selection의 절 머리 흐름 그림. overview와 versioning 절에 둔다(비교·실험 절은 기존 그림이 절 머리에 있다).
 * 구체물은 A-104 환불 요청 하나다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/* overview 절 */
export const RT_OVERVIEW: ShortExplainerSpec = {
  id: "rt-overview",
  tag: "선택 질문",
  question: "누가 상태를 소유할까?",
  scenes: [
    {
      label: "조건",
      title: "환불 하나가 승인과 장애를 지나야 한다",
      subtitle: "A-104 환불",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "A-104 환불", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "상태 소유", role: "누가 맡나", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**요청 하나**의 **상태 소유**부터 정한다",
      narration: "A-104를 환불해 달라는 요청 하나는 승인을 기다리고 장애 뒤에도 이어져야 한다. 그래서 상태 소유가 누구에게 있는지가 선택의 첫 물음이다.",
      mentions: ["요청 하나", "상태 소유"],
    },
    {
      label: "후보",
      title: "직접 구현과 네 후보를 같은 조건에 놓는다",
      subtitle: "이름보다 책임",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "같은 조건", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "직접 구현", role: "기준선", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "네 후보", role: "책임 비교", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**직접 구현**과 **네 후보**의 책임을 견준다",
      narration: "직접 구현을 기준선으로 두고 네 후보가 어떤 실행 책임을 가져가고 무엇을 애플리케이션에 남기는지 견준다. 기능 이름의 check mark만으로는 모른다.",
      mentions: ["직접 구현", "네 후보"],
    },
    {
      label: "판단",
      title: "같은 장애를 넣어 복구를 비교한다",
      subtitle: "측정 전에는 미측정",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "장애 주입", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "직접 구현", role: "기준선", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "네 후보", role: "복구·이관", x: C[1], y: R[1], tone: "accent" }, { id: "d", label: "버전 묶음", role: "함께 고정", x: C[0], y: R[1], tone: "store" }],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**버전 묶음**까지 정해야 선택이 끝난다",
      narration: "같은 장애를 넣어 복구 결과와 이관 비용을 비교한 뒤, 버전 묶음을 함께 고정한다. 직접 구현과 네 후보의 수치는 아직 측정하지 않았다.",
      mentions: ["직접 구현", "네 후보", "버전 묶음"],
    },
  ],
};

/* versioning 절 */
export const RT_VERSION: ShortExplainerSpec = {
  id: "rt-version",
  tag: "버전 고정",
  question: "무엇을 함께 묶을까?",
  scenes: [
    {
      label: "부족",
      title: "package 번호만 고정하면 재현되지 않는다",
      subtitle: "오래 도는 실행",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "재개 대기", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "package", role: "번호만 고정", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**package**만 고정하면 오래 도는 실행을 재현 못 한다",
      narration: "오래 실행되는 요청 하나는 package 번호만 고정해서는 다시 만들 수 없다. 같은 저장 상태를 읽을 다른 것들이 바뀔 수 있다.",
      mentions: ["요청 하나", "package"],
    },
    {
      label: "묶기",
      title: "model·prompt·schema까지 한 release다",
      subtitle: "함께 고정",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "재개 대기", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "package", role: "하나의 요소", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "release 묶음", role: "prompt·schema", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**release 묶음**은 한 단위로 고정한다",
      narration: "release 묶음에는 package와 model, prompt, tool schema, checkpoint schema, serializer, migration, retry policy를 함께 기록한다.",
      mentions: ["package", "release 묶음"],
    },
    {
      label: "되돌리기",
      title: "어긋나면 함께 rollback한다",
      subtitle: "검증 뒤 승인",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "옛 저장 상태", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "검증", role: "replay·canary", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "release 묶음", role: "함께 되돌림", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**검증**에 걸리면 **release 묶음**을 함께 되돌린다",
      narration: "golden trace replay와 장애 주입, canary로 검증하고 중복 side effect 0, state migration 성공 같은 조건을 어기면 release 묶음을 함께 되돌린다.",
      mentions: ["검증", "release 묶음"],
    },
  ],
};
