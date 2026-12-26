import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const row = (id: string, label: string, role: string, i: 0 | 1 | 2, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, tone });

/** 본문 대응: limits. */
export const MULTIKUEUE_LIMITS_SHORT: ShortExplainerSpec = {
  id: "multikueue-limits",
  tag: "깨지는 곳",
  question: "어디서 어긋날까?",
  scenes: [
    {
      label: "문서 한계",
      title: "문서가 직접 적은 한계가 있다",
      subtitle: "관리 클러스터와 일부 Job",
      diagram: { nodes: [row("self", "관리 클러스터", "작업 클러스터가 되지 못함", 0, "warn"), row("sts", "StatefulSet 등", "상태가 어긋날 수 있음", 1, "warn")], highlight: ["self", "sts"] },
      takeaway: "**StatefulSet 등**은 Workload 상태를 확인한다",
      narration: "관리 클러스터는 스스로 작업 클러스터가 되지 못한다. StatefulSet 등 상태 반영 장치가 없는 종류는 관리 쪽 상태가 어긋날 수 있다.",
      mentions: ["관리 클러스터", "StatefulSet 등"],
    },
    {
      label: "먼저 수락",
      title: "먼저 받는 곳이 가장 맞는 곳은 아니다",
      subtitle: "흩어진 노드가 이기는 경우",
      diagram: { nodes: [row("self", "관리 클러스터", "먼저 받은 곳을 기록", 0, "muted"), row("first", "먼저 수락한 곳", "8장 노드가 흩어짐", 1, "warn"), row("rule", "배치 설정", "작업 클러스터에서 해결", 2, "accent")], edges: [{ from: "self", to: "first" }, { from: "first", to: "rule" }], highlight: ["first", "rule"] },
      takeaway: "위치 제약은 **배치 설정**으로 푼다",
      narration: "먼저 수락한 곳의 8장 노드가 흩어져 있으면 통신이 느려질 수 있다. 이는 큐가 아니라 작업 클러스터의 배치 설정이 풀 문제다.",
      mentions: ["먼저 수락한 곳", "배치 설정"],
    },
    {
      label: "안 적힌 것",
      title: "문서가 말하지 않은 경우가 남는다",
      subtitle: "동시 수락, 관리 장애",
      diagram: { nodes: [row("self", "동시 수락", "동작이 안 적힘", 0, "muted"), row("first", "관리 클러스터 장애", "동작이 안 적힘", 1, "warn"), row("rule", "새 일의 길 하나", "이 글이 읽은 위험", 2, "accent")], edges: [{ from: "first", to: "rule" }], highlight: ["rule"] },
      takeaway: "**새 일의 길 하나**는 문서가 확인한 내용이 아니다",
      narration: "동시 수락과 관리 클러스터 장애 때의 동작은 문서에 없다. 새 일의 길 하나에 몰린다는 위험은 구조에서 이 글이 읽어 낸 것이다.",
      mentions: ["동시 수락", "관리 클러스터 장애", "새 일의 길 하나"],
    },
  ],
};
