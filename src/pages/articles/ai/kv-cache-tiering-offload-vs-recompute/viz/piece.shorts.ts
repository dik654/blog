import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: piece-size(32 KiB 조각 대 32 MiB 묶음). 숫자는 ../../kv-cache-tiering-offload-vs-recompute.tsx 머리 주석의 공유 숫자:
 * 호출당 10 µs, 선로 25 GB/s, 32 KiB 조각 11.31 µs(실효 2.9 GB/s), 1 GiB = 32,768조각 371 ms, 32 MiB 묶음 1.35 ms(실효 24.8 GB/s), 1 GiB 약 43 ms,
 * 다시 계산 328 ms, 기준선 3.3 GB/s. 모두 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, tone?: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[0], ...(tone ? { tone } : {}) });
/** 가로로 넓은 상자 한 줄(i는 1~3번째 줄). */
const W = (id: string, label: string, role: string, i: 1 | 2 | 3, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

export const KV_PIECE_SIZE_SHORT: ShortExplainerSpec = {
  id: "kv-piece-size",
  tag: "KV 계층 · 조각 크기",
  question: "선로가 25 GB/s인데 왜 작은 조각으로 옮기면 계산에 질까?",
  scenes: [
    {
      label: "조각 하나",
      title: "32 KiB 조각 하나를 옮기는 데 11.31 µs입니다",
      subtitle: "싣기 1.31 µs, 호출 준비 10 µs",
      diagram: {
        nodes: [N("cpu", "CPU 메모리", "32 KiB 조각", 0), N("gpu", "GPU", "조각을 받음", 1), W("call", "복사 호출", "준비 10 µs + 싣기 1.31 µs = 11.31 µs", 1, "accent")],
        edges: [{ from: "cpu", to: "call" }, { from: "call", to: "gpu", dashed: true }],
        pulses: [{ from: "cpu", to: "call", kind: "request" }],
        highlight: ["call"],
      },
      takeaway: "싣는 시간보다 **호출 준비**가 일곱 배 깁니다",
      narration: "CPU 메모리의 32 KiB 조각 하나를 GPU로 올리는 복사 호출은 준비에 10 µs, 싣는 데 1.31 µs가 들어 합이 11.31 µs입니다.",
      mentions: ["CPU 메모리", "GPU", "복사 호출"],
    },
    {
      label: "실효",
      title: "실효 대역폭은 선로의 9분의 1인 2.9 GB/s입니다",
      subtitle: "32,768 byte ÷ 11.31 µs",
      diagram: {
        nodes: [N("cpu", "CPU 메모리", "32 KiB 조각", 0, "muted"), N("gpu", "GPU", "조각을 받음", 1, "muted"), W("call", "복사 호출", "실효 2.9 GB/s (선로는 25)", 1, "warn"), W("line", "기준선", "3.3 GB/s보다 낮음", 2, "warn")],
        edges: [{ from: "call", to: "line", dir: "none" }],
        highlight: ["line"],
      },
      takeaway: "**기준선** 3.3 GB/s 아래로 내려갑니다",
      narration: "선로는 25 GB/s여도 복사 호출마다 준비 시간이 붙어 실효 대역폭이 2.9 GB/s로 떨어지고, 가져오기가 이기는 기준선 3.3 GB/s 아래입니다.",
      mentions: ["기준선", "복사 호출"],
    },
    {
      label: "1 GiB",
      title: "1 GiB를 조각으로 올리면 371 ms입니다",
      subtitle: "32,768조각 × 11.31 µs",
      diagram: {
        nodes: [N("cpu", "CPU 메모리", "32,768조각", 0), N("gpu", "GPU", "앞부분 필요", 1), W("call", "복사 호출", "1 GiB를 조각으로: 371 ms", 1, "warn"), W("calc", "다시 계산", "같은 앞부분: 328 ms", 2, "accent")],
        edges: [{ from: "call", to: "calc", dir: "none" }],
        highlight: ["calc"],
      },
      takeaway: "같은 선로인데 **다시 계산**이 이깁니다",
      narration: "1 GiB를 32 KiB 조각으로 올리는 복사 호출은 371 ms가 걸려, GPU가 앞부분을 다시 계산하는 328 ms보다 느립니다.",
      mentions: ["복사 호출", "다시 계산", "GPU"],
    },
    {
      label: "묶음",
      title: "256 token을 묶은 32 MiB는 1.35 ms입니다",
      subtitle: "준비 10 µs가 전체의 0.7%",
      diagram: {
        nodes: [N("cpu", "CPU 메모리", "32 MiB 묶음", 0, "accent"), N("gpu", "GPU", "앞부분 필요", 1), W("call", "복사 호출", "묶음 하나 1.35 ms, 24.8 GB/s", 1, "accent"), W("calc", "다시 계산", "같은 앞부분: 328 ms", 2, "muted")],
        edges: [{ from: "cpu", to: "call" }, { from: "call", to: "calc", dir: "none" }],
        pulses: [{ from: "cpu", to: "call", kind: "payload" }],
        highlight: ["cpu"],
      },
      takeaway: "**묶음**은 선로 속도에 거의 닿습니다",
      narration: "조각을 32 MiB 묶음으로 만들면 복사 호출 하나가 1.35 ms에 끝나고 실효 대역폭이 24.8 GB/s로 선로에 가까워집니다.",
      mentions: ["복사 호출"],
      textOnly: ["묶음"],
    },
    {
      label: "결과",
      title: "묶으면 1 GiB가 43 ms에 올라옵니다",
      subtitle: "32묶음 × 1.35 ms",
      diagram: {
        nodes: [N("cpu", "CPU 메모리", "32묶음", 0), N("gpu", "GPU", "43 ms에 받음", 1, "accent"), W("call", "복사 호출", "1 GiB를 묶음으로: 43 ms", 1, "accent"), W("calc", "다시 계산", "같은 앞부분: 328 ms", 2, "muted")],
        edges: [{ from: "call", to: "gpu", dashed: true }],
        pulses: [{ from: "call", to: "gpu", kind: "payload" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU**는 43 ms에 받아 계산 328 ms를 이깁니다",
      narration: "복사 호출이 32묶음을 43 ms에 올리면 GPU가 앞부분을 다시 계산하는 328 ms보다 훨씬 빨라 가져오기가 이깁니다. 같은 선로에서 조각 크기만 바꾼 결과입니다.",
      mentions: ["GPU", "다시 계산", "복사 호출"],
    },
  ],
};
