// 장면 1 overview, 장면 2 direct-loop, 장면 3 recovery-contract, 장면 4 langchain, 장면 5 graph-state, 장면 6 checkpoint, 장면 7 replay
/**
 * 글 머리 큰 그림: ai/agent-frameworks(3권 곁가지). 장 흐름(chapter:long-running)의 '실행 기록' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 숫자는 모두 글에 있는 값이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-agent-rt",
  tag: "실행 수명",
  question: "멈춘 일을 어떻게 이을까?",
  scenes: [
    {
      label: "갈라짐",
      title: "환불이 중간에 멈춰도 같은 요청을 잇는다",
      subtitle: "14장 실행 기록 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "A-104 환불", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "실행 기록", role: "14장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "c", label: "새 worker", role: "이어서 실행", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**새 worker**가 **요청 하나**를 이어 간다",
      narration: "14장 실행 기록 칸에서 갈라지는 글이다. 주문 A-104 환불 요청 하나가 멈추면 새 worker가 refund-8472의 마지막 저장 지점부터 잇는다.",
      mentions: ["요청 하나", "실행 기록", "새 worker"],
    },
    {
      label: "직접 구현",
      title: "짧은 일은 loop를 직접 써도 충분하다",
      subtitle: "판단·실행·관찰·검증",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "짧은 작업", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "직접 loop", role: "상태 저장", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**직접 loop**로 충분한 일도 있다",
      narration: "요청 한 건 안에서 짧게 끝나고 처음부터 다시 실행해도 안전하면 직접 loop가 이해하고 시험하기 쉽다.",
      mentions: ["직접 loop"],
    },
    {
      label: "복구 계약",
      title: "재개와 중복이 문제가 되면 계약이 생긴다",
      subtitle: "framework를 검토할 때",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "재시작 뒤", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "직접 loop", role: "책임이 쌓임", x: C[1], y: R[0], tone: "warn" }, { id: "c", label: "복구 계약", role: "저장·재개", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b", "c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**복구 계약**이 생기면 runtime을 검토한다",
      narration: "프로세스가 다시 떠도 같은 request를 이어야 하면 durable 저장, interrupt/resume, idempotency를 묶은 복구 계약이 필요하다. 그때 직접 loop를 넘어선다.",
      mentions: ["직접 loop", "복구 계약"],
    },
    {
      label: "계층",
      title: "연결은 LangChain, 상태는 LangGraph",
      subtitle: "같은 stack의 두 책임",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "환불 흐름", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "LangChain", role: "모델·도구 연결", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "LangGraph", role: "상태·재개", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**LangChain**과 **LangGraph**는 책임이 다르다",
      narration: "LangChain은 모델·도구 연결을, LangGraph는 long-running 상태와 재개를 맡는다.",
      mentions: ["LangChain", "LangGraph"],
    },
    {
      label: "상태 전이",
      title: "State를 Node가 바꾸고 Edge가 고른다",
      subtitle: "reducer가 값을 합친다",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "환불 상태", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "Node", role: "조회·판정", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "reducer", role: "갱신을 합침", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**Node**는 갱신만 주고 **reducer**가 합친다",
      narration: "주문 조회나 정책 판정 같은 Node는 update를 반환하고 reducer가 phase는 덮어쓰며 audit_events는 덧붙인다.",
      mentions: ["Node", "reducer"],
    },
    {
      label: "저장",
      title: "승인 대기 상태를 checkpoint에 남긴다",
      subtitle: "다른 worker가 복원",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "승인 대기", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "checkpoint", role: "값·다음 node", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: [], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**checkpoint**가 재개 지점을 남긴다",
      narration: "thread_id refund-8472의 checkpoint에는 주문·정책 근거와 다음 node가 복원 가능하게 남는다.",
      mentions: ["checkpoint"],
    },
    {
      label: "재실행",
      title: "재개는 node를 처음부터 돌릴 수 있다",
      subtitle: "같은 key로 확인",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "재개", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "checkpoint", role: "마지막 지점", x: C[1], y: R[0], tone: "store" }, { id: "c", label: "작업 key", role: "환불은 한 번", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "실행 기록", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**작업 key**가 환불을 한 번으로 묶는다",
      narration: "checkpoint 뒤의 API 호출은 다시 실행될 수 있으니 refund:refund-8472:A-104라는 작업 key로 기존 결과를 먼저 조회한다.",
      mentions: ["checkpoint", "작업 key"],
    },
  ],
};
