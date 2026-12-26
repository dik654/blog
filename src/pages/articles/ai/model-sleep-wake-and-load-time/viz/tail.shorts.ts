import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/** 본문 대응: wake-time(깨우는 시간은 꼬리에 얹힌다). 5%, 0.64·2.67초, 지연 목표 1초는 모두 설명용 가정이다. */
export const MODEL_WAKE_TAIL_SHORT: ShortExplainerSpec = {
  id: "model-wake-tail",
  tag: "첫 토큰 지연",
  question: "깨우는 시간은 누가 낼까?",
  scenes: [
    {
      label: "두 갈래",
      title: "깨우는 시간은 재운 모델의 요청만 낸다",
      subtitle: "요청의 5%가 재운 모델로",
      diagram: {
        nodes: [row("hot", "깨어 있는 모델", "대부분의 요청: 추가 지연 없음", 0, "muted"), row("cold", "재운 모델", "요청의 5%: 0.64초 더", 1, "accent")],
        edges: [],
        highlight: ["cold"],
      },
      takeaway: "**재운 모델**의 요청만 0.64초를 더 기다린다",
      narration: "깨어 있는 모델로 가는 요청은 그대로이고, 재운 모델로 가는 5%의 요청은 CPU 메모리에서 올리는 0.64초를 첫 토큰 지연에 더해 받는다.",
      mentions: ["깨어 있는 모델", "재운 모델", "0.64초"],
    },
    {
      label: "평균",
      title: "평균으로 보면 작아 보인다",
      subtitle: "0.05 × 0.64",
      diagram: {
        nodes: [row("hot", "깨어 있는 모델", "대부분의 요청: 추가 지연 없음", 0, "muted"), row("cold", "재운 모델", "요청의 5%: 0.64초 더", 1), row("avg", "평균 증가", "0.05 × 0.64 = 32 ms", 2, "accent")],
        edges: [{ from: "cold", to: "avg" }],
        highlight: ["avg"],
      },
      takeaway: "**평균 증가**는 32 ms뿐이다",
      narration: "5%에 0.64초를 곱한 평균 증가는 32 ms다. 그래도 재운 모델을 부른 사람은 0.64초 전체를 기다린다.",
      mentions: ["평균 증가", "32 ms", "재운 모델"],
    },
    {
      label: "디스크",
      title: "깨우는 곳이 느리면 둘 다 커진다",
      subtitle: "디스크에서 2.67초",
      diagram: {
        nodes: [row("hot", "깨어 있는 모델", "대부분의 요청: 추가 지연 없음", 0, "muted"), row("cold", "재운 모델", "요청의 5%: 2.67초 더", 1, "warn"), row("avg", "평균 증가", "0.05 × 2.67 ≈ 133 ms", 2, "accent")],
        edges: [{ from: "cold", to: "avg" }],
        highlight: ["cold", "avg"],
      },
      takeaway: "디스크에서 깨우면 **평균 증가**는 133 ms다",
      narration: "디스크에서 깨우면 평균 증가가 약 133 ms로 늘고, 재운 모델의 요청은 2.67초를 더 기다린다.",
      mentions: ["평균 증가", "재운 모델", "133 ms"],
    },
    {
      label: "지연 목표",
      title: "재울 모델은 지연 목표로도 고른다",
      subtitle: "목표 1초",
      diagram: {
        nodes: [row("hot", "깨어 있는 모델", "대부분의 요청: 추가 지연 없음", 0, "muted"), row("cold", "재운 모델", "CPU 0.64초 · 디스크 2.67초", 1), row("avg", "평균 증가", "32 ms · 133 ms", 2, "muted"), row("goal", "지연 목표 1초", "디스크·원격은 첫 요청부터 넘음", 3, "warn")],
        edges: [{ from: "cold", to: "avg" }],
        highlight: ["goal"],
      },
      takeaway: "**지연 목표 1초**면 디스크 깨우기는 어긋난다",
      narration: "지연 목표 1초 앞에서 재는 것은 평균 증가가 아니라 재운 모델의 요청이 겪는 시간이다. 디스크와 원격은 첫 요청부터 목표를 넘는다.",
      mentions: ["지연 목표 1초", "평균 증가", "재운 모델"],
    },
  ],
};
