import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: hit-rate(작업 집합 대비 용량). 값은 모두 설명용 가정. */
export const KV_HIT_RATE_SHORT: ShortExplainerSpec = {
  id: "kv-hit-rate",
  tag: "KV 계층 · 적중률",
  question: "계층을 더하면 뭐가 줄까?",
  scenes: [
    {
      label: "작업 집합",
      title: "다시 쓰일 앞부분이 300종 있다",
      subtitle: "1 GiB씩, 초당 10번",
      diagram: {
        nodes: [
          row("set", "작업 집합", "300종 × 1 GiB", 0, "accent"),
          row("gpu", "GPU만", "40종만 들어감", 1),
        ],
        edges: [{ from: "set", to: "gpu" }],
        pulses: [{ from: "set", to: "gpu", kind: "request" }],
        highlight: ["set"],
      },
      takeaway: "**작업 집합**이 GPU 자리보다 훨씬 크다",
      narration: "작업 집합은 다시 쓰일 서로 다른 앞부분의 총량이다. 300종 가운데 GPU만 쓰면 40종만 들어간다.",
      mentions: ["작업 집합", "GPU만"],
    },
    {
      label: "GPU만",
      title: "13.3%만 적중해 매초 2.84초치 계산",
      subtitle: "10 × (1 − 0.133) × 0.328",
      diagram: {
        nodes: [
          row("set", "작업 집합", "300종 × 1 GiB", 0, "muted"),
          row("gpu", "GPU만", "적중 13.3%", 1),
          row("work", "prefill 일", "매초 2.84초치", 2, "warn"),
        ],
        edges: [{ from: "set", to: "gpu" }, { from: "gpu", to: "work" }],
        pulses: [{ from: "gpu", to: "work", kind: "request" }],
        highlight: ["work"],
      },
      takeaway: "적중하지 못한 요청이 **prefill 일**이 된다",
      narration: "GPU만 쓰면 40 ÷ 300으로 13.3%만 적중해서, 초당 10요청이 만드는 prefill 일이 매초 2.84초치다.",
      mentions: ["prefill 일", "GPU만"],
    },
    {
      label: "CPU 추가",
      title: "CPU 256 GiB를 더하면 98.7%",
      subtitle: "(40 + 256) ÷ 300",
      diagram: {
        nodes: [
          row("set", "작업 집합", "300종 × 1 GiB", 0, "muted"),
          row("gpu", "GPU+CPU", "적중 98.7%", 1, "accent"),
          row("work", "prefill 일", "매초 0.04초치", 2, "accent"),
        ],
        edges: [{ from: "set", to: "gpu" }, { from: "gpu", to: "work" }],
        pulses: [{ from: "gpu", to: "work", kind: "request" }],
        highlight: ["gpu"],
      },
      takeaway: "**prefill 일**이 약 65분의 1로 준다",
      narration: "CPU 메모리를 더하면 296종이 남아 98.7%가 적중하고 prefill 일은 매초 0.04초치가 된다.",
      mentions: ["prefill 일"],
    },
    {
      label: "대가",
      title: "대신 올리는 복사가 선로를 쓴다",
      subtitle: "약 9.2 GB/s ÷ 25 GB/s",
      diagram: {
        nodes: [
          row("set", "작업 집합", "300종 × 1 GiB", 0, "muted"),
          row("gpu", "GPU+CPU", "적중 98.7%", 1),
          row("work", "prefill 일", "매초 0.04초치", 2),
          row("pcie", "PCIe 선로", "약 37% 사용", 3, "warn"),
        ],
        edges: [{ from: "set", to: "gpu" }, { from: "gpu", to: "work" }],
        highlight: ["pcie"],
      },
      takeaway: "이득의 대가는 **PCIe 선로**의 약 37%다",
      narration: "CPU에서 적중한 요청은 1 GiB를 올려야 하므로 PCIe 선로의 약 37%를 복사가 쓴다.",
      mentions: ["PCIe 선로"],
    },
  ],
};
