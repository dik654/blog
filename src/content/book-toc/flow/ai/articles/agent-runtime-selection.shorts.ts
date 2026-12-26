// 장면 1 overview, 장면 2 comparison, 장면 3 experiment, 장면 4 versioning
/**
 * 글 머리 큰 그림: ai/agent-runtime-selection(3권 곁가지). 장 흐름(chapter:long-running)의 '실행 기록' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 숫자는 모두 글에 있는 값이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-rt-select",
  tag: "Runtime 선택",
  question: "어떤 실행기를 고를까?",
  scenes: [
    {
      label: "갈라짐",
      title: "실행 기록을 누가 소유할지 고른다",
      subtitle: "14장 실행 기록 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "A-104 환불", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "실행 기록", role: "14장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "c", label: "상태 소유", role: "누가 맡나", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**상태 소유**가 선택의 기준이다",
      narration: "14장 실행 기록 칸에서 갈라지는 글이다. A-104 환불 요청 하나를 안전하게 재개할 상태 소유를 누가 맡을지 묻는다.",
      mentions: ["요청 하나", "실행 기록", "상태 소유"],
    },
    {
      label: "비교",
      title: "직접 구현과 네 후보의 책임을 견준다",
      subtitle: "기능 이름이 아니라 의미",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "같은 환불", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "직접 구현", role: "기준선", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "네 후보", role: "실행 책임", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**직접 구현**과 **네 후보**를 책임으로 견준다",
      narration: "직접 구현을 기준선으로 두고 LangGraph, LlamaIndex, AutoGen, CrewAI 네 후보가 가져가는 실행 책임과 남기는 것을 견준다.",
      mentions: ["직접 구현", "네 후보"],
    },
    {
      label: "실험",
      title: "API 성공 직후 멈추고 다시 켠다",
      subtitle: "측정 전에는 미측정",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "장애 주입", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "프로세스 중단", role: "API 직후", x: C[1], y: R[0], tone: "warn" }, { id: "c", label: "환불 횟수", role: "1회여야 통과", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b", "c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**환불 횟수**가 1회인지 본다",
      narration: "API 성공 직후 프로세스 중단을 넣고 재개해 환불 횟수가 1회인지 본다. 후보별 수치는 아직 [M] 미측정이다.",
      mentions: ["프로세스 중단", "환불 횟수"],
    },
    {
      label: "고정",
      title: "버전과 저장 상태를 한 묶음으로",
      subtitle: "함께 올리고 함께 되돌림",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "옛 저장 상태", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "release 묶음", role: "함께 고정", x: C[1], y: R[0], tone: "store" }, { id: "c", label: "rollback", role: "함께 되돌림", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**release 묶음**이 있어야 **rollback**한다",
      narration: "model, prompt, tool schema, checkpoint schema, serializer를 release 묶음으로 고정하고 조건을 어기면 함께 rollback한다.",
      mentions: ["release 묶음", "rollback"],
    },
  ],
};
