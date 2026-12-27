import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(3권 2장 배치와 자원, k8s-place-and-size). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(222, 99)다.
 * 장면 i ↔ 본문 절: kubernetes-controllers-reconcile-deployment-job, kubernetes-pod-to-node-scheduler-kubelet-notready, kubernetes-requests-limits-allocatable-qos (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_k8s-place-and-size_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["Kubernetes", "Pod의 일생", "배치와 자원"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "Pod 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "컨트롤러", role: "개수를 맞춤", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "scheduler", role: "Node를 고름", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "자원 장부", role: "예약과 상한", x: C[0], y: R[1], tone });

export const CLOUD_CHAPTER_K8S_PLACE_AND_SIZE_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-k8s-place",
  tag: "3권 2장 배치와 자원",
  question: "Pod는 어디서 얼마를 쓸까?",
  scenes: [
    {
      label: "출발",
      title: "목표 개수만 있고 Pod는 아직 없다",
      subtitle: "장의 흐름: 만들고 놓고 제한한다",
      diagram: {
        nodes: [REQ("목표 3개"), S1(), S2(), S3()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**Pod 하나**가 생기고 자리를 잡고 한도를 받는다",
      narration: "목표는 3개인데 Pod 하나가 비었다. 컨트롤러, scheduler, 자원 장부를 다루는 세 글이 그 빈자리가 채워지는 차례를 따라간다.",
      mentions: ["Pod 하나", "컨트롤러", "scheduler", "자원 장부"],
    },
    {
      label: "생성",
      title: "컨트롤러가 개수 차이만큼 Pod를 만든다",
      subtitle: "Controller의 reconcile",
      diagram: {
        nodes: [REQ("객체만 생김"), S1("accent"), S2(), S3()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**컨트롤러**는 목표와 실제의 차이를 줄인다",
      narration: "Pod를 지우면 컨트롤러가 2와 3의 차이를 보고 새 이름의 Pod를 만든다. 갓 생긴 객체만 생김 상태라 어느 Node에서 돌지는 아직 비어 있다.",
      mentions: ["컨트롤러", "객체만 생김"],
    },
    {
      label: "배치",
      title: "scheduler가 빈 nodeName에 Node를 적는다",
      subtitle: "Node 배치와 NotReady",
      diagram: {
        nodes: [REQ("worker-2"), S1(), S2("accent"), S3()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**scheduler**는 걸러서 고른 Node 이름을 적는다",
      narration: "가정한 세 Node 가운데 둘이 걸러지면 scheduler는 worker-2를 적고, 그 Node의 kubelet이 컨테이너를 띄운다. 보고가 끊기면 50초 뒤 상태를 모름으로 바꾸고 다시 300초 뒤에 삭제를 시작한다.",
      mentions: ["scheduler", "worker-2"],
    },
    {
      label: "자원",
      title: "예약은 배치에, 상한은 실행에 쓰인다",
      subtitle: "requests와 limits",
      diagram: {
        nodes: [REQ("500m 상한"), S1(), S2(), S3("accent")],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**자원 장부**는 requests로 놓고 limits로 막는다",
      narration: "자원 장부의 두 숫자는 읽는 쪽이 다르다. scheduler는 requests 합을 보고, 커널은 limits를 집행한다. 500m 상한이면 100ms마다 CPU 시간 50ms를 넘지 못한다.",
      mentions: ["자원 장부", "scheduler", "500m 상한"],
    },
  ],
};
