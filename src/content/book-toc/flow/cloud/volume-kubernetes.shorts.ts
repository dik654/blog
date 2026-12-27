import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(3권 Kubernetes) 흐름. 책 층 3권 장면(C0·R1)의 확대다.
 * 본문 대응: 목차 원장 3권의 한 부(cloud-kubernetes-part). 부가 하나라 도입과 정리 장면을 앞뒤에 둔다.
 */
const ZOOM = { path: ["Cloud", "Kubernetes"], origin: { x: 66, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "Pod 하나", role, x: C[0], y: R[0], tone });
const P1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p1", label: "Pod의 일생", role: "저장에서 교체", x: C[1], y: R[0], tone });

export const CLOUD_VOLUME_KUBERNETES_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-vol-kube",
  tag: "3권 Kubernetes",
  question: "Pod는 어떻게 요청을 받나?",
  scenes: [
    {
      label: "출발",
      title: "Pod를 두 개에서 세 개로 늘린다",
      subtitle: "3권의 흐름: 저장에서 교체까지",
      diagram: {
        nodes: [REQ("아직 없음"), P1(), { id: "now", label: "Pod 두 개", role: "이미 돌고 있음", x: C[1], y: R[1], tone: "store" }],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**Pod 하나**를 늘려 달라고 적어도 바로 생기지 않는다",
      narration: "이미 Pod 두 개가 도는 Deployment에 replicas 3을 적는다. 세 번째 Pod 하나는 아직 없고, 용량도 그대로다.",
      mentions: ["Pod 하나", "아직"],
    },
    {
      label: "1부",
      title: "저장되고, 배치되고, 돌다가 교체된다",
      subtitle: "다음 층에서 확대: 1부의 세 장",
      diagram: {
        nodes: [REQ("저장된 뒤 실행"), P1("accent"), { id: "now", label: "Pod 두 개", role: "이미 돌고 있음", x: C[1], y: R[1], tone: "muted" }],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**Pod의 일생**을 API 저장부터 교체까지 따라간다",
      narration: "Pod의 일생은 API에 저장되는 데서 시작한다. Node가 정해지고 컨테이너가 돌면 요청을 받으며, 나중에는 새 것으로 교체된다.",
      mentions: ["Pod의 일생", "저장", "교체"],
    },
    {
      label: "정리",
      title: "마지막 초록불 다음 칸에서 원인을 찾는다",
      subtitle: "3권에서 가져갈 순서",
      diagram: {
        nodes: [REQ("Ready가 되어 받음"), P1("accent"), { id: "now", label: "Pod 세 개", role: "Ready가 되면", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1", "now"],
      },
      takeaway: "**Pod의 일생**에서 처음 실패한 칸이 조사할 곳이다",
      narration: "저장, 배치, 실행, 준비를 차례로 확인한다. Pod 하나가 요청을 받지 못하면 Pod의 일생 가운데 마지막으로 통과한 칸의 다음을 연다.",
      mentions: ["Pod의 일생", "Pod 하나"],
    },
  ],
};
