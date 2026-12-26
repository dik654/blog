import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #unverified 절 머리 — 무엇이 추론이고 어떻게 직접 재는가. 측정값은 없다(본문에도 없다). */

const GUESS: ShortNode = { id: "guess", label: "흡수 시간", role: "크기 순서뿐", x: C[0], y: R[0], tone: "muted" };
const AUTH: ShortNode = { id: "auth", label: "권위 저장소", role: "설계 추론", x: C[0], y: R[1], tone: "muted" };
const SHED: ShortNode = { id: "shed", label: "포화 처리", role: "설계 추론", x: C[0], y: R[2], tone: "muted" };
const KILL: ShortNode = { id: "kill", label: "복제본", role: "하나씩 죽인다", x: C[1], y: R[0], tone: "warn" };
const OK: ShortNode = { id: "ok", label: "정상 응답", role: "다시 받기까지", x: C[1], y: R[1] };
const LOG: ShortNode = { id: "log", label: "계층별 기록", role: "시간을 적는다", x: C[1], y: R[2], tone: "store" };

export const MEASURE_SHORT: ShortExplainerSpec = {
  id: "failure-measure",
  tag: "장애 흡수 · 한계",
  question: "이 시간은 재 본 값일까?",
  scenes: [
    {
      label: "추론",
      title: "계층별 흡수 시간은 크기 순서일 뿐이다",
      subtitle: "공개 측정값이 아니다",
      diagram: { nodes: [GUESS, AUTH, SHED], highlight: ["guess"] },
      takeaway: "**흡수 시간**의 밀리초·초·분은 구조에서 끌어냈다",
      narration: "이 글의 흡수 시간은 구조에서 끌어낸 크기 순서이고, 상태별 권위 저장소 구분과 포화 처리 권고도 설계 추론이다.",
      mentions: ["흡수 시간", "권위 저장소", "포화 처리"],
    },
    {
      label: "죽이기",
      title: "직접 재려면 복제본을 하나씩 죽인다",
      subtitle: "장애를 일부러 만든다",
      diagram: { nodes: [GUESS, AUTH, SHED, KILL], edges: [{ from: "guess", to: "kill" }], pulses: [{ from: "guess", to: "kill", kind: "request" }], highlight: ["kill"] },
      takeaway: "**복제본**을 일부러 내려 본다",
      narration: "복제본을 하나씩 죽이고 그때 요청이 어떻게 되는지 지켜본다.",
      mentions: ["복제본"],
    },
    {
      label: "기다리기",
      title: "요청이 다시 정상 응답을 받기까지를 본다",
      subtitle: "죽인 때부터 회복까지",
      diagram: { nodes: [GUESS, AUTH, SHED, KILL, OK], edges: [{ from: "guess", to: "kill" }, { from: "kill", to: "ok" }], pulses: [{ from: "kill", to: "ok", kind: "request" }], highlight: ["ok"] },
      takeaway: "**정상 응답**이 돌아올 때까지의 시간이다",
      narration: "죽인 때부터 요청이 다시 정상 응답을 받기까지 걸린 시간을 잰다.",
      mentions: ["정상 응답"],
    },
    {
      label: "기록",
      title: "그 시간을 계층별로 나눠 적는다",
      subtitle: "추론을 측정으로 바꾼다",
      diagram: { nodes: [GUESS, AUTH, SHED, KILL, OK, LOG], edges: [{ from: "guess", to: "kill" }, { from: "kill", to: "ok" }, { from: "ok", to: "log" }], pulses: [{ from: "ok", to: "log", kind: "payload" }], highlight: ["log"] },
      takeaway: "**계층별 기록**이 쌓여야 측정값이 된다",
      narration: "파드, 게이트웨이, 엣지처럼 흡수한 층마다 시간을 따로 적어 계층별 기록을 만든다.",
      mentions: ["계층별 기록"],
    },
  ],
};
