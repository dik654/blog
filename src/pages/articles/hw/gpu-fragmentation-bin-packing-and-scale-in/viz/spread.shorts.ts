import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });
/** 두 칸 격자의 상자(col 0·1, 줄 i). */
const cell = (id: string, label: string, role: string, col: 0 | 1, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[i], tone });

/**
 * 본문 대응: why-fragments, bin-packing-scoring. 노드 4대(노드당 GPU 8장)에 2 GPU 파드 8개를 퍼뜨릴 때와 모을 때.
 * 점수는 문서의 직선 shape(사용률 0→0점, 100→10점)에 2 GPU 파드를 더한 사용률로 계산한 값. 모두 설명용 가정이다.
 */
export const SPREAD_VS_PACK_SHORT: ShortExplainerSpec = {
  id: "gpu-spread-vs-pack",
  tag: "GPU 조각남 · 배치",
  question: "빈 GPU가 16장인데 왜 8장짜리가 안 들어갈까?",
  scenes: [
    {
      label: "퍼진 배치",
      title: "노드마다 4장씩 비어 있습니다",
      subtitle: "2 GPU 파드 8개가 번갈아 퍼진 결과",
      diagram: {
        nodes: [cell("a", "노드 A", "사용 4 · 빈 4", 0, 0), cell("b", "노드 B", "사용 4 · 빈 4", 1, 0), cell("c", "노드 C", "사용 4 · 빈 4", 0, 1), cell("d", "노드 D", "사용 4 · 빈 4", 1, 1), row("big", "8 GPU 파드", "들어갈 자리를 찾는 중", 2, "warn")],
        edges: [],
        highlight: ["a", "b", "c", "d", "big"],
      },
      takeaway: "빈 GPU는 **노드 A~D**에 4장씩 흩어져 있습니다",
      narration: "노드 A에서 D까지 모두 사용 4장, 빈 4장입니다. 8 GPU 파드가 이 클러스터에 들어갈 자리를 찾습니다.",
      mentions: ["노드 A", "8 GPU 파드"],
    },
    {
      label: "합계",
      title: "합계는 16장인데 한 노드는 최대 4장입니다",
      subtitle: "파드는 노드 하나 안에서만 돕니다",
      diagram: {
        nodes: [row("sum", "빈 GPU 합계", "4 + 4 + 4 + 4 = 16장", 0, "base"), row("max", "노드 하나의 빈 GPU", "최대 4장", 1, "warn"), row("big", "8 GPU 파드", "들어갈 노드 0대 → Pending", 2, "warn")],
        edges: [{ from: "sum", to: "max", dir: "none", dashed: true }, { from: "max", to: "big" }],
        highlight: ["max", "big"],
      },
      takeaway: "합계가 아니라 **노드 하나의 빈 GPU**가 기준입니다",
      narration: "빈 GPU 합계는 16장이지만 노드 하나가 줄 수 있는 최대는 4장입니다. 8 GPU 파드는 들어갈 노드가 없어 Pending에 머뭅니다.",
      mentions: ["빈 GPU 합계", "노드 하나의 빈 GPU", "8 GPU 파드"],
    },
    {
      label: "기본 점수",
      title: "기본 점수는 덜 찬 노드를 고릅니다",
      subtitle: "LeastAllocated, 2 GPU 파드의 경우",
      diagram: {
        nodes: [cell("a", "노드 A", "사용 4 → 점수 2.5", 0, 0, "base"), cell("b", "노드 B", "사용 0 → 점수 7.5", 1, 0, "accent")],
        edges: [],
        marks: [
          { x: 144, y: 84, text: "LeastAllocated", tone: "accent", anchor: "middle" },
          { x: 144, y: 108, text: "덜 찬 노드 B를 고름", tone: "accent", anchor: "middle" },
        ],
        highlight: ["b"],
      },
      takeaway: "**LeastAllocated**는 한가한 노드에 높은 점수를 줍니다",
      narration: "기본 전략 LeastAllocated는 GPU를 덜 쓴 노드 B에 7.5점, 절반을 쓴 노드 A에 2.5점을 줍니다. 새 파드는 늘 한가한 노드로 가서 조각이 퍼집니다.",
      mentions: ["LeastAllocated", "노드 A", "노드 B"],
    },
    {
      label: "뒤집기",
      title: "점수 방향을 뒤집으면 찬 노드를 고릅니다",
      subtitle: "MostAllocated",
      diagram: {
        nodes: [cell("a", "노드 A", "사용 4 → 점수 7.5", 0, 0, "accent"), cell("b", "노드 B", "사용 0 → 점수 2.5", 1, 0, "base")],
        edges: [],
        marks: [
          { x: 144, y: 84, text: "MostAllocated", tone: "accent", anchor: "middle" },
          { x: 144, y: 108, text: "많이 찬 노드 A를 고름", tone: "accent", anchor: "middle" },
        ],
        highlight: ["a"],
      },
      takeaway: "**MostAllocated**는 이미 쓴 노드에 점수를 줍니다",
      narration: "MostAllocated로 바꾸면 사용률이 높은 노드 A가 7.5점으로 이깁니다. 파드는 이미 쓰던 노드를 먼저 채웁니다.",
      mentions: ["MostAllocated", "노드 A"],
    },
    {
      label: "모은 배치",
      title: "같은 파드 8개가 두 노드를 꽉 채웁니다",
      subtitle: "나머지 두 노드는 통째로 비어 있습니다",
      diagram: {
        nodes: [cell("a", "노드 A", "사용 8 · 빈 0", 0, 0, "muted"), cell("b", "노드 B", "사용 8 · 빈 0", 1, 0, "muted"), cell("c", "노드 C", "사용 0 · 빈 8", 0, 1, "accent"), cell("d", "노드 D", "사용 0 · 빈 8", 1, 1, "accent")],
        edges: [],
        highlight: ["c", "d"],
      },
      takeaway: "노드 A와 B는 **가득** 차고 C와 D는 비었습니다",
      narration: "같은 파드 8개를 모으면 노드 A와 B가 가득 차고 노드 C와 D가 통째로 비어 있게 됩니다.",
      mentions: ["노드 A", "노드 C"],
    },
    {
      label: "들어감",
      title: "비어 있는 노드 C로 8 GPU 파드가 들어갑니다",
      subtitle: "조각이 모였기 때문입니다",
      diagram: {
        nodes: [cell("a", "노드 A", "사용 8 · 빈 0", 0, 0, "muted"), cell("b", "노드 B", "사용 8 · 빈 0", 1, 0, "muted"), cell("c", "노드 C", "사용 0 · 빈 8", 0, 1, "accent"), cell("d", "노드 D", "사용 0 · 빈 8", 1, 1, "base"), row("big", "8 GPU 파드", "노드 C에 들어감", 2, "accent")],
        edges: [{ from: "c", to: "big", dir: "none" }],
        highlight: ["big"],
      },
      takeaway: "**빈 노드 C**가 남아 8 GPU 파드가 들어갑니다",
      narration: "노드 C가 통째로 비어 있으니 8 GPU 파드가 노드 C로 들어갑니다. 노드 A는 이미 가득 차 있습니다.",
      mentions: ["노드 C", "8 GPU 파드", "노드 A"],
    },
    {
      label: "대가",
      title: "대가는 노드 하나가 죽을 때의 피해입니다",
      subtitle: "파드 4개 대 2개",
      diagram: {
        nodes: [row("pack", "모은 배치", "노드 A가 죽으면 파드 4개 손실", 0, "warn"), row("spread", "퍼진 배치", "노드 A가 죽으면 파드 2개 손실", 1, "base")],
        edges: [{ from: "pack", to: "spread", dir: "none", dashed: true }],
        marks: [{ x: 144, y: 150, text: "선택: 요청 크기 분포로 정함", tone: "accent", anchor: "middle" }],
        highlight: ["pack"],
      },
      takeaway: "모으면 **파드 4개**를 한 번에 잃습니다",
      narration: "모은 배치는 노드 A가 죽으면 파드 4개를 한꺼번에 잃고 퍼진 배치는 2개를 잃습니다. 큰 요청이 얼마나 오는지로 선택합니다.",
      mentions: ["모은 배치", "퍼진 배치", "노드 A"],
    },
  ],
};
