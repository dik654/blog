import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const row = (id: string, label: string, role: string, i: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, tone });
const fill = row("fill", "꽉 채우기", "새로 오는 파드를 모음", 0, "muted");

/** 본문 대응: limits. */
export const FRAG_LIMITS_SHORT: ShortExplainerSpec = {
  id: "gpu-frag-limits",
  tag: "GPU 조각남 · 한계",
  question: "무엇이 남을까?",
  scenes: [
    {
      label: "기존 배치",
      title: "이미 흩어진 파드는 그대로 있다",
      subtitle: "한 번 놓인 파드",
      diagram: { nodes: [fill, row("old", "이미 놓인 파드", "옮기거나 다시 만들어야 함", 1, "warn")], edges: [{ from: "fill", to: "old", dashed: true, dir: "none" }], highlight: ["old"] },
      takeaway: "**꽉 채우기**는 **이미 놓인 파드**를 옮기지 않는다",
      narration: "꽉 채우기는 새로 오는 파드에만 작용한다. 이미 놓인 파드는 스케줄러가 다시 보지 않는다.",
      mentions: ["꽉 채우기", "이미 놓인 파드"],
    },
    {
      label: "크기 섞임",
      title: "드문 8장 요청이 가장 까다롭다",
      subtitle: "1·2·4·8장이 섞인 경우",
      diagram: { nodes: [fill, row("often", "8장이 자주 오면", "노드 집단을 나눔", 1), row("rare", "8장이 드물면", "이 점수 설정", 2, "accent")], edges: [{ from: "fill", to: "often", dir: "none", dashed: true }, { from: "often", to: "rare", dir: "none", dashed: true }], highlight: ["often", "rare"] },
      takeaway: "**8장이 드물면** 점수 설정, 자주 오면 분리",
      narration: "요청 크기가 섞인 환경에서 8장이 자주 오면 노드 집단을 나누는 편이 단순하고, 8장이 드물면 이 글의 설정이 낫다.",
      mentions: ["8장이 드물면"],
    },
    {
      label: "함께 시작",
      title: "여러 파드가 함께 시작해야 하면 부족하다",
      subtitle: "일부만 자리를 잡는 교착",
      diagram: { nodes: [fill, row("part", "일부 파드만 배치", "나머지를 기다림", 1, "warn"), row("gang", "함께 스케줄", "따로 필요한 방식", 2, "accent")], edges: [{ from: "fill", to: "part" }, { from: "part", to: "gang" }], highlight: ["gang"] },
      takeaway: "교착은 **함께 스케줄**하는 방식이 푼다",
      narration: "일부 파드만 배치되어 나머지를 기다리면 교착이 생긴다. 함께 스케줄하는 방식은 Kubernetes와 Slurm 글에서 다룬다.",
      mentions: ["일부 파드만 배치", "함께 스케줄"],
    },
  ],
};
