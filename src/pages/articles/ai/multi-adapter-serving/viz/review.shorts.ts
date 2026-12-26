// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const MA_REVIEW: ShortExplainerSpec = {
  id: "ma-review",
  tag: "15절",
  question: "답을 보기 전에 무엇을 예상할까?",
  scenes: [
    {
      label: "번호",
      title: "번호 다섯 개의 묶음",
      subtitle: "15절 · 번호",
      diagram: { nodes: [{ id: "n0", label: "번호 열", role: "[2,0,2,2,1]", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "kernel 입력", role: "개수와 시작", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "행렬 읽기", role: "몇 번", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**행렬 읽기** 을 먼저 예상한다",
      narration: "번호 다섯 개가 주어지면 kernel이 받는 개수와 시작 위치를 예상해 본다.",
      mentions: ["행렬 읽기"],
    },
    {
      label: "슬롯",
      title: "슬롯에 남는 빈칸",
      subtitle: "15절 · 슬롯",
      diagram: { nodes: [{ id: "n0", label: "슬롯", role: "max_loras=4", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "rank", role: "16 하나와 4 셋", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "빈칸", role: "몇 MiB", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**빈칸** 을 먼저 예상한다",
      narration: "rank가 다른 네 개를 올리면 슬롯 안의 빈칸이 얼마인지 예상해 본다.",
      mentions: ["빈칸"],
    },
    {
      label: "key",
      title: "표의 정체가 빠지면",
      subtitle: "15절 · key",
      diagram: { nodes: [{ id: "n0", label: "같은 prompt", role: "요청 30개", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "cache key", role: "표의 정체", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "KV 양", role: "얼마", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**KV 양** 을 먼저 예상한다",
      narration: "cache key에 표의 정체가 빠졌을 때와 들어갔을 때를 예상해 본다.",
      mentions: ["KV 양"],
    },
  ],
};
