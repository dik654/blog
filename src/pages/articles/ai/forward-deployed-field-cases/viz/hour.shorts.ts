import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: first-hour(1절). 은행 인수 시험에서 첫 파이프라인을 돌린 지 한 시간 만에 문의가 쏟아진 장면(제품 담당자의 회고).
 * 수치는 없다(원문에 한 시간이라는 말만 있다). 화살표 방향이 핵심: 원천 → (앞단 검증) → 파이프라인, 검증 → 보고서 → 제품.
 */
const BANK: ShortNode = { id: "bank", label: "은행 데이터", role: "처음 보는 실데이터", x: C[0], y: R[0] };
const PIPE: ShortNode = { id: "pipe", label: "수집 파이프", role: "시범 자료로 만듦", x: C[0], y: R[2] };
const GAP: ShortNode = { id: "gap", label: "빠진 칸", role: "누락·형식 다름", x: C[1], y: R[2], tone: "warn" };
const ASK: ShortNode = { id: "ask", label: "문의 폭주", role: "메일·티켓", x: C[1], y: R[3], tone: "warn" };
const CHECK: ShortNode = { id: "check", label: "앞단 검증", role: "버릴 용도", x: C[0], y: R[1], tone: "accent" };
const REPORT: ShortNode = { id: "report", label: "빈 칸 보고서", role: "어느 칸이 비었나", x: C[1], y: R[1] };
const ROADMAP: ShortNode = { id: "road", label: "제품 로드맵", role: "다음 계약 전에", x: C[1], y: R[0], tone: "store" };

export const FDE_FIRST_HOUR_SHORT: ShortExplainerSpec = {
  id: "fde-first-real-data-hour",
  tag: "현장 사례 · 첫 실데이터",
  question: "실제 데이터가 처음 들어온 날 무슨 일이 생길까?",
  scenes: [
    {
      label: "첫 연결",
      title: "고객 시험 환경에 처음 실데이터가 들어옵니다",
      subtitle: "계약 전에는 볼 수 없던 자료입니다",
      diagram: {
        nodes: [BANK, PIPE],
        edges: [{ from: "bank", to: "pipe", label: "입력" }],
        pulses: [{ from: "bank", to: "pipe", kind: "payload" }],
        highlight: ["bank", "pipe"],
      },
      takeaway: "**실데이터**가 파이프라인에 처음 닿습니다",
      narration: "계약을 맺기 전에는 은행이 실제 운영 데이터를 내주지 않습니다. 그래서 시험 환경에서 은행 데이터를 수집 파이프로 처음 흘려 보냅니다.",
      mentions: ["은행 데이터", "수집 파이프"],
    },
    {
      label: "빠진 칸",
      title: "칸이 비어 있거나 형식이 달랐습니다",
      subtitle: "시범 자료로 만든 파이프라인이 처음 보는 모양입니다",
      diagram: {
        nodes: [BANK, PIPE, GAP],
        edges: [
          { from: "bank", to: "pipe", dir: "none" },
          { from: "pipe", to: "gap", label: "걸림" },
        ],
        pulses: [{ from: "pipe", to: "gap", kind: "payload" }],
        highlight: ["gap"],
      },
      takeaway: "자료 상당수가 **빠졌거나 형식이 달랐습니다**",
      narration: "시범 자료는 합성한 것이라 실제 은행 자료의 빈 칸이나 다른 형식을 겪어 본 적이 없습니다. 수집 파이프는 첫 실행에서 빠진 칸에 걸렸습니다.",
      mentions: ["수집 파이프", "빠진 칸"],
    },
    {
      label: "문의",
      title: "한 시간 안에 문의가 쏟아졌습니다",
      subtitle: "메신저·메일·이슈 티켓이 사방에서 옵니다",
      diagram: {
        nodes: [BANK, PIPE, GAP, ASK],
        edges: [
          { from: "bank", to: "pipe", dir: "none" },
          { from: "pipe", to: "gap", dir: "none" },
          { from: "gap", to: "ask", label: "한 시간", labelSide: "flip" },
        ],
        pulses: [{ from: "gap", to: "ask", kind: "request" }],
        highlight: ["ask"],
      },
      takeaway: "**한 시간** 만에 문의 폭주가 시작됩니다",
      narration: "파이프가 걸린 것을 본 사람마다 메일과 이슈를 보냈습니다. 제품 담당자는 곧 있을 격한 회의를 예상하고 몸을 사렸다고 적습니다.",
      mentions: ["문의 폭주", "한 시간"],
    },
    {
      label: "앞단",
      title: "현장 엔지니어가 앞단에 검증을 세웠습니다",
      subtitle: "정식 기능이 나오기 전까지 쓸 버릴 용도입니다",
      diagram: {
        nodes: [BANK, CHECK, PIPE, GAP, ASK],
        edges: [
          { from: "bank", to: "check", label: "먼저" },
          { from: "check", to: "pipe", dir: "none" },
          { from: "pipe", to: "gap", dir: "none", dashed: true },
          { from: "gap", to: "ask", dir: "none", dashed: true },
        ],
        pulses: [{ from: "bank", to: "check", kind: "payload" }],
        highlight: ["check"],
      },
      takeaway: "정식 기능을 기다리지 않고 **앞단 검증**부터 세웁니다",
      narration: "수집 파이프 앞에 검증을 따로 둬서 시험이 멈추지 않게 했습니다. 정식 검증 계층이 들어오기 전까지 쓰는 임시 장치입니다.",
      mentions: ["앞단 검증", "수집 파이프"],
    },
    {
      label: "보고서",
      title: "오류 로그를 고객이 읽는 보고서로 바꿨습니다",
      subtitle: "어느 칸이 비었고 어느 칸이 틀렸는지만 보입니다",
      diagram: {
        nodes: [BANK, CHECK, PIPE, GAP, ASK, REPORT],
        edges: [
          { from: "bank", to: "check", dir: "none" },
          { from: "check", to: "pipe", dir: "none" },
          { from: "pipe", to: "gap", dir: "none", dashed: true },
          { from: "gap", to: "ask", dir: "none", dashed: true },
          { from: "check", to: "report" },
        ],
        pulses: [{ from: "check", to: "report", kind: "payload" }],
        highlight: ["report"],
      },
      takeaway: "고객이 손댈 수 있는 **빈 칸 보고서**가 나옵니다",
      narration: "로그 더미를 읽게 두는 대신 앞단 검증이 찾은 불일치를 어느 칸이 비었는지 보여 주는 보고서로 바꿨습니다. 고객이 직접 고칠 수 있는 형태입니다.",
      mentions: ["빈 칸 보고서", "앞단 검증"],
    },
    {
      label: "제품으로",
      title: "이건 한 고객의 일이 아니라고 올렸습니다",
      subtitle: "그 한 줄 덕에 정식 검증이 로드맵에 올랐습니다",
      diagram: {
        nodes: [BANK, CHECK, PIPE, GAP, ASK, REPORT, ROADMAP],
        edges: [
          { from: "bank", to: "check", dir: "none" },
          { from: "check", to: "pipe", dir: "none" },
          { from: "pipe", to: "gap", dir: "none", dashed: true },
          { from: "gap", to: "ask", dir: "none", dashed: true },
          { from: "check", to: "report", dir: "none" },
          { from: "report", to: "road", label: "한 문단", labelSide: "flip" },
        ],
        pulses: [{ from: "report", to: "road", kind: "payload" }],
        highlight: ["road"],
      },
      takeaway: "현장의 한 줄이 **제품 로드맵**을 앞당깁니다",
      narration: "현장 엔지니어는 대부분의 기업 고객이 같은 빈 칸을 겪을 거라고 제품 담당자에게 알렸습니다. 이 한 문단 때문에 정식 검증이 다음 큰 계약보다 먼저 로드맵에 올랐습니다.",
      mentions: ["제품 로드맵", "한 문단"],
    },
  ],
};
