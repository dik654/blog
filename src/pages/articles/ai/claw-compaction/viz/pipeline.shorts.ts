/** 본문 대응: #compact-pipeline. trigger에서 synthetic system message까지의 순서다. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const COMPACT_PIPELINE_SHORT: ShortExplainerSpec = {
  id: "claw-pipeline",
  tag: "5장 사례",
  question: "compact_session은 무엇을 하나?",
  scenes: [
    {
      label: "시작",
      title: "압축을 시작하는 이유는 세 가지다",
      subtitle: "auto 기본값은 누적 100,000 token",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "로그인 401", x: C[0], y: R[0], tone: "muted" },
          { id: "trig", label: "시작 이유", role: "수동·auto·오류", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "trig" }],
        pulses: [{ from: "hist", to: "trig", kind: "request" }],
        highlight: ["hist", "trig"],
      },
      takeaway: "**시작 이유**마다 threshold와 retry가 다르다",
      narration: "수동 명령, 누적 input token, context 오류가 각각 시작 이유가 된다. 오류 복구는 최근 보존량을 4, 2, 1, 0으로 줄인다.",
      mentions: ["시작 이유", "오류"],
    },
    {
      label: "조건",
      title: "줄일 message와 token이 충분한지 본다",
      subtitle: "token은 byte 길이로 어림한다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "로그인 401", x: C[0], y: R[0], tone: "muted" },
          { id: "trig", label: "시작 이유", role: "수동·auto·오류", x: C[0], y: R[1], tone: "muted" },
          { id: "cond", label: "조건 확인", role: "수와 token", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "trig" }, { from: "trig", to: "cond" }],
        pulses: [{ from: "trig", to: "cond", kind: "request" }],
        highlight: ["cond"],
      },
      takeaway: "**조건 확인**에서 기존 요약은 계산에서 뺀다",
      narration: "조건 확인은 첫 system message가 기존 요약이면 빼고, 줄일 message 수와 어림 token이 설정을 넘는지 본다.",
      mentions: ["조건 확인", "token"],
    },
    {
      label: "경계",
      title: "최근 4개를 남기되 도구 짝은 가르지 않는다",
      subtitle: "짝이 갈리면 한 칸 앞당긴다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "로그인 401", x: C[0], y: R[0], tone: "muted" },
          { id: "trig", label: "시작 이유", role: "수동·auto·오류", x: C[0], y: R[1], tone: "muted" },
          { id: "cond", label: "조건 확인", role: "수와 token", x: C[1], y: R[1], tone: "muted" },
          { id: "tail", label: "경계 계산", role: "최근 4개·짝", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "trig" }, { from: "trig", to: "cond" }, { from: "cond", to: "tail" }],
        pulses: [{ from: "cond", to: "tail", kind: "request" }],
        highlight: ["tail"],
      },
      takeaway: "**경계 계산**은 호출과 결과의 짝을 함께 남긴다",
      narration: "경계 계산에서 남는 첫 message가 도구 결과면 앞의 호출까지 포함한다. 그러지 않으면 provider가 요청을 거부한다.",
      mentions: ["경계 계산", "짝"],
    },
    {
      label: "추출",
      title: "별도 model 없이 규칙으로 요약한다",
      subtitle: "keyword와 확장자로 고른다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "로그인 401", x: C[0], y: R[0], tone: "muted" },
          { id: "trig", label: "시작 이유", role: "수동·auto·오류", x: C[0], y: R[1], tone: "muted" },
          { id: "cond", label: "조건 확인", role: "수와 token", x: C[1], y: R[1], tone: "muted" },
          { id: "tail", label: "경계 계산", role: "최근 4개·짝", x: C[1], y: R[2], tone: "muted" },
          { id: "ext", label: "규칙 추출", role: "timeline까지", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "trig" }, { from: "trig", to: "cond" }, { from: "cond", to: "tail" }, { from: "tail", to: "ext" }],
        pulses: [{ from: "tail", to: "ext", kind: "payload" }],
        highlight: ["ext"],
      },
      takeaway: "**규칙 추출**은 이름 없는 상태를 지키지 못한다",
      narration: "규칙 추출은 tool 이름, 최근 요청 3개, pending 문장, 파일 후보와 timeline을 문자열로 뽑는다. 권한 거부 같은 상태는 빠질 수 있다.",
      mentions: ["규칙 추출", "timeline"],
    },
    {
      label: "붙임",
      title: "요약 뒤에 최근 원문을 이어 붙인다",
      subtitle: "호출한 쪽이 채택해야 바뀐다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "로그인 401", x: C[0], y: R[0], tone: "muted" },
          { id: "trig", label: "시작 이유", role: "수동·auto·오류", x: C[0], y: R[1], tone: "muted" },
          { id: "cond", label: "조건 확인", role: "수와 token", x: C[1], y: R[1], tone: "muted" },
          { id: "tail", label: "경계 계산", role: "최근 4개·짝", x: C[1], y: R[2], tone: "muted" },
          { id: "ext", label: "규칙 추출", role: "timeline까지", x: C[0], y: R[2], tone: "muted" },
          { id: "join", label: "이어 붙임", role: "system+원문", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "trig" }, { from: "trig", to: "cond" }, { from: "cond", to: "tail" }, { from: "tail", to: "ext" }, { from: "ext", to: "join" }],
        pulses: [{ from: "ext", to: "join", kind: "payload" }],
        highlight: ["join"],
      },
      takeaway: "**이어 붙임** 결과를 채택해야 state가 바뀐다",
      narration: "이어 붙임은 synthetic system message 뒤에 recent tail을 놓고 compaction 횟수와 지운 수를 기록한다.",
      mentions: ["이어 붙임", "system"],
    },
  ],
};
