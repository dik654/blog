import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[row], w: 284, tone });

/** 본문 대응: borrow-vs-dispatch. */
export const MULTIKUEUE_BORROW_SHORT: ShortExplainerSpec = {
  id: "multikueue-borrow",
  tag: "빌리기와 보내기",
  question: "무엇이 움직일까?",
  scenes: [
    {
      label: "빌리기",
      title: "같은 cohort의 대기열끼리 몫을 빌린다",
      subtitle: "움직이는 것은 숫자",
      diagram: { nodes: [N("q1", "대기열 1", "안 쓰는 몫", 0), N("q2", "대기열 2", "몫을 빌림", 1, "accent")], edges: [{ from: "q1", to: "q2", label: "몫" }], highlight: ["q2"] },
      takeaway: "**대기열 2**가 안 쓰는 몫을 빌린다",
      narration: "대기열 1의 안 쓰는 몫을 대기열 2가 빌려 쓴다. 빌릴 수 있는 양은 borrowingLimit이 막는다.",
      mentions: ["대기열 1", "대기열 2"],
    },
    {
      label: "보내기",
      title: "클러스터 사이에서는 일이 움직인다",
      subtitle: "Workload와 Job",
      diagram: { nodes: [N("q1", "대기열 1", "안 쓰는 몫", 0, "muted"), N("q2", "대기열 2", "몫을 빌림", 1, "muted"), N("mgr", "관리 클러스터", "일을 냄", 2), N("work", "작업 클러스터", "일을 받음", 3, "accent")], edges: [{ from: "mgr", to: "work", label: "일" }], pulses: [{ from: "mgr", to: "work", kind: "payload" }], highlight: ["mgr", "work"] },
      takeaway: "**작업 클러스터**로는 일 자체가 건너간다",
      narration: "MultiKueue에서는 몫이 아니라 일이 관리 클러스터에서 작업 클러스터로 간다.",
      mentions: ["관리 클러스터", "작업 클러스터"],
    },
    {
      label: "되찾기",
      title: "되찾는 방법도 서로 다르다",
      subtitle: "선점과 자체 큐 규칙",
      diagram: { nodes: [N("q1", "대기열 1", "선점으로 회수", 0, "accent"), N("q2", "대기열 2", "몫을 빌림", 1, "muted"), N("mgr", "관리 클러스터", "일을 냄", 2, "muted"), N("work", "작업 클러스터", "자기 규칙", 3, "accent")], edges: [{ from: "q2", to: "q1", label: "회수" }, { from: "mgr", to: "work", dir: "none", dashed: true }], highlight: ["q1", "work"] },
      takeaway: "빌린 몫은 **선점으로 회수**하고 보낸 일은 받은 곳이 다룬다",
      narration: "빌린 몫은 대기열 1이 reclaimWithinCohort 선점으로 되찾는다. 보낸 일은 작업 클러스터의 자기 규칙을 따른다고 읽히며, 문서에 직접 적힌 문장은 아니다.",
      mentions: ["대기열 1", "작업 클러스터"],
    },
  ],
};
