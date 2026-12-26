import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[row], w: 284, tone });
const job = N("job", "새 Job", "24장 한꺼번에", 0, "accent");

/** 본문 대응: overview. 빈 GPU와 3시간은 설명용 가정이다. */
export const MULTIKUEUE_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "multikueue-start",
  tag: "여러 클러스터",
  question: "A를 고르면 될까?",
  scenes: [
    {
      label: "A 고름",
      title: "사람은 커 보이는 A를 고르기 쉽다",
      subtitle: "Job은 24장이 필요하다",
      diagram: { nodes: [job, N("a", "클러스터 A", "빈 16장", 1)], edges: [{ from: "job", to: "a" }], highlight: ["a"] },
      takeaway: "**클러스터 A**의 빈 16장은 24에 못 미친다",
      narration: "새 Job은 8장 Pod 세 개가 한꺼번에 있어야 시작한다. 클러스터 A의 빈 GPU는 16장이다.",
      mentions: ["새 Job", "클러스터 A"],
    },
    {
      label: "3시간",
      title: "A를 골랐다면 3시간을 기다린다",
      subtitle: "앞선 일이 끝나야 8장이 빈다",
      diagram: { nodes: [job, N("a", "클러스터 A", "3시간 대기", 1, "warn")], edges: [{ from: "job", to: "a", dashed: true }], highlight: ["a"] },
      takeaway: "**클러스터 A**에서는 3시간 뒤에야 시작한다",
      narration: "앞선 일이 끝나는 3시간 뒤에야 클러스터 A의 빈 GPU가 24장이 된다(가정).",
      mentions: ["클러스터 A"],
    },
    {
      label: "B가 있다",
      title: "지금 24장을 줄 수 있는 곳은 B뿐이다",
      subtitle: "열어 봐야 아는 사실",
      diagram: { nodes: [job, N("a", "클러스터 A", "빈 16장", 1, "muted"), N("b", "클러스터 B", "빈 28장", 2, "accent"), N("c", "클러스터 C", "빈 8장", 3, "muted")], edges: [{ from: "job", to: "a", dashed: true }, { from: "a", to: "b", dir: "none", dashed: true }], highlight: ["b"] },
      takeaway: "**클러스터 B**는 빈 28장이라 바로 받는다",
      narration: "클러스터 B는 28장이 비어 바로 받을 수 있지만, 클러스터 C까지 하나씩 열어 봐야 그것을 안다. 곳이 늘수록 이 확인이 사람의 일이 된다.",
      mentions: ["클러스터 B", "클러스터 C"],
    },
  ],
};
