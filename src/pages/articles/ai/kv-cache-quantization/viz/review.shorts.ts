// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const KQ_REVIEW: ShortExplainerSpec = {
  id: "kq-review",
  tag: "14절",
  question: "답을 보기 전에 무엇을 예상할까?",
  scenes: [
    {
      label: "최댓값",
      title: "최댓값이 커지면",
      subtitle: "14절 · 최댓값",
      diagram: { nodes: [{ id: "n0", label: "warmup 최댓값", role: "4.0 → 16.0", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "저장할 값", role: "12.0과 0.47", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "오차", role: "어느 쪽", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**오차** 을 먼저 예상한다",
      narration: "warmup 최댓값이 16.0이었다면 12.0과 0.47이 어떻게 저장되고 돌아올지 예상해 본다.",
      mentions: ["오차"],
    },
    {
      label: "자리",
      title: "같은 pool에 들어가는 양",
      subtitle: "14절 · 자리",
      diagram: { nodes: [{ id: "n0", label: "40GiB pool", role: "같은 크기", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "q8_0 KV", role: "llama.cpp", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "token 수", role: "BF16 대비", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**token 수** 을 먼저 예상한다",
      narration: "같은 pool을 q8_0 KV로 채우면 token이 몇 배 들어가는지 예상해 본다.",
      mentions: ["token 수"],
    },
    {
      label: "방향",
      title: "묶는 방향을 바꾸면",
      subtitle: "14절 · 방향",
      diagram: { nodes: [{ id: "n0", label: "key·value", role: "token 방향", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "큰 채널", role: "위치", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "KIVI 대비", role: "왜 불리", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**KIVI 대비** 을 먼저 예상한다",
      narration: "key와 value를 모두 token 방향으로 묶으면 왜 불리한지 큰 채널의 위치로 예상해 본다.",
      mentions: ["KIVI 대비"],
    },
  ],
};
