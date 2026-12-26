import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: gpu-p2p. 표의 OK → 시험 → NCCL의 거리 한계 → 끈 실행과의 비교. */

export const GPU_P2P_SHORT: ShortExplainerSpec = {
  id: "devio-p2p",
  tag: "장치 I/O 경로 진단",
  question: "OK면 충분할까?",
  scenes: [
    {
      label: "표",
      title: "표의 OK는 완전한 확인이 아니다",
      subtitle: "문서가 그렇게 못 박는다",
      diagram: {
        nodes: [
          { id: "g0", label: "GPU 0", role: "메모리", x: C[0], y: R[0], tone: "base" },
          { id: "g1", label: "GPU 1", role: "메모리", x: C[1], y: R[0], tone: "base" },
          { id: "tbl", label: "상태 표", role: "topo -p2p p: OK", x: C[0], y: R[1], tone: "accent", w: 284 },
        ],
        edges: [{ from: "g0", to: "tbl", dir: "forward" }],
        pulses: [{ from: "g0", to: "tbl", kind: "request" }],
        highlight: ["tbl"],
      },
      takeaway: "**상태 표**의 OK만으로는 모자란다",
      narration: "GPU 0과 GPU 1 쌍의 상태 표가 OK여야 정상이지만, 같은 문서는 OK가 완전한 확인은 아니라고 적는다.",
      mentions: ["GPU 0", "GPU 1", "상태 표"],
    },
    {
      label: "시험",
      title: "값을 직접 맞추고 재 본다",
      subtitle: "simpleP2P와 nvbandwidth",
      diagram: {
        nodes: [
          { id: "g0", label: "GPU 0", role: "메모리", x: C[0], y: R[0], tone: "base" },
          { id: "g1", label: "GPU 1", role: "메모리", x: C[1], y: R[0], tone: "base" },
          { id: "tbl", label: "상태 표", role: "topo -p2p p: OK", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "sp", label: "simpleP2P", role: "Test passed", x: C[0], y: R[2], tone: "accent" },
          { id: "bw", label: "대역폭", role: "nvbandwidth", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "tbl", to: "sp", dir: "forward" }],
        pulses: [{ from: "tbl", to: "sp", kind: "payload" }],
        highlight: ["sp", "bw"],
      },
      takeaway: "**simpleP2P**의 마지막 줄과 대역폭을 본다",
      narration: "값이 맞게 옮겨지는지는 simpleP2P의 마지막 줄이 Test passed인지로 보고, 대역폭은 nvbandwidth로 잰다.",
      mentions: ["simpleP2P", "Test passed", "대역폭"],
    },
    {
      label: "한계",
      title: "NCCL은 먼 쌍에 P2P를 안 쓴다",
      subtitle: "기본 거리 한계 PXB",
      diagram: {
        nodes: [
          { id: "g0", label: "GPU 0", role: "메모리", x: C[0], y: R[0], tone: "base" },
          { id: "g1", label: "GPU 1", role: "메모리", x: C[1], y: R[0], tone: "base" },
          { id: "tbl", label: "상태 표", role: "topo -p2p p: OK", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "sp", label: "simpleP2P", role: "Test passed", x: C[0], y: R[2], tone: "base" },
          { id: "bw", label: "대역폭", role: "nvbandwidth", x: C[1], y: R[2], tone: "base" },
          { id: "lim", label: "거리 한계", role: "PXB 너머 안 씀", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "sp", to: "lim", dir: "forward" }],
        pulses: [{ from: "sp", to: "lim", kind: "request" }],
        highlight: ["lim"],
      },
      takeaway: "**거리 한계**를 넘는 쌍은 직접 길이 아니다",
      narration: "기본으로는 호스트 브리지를 넘는 쌍에 P2P를 쓰지 않는 거리 한계가 있다. NVML 검사를 통과하지 못한 쌍도 INFO 줄과 함께 빠진다.",
      mentions: ["거리 한계"],
    },
    {
      label: "비교",
      title: "끄고 켠 실행을 견준다",
      subtitle: "차이가 없으면 안 쓰이던 것",
      diagram: {
        nodes: [
          { id: "g0", label: "GPU 0", role: "메모리", x: C[0], y: R[0], tone: "base" },
          { id: "g1", label: "GPU 1", role: "메모리", x: C[1], y: R[0], tone: "base" },
          { id: "tbl", label: "상태 표", role: "topo -p2p p: OK", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "sp", label: "simpleP2P", role: "Test passed", x: C[0], y: R[2], tone: "base" },
          { id: "bw", label: "대역폭", role: "nvbandwidth", x: C[1], y: R[2], tone: "base" },
          { id: "lim", label: "거리 한계", role: "PXB 너머 안 씀", x: C[0], y: R[3], tone: "base" },
          { id: "off", label: "끈 실행", role: "기본과 견줌", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "lim", to: "off", dir: "forward" }],
        pulses: [{ from: "lim", to: "off", kind: "request" }],
        highlight: ["off"],
      },
      takeaway: "**끈 실행**과 같다면 P2P는 안 쓰이고 있었다",
      narration: "NCCL_P2P_DISABLE=1로 끈 실행과 기본 실행을 견준다. 끈 실행과 결과가 같다면 P2P는 애초에 쓰이지 않고 있었다.",
      mentions: ["끈 실행"],
    },
  ],
};
