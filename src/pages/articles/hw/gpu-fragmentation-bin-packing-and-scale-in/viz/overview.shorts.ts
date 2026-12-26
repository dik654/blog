import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[row], w: 284, tone });
const cluster = N("all", "GPU 32장", "4대 × 8장", 0, "muted");
const small = N("small", "2장 파드", "8개가 실행 중", 1);

/** 본문 대응: overview. 노드 4대·2 GPU 파드 8개는 설명용 가정이다. */
export const FRAG_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "gpu-frag-start",
  tag: "GPU 조각남",
  question: "16장이 비었는데 왜?",
  scenes: [
    {
      label: "올림",
      title: "노드 4대에 2장 파드 8개를 올렸다",
      subtitle: "노드당 GPU 8장",
      diagram: { nodes: [cluster, small], edges: [{ from: "all", to: "small" }], highlight: ["small"] },
      takeaway: "**2장 파드** 8개가 GPU 16장을 쓴다",
      narration: "GPU 32장짜리 클러스터에 2장 파드 8개가 돌고 있다(설명용 가정).",
      mentions: ["2장 파드"],
    },
    {
      label: "남음",
      title: "합계로는 16장이 남아 있다",
      subtitle: "32 − 16",
      diagram: { nodes: [cluster, small, N("free", "빈 GPU", "합계 16장", 2, "accent")], edges: [{ from: "all", to: "small" }, { from: "small", to: "free" }], highlight: ["free"] },
      takeaway: "**빈 GPU**는 합계 16장이다",
      narration: "쓰는 16장을 빼면 빈 GPU도 16장이다. 8장짜리 요청을 두 번 받아도 될 것처럼 보인다.",
      mentions: ["빈 GPU"],
    },
    {
      label: "Pending",
      title: "그런데 8장 파드는 Pending에 걸린다",
      subtitle: "들어갈 노드가 없다",
      diagram: {
        nodes: [cluster, small, N("free", "빈 GPU", "합계 16장", 2), N("big", "8장 파드", "Pending", 3, "warn")],
        edges: [{ from: "all", to: "small" }, { from: "small", to: "free" }, { from: "free", to: "big", dir: "none", dashed: true }],
        highlight: ["big"],
      },
      takeaway: "합계가 충분해도 **8장 파드**는 대기한다",
      narration: "8장 파드 하나가 들어오자 스케줄러는 자리가 없다며 대기시킨다. 왜 그런지가 다음 절의 질문이다.",
      mentions: ["8장 파드"],
    },
  ],
};
