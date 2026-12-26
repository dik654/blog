import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[row], w: 284, tone });
const mgr = N("mgr", "관리 클러스터", "연결·동기화", 0, "accent");
const work = N("work", "작업 클러스터", "실제 실행", 1);

/** 본문 대응: roles. */
export const MULTIKUEUE_ROLES_SHORT: ShortExplainerSpec = {
  id: "multikueue-roles",
  tag: "두 역할",
  question: "누가 무엇을 맡나?",
  scenes: [
    {
      label: "나눔",
      title: "한쪽은 잇고 한쪽은 돌린다",
      subtitle: "작업 클러스터는 독립된 Kueue",
      diagram: { nodes: [mgr, work], edges: [{ from: "mgr", to: "work", dir: "both" }], highlight: ["mgr", "work"] },
      takeaway: "**관리 클러스터**는 객체를 만들고 지켜본다",
      narration: "관리 클러스터는 원격 Workload와 Job을 만들고 지켜보며 상태를 맞춘다. 작업 클러스터는 그 객체를 받아 실행한다.",
      mentions: ["관리 클러스터", "작업 클러스터"],
    },
    {
      label: "설정",
      title: "설정 객체 셋이 둘을 잇는다",
      subtitle: "자격 증명, 목록, 연결",
      diagram: { nodes: [mgr, work, N("cfg", "접속 설정", "Cluster·Config", 2), N("chk", "대기열 연결", "AdmissionCheck", 3, "store")], edges: [{ from: "mgr", to: "work", dir: "both" }, { from: "cfg", to: "chk" }], highlight: ["cfg", "chk"] },
      takeaway: "AdmissionCheck로 **대기열 연결**을 하면 보낼 곳이 된다",
      narration: "MultiKueueCluster와 MultiKueueConfig가 접속 설정을 담고, AdmissionCheck가 관리 쪽 대기열을 이 방식에 연결한다.",
      mentions: ["접속 설정", "대기열 연결", "AdmissionCheck"],
    },
    {
      label: "Job 종류",
      title: "보낼 수 있는 Job 종류가 정해져 있다",
      subtitle: "batch Job, JobSet, MPIJob 등",
      diagram: { nodes: [mgr, work, N("cfg", "접속 설정", "Secret 권장", 2, "muted"), N("job", "지원 Job", "gang Job 사례", 3, "accent")], edges: [{ from: "mgr", to: "work", dir: "both" }, { from: "cfg", to: "job", dir: "none", dashed: true }], highlight: ["job"] },
      takeaway: "이 글의 사례는 GPU를 gang으로 쓰는 **지원 Job**이다",
      narration: "batch/Job, JobSet, Kubeflow Job, KubeRay, MPIJob, 일반 Pod 등이 지원 Job이다. 접속 설정은 Secret이나 ClusterProfile이 운영에 권장된다.",
      mentions: ["지원 Job", "접속 설정"],
    },
  ],
};
