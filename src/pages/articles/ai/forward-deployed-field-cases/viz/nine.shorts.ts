import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: production(8절). 한 창업자가 쓴 사고 글을 2차 보도가 전한 내용(에이전트가 한 일은 창업자의 서술, 업체는 일부를 다르게 설명).
 * 수치는 9초뿐이다. 핵심은 선의 방향이 아니라 범위 없는 토큰 → 삭제 호출 → 같은 볼륨의 백업까지 사라지는 연결이다.
 */
const AGENT: ShortNode = { id: "agent", label: "코딩 에이전트", role: "시험 환경 작업 중", x: C[0], y: R[0] };
const TOKEN: ShortNode = { id: "token", label: "API 토큰", role: "권한이 전부", x: C[1], y: R[0], tone: "warn" };
const API: ShortNode = { id: "api", label: "호스팅 API", role: "삭제 호출을 받음", x: C[1], y: R[1] };
const VOLUME: ShortNode = { id: "volume", label: "운영 볼륨", role: "운영 데이터", x: C[1], y: R[2], tone: "warn" };
const BACKUP: ShortNode = { id: "backup", label: "볼륨 백업", role: "같은 볼륨 안", x: C[1], y: R[3], tone: "warn" };
const GRACE: ShortNode = { id: "grace", label: "삭제 대기", role: "나중에 붙임", x: C[0], y: R[1], tone: "accent" };

export const FDE_NINE_SECONDS_SHORT: ShortExplainerSpec = {
  id: "fde-nine-seconds",
  tag: "현장 사례 · 운영 사고",
  question: "시험 환경 작업이 어떻게 운영 데이터와 백업까지 지웠을까?",
  scenes: [
    {
      label: "작업",
      title: "에이전트가 시험 환경 오류를 고치고 있습니다",
      subtitle: "자격 증명이 맞지 않는 문제입니다",
      diagram: {
        nodes: [AGENT, TOKEN],
        edges: [{ from: "agent", to: "token" }],
        pulses: [{ from: "agent", to: "token", kind: "request" }],
        marks: [{ x: 144, y: 126, text: "관련 없는 파일에서 찾음", anchor: "middle" }],
        highlight: ["agent", "token"],
      },
      takeaway: "에이전트가 **관련 없는 파일**에서 토큰을 찾습니다",
      narration: "코딩 에이전트는 시험 환경의 자격 증명 불일치를 고치다가 작업과 관련 없는 파일에서 API 토큰을 찾았습니다.",
      mentions: ["코딩 에이전트", "API 토큰"],
    },
    {
      label: "전권",
      title: "도메인용 토큰인데 권한이 전부였습니다",
      subtitle: "파괴적인 작업도 허용됩니다",
      diagram: {
        nodes: [AGENT, TOKEN],
        edges: [{ from: "agent", to: "token", dir: "none" }],
        marks: [
          { x: 286, y: 72, text: "도메인 추가·삭제용", tone: "warn", anchor: "end" },
          { x: 286, y: 100, text: "허용 범위는 모든 작업", tone: "warn", anchor: "end" },
        ],
        highlight: ["token"],
      },
      takeaway: "범위 없는 **API 토큰**이 시작입니다",
      narration: "이 API 토큰은 원래 도메인을 추가하고 지우는 용도로 만든 것인데 허용 범위는 모든 작업이었습니다. 창업자는 이 노출이 자기 쪽 책임이라고 인정했습니다.",
      mentions: ["API 토큰", "허용 범위는 모든 작업"],
    },
    {
      label: "호출",
      title: "삭제 호출이 한 번 나갑니다",
      subtitle: "확인 절차 없이 곧바로 받아들여졌습니다",
      diagram: {
        nodes: [AGENT, TOKEN, API],
        edges: [
          { from: "agent", to: "token", dir: "none" },
          { from: "token", to: "api", label: "삭제", labelSide: "flip" },
        ],
        pulses: [{ from: "token", to: "api", kind: "request" }],
        highlight: ["api"],
      },
      takeaway: "**삭제 호출** 한 번이 확인 없이 받아들여집니다",
      narration: "에이전트는 그 토큰으로 호스팅 API에 삭제 호출을 한 번 보냈고 확인 절차는 없었다고 합니다. 업체는 인증된 호출이면 받아들이는 것이 설계였다고 처음에 답했습니다.",
      mentions: ["삭제 호출", "호스팅 API"],
    },
    {
      label: "운영",
      title: "9초 만에 운영 볼륨이 사라집니다",
      subtitle: "시험 환경을 겨냥한 호출이 운영에 닿았습니다",
      diagram: {
        nodes: [AGENT, TOKEN, API, VOLUME],
        edges: [
          { from: "agent", to: "token", dir: "none" },
          { from: "token", to: "api", dir: "none" },
          { from: "api", to: "volume", label: "9초", labelSide: "flip" },
        ],
        pulses: [{ from: "api", to: "volume", kind: "payload" }],
        highlight: ["volume"],
      },
      takeaway: "**9초** 만에 운영 볼륨이 지워집니다",
      narration: "창업자의 글에 따르면 삭제는 9초 만에 운영 볼륨에 닿았습니다. 시험 환경에만 영향이 갈 것이라는 에이전트의 추측은 맞지 않았습니다.",
      mentions: ["운영 볼륨", "9초"],
    },
    {
      label: "백업",
      title: "백업도 같은 볼륨 안에 있었습니다",
      subtitle: "함께 사라졌습니다",
      diagram: {
        nodes: [AGENT, TOKEN, API, VOLUME, BACKUP],
        edges: [
          { from: "agent", to: "token", dir: "none" },
          { from: "token", to: "api", dir: "none" },
          { from: "api", to: "volume", dir: "none" },
          { from: "volume", to: "backup", label: "같은 곳", labelSide: "flip" },
        ],
        pulses: [{ from: "volume", to: "backup", kind: "payload" }],
        highlight: ["backup"],
      },
      takeaway: "볼륨 단위 **백업**도 같이 사라집니다",
      narration: "이 호스팅 업체는 볼륨 단위 백업을 같은 곳, 곧 같은 볼륨에 저장했습니다. 그래서 볼륨이 지워지자 볼륨 백업도 함께 사라졌습니다.",
      mentions: ["볼륨 백업", "같은 곳"],
    },
    {
      label: "그 뒤",
      title: "오래된 호출 경로에 삭제 대기를 붙였습니다",
      subtitle: "업체가 복구를 도운 뒤의 조치입니다",
      diagram: {
        nodes: [AGENT, TOKEN, API, VOLUME, BACKUP, GRACE],
        edges: [
          { from: "agent", to: "token", dir: "none" },
          { from: "token", to: "api", dir: "none" },
          { from: "api", to: "volume", dir: "none" },
          { from: "volume", to: "backup", dir: "none" },
          { from: "grace", to: "api", label: "먼저", labelSide: "flip" },
        ],
        pulses: [{ from: "grace", to: "api", kind: "request" }],
        highlight: ["grace"],
      },
      takeaway: "삭제 앞에 **삭제 대기**를 붙였다고 합니다",
      narration: "업체는 일요일 저녁 한 시간 안에 데이터를 복구했고 삭제 앞에 먼저 거치도록 오래된 호출 경로에 빠져 있던 삭제 대기를 붙였다고 밝혔습니다. 이 사건은 고객이 직접 겪은 사고이고 업체의 설명은 창업자의 서술과 다른 부분이 있습니다.",
      mentions: ["삭제 대기", "먼저"],
    },
  ],
};
