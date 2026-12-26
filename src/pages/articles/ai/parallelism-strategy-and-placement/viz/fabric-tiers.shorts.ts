import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #fabric-tiers 절 머리 그림. node 안(NVSwitch)과 node 밖(InfiniBand)의 차이에서 배치 규칙이 나오는 흐름이다.
 * 숫자는 모두 이 절 본문과 TermBreakdown의 값이다(900 GB/s · α 5 μs, 50 GB/s · α 15 μs, 18배).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const GPU = N("gpu", "GPU 한 장", "node 0", C[0], R[0]);
const NV = (tone: ShortNode["tone"] = "base") => N("nv", "NVSwitch", "900 GB/s", C[1], R[0], tone);
const PEER = (tone: ShortNode["tone"] = "base") => N("peer", "같은 node", "나머지 7장", C[1], R[1], tone);
const IB = (tone: ShortNode["tone"] = "base") => N("ib", "InfiniBand", "50 GB/s", C[0], R[1], tone);
const FAR = (tone: ShortNode["tone"] = "base") => N("far", "다른 node", "node 1 GPU", C[0], R[2], tone);
const TP = (tone: ShortNode["tone"] = "base") => N("tp", "TP 축", "node 안에", C[1], R[2], tone);
const NEAR_EDGES = [{ from: "gpu", to: "nv", dir: "both" }, { from: "nv", to: "peer", dir: "both" }] as const;
const FAR_EDGES = [{ from: "gpu", to: "ib", dashed: true }, { from: "ib", to: "far", dashed: true }] as const;

export const FABRIC_TIERS_SHORT: ShortExplainerSpec = {
  id: "place-fabric",
  tag: "fabric 계층",
  question: "node를 넘으면 얼마나 느릴까?",
  scenes: [
    {
      label: "node 안",
      title: "node 안의 8장은 NVSwitch가 잇는다",
      subtitle: "GPU당 900 GB/s · α 약 5 μs",
      diagram: {
        nodes: [GPU, NV("accent"), PEER()],
        edges: [...NEAR_EDGES],
        pulses: [{ from: "gpu", to: "nv", kind: "payload" }],
        highlight: ["nv"],
      },
      takeaway: "**같은 node**의 GPU끼리는 어느 쌍이든 같은 속도다",
      narration: "node 안의 GPU 8장은 NVSwitch로 서로 이어져 있다. 그래서 같은 node의 어느 GPU를 골라도 GPU당 900 GB/s 급으로 통신하고, 고정 latency α는 약 5 μs로 잡는다.",
      mentions: ["NVSwitch", "같은 node", "900 GB/s"],
    },
    {
      label: "node 밖",
      title: "node를 넘으면 대역폭이 18배 좁다",
      subtitle: "InfiniBand 400 Gb/s · 방향당 50 GB/s",
      diagram: {
        nodes: [GPU, NV(), PEER(), IB("warn"), FAR()],
        edges: [...NEAR_EDGES, ...FAR_EDGES],
        pulses: [{ from: "ib", to: "far", kind: "payload" }],
        highlight: ["ib", "far"],
      },
      takeaway: "**다른 node**로 가는 byte는 **18배** 오래 걸린다",
      narration: "다른 node의 GPU로 가려면 network adapter를 거쳐야 한다. InfiniBand 400 Gb/s는 방향당 50 GB/s라서 같은 byte가 18배 오래 걸리고, α도 약 15 μs로 오른다.",
      mentions: ["다른 node", "InfiniBand", "50 GB/s"],
    },
    {
      label: "TP",
      title: "layer마다 통신하는 TP는 node 안에 둔다",
      subtitle: "통신 횟수가 많은 축이 빠른 link로",
      diagram: {
        nodes: [GPU, NV(), PEER(), IB("muted"), FAR("muted"), TP("accent")],
        edges: [...NEAR_EDGES, ...FAR_EDGES, { from: "tp", to: "peer" }],
        pulses: [{ from: "tp", to: "peer", kind: "request" }],
        highlight: ["tp"],
      },
      takeaway: "**TP 축**은 layer마다 보내므로 node 안에 가둔다",
      narration: "TP 축은 layer마다 통신한다. 그래서 TP 크기를 node 안의 GPU 수에 맞춰 node 안에 가둔다. vLLM 공식 문서도 TP 크기를 node당 GPU 수로 두라고 적는다.",
      mentions: ["TP 축", "node 안"],
    },
    {
      label: "PP·DP",
      title: "가끔 보내거나 안 보내는 축을 node 경계에 둔다",
      subtitle: "PP는 stage 경계만, DP는 통신 없음",
      diagram: {
        nodes: [GPU, NV(), PEER(), IB("muted"), FAR(), TP("muted"), N("pp", "PP 축", "stage 경계만", C[0], R[3], "accent"), N("dp", "DP 축", "통신 없음", C[1], R[3], "accent")],
        edges: [...NEAR_EDGES, ...FAR_EDGES, { from: "pp", to: "far" }],
        pulses: [{ from: "pp", to: "far", kind: "payload" }],
        highlight: ["pp", "dp"],
      },
      takeaway: "**PP 축**과 **DP 축**은 node 경계에 놓는다",
      narration: "PP 축은 stage 경계에서만 값을 넘기고, DP 축은 forward 중에 아무것도 보내지 않는다. 그래서 둘은 node 경계에 놓아도 된다. PCIe node와 RoCE는 아래 본문이 따로 따진다.",
      mentions: ["PP 축", "DP 축"],
    },
  ],
};
