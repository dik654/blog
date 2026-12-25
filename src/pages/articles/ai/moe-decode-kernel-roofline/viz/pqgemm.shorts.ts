import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: ../Kernel.tsx 3절 "PQ-GEMM fusion". 양자화 kernel과 GEMM kernel 사이의 HBM 왕복이
 * 융합으로 어디로 가는지, 그리고 live 양자화가 weight load와 직렬로 묶이는 함정을 보인다.
 * 숫자는 쓰지 않는다(본문도 이 절에서는 크기를 주지 않는다).
 */

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const PQ_GEMM_SHORT: ShortExplainerSpec = {
  id: "moe-pq-gemm-fusion",
  tag: "PQ-GEMM 융합",
  question: "양자화와 GEMM을 합치면 무엇이 사라지고 무엇이 위험할까?",
  scenes: [
    {
      label: "분리",
      title: "kernel 둘이 HBM을 사이에 둡니다",
      subtitle: "양자화 kernel, GEMM kernel",
      diagram: {
        nodes: [N("quant", "양자화", "kernel 1", C[0], R[0]), N("hbm", "HBM", "중간 activation", C[0], R[1], "store"), N("gemm", "GEMM", "kernel 2", C[0], R[2]), N("weight", "weight", "HBM에서 읽음", C[1], R[2], "muted")],
        edges: [{ from: "quant", to: "hbm", label: "쓰기" }, { from: "hbm", to: "gemm", label: "읽기" }, { from: "weight", to: "gemm", dir: "forward" }],
        pulses: [{ from: "quant", to: "hbm", kind: "payload" }, { from: "hbm", to: "gemm", kind: "payload", delay: 0.8 }],
        highlight: ["hbm"],
      },
      takeaway: "양자화한 값이 **HBM**에 쓰였다가 GEMM에서 읽힙니다",
      narration: "양자화 kernel이 중간 activation을 HBM에 쓰고, GEMM kernel이 그것을 다시 읽습니다. weight는 GEMM이 따로 HBM에서 읽습니다.",
      mentions: ["HBM", "GEMM"],
    },
    {
      label: "비용",
      title: "왕복과 launch가 덤으로 붙습니다",
      subtitle: "융합이 줄이려는 두 가지",
      diagram: {
        nodes: [N("quant", "양자화", "kernel 1", C[0], R[0], "muted"), N("hbm", "HBM", "중간 activation", C[0], R[1], "muted"), N("gemm", "GEMM", "kernel 2", C[0], R[2], "muted"), N("weight", "weight", "HBM에서 읽음", C[1], R[2], "muted"), N("trip", "HBM 왕복", "write 후 read", C[1], R[1], "warn"), N("launch", "launch", "kernel마다 1회", C[1], R[0], "warn")],
        edges: [{ from: "hbm", to: "trip", dir: "none", dashed: true }, { from: "quant", to: "launch", dir: "none", dashed: true }],
        highlight: ["trip", "launch"],
      },
      takeaway: "**HBM 왕복**과 **launch**가 줄이려는 비용입니다",
      narration: "중간 activation의 HBM write와 read, 그리고 kernel마다 드는 launch가 융합이 줄이려는 비용입니다.",
      mentions: ["HBM 왕복", "launch"],
    },
    {
      label: "융합",
      title: "한 pipeline이 중간값을 칩 안에 둡니다",
      subtitle: "PQ-GEMM",
      diagram: {
        nodes: [N("fused", "PQ-GEMM", "양자화+GEMM", C[0], R[0], "accent"), N("weight", "weight", "HBM에서 읽음", C[1], R[0], "muted"), N("trip", "HBM 왕복", "중간값은 안 거침", C[0], R[1], "store"), N("launch", "launch", "1회", C[1], R[1], "store")],
        edges: [{ from: "weight", to: "fused", dir: "forward" }, { from: "fused", to: "trip", dir: "none", dashed: true }],
        pulses: [{ from: "weight", to: "fused", kind: "payload" }],
        highlight: ["fused", "trip", "launch"],
      },
      takeaway: "**PQ-GEMM**은 **HBM 왕복**과 launch 한 번을 덜어 냅니다",
      narration: "양자화와 GEMM을 한 pipeline에 넣으면 중간 activation이 HBM을 거치지 않고 kernel launch도 한 번이 됩니다.",
      mentions: ["PQ-GEMM", "HBM 왕복"],
    },
    {
      label: "함정",
      title: "live 양자화가 weight load와 직렬이 되면 느립니다",
      subtitle: "융합이 곧 빠르다는 뜻은 아닙니다",
      diagram: {
        nodes: [N("fused", "PQ-GEMM", "live 양자화 포함", C[0], R[0], "muted"), N("weight", "weight", "HBM에서 읽음", C[1], R[0], "muted"), N("wait", "직렬 대기", "load 뒤에 양자화", C[0], R[1], "warn"), N("split", "Split-K", "shape별 병렬화", C[1], R[1], "accent")],
        edges: [{ from: "weight", to: "wait", dashed: true }, { from: "wait", to: "split", label: "함께" }],
        highlight: ["wait", "split"],
      },
      takeaway: "**직렬 대기**를 **Split-K** 같은 병렬화로 함께 풉니다",
      narration: "live 양자화가 weight load와 직렬로 묶이면 오히려 느려질 수 있어서, 1절의 Split-K처럼 shape에 맞춘 병렬화를 함께 설계합니다.",
      mentions: ["직렬 대기", "Split-K"],
    },
    {
      label: "판정",
      title: "같은 shape에서 전후를 직접 재서 정합니다",
      subtitle: "이득 여부는 측정으로",
      diagram: {
        nodes: [N("fused", "융합 전", "같은 shape", C[0], R[0]), N("weight", "융합 후", "같은 shape", C[1], R[0], "accent"), N("split", "측정 판정", "이득 여부", C[1], R[1], "store")],
        edges: [{ from: "fused", to: "weight", dir: "none" }, { from: "weight", to: "split", label: "재기" }],
        pulses: [{ from: "weight", to: "split", kind: "payload" }],
        highlight: ["split"],
      },
      takeaway: "**융합 전**과 **융합 후**를 같은 shape로 재서 판정합니다",
      narration: "이득이 있는지는 같은 shape에서 융합 전과 융합 후를 직접 재서 판단합니다.",
      mentions: ["융합 전", "융합 후"],
    },
  ],
};
