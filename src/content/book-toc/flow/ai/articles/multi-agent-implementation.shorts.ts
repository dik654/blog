// 장면 1 overview, 장면 2 architecture, 장면 3 langgraph, 장면 4 crewai, 장면 5 manufacturing
/**
 * 글 머리 큰 그림: ai/multi-agent-implementation(3권 곁가지). 장 흐름(chapter:delegation)의 '하위 에이전트' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 숫자는 모두 글에 있는 값이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-multi-impl",
  tag: "위임 구현",
  question: "나눈 일을 어떻게 구현할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "배포 후보 검토를 세 worker에게 나눈다",
      subtitle: "11장 하위 에이전트 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "배포 후보 검토", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "하위 에이전트", role: "11장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "c", label: "세 worker", role: "나눠 맡음", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**세 worker**가 **요청 하나**를 나눠 맡는다",
      narration: "11장 하위 에이전트 칸에서 갈라지는 글이다. 배포 후보를 검토하는 요청 하나를 자료 조사·변경 분석·정책 검토의 세 worker에게 나눈다. 기준선은 60분, 10달러, 품질 0.80(가정)이다.",
      mentions: ["요청 하나", "하위 에이전트", "세 worker"],
    },
    {
      label: "합류 계약",
      title: "답변 대신 receipt를 모아 합류를 판정한다",
      subtitle: "10개 중 9개면 미완료",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "배포 후보", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "receipt", role: "hash·근거", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "join 판정", role: "누락·충돌", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b", "c"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**receipt**가 모여야 **join 판정**이 된다",
      narration: "worker는 검증 가능한 receipt를 내고, join 판정은 필수 task 성공, artifact 충돌 없음, 전체 검사 통과를 모두 요구한다.",
      mentions: ["receipt", "join 판정"],
    },
    {
      label: "상태",
      title: "같은 결과가 다시 와도 한 번만 반영한다",
      subtitle: "LangGraph의 reducer",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "재시도 도착", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "reducer", role: "ID로 합침", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "작업 키", role: "중복 반영 차단", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**reducer**와 **작업 키**가 중복을 막는다",
      narration: "작업 ID를 키로 쓰는 reducer는 재시도 결과를 한 번만 반영하고, DB 행과 outbox 이벤트에는 같은 작업 키를 두어 재개 뒤 두 번 반영을 막는다.",
      mentions: ["reducer", "작업 키"],
    },
    {
      label: "역할 나눔",
      title: "판단은 Crew, 순서는 Flow가 맡는다",
      subtitle: "CrewAI의 두 층",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "보고서 종합", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "Flow", role: "순서·승인", x: C[1], y: R[0], tone: "store" }, { id: "c", label: "Crew", role: "의미 판단", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**Flow**가 순서를 잡고 **Crew**는 판단만 한다",
      narration: "자료 비교처럼 의미를 판단하는 노드만 Crew로 부르고, 재시도·시간 초과·사람 승인·보상은 Flow가 맡는다.",
      mentions: ["Flow", "Crew"],
    },
    {
      label: "실행 분리",
      title: "agent의 권고는 설비 명령이 아니다",
      subtitle: "제조 사례",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "설비 분석", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "LLM 권고", role: "보고서", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "PLC 실행", role: "네 조건 통과", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c", dashed: true }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**PLC 실행**은 **LLM 권고**만으로 열리지 않는다",
      narration: "센서 유효, 승인된 규칙, 운영자 승인, 안전 차단이 모두 참일 때만 PLC 실행이 열리고, LLM 권고만으로는 열리지 않는다. 에이전트 계정에는 PLC 쓰기 권한이 없다.",
      mentions: ["LLM 권고", "PLC 실행"],
    },
  ],
};
