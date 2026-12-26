import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: compression(조각별 압축·재계산 선택). 값은 모두 설명용 가정이고 복원 시간은 뺐다. */
export const KV_CHUNK_CHOICE_SHORT: ShortExplainerSpec = {
  id: "kv-chunk-choice",
  tag: "KV 계층 · 압축",
  question: "느린 조각은 어떻게 할까?",
  scenes: [
    {
      label: "평소",
      title: "조각 하나는 13.4 ms면 온다",
      subtitle: "128 MiB ÷ 10 GB/s",
      diagram: {
        nodes: [
          row("chunk", "조각 1~3", "128 MiB씩, 10 GB/s", 0, "accent"),
          row("get", "받기", "13.4 ms", 1),
          row("calc", "다시 계산", "조각당 41 ms", 2, "muted"),
        ],
        edges: [{ from: "chunk", to: "get" }],
        pulses: [{ from: "chunk", to: "get", kind: "payload" }],
        highlight: ["chunk"],
      },
      takeaway: "평소에는 **받기**가 계산보다 빠르다",
      narration: "조각 1~3은 10 GB/s 망에서 받기에 13.4 ms가 걸려 41 ms 다시 계산보다 짧으니 가져온다.",
      mentions: ["받기", "다시 계산"],
    },
    {
      label: "떨어짐",
      title: "4번째 조각은 이미 느린 길에 있다",
      subtitle: "직전 속도로 어림하기 때문",
      diagram: {
        nodes: [
          row("chunk", "조각 4", "2 GB/s로 떨어짐", 0, "warn"),
          row("get", "받기", "67.1 ms", 1, "warn"),
          row("calc", "다시 계산", "조각당 41 ms", 2),
        ],
        edges: [{ from: "chunk", to: "get" }],
        pulses: [{ from: "chunk", to: "get", kind: "payload" }],
        highlight: ["get"],
      },
      takeaway: "처음 느려진 **조각 4**는 26 ms 늦다",
      narration: "조각 4는 직전 속도 10 GB/s를 믿고 받기를 시작했다가 2 GB/s를 만나 67.1 ms가 걸린다. 다시 계산 41 ms보다 26 ms 늦다.",
      mentions: ["조각 4", "받기", "다시 계산"],
    },
    {
      label: "재계산",
      title: "5번째 조각은 텍스트로 보내 계산한다",
      subtitle: "2 GB/s는 3.3 GB/s 아래",
      diagram: {
        nodes: [
          row("chunk", "조각 5", "관측 2 GB/s", 0),
          row("get", "받기", "67.1 ms", 1, "muted"),
          row("calc", "다시 계산", "41 ms", 2, "accent"),
        ],
        edges: [{ from: "chunk", to: "get", dashed: true }, { from: "get", to: "calc", dir: "none" }],
        highlight: ["calc"],
      },
      takeaway: "느린 조각만 **다시 계산**한다",
      narration: "조각 5는 2 GB/s가 관측되었으니 받기를 포기하고 텍스트로 보내 다시 계산을 41 ms에 끝낸다.",
      mentions: ["조각 5", "받기", "다시 계산"],
    },
    {
      label: "압축",
      title: "4배 줄이면 2 GB/s에서도 받는 게 빠르다",
      subtitle: "134.2 MB ÷ 4 ÷ 2 GB/s",
      diagram: {
        nodes: [
          row("chunk", "조각 5", "4배 압축본", 0, "accent"),
          row("get", "받기", "약 16.8 ms", 1, "accent"),
          row("calc", "다시 계산", "41 ms", 2, "muted"),
        ],
        edges: [{ from: "chunk", to: "get" }],
        pulses: [{ from: "chunk", to: "get", kind: "payload" }],
        highlight: ["chunk"],
      },
      takeaway: "압축본 **받기**는 16.8 ms다",
      narration: "4배 압축한 조각 5는 받기가 약 16.8 ms라 41 ms 다시 계산보다 짧다. 복원 시간은 뺀 하한이다.",
      mentions: ["받기", "다시 계산", "조각 5"],
    },
  ],
};
