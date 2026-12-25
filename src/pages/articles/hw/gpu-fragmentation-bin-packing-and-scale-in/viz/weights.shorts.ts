import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: bin-packing-scoring(가중치가 노드 선택을 뒤집는 경우). 두 노드의 사용량과 가중치는 모두 설명용 가정이다.
 * 노드 A: GPU 4/8, CPU 8/64. 노드 B: GPU 0/8, CPU 40/64. 파드 요청 GPU 2장·CPU 8코어. 직선 shape(사용률 ÷ 10점).
 * 가중치 같을 때 A·B 모두 5.0. GPU 3 : CPU 1일 때 A (7.5×3 + 2.5)/4 = 6.25, B (2.5×3 + 7.5)/4 = 3.75.
 */
export const GPU_SCORE_WEIGHT_SHORT: ShortExplainerSpec = {
  id: "gpu-score-weights",
  tag: "GPU 조각남 · 점수 가중치",
  question: "CPU가 붐비는 노드와 GPU가 찬 노드 중 GPU 파드는 어디로 갈까?",
  scenes: [
    {
      label: "두 노드",
      title: "GPU를 쓴 노드와 CPU를 쓴 노드가 있습니다",
      subtitle: "GPU 2장 · CPU 8코어를 요청하는 파드",
      diagram: {
        nodes: [row("a", "노드 A", "GPU 4/8 · CPU 8/64 사용", 0), row("b", "노드 B", "GPU 0/8 · CPU 40/64 사용", 1), row("pod", "새 파드", "GPU 2장 · CPU 8코어 요청", 2, "accent")],
        edges: [{ from: "pod", to: "b", dashed: true }],
        highlight: ["pod"],
      },
      takeaway: "**노드 A**는 GPU가 차고, **노드 B**는 CPU가 붐빕니다",
      narration: "노드 A는 GPU를 4장 쓰고 CPU는 한가하며, 노드 B는 GPU가 비었는데 CPU를 40코어 씁니다. 새 파드를 어디에 둘지 점수로 정합니다.",
      mentions: ["노드 A", "노드 B", "새 파드"],
    },
    {
      label: "사용률",
      title: "요청을 더한 사용률은 서로 정반대입니다",
      subtitle: "(쓴 양 + 요청) ÷ 용량",
      diagram: {
        nodes: [row("a", "노드 A", "GPU 75% · CPU 25%", 0, "accent"), row("b", "노드 B", "GPU 25% · CPU 75%", 1, "accent"), row("pod", "새 파드", "GPU 2장 · CPU 8코어 요청", 2, "muted")],
        edges: [{ from: "pod", to: "b", dashed: true }],
        highlight: ["a", "b"],
      },
      takeaway: "A는 **GPU 75퍼센트**, B는 GPU 25퍼센트입니다",
      narration: "파드를 놓았을 때의 사용률은 노드 A가 GPU 75퍼센트 CPU 25퍼센트, 노드 B가 GPU 25퍼센트 CPU 75퍼센트로 정반대 모양입니다.",
      mentions: ["노드 A", "노드 B"],
    },
    {
      label: "점수",
      title: "사용률이 높을수록 높은 점수를 줍니다",
      subtitle: "직선 shape: 사용률 ÷ 10",
      diagram: {
        nodes: [row("a", "노드 A", "GPU 7.5점 · CPU 2.5점", 0), row("b", "노드 B", "GPU 2.5점 · CPU 7.5점", 1), row("pod", "새 파드", "GPU 2장 · CPU 8코어 요청", 2, "muted")],
        edges: [],
        highlight: ["a", "b"],
      },
      takeaway: "자원마다 점수가 **서로 반대**로 나옵니다",
      narration: "직선 shape는 사용률 10퍼센트마다 1점이라 노드 A는 GPU 7.5점 CPU 2.5점, 노드 B는 GPU 2.5점 CPU 7.5점을 받습니다.",
      mentions: ["노드 A", "노드 B"],
    },
    {
      label: "같은 가중치",
      title: "GPU와 CPU의 가중치가 같으면 동점입니다",
      subtitle: "(7.5 + 2.5) ÷ 2 = (2.5 + 7.5) ÷ 2",
      diagram: {
        nodes: [row("a", "노드 A", "평균 5.0점", 0), row("b", "노드 B", "평균 5.0점", 1), row("w", "가중치", "GPU 1 : CPU 1", 2, "warn")],
        edges: [{ from: "w", to: "b", dir: "none" }],
        highlight: ["w"],
      },
      takeaway: "**가중치**가 같으면 두 노드가 5.0점으로 비깁니다",
      narration: "GPU와 CPU의 가중치를 같게 두면 노드 A와 노드 B의 평균이 모두 5.0점이라 GPU를 모으려던 뜻이 점수에 드러나지 않습니다.",
      mentions: ["가중치", "노드 A", "노드 B"],
    },
    {
      label: "GPU 3배",
      title: "GPU 가중치를 3으로 키우면 A가 이깁니다",
      subtitle: "(점수 × 가중치의 합) ÷ 가중치의 합",
      diagram: {
        nodes: [row("a", "노드 A", "(22.5 + 2.5) ÷ 4 = 6.25점", 0, "accent"), row("b", "노드 B", "(7.5 + 7.5) ÷ 4 = 3.75점", 1, "muted"), row("w", "가중치", "GPU 3 : CPU 1", 2, "accent")],
        edges: [],
        highlight: ["a"],
      },
      takeaway: "**노드 A**가 6.25점으로 GPU를 모읍니다",
      narration: "가중치를 GPU 3 대 CPU 1로 두면 노드 A는 6.25점, 노드 B는 3.75점이라 GPU가 찬 노드 A가 뽑히고 노드 B의 빈 GPU는 남습니다.",
      mentions: ["노드 A", "노드 B", "가중치"],
    },
  ],
};
