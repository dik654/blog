import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: break-even(손익 분기 대역폭). 값은 모두 설명용 가정. */
export const KV_BREAK_EVEN_SHORT: ShortExplainerSpec = {
  id: "kv-break-even",
  tag: "KV 계층 · 분기점",
  question: "어느 대역폭에서 갈릴까?",
  scenes: [
    {
      label: "두 시간",
      title: "옮기는 시간과 다시 계산하는 시간",
      subtitle: "둘 다 token 수에 비례",
      diagram: {
        nodes: [
          row("move", "옮기는 시간", "KV byte ÷ 대역폭", 0, "accent"),
          row("calc", "계산 시간", "token 수 ÷ prefill 속도", 1, "accent"),
        ],
        edges: [{ from: "move", to: "calc", dir: "none" }],
        highlight: ["move", "calc"],
      },
      takeaway: "**옮기는 시간**과 **계산 시간**을 견준다",
      narration: "옮기는 시간은 KV byte를 대역폭으로, 계산 시간은 token 수를 prefill 속도로 나눈 값이다.",
      mentions: ["옮기는 시간", "계산 시간"],
    },
    {
      label: "약분",
      title: "같다고 놓으면 길이가 사라진다",
      subtitle: "800 token이든 8,192 token이든",
      diagram: {
        nodes: [
          row("move", "옮기는 시간", "KV byte ÷ 대역폭", 0),
          row("calc", "계산 시간", "token 수 ÷ prefill 속도", 1),
          row("line", "기준선", "token당 byte × token/s", 2, "accent"),
        ],
        edges: [{ from: "move", to: "calc", dir: "none" }, { from: "calc", to: "line" }],
        pulses: [{ from: "calc", to: "line", kind: "request" }],
        highlight: ["line"],
      },
      takeaway: "**기준선**은 길이와 무관하다",
      narration: "두 시간이 모두 token 수에 비례하니 같다고 놓으면 길이가 빠지고 token당 KV byte × prefill 속도라는 기준선만 남는다.",
      mentions: ["기준선"],
    },
    {
      label: "값",
      title: "기준선은 약 3.3 GB/s다",
      subtitle: "131,072 byte × 25,000 token/s",
      diagram: {
        nodes: [
          row("move", "옮기는 시간", "KV byte ÷ 대역폭", 0, "muted"),
          row("calc", "계산 시간", "8,192 token 328 ms", 1),
          row("line", "기준선", "약 3.3 GB/s", 2, "accent"),
        ],
        edges: [{ from: "calc", to: "line" }],
        highlight: ["line"],
      },
      takeaway: "**기준선**보다 빠른 길만 옮기는 쪽이 이긴다",
      narration: "token당 131,072 byte와 초당 25,000 token을 곱하면 기준선은 약 3.3 GB/s다. 8,192 token을 다시 계산하면 328 ms다.",
      mentions: ["기준선"],
    },
    {
      label: "판정",
      title: "CPU·NVMe·100 Gbps는 옮기고 10 Gbps는 계산",
      subtitle: "25 · 10 · 6 · 1 GB/s",
      diagram: {
        nodes: [
          row("line", "기준선", "약 3.3 GB/s", 0),
          row("fast", "옮김", "CPU 25 · 망 10 · NVMe 6", 1, "accent"),
          row("slow", "계산", "10 Gbps 망 1 GB/s", 2, "warn"),
        ],
        edges: [{ from: "line", to: "fast" }],
        pulses: [{ from: "line", to: "fast", kind: "request" }],
        highlight: ["fast", "slow"],
      },
      takeaway: "1 GB/s 망만 **계산**이 빠르다",
      narration: "CPU 메모리, 100 Gbps 망, NVMe는 기준선보다 빨라 옮김이 낫고, 1 GB/s인 10 Gbps 망은 계산이 낫다.",
      mentions: ["기준선", "옮김", "계산"],
    },
  ],
};
