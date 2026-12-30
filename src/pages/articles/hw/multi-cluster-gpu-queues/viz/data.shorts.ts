import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[row], w: 284, tone });
const a = N("a", "클러스터 A", "데이터 2 TB", 0, "store");

/** 본문 대응: data. 2 TB, 10 Gbit/s, 3시간은 설명용 가정이다. */
export const MULTIKUEUE_DATA_SHORT: ShortExplainerSpec = {
  id: "multikueue-data",
  tag: "데이터 위치",
  question: "옮기면 이득일까?",
  scenes: [
    {
      label: "자리만",
      title: "큐는 GPU 자리만 보고 B를 고른다",
      subtitle: "데이터는 A에 있다",
      diagram: { nodes: [a, N("b", "클러스터 B", "Job 수락", 1, "accent")], edges: [{ from: "a", to: "b", dashed: true }], highlight: ["b"] },
      takeaway: "**클러스터 B**가 먼저 작업을 받으면 데이터도 옮겨야 한다",
      narration: "데이터는 클러스터 A에 있는데 클러스터 B가 먼저 Job을 수락한다.",
      mentions: ["클러스터 A", "클러스터 B"],
    },
    {
      label: "26.7분",
      title: "2 TB를 옮기는 데 약 26.7분이 든다",
      subtitle: "16,000 Gbit ÷ 10 Gbit/s",
      diagram: { nodes: [a, N("b", "클러스터 B", "받는 중", 1), N("t", "옮기는 시간", "1,600초", 2, "warn")], edges: [{ from: "a", to: "b", label: "2 TB" }, { from: "b", to: "t", dir: "none" }], pulses: [{ from: "a", to: "b", kind: "payload" }], highlight: ["t"] },
      takeaway: "**옮기는 시간**은 이상적으로 1,600초다",
      narration: "같은 대역폭을 끝까지 유지하면 데이터를 옮기는 시간은 1,600초, 곧 26.7분이다.",
      mentions: ["옮기는 시간"],
    },
    {
      label: "판정",
      title: "데이터 전송에 걸리는 시간보다 대기 시간을 더 많이 줄일 수 있을까?",
      subtitle: "180분이면 이득, 5분이면 손해",
      diagram: { nodes: [a, N("t", "옮기는 시간", "26.7분", 1, "warn"), N("win", "대기 시간 3시간 단축", "153.3분 이득", 2, "accent"), N("lose", "대기 시간 5분 단축", "21.7분 손해", 3, "muted")], edges: [{ from: "a", to: "t" }, { from: "t", to: "win", dir: "none", dashed: true }, { from: "win", to: "lose", dir: "none", dashed: true }], highlight: ["win", "lose"] },
      takeaway: "대기 시간을 **3시간** 줄이면 이득이지만 **5분**만 줄이면 손해다",
      narration: "대기 시간을 3시간 줄이면 전송 시간을 빼고도 180 − 26.7, 곧 153.3분을 아낀다. 대기 시간이 5분만 줄어들면 오히려 21.7분 더 걸린다.",
      mentions: ["대기 시간", "3시간", "5분"],
    },
  ],
};
