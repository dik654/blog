import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: direction(손으로 따라가는 크기와 방향). 숫자는 본문 손 계산(가정)과 같다.
 * 열 (3, 4) 길이 5 → 어댑터 (0, 1)을 더하면 (3, 5) 길이 약 5.83 → DoRA는 방향 (3, 5)에 크기 5를 곱해 (2.57, 4.29).
 */
const BASE: ShortNode = { id: "base", label: "처음 열", role: "(3, 4) 길이 5", x: C[0], y: R[0] };
const ADAPTER: ShortNode = { id: "adapter", label: "어댑터", role: "(0, 1)을 더함", x: C[1], y: R[0], tone: "accent" };
const LORA: ShortNode = { id: "lora", label: "LoRA 열", role: "(3, 5)", x: C[0], y: R[1], tone: "base" };
const LEN: ShortNode = { id: "len", label: "길이", role: "5 → 5.83", x: C[1], y: R[1], tone: "warn" };
const DIR: ShortNode = { id: "dir", label: "방향만", role: "(3, 5) 쪽", x: C[0], y: R[2], tone: "accent" };
const MAG: ShortNode = { id: "mag", label: "크기 m", role: "5 그대로", x: C[1], y: R[2], tone: "store" };
const DORA: ShortNode = { id: "dora", label: "DoRA 열", role: "(2.57, 4.29)", x: C[0], y: R[3], tone: "accent" };
const CMP: ShortNode = { id: "cmp", label: "비교", role: "길이 5.83 대 5", x: C[1], y: R[3], tone: "muted" };

export const DORA_SHORT: ShortExplainerSpec = {
  id: "dora-column",
  tag: "DoRA 열 하나",
  question: "같은 방향 변화에서 LoRA와 DoRA의 열은 어디가 다를까?",
  scenes: [
    {
      label: "처음 열",
      title: "가중치 열 하나가 (3, 4)입니다",
      subtitle: "길이가 5, 방향은 (0.6, 0.8)",
      diagram: { nodes: [BASE], highlight: ["base"], marks: [{ x: 144, y: 130, text: "열 하나를 길이와 방향으로", tone: "muted", anchor: "middle" }] },
      takeaway: "**처음 열**은 (3, 4)이고 길이는 5입니다",
      narration: "처음 열은 (3, 4)이고 피타고라스로 재면 길이 5입니다.",
      mentions: ["처음 열", "길이 5"],
    },
    {
      label: "어댑터",
      title: "어댑터가 (0, 1)을 더합니다",
      subtitle: "LoRA는 그 합을 그대로 씁니다",
      diagram: {
        nodes: [BASE, ADAPTER, LORA],
        edges: [{ from: "adapter", to: "base", label: "더함" }, { from: "base", to: "lora" }],
        pulses: [{ from: "adapter", to: "base", kind: "payload" }],
        highlight: ["adapter", "lora"],
      },
      takeaway: "**어댑터**를 더한 **LoRA 열**은 (3, 5)입니다",
      narration: "어댑터가 (0, 1)을 더하면 LoRA 열은 (3, 5)가 됩니다.",
      mentions: ["어댑터", "LoRA 열"],
    },
    {
      label: "길이",
      title: "방향만 바꾸려 했는데 길이도 늘었습니다",
      subtitle: "5가 약 5.83이 됩니다",
      diagram: {
        nodes: [BASE, ADAPTER, LORA, LEN],
        edges: [{ from: "adapter", to: "base" }, { from: "base", to: "lora" }, { from: "lora", to: "len", dir: "none" }],
        highlight: ["len"],
      },
      takeaway: "LoRA 열은 **길이**도 5에서 5.83으로 같이 바뀝니다",
      narration: "LoRA 열은 방향을 바꾸려 했을 뿐인데 길이도 5에서 약 5.83으로 같이 늘었습니다.",
      mentions: ["길이", "5.83"],
    },
    {
      label: "방향만",
      title: "DoRA는 (3, 5)에서 방향만 가져옵니다",
      subtitle: "크기 m은 처음 길이 5로 시작합니다",
      diagram: {
        nodes: [BASE, ADAPTER, LORA, LEN, DIR, MAG],
        edges: [{ from: "adapter", to: "base" }, { from: "base", to: "lora" }, { from: "lora", to: "len", dir: "none" }, { from: "lora", to: "dir", label: "길이 버림" }, { from: "dir", to: "mag", dir: "none" }],
        highlight: ["dir", "mag"],
      },
      takeaway: "**방향만** 가져오고 **크기 m**은 5로 둡니다",
      narration: "DoRA는 LoRA 열의 길이는 버리고 방향만 가져오며, 크기 m은 처음 길이 5 그대로입니다.",
      mentions: ["방향만", "크기 m"],
    },
    {
      label: "곱하기",
      title: "방향에 크기 m을 곱합니다",
      subtitle: "5 × (3, 5) ÷ 5.83",
      diagram: {
        nodes: [BASE, ADAPTER, LORA, LEN, DIR, MAG, DORA],
        edges: [{ from: "adapter", to: "base" }, { from: "base", to: "lora" }, { from: "lora", to: "len", dir: "none" }, { from: "lora", to: "dir" }, { from: "dir", to: "mag", dir: "none" }, { from: "dir", to: "dora", label: "× m" }],
        highlight: ["dora"],
      },
      takeaway: "방향에 m을 곱한 **DoRA 열**은 (2.57, 4.29)입니다",
      narration: "방향에 크기 m을 곱하면 DoRA 열은 (2.57, 4.29)가 됩니다.",
      mentions: ["DoRA 열", "(2.57, 4.29)"],
    },
    {
      label: "비교",
      title: "방향은 같고 길이만 다릅니다",
      subtitle: "크기는 어댑터와 분리되어 따로 배웁니다",
      diagram: {
        nodes: [BASE, ADAPTER, LORA, LEN, DIR, MAG, DORA, CMP],
        edges: [{ from: "adapter", to: "base" }, { from: "base", to: "lora" }, { from: "lora", to: "len", dir: "none" }, { from: "lora", to: "dir" }, { from: "dir", to: "mag", dir: "none" }, { from: "dir", to: "dora" }, { from: "dora", to: "cmp", dir: "none" }],
        highlight: ["cmp"],
      },
      takeaway: "두 열은 방향이 같고 길이만 **5.83 대 5**로 다릅니다",
      narration: "두 열을 비교하면 방향은 같고 길이만 5.83 대 5로 다릅니다.",
      mentions: ["비교", "5.83 대 5"],
    },
  ],
};
