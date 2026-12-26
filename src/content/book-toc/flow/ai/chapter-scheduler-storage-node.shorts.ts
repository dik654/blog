import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 3부 11장 스케줄러·스토리지·노드를 고른다) 흐름. 부 층 11장 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이다.
 * 장면 i ↔ 본문 절: kubernetes-vs-slurm-gpu-scheduling, ai-cluster-storage-io (분류 gpu, 맨 앞 장면은 도입). 16노드 사례의 숫자는 두 글의 설명용 가정 값이다.
 * 무대 틀: 요청 하나는 부 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "클러스터", "고르기"], origin: { x: 66, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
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
        nodes: [REQ("16노드 앞에"), A1("누가 먼저"), A2("어디서 읽나")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**는 **스케줄러**와 **스토리지**를 차례로 지난다",
      narration: "10장에서 같은 조합의 노드 16대를 맞췄다. 이제 요청 하나가 어느 GPU 자리를 얻는지는 스케줄러가, 무엇을 읽고 어디에 저장하는지는 스토리지가 정한다.",
      mentions: ["요청 하나", "스케줄러", "스토리지"],
    },
    {
      label: "배정",
      title: "8노드짜리 작업 넷 중 둘만 먼저 시작한다",
      subtitle: "Kubernetes와 Slurm",
      diagram: {
        nodes: [REQ("GPU 자리 대기", "base"), A1("8노드씩 둘", "accent"), A2("어디서 읽나")],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**스케줄러**는 8노드를 한 묶음으로 내줘 **8노드씩 둘**을 돌린다",
      narration: "16노드에 8노드짜리 학습 작업 네 개가 들어온 가정 사례다. 노드를 한 대씩 흩어 주면 아무도 시작하지 못할 수 있어, 스케줄러는 묶음이 다 모일 때 내주고 나머지 둘은 기다리게 한다. 계속 떠 있는 추론 서비스는 기준이 달라, 요청 하나를 받는 쪽은 따로 따진다.",
      mentions: ["스케줄러", "8노드씩 둘", "요청 하나"],
    },
    {
      label: "저장",
      title: "저장이 끝났다는 표시만으로는 복구를 믿지 못한다",
      subtitle: "AI 클러스터 스토리지",
      diagram: {
        nodes: [REQ("데이터 필요", "base"), A1("8노드씩 둘", "base"), A2("복원까지 확인", "accent")],
        edges: [{ from: "req", to: "a1" }, { from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**스토리지**는 **복원까지 확인**해야 저장이 끝난다",
      narration: "자리를 받은 작업은 데이터를 읽고 체크포인트를 쓴다. 8GiB/s를 4MiB 요청으로 읽으면 초당 2,048개가 끝나야 하고, 8TB 체크포인트는 스토리지에서 다시 읽혀야 완료다. 그래서 복원까지 확인한 세대만 남긴다.",
      mentions: ["스토리지", "복원까지 확인"],
    },
  ] satisfies ShortScene[]).map(withBranches("scheduler-storage-node")),
};
