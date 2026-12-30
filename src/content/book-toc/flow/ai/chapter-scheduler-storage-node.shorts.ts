import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 3부 11장 스케줄러·스토리지·노드를 고른다) 흐름. 부 층 11장 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이다.
 * 장면 i ↔ 본문 절: kubernetes-vs-slurm-gpu-scheduling, ai-cluster-storage-io (분류 gpu, 맨 앞 장면은 도입). 16노드 사례의 숫자는 두 글의 설명용 가정 값이다.
 * 무대 틀: GPU 작업은 부 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "클러스터", "고르기"], origin: { x: 66, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent", label = "GPU 작업"): ShortNode => ({ id: "req", label, role, x: C[0], y: R[0], tone });
const A1 = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "스케줄러", role, x: C[1], y: R[0], tone });
const A2 = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "스토리지", role, x: C[1], y: R[1], tone });

export const SCHEDULER_STORAGE_NODE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-sched-store",
  tag: "11장 배치·저장",
  question: "일과 데이터는 어디로 가나?",
  scenes: ([
    {
      label: "도착",
      title: "노드 16대는 갖췄지만 나눠 줄 규칙이 없다",
      subtitle: "자리를 받고 데이터를 읽는다",
      diagram: {
        nodes: [REQ("16노드에 배정"), A1("누가 먼저"), A2("어디서 읽나")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**스케줄러**가 **GPU 작업**에 자리를 주면 작업은 **스토리지**에 결과를 남긴다",
      narration: "10장에서 같은 조합의 노드 16대를 맞췄다. 스케줄러는 GPU 작업에 자리를 배정한다. 작업은 스토리지에서 데이터를 읽고 중간 결과를 저장한다.",
      mentions: ["GPU 작업", "스케줄러", "스토리지"],
    },
    {
      label: "배정",
      title: "8노드짜리 작업 넷 중 둘만 먼저 시작한다",
      subtitle: "Kubernetes와 Slurm",
      diagram: {
        nodes: [REQ("8노드씩 4개", "base"), A1("8노드씩 둘", "accent"), A2("어디서 읽나")],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**스케줄러**는 8노드를 한 묶음으로 내줘 **8노드씩 둘**을 돌린다",
      narration: "16노드에 8노드짜리 GPU 작업 네 개가 들어온 가정 사례다. 노드를 한 대씩 흩어 주면 아무도 시작하지 못할 수 있어, 스케줄러는 묶음이 다 모일 때 내주고 나머지 둘은 기다리게 한다. 이 사례는 학습 작업이다. 계속 떠 있는 추론 서비스는 기준이 다르다.",
      mentions: ["스케줄러", "8노드씩 둘", "GPU 작업"],
    },
    {
      label: "저장",
      title: "저장이 끝났다는 표시만으로는 복구를 믿지 못한다",
      subtitle: "AI 클러스터 스토리지",
      diagram: {
        nodes: [REQ("16대 요청", "base"), A1("16대 배정", "base"), A2("복원까지 확인", "accent"), { id: "save", label: "체크포인트", role: "8TB 저장", x: C[1], y: R[2], tone: "store" }],
        edges: [{ from: "req", to: "a1" }, { from: "save", to: "a2" }],
        pulses: [{ from: "save", to: "a2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**스토리지**에 쓴 **체크포인트**는 **복원까지 확인**한다",
      narration: "이번에는 스케줄러가 GPU 작업 하나에 노드 16대를 모두 배정했다고 하자. 4MiB씩 읽어 전체 8GiB/s를 내려면 초당 2,048건을 처리해야 한다. 스토리지에 쓴 8TB 체크포인트는 다시 읽어 복원까지 확인한 세대만 남긴다.",
      mentions: ["GPU 작업", "스케줄러", "스토리지", "체크포인트", "복원까지 확인"],
    },
  ] satisfies ShortScene[]).map(withBranches("scheduler-storage-node")),
};
