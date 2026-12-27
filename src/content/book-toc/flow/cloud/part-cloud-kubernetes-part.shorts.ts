import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(3권 1부 Pod 하나의 일생) 흐름. 권 층 1부 장면(C1·R0)의 확대다.
 * 본문 대응: 목차 원장의 세 장(k8s-whole-path → k8s-place-and-size → k8s-run-and-change).
 * 장 칸은 C1·R0, C1·R1, C0·R1 순서다(장이 셋이라 셋째 칸은 C0·R1).
 */
const ZOOM = { path: ["Cloud", "Kubernetes", "Pod의 일생"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "Pod 하나", role, x: C[0], y: R[0], tone });
const C1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "전체 경로", role: "API에서 요청", x: C[1], y: R[0], tone });
const C2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "배치와 자원", role: "Node를 고름", x: C[1], y: R[1], tone });
const C3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c3", label: "상태와 교체", role: "멈추고 바뀜", x: C[0], y: R[1], tone });

export const CLOUD_PART_KUBERNETES_PART_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-part-kube",
  tag: "1부 Pod의 일생",
  question: "세 번째 Pod는 어디 있나?",
  scenes: [
    {
      label: "문제",
      title: "replicas 3을 적었는데 용량은 그대로다",
      subtitle: "1부의 흐름: 전체를 보고 확대",
      diagram: {
        nodes: [REQ("원하는 상태만"), C1(), C2(), C3(), { id: "want", label: "replicas 3", role: "지금은 2개", x: C[0], y: R[2], tone: "store" }],
        zoom: ZOOM,
        highlight: ["req", "want"],
      },
      takeaway: "**Pod 하나**는 replicas 3을 적는다고 바로 생기지 않는다",
      narration: "Pod 두 개가 도는 Deployment를 replicas 3으로 늘린다. 세 번째 Pod 하나가 일을 시작하기까지는 여러 기록이 차례로 쌓여야 한다.",
      mentions: ["Pod 하나", "replicas 3"],
    },
    {
      label: "1장",
      title: "API 저장에서 요청 전달까지 한 번에 본다",
      subtitle: "다음 층에서 확대: 1장의 세 글",
      diagram: {
        nodes: [REQ("API에 저장됨"), C1("accent"), C2(), C3()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**전체 경로**에서 첫 실패 지점을 찾는다",
      narration: "전체 경로는 API에 상태를 적는 데서 출발한다. controller가 Pod 객체를 만들고, scheduler와 kubelet을 거쳐 EndpointSlice에 주소가 오르면 요청이 온다.",
      mentions: ["전체 경로", "API", "요청"],
    },
    {
      label: "2장",
      title: "만들고, Node를 고르고, 한도를 건다",
      subtitle: "다음 층에서 확대: 2장의 세 글",
      diagram: {
        nodes: [REQ("Node를 기다림"), C1(), C2("accent"), C3(), { id: "pend", label: "Pending", role: "CPU 18%", x: C[1], y: R[2], tone: "warn" }],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2", "pend"],
      },
      takeaway: "**배치와 자원**이 맞아야 Pod가 Node에 앉는다",
      narration: "배치와 자원 단계에서 scheduler는 requests를 읽어 Node를 고른다. (가정) 자리가 모자라면 CPU 사용률이 18%여도 Pod는 Pending에 남는다.",
      mentions: ["배치와 자원", "Node", "Pending"],
    },
    {
      label: "3장",
      title: "멈춘 상태를 읽고, 볼륨을 붙이고, 교체한다",
      subtitle: "다음 층에서 확대: 3장의 네 글",
      diagram: {
        nodes: [REQ("돌다가 교체됨"), C1(), C2(), C3("accent"), { id: "loop", label: "RESTARTS 200", role: "다시 대기", x: C[1], y: R[2], tone: "warn" }],
        edges: [{ from: "c2", to: "c3" }],
        pulses: [{ from: "c2", to: "c3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c3", "loop"],
      },
      takeaway: "**상태와 교체**까지 읽어야 일생이 닫힌다",
      narration: "Node에 앉은 Pod도 RESTARTS 200처럼 재시작만 되풀이할 수 있다. 상태와 교체에서는 멈춘 까닭을 읽고 저장 공간을 붙인 뒤, 새 것으로 바꾸면서 요청이 끊기지 않게 한다.",
      mentions: ["상태와 교체", "Pod", "RESTARTS 200"],
    },
  ],
};
