import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: tiers(계층마다 1 GiB를 옮기는 시간). 값은 모두 설명용 가정. */
export const KV_TIER_LADDER_SHORT: ShortExplainerSpec = {
  id: "kv-tier-ladder",
  tag: "KV 계층 · 거리",
  question: "멀수록 얼마나 느릴까?",
  scenes: [
    {
      label: "GPU",
      title: "GPU 안의 사본은 옮길 것이 없다",
      subtitle: "KV 몫 40 GiB",
      diagram: {
        nodes: [
          row("gpu", "GPU 메모리", "KV 몫 40 GiB · 이동 0", 0, "accent"),
          row("weight", "모델 가중치", "먼저 자리를 차지", 1, "muted"),
          row("need", "1 GiB 사본", "GPU 안에 있으면 바로 읽음", 2),
        ],
        edges: [],
        highlight: ["gpu"],
      },
      takeaway: "가장 빠른 **GPU 메모리**는 가장 좁다",
      narration: "GPU 메모리는 계산이 바로 읽는 곳이라 이동 시간이 0이지만, 가중치를 빼고 남은 40 GiB만 KV에 쓴다.",
      mentions: ["GPU 메모리"],
    },
    {
      label: "CPU",
      title: "CPU 메모리에서 1 GiB는 약 43 ms",
      subtitle: "256 GiB · 25 GB/s",
      diagram: {
        nodes: [
          row("gpu", "GPU 메모리", "KV 몫 40 GiB · 이동 0", 0),
          row("cpu", "CPU 메모리", "256 GiB · 25 GB/s · 43 ms", 1, "accent"),
        ],
        edges: [{ from: "cpu", to: "gpu" }],
        pulses: [{ from: "cpu", to: "gpu", kind: "payload" }],
        highlight: ["cpu"],
      },
      takeaway: "**CPU 메모리**는 넓고 43 ms 거리다",
      narration: "PCIe 선로를 거치는 CPU 메모리는 256 GiB를 둘 수 있고, 1 GiB를 25 GB/s로 올리면 약 43 ms다.",
      mentions: ["CPU 메모리"],
    },
    {
      label: "디스크",
      title: "로컬 디스크는 더 넓고 179 ms",
      subtitle: "2 TiB · 6 GB/s",
      diagram: {
        nodes: [
          row("gpu", "GPU 메모리", "KV 몫 40 GiB · 이동 0", 0),
          row("cpu", "CPU 메모리", "256 GiB · 25 GB/s · 43 ms", 1),
          row("disk", "로컬 디스크", "2 TiB · 6 GB/s · 179 ms", 2, "accent"),
        ],
        edges: [{ from: "cpu", to: "gpu" }, { from: "disk", to: "cpu" }],
        pulses: [{ from: "disk", to: "cpu", kind: "payload" }],
        highlight: ["disk"],
      },
      takeaway: "**로컬 디스크**의 1 GiB는 179 ms다",
      narration: "로컬 디스크인 NVMe는 2 TiB까지 넓지만 6 GB/s라 1 GiB에 약 179 ms가 걸린다.",
      mentions: ["로컬 디스크"],
    },
    {
      label: "서버",
      title: "다른 서버는 망 속도가 시간을 정한다",
      subtitle: "100 Gbps 107 ms · 10 Gbps 1,074 ms",
      diagram: {
        nodes: [
          row("gpu", "GPU 메모리", "KV 몫 40 GiB · 이동 0", 0),
          row("cpu", "CPU 메모리", "256 GiB · 25 GB/s · 43 ms", 1),
          row("disk", "로컬 디스크", "2 TiB · 6 GB/s · 179 ms", 2),
          row("far", "다른 서버", "107 ms 또는 1,074 ms", 3, "accent"),
        ],
        edges: [{ from: "cpu", to: "gpu" }, { from: "disk", to: "cpu" }, { from: "far", to: "disk" }],
        pulses: [{ from: "far", to: "disk", kind: "payload" }],
        highlight: ["far"],
      },
      takeaway: "**다른 서버**는 망에 따라 107 ms에서 1,074 ms다",
      narration: "다른 서버의 사본은 100 Gbps 망(실효 10 GB/s)이면 약 107 ms, 10 Gbps 망(실효 1 GB/s)이면 약 1,074 ms가 걸린다.",
      mentions: ["다른 서버"],
    },
  ],
};
