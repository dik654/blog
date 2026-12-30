import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(턴마다 같은 앞부분) → small-case(쓰기·읽기) → what-breaks(도구 정의 변경) → lifetime(수명).
 * 사례: "실패한 테스트 하나를 고쳐 달라"가 40턴이 된 작업. 고정 앞부분 954 token(가정).
 * 숫자는 ../../agent-prompt-cache-and-cost.tsx 머리 주석의 공유 숫자표와 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const APP = (role: string): ShortNode => ({ id: "app", label: "내 앱", role, x: C[0], y: R[0] });
const MODEL = (role: string): ShortNode => ({ id: "model", label: "모델", role, x: C[1], y: R[0], tone: "accent" });
const PREFIX = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({
  id: "prefix",
  label: "고정 앞부분",
  role,
  x: C[0],
  y: R[1],
  tone,
});

export const CACHE_SHORT: ShortExplainerSpec = {
  id: "prompt-cache-in-loop",
  tag: "6장 · 프롬프트 캐시",
  question: "캐시는 무엇에 깨질까?",
  scenes: [
    {
      label: "되풀이",
      title: "턴마다 같은 앞부분이 다시 간다",
      subtitle: "지시와 도구 정의는 40번 똑같다",
      diagram: {
        nodes: [APP("매 턴 전부 전송"), MODEL("요청을 읽음"), PREFIX("지시+도구 4개 954")],
        edges: [{ from: "app", to: "model" }, { from: "prefix", to: "app", dir: "none" }],
        pulses: [{ from: "app", to: "model", kind: "payload" }],
        highlight: ["prefix"],
      },
      takeaway: "**고정 앞부분** 954 token이 40번 되풀이된다",
      narration: "내 앱은 매 턴 지시와 도구 정의 954 token에 쌓인 기록을 붙여 모델에 전부 다시 보낸다. 앞부분은 40턴 내내 똑같다.",
      mentions: ["고정 앞부분", "내 앱", "모델"],
    },
    {
      label: "첫 쓰기",
      title: "처음 세는 요청은 2,454토큰을 전부 저장한다",
      subtitle: "쓰기는 기본 입력값의 1.25배다",
      diagram: {
        nodes: [
          APP("매 턴 전부 전송"),
          MODEL("요청을 읽음"),
          PREFIX("지시+도구 4개 954"),
          { id: "cache", label: "캐시", role: "앞부분 저장", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "app", to: "model" }, { from: "model", to: "cache", label: "쓰기 ×1.25", labelSide: "flip" }, { from: "prefix", to: "app", dir: "none" }],
        pulses: [
          { from: "app", to: "model", kind: "payload" },
          { from: "model", to: "cache", kind: "payload", delay: 0.8 },
        ],
        highlight: ["cache"],
      },
      takeaway: "첫 턴은 **쓰기 ×1.25**로 조금 더 낸다",
      narration: "이 예에서는 앞 장의 두 번째 요청부터 센다. 모델 쪽이 954토큰에 첫 기록 1,500토큰을 더한 2,454토큰을 캐시에 저장한다. 쓰는 값은 기본 입력값의 1.25배로 약간 비싸다(5분 수명 기준).",
      mentions: ["캐시", "쓰기 ×1.25"],
    },
    {
      label: "읽기",
      title: "다음 턴부터 앞부분은 읽기 값만 낸다",
      subtitle: "새로 붙은 1,500 token만 새로 처리한다",
      diagram: {
        nodes: [
          APP("앞부분+새 기록"),
          MODEL("앞부분을 건너뜀"),
          PREFIX("지시+도구 4개 954"),
          { id: "cache", label: "캐시", role: "일치하면 읽음", x: C[1], y: R[1], tone: "store" },
          { id: "new", label: "새 기록", role: "+1,500 token", x: C[0], y: R[2] },
        ],
        edges: [{ from: "app", to: "model" }, { from: "cache", to: "model", label: "읽기 ×0.1", labelSide: "flip" }, { from: "prefix", to: "new", dir: "none" }],
        pulses: [
          { from: "cache", to: "model", kind: "payload" },
          { from: "app", to: "model", kind: "payload", delay: 0.6 },
        ],
        highlight: ["new"],
      },
      takeaway: "일치한 앞부분은 **읽기 ×0.1**만 낸다",
      narration: "다음 턴에도 앞부분이 한 글자도 다르지 않으면 캐시에서 읽는다. 읽는 값은 기본 입력값의 0.1배이고, 새 기록만 새로 쓴다.",
      mentions: ["읽기 ×0.1", "새 기록"],
    },
    {
      label: "깨짐",
      title: "도구 정의를 바꾸면 캐시가 깨진다",
      subtitle: "도구는 앞부분의 맨 앞이라 뒤가 전부 무효다",
      diagram: {
        nodes: [
          APP("도구 하나를 뺌"),
          MODEL("일치를 못 찾음"),
          PREFIX("도구 3개로 바뀜", "warn"),
          { id: "cache", label: "캐시", role: "일치 안 함", x: C[1], y: R[1], tone: "muted" },
          { id: "rewrite", label: "다시 쓰기", role: "전부 ×1.25", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "app", to: "model" }, { from: "model", to: "cache", dashed: true }, { from: "cache", to: "rewrite" }],
        pulses: [
          { from: "app", to: "model", kind: "payload" },
          { from: "cache", to: "rewrite", kind: "payload", delay: 0.8 },
        ],
        highlight: ["rewrite"],
      },
      takeaway: "도구 정의 한 칸이 바뀌면 **다시 쓰기**다",
      narration: "도구 정의가 3개로 바뀌면 모델은 캐시와 일치하는 곳을 찾지 못한다. 쌓인 기록까지 전부 다시 쓰기 값으로 내야 한다.",
      mentions: ["다시 쓰기"],
    },
    {
      label: "수명",
      title: "수명이 지나면 다시 쓴다",
      subtitle: "턴 사이 간격이 변수다",
      diagram: {
        nodes: [
          APP("다음 요청"),
          MODEL("캐시가 비었음"),
          { id: "gap", label: "턴 사이 간격", role: "6분 걸린 도구", x: C[0], y: R[1], tone: "warn" },
          { id: "cache", label: "캐시", role: "5분이 지나 비움", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "app", to: "model" }, { from: "gap", to: "cache", label: "만료" }],
        pulses: [{ from: "app", to: "model", kind: "payload" }],
        highlight: ["gap"],
      },
      takeaway: "**5분 넘는 간격**이 끼면 다시 쓴다",
      narration: "캐시는 쓰거나 읽을 때마다 수명이 5분씩 갱신된다. 턴 사이 간격이 6분이면 캐시가 만료되어 다음 요청이 전부 쓰기가 된다.",
      mentions: ["턴 사이 간격", "만료"],
      textOnly: ["5분 넘는 간격"],
    },
  ],
};
