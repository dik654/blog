/** 본문 대응: #summary-compression. 줄 예산 helper와 채택 전 검사의 경계다. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const COMPACT_HELPER_SHORT: ShortExplainerSpec = {
  id: "claw-helper",
  tag: "5장 사례",
  question: "줄 예산 도구는 무엇을 아나?",
  scenes: [
    {
      label: "정리",
      title: "빈칸을 합치고 160자로 자른 뒤 중복을 뺀다",
      subtitle: "ASCII 대소문자는 같게 본다",
      diagram: {
        nodes: [
          { id: "inp", label: "summary 글", role: "줄 단위 입력", x: C[0], y: R[0], tone: "muted" },
          { id: "norm", label: "줄 정리", role: "160자·중복 뺌", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "inp", to: "norm" }],
        pulses: [{ from: "inp", to: "norm", kind: "payload" }],
        highlight: ["norm"],
      },
      takeaway: "**줄 정리**는 뜻이 아니라 글자 모양을 본다",
      narration: "summary 글을 줄 단위로 읽어 줄 정리를 한다. whitespace를 합치고 160자로 자른 뒤 같은 줄은 하나만 남긴다.",
      mentions: ["줄 정리", "summary 글", "160자"],
    },
    {
      label: "순위",
      title: "prefix로 우선순위 0부터 3까지 나눈다",
      subtitle: "제목, 절, bullet, 기타 순이다",
      diagram: {
        nodes: [
          { id: "inp", label: "summary 글", role: "줄 단위 입력", x: C[0], y: R[0], tone: "muted" },
          { id: "norm", label: "줄 정리", role: "160자·중복 뺌", x: C[0], y: R[1] },
          { id: "pri", label: "우선순위", role: "prefix 0~3", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "inp", to: "norm" }, { from: "norm", to: "pri" }],
        pulses: [{ from: "norm", to: "pri", kind: "payload" }],
        highlight: ["pri"],
      },
      takeaway: "**우선순위**는 시간이 아니라 prefix가 정한다",
      narration: "우선순위는 고정 prefix가 가장 먼저고 절 제목, bullet, 나머지 순이다. 최신 실패라고 앞서지 않는다.",
      mentions: ["우선순위", "prefix"],
    },
    {
      label: "예산",
      title: "24줄과 1,200자 안에 담는다",
      subtitle: "남으면 빠진 줄 수를 적는다",
      diagram: {
        nodes: [
          { id: "inp", label: "summary 글", role: "줄 단위 입력", x: C[0], y: R[0], tone: "muted" },
          { id: "norm", label: "줄 정리", role: "160자·중복 뺌", x: C[0], y: R[1], tone: "muted" },
          { id: "pri", label: "우선순위", role: "prefix 0~3", x: C[1], y: R[1] },
          { id: "bud", label: "예산 맞춤", role: "24줄·1,200자", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "inp", to: "norm" }, { from: "norm", to: "pri" }, { from: "pri", to: "bud" }],
        pulses: [{ from: "pri", to: "bud", kind: "payload" }],
        highlight: ["bud"],
      },
      takeaway: "**예산 맞춤**은 token 수를 보장하지 않는다",
      narration: "예산 맞춤은 24줄, 1,200자까지다. 문자 예산이라 provider 요청에 들어간다는 보장은 없다.",
      mentions: ["예산 맞춤", "1,200자"],
    },
    {
      label: "경계",
      title: "압축 경로에는 연결돼 있지 않다",
      subtitle: "health probe도 뜻은 안 본다",
      diagram: {
        nodes: [
          { id: "inp", label: "summary 글", role: "줄 단위 입력", x: C[0], y: R[0], tone: "muted" },
          { id: "norm", label: "줄 정리", role: "160자·중복 뺌", x: C[0], y: R[1], tone: "muted" },
          { id: "pri", label: "우선순위", role: "prefix 0~3", x: C[1], y: R[1], tone: "muted" },
          { id: "bud", label: "예산 맞춤", role: "24줄·1,200자", x: C[1], y: R[2] },
          { id: "run", label: "압축 경로", role: "연결 안 됨", x: C[0], y: R[2], tone: "warn" },
          { id: "chk", label: "의미 검사", role: "따로 설계", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "inp", to: "norm" }, { from: "norm", to: "pri" }, { from: "pri", to: "bud" }, { from: "bud", to: "run", dir: "none", dashed: true }],
        highlight: ["run", "chk"],
      },
      takeaway: "**의미 검사**는 고정 입력으로 따로 만든다",
      narration: "이 도구는 압축 경로에서 부르지 않는다. 의미 검사는 base와 candidate를 1, 3, 5회 압축해 goal, 권한, 실패를 비교한다.",
      mentions: ["의미 검사", "압축 경로"],
    },
  ],
};
