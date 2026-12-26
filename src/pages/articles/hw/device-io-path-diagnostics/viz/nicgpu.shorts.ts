import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: nic-gpu. 조건 → 호스트·GPU 짝 시험 → 비교 → 보내는 방향. */

export const NIC_GPU_PROBE_SHORT: ShortExplainerSpec = {
  id: "devio-probe",
  tag: "장치 I/O 경로 진단",
  question: "NIC가 GPU를 읽나?",
  scenes: [
    {
      label: "조건",
      title: "두 방식 가운데 하나가 맞아야 한다",
      subtitle: "nvidia-peermem 또는 DMA-BUF",
      diagram: {
        nodes: [
          { id: "nic", label: "NIC", role: "보내고 받음", x: C[0], y: R[0], tone: "base" },
          { id: "mem", label: "GPU 메모리", role: "직접 대상", x: C[1], y: R[0], tone: "base" },
          { id: "cond", label: "조건", role: "peermem 또는 DMA-BUF", x: C[0], y: R[1], tone: "accent", w: 284 },
        ],
        edges: [{ from: "nic", to: "cond", dir: "forward" }],
        pulses: [{ from: "nic", to: "cond", kind: "request" }],
        highlight: ["cond"],
      },
      takeaway: "**조건**이 맞아야 NIC가 GPU를 직접 읽는다",
      narration: "NIC가 GPU 메모리를 직접 읽으려면 nvidia-peermem 모듈 방식이나 DMA-BUF 방식의 조건 가운데 하나가 맞아야 한다.",
      mentions: ["NIC", "GPU 메모리", "조건", "DMA-BUF"],
    },
    {
      label: "호스트",
      title: "먼저 호스트 메모리로 잰다",
      subtitle: "옵션 없이 ib_write_bw",
      diagram: {
        nodes: [
          { id: "nic", label: "NIC", role: "보내고 받음", x: C[0], y: R[0], tone: "base" },
          { id: "mem", label: "GPU 메모리", role: "직접 대상", x: C[1], y: R[0], tone: "base" },
          { id: "cond", label: "조건", role: "peermem 또는 DMA-BUF", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "host", label: "호스트 시험", role: "ib_write_bw", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "cond", to: "host", dir: "forward" }],
        pulses: [{ from: "cond", to: "host", kind: "payload" }],
        highlight: ["host"],
      },
      takeaway: "**호스트 시험**이 비교의 기준이다",
      narration: "모듈이 있다고 길이 열린 것은 아니어서 짝 시험을 한다. 호스트 시험은 ib_write_bw를 옵션 없이 돌린 것이다.",
      mentions: ["호스트 시험", "ib_write_bw"],
    },
    {
      label: "GPU",
      title: "같은 시험을 GPU 메모리로",
      subtitle: "--use_cuda에 GPU 번호",
      diagram: {
        nodes: [
          { id: "nic", label: "NIC", role: "보내고 받음", x: C[0], y: R[0], tone: "base" },
          { id: "mem", label: "GPU 메모리", role: "직접 대상", x: C[1], y: R[0], tone: "base" },
          { id: "cond", label: "조건", role: "peermem 또는 DMA-BUF", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "host", label: "호스트 시험", role: "ib_write_bw", x: C[0], y: R[2], tone: "base" },
          { id: "gpu", label: "GPU 시험", role: "--use_cuda", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "host", to: "gpu", dir: "forward" }],
        pulses: [{ from: "host", to: "gpu", kind: "request" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU 시험**은 GPU 메모리로 보낸다",
      narration: "GPU 시험은 --use_cuda에 GPU 번호를 준다. DMA-BUF 방식이면 --use_cuda_dmabuf를 더한다.",
      mentions: ["GPU 시험", "--use_cuda"],
    },
    {
      label: "비교",
      title: "두 값을 나란히 놓는다",
      subtitle: "GPU 쪽만 낮으면 길이 막힌 것",
      diagram: {
        nodes: [
          { id: "nic", label: "NIC", role: "보내고 받음", x: C[0], y: R[0], tone: "base" },
          { id: "mem", label: "GPU 메모리", role: "직접 대상", x: C[1], y: R[0], tone: "base" },
          { id: "cond", label: "조건", role: "peermem 또는 DMA-BUF", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "host", label: "호스트 시험", role: "ib_write_bw", x: C[0], y: R[2], tone: "base" },
          { id: "gpu", label: "GPU 시험", role: "--use_cuda", x: C[1], y: R[2], tone: "base" },
          { id: "cmp", label: "두 대역폭", role: "비슷하면 정상", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "gpu", to: "cmp", dir: "forward" }],
        pulses: [{ from: "gpu", to: "cmp", kind: "request" }],
        highlight: ["cmp"],
      },
      takeaway: "**두 대역폭**이 비슷하면 직접 길은 살아 있다",
      narration: "두 대역폭이 비슷하면 살아 있고, GPU 쪽만 크게 낮으면 호스트로 돌거나 앞 구간이 막은 것이다. NIC 하나의 시험이라 NCCL의 선택은 따로 본다.",
      mentions: ["두 대역폭", "NIC"],
    },
    {
      label: "송신",
      title: "보낼 때의 직접 읽기는 따로 정한다",
      subtitle: "켜는 쪽이 늘 이기지는 않는다",
      diagram: {
        nodes: [
          { id: "nic", label: "NIC", role: "보내고 받음", x: C[0], y: R[0], tone: "base" },
          { id: "mem", label: "GPU 메모리", role: "직접 대상", x: C[1], y: R[0], tone: "base" },
          { id: "cond", label: "조건", role: "peermem 또는 DMA-BUF", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "host", label: "호스트 시험", role: "ib_write_bw", x: C[0], y: R[2], tone: "base" },
          { id: "gpu", label: "GPU 시험", role: "--use_cuda", x: C[1], y: R[2], tone: "base" },
          { id: "cmp", label: "두 대역폭", role: "비슷하면 정상", x: C[0], y: R[3], tone: "base" },
          { id: "tx", label: "보낼 때", role: "GDR_READ", x: C[1], y: R[3], tone: "accent" },
        ],
        highlight: ["tx"],
      },
      takeaway: "**보낼 때**는 재서 고른다",
      narration: "보낼 때 GPU를 직접 읽을지는 NCCL_NET_GDR_READ가 정한다. 문서는 PCIe 같은 일부 플랫폼에서 직접 읽기가 조금 느리다고 적는다.",
      mentions: ["보낼 때", "GDR_READ"],
    },
  ],
};
