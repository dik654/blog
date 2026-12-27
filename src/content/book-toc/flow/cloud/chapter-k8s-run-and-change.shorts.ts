import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(3권 3장 저장·교체, k8s-run-and-change). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(66, 99)다.
 * 장면 i ↔ 본문 절: kubernetes-pod-states-crashloop-probes-events, kubernetes-pvc-pv-storageclass-csi, kubernetes-rollout-termination-pdb-drain-hpa, kubernetes-sre-slo-burn-rate-upgrades (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_k8s-run-and-change_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["Kubernetes", "Pod의 일생", "상태와 교체"], origin: { x: 66, y: 99 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "Pod 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "상태 읽기", role: "멈춘 단계", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "저장 볼륨", role: "디스크 연결", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "교체 조절", role: "Ready 수 유지", x: C[0], y: R[1], tone });
const S4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s4", label: "SLO와 경보", role: "약속을 지킴", x: C[0], y: R[2], tone });

export const CLOUD_CHAPTER_K8S_RUN_AND_CHANGE_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-k8s-run",
  tag: "3권 3장 저장·교체",
  question: "Pod는 어떻게 버티고 바뀔까?",
  scenes: [
    {
      label: "출발",
      title: "Node에 오른 Pod가 계속 돌아야 한다",
      subtitle: "장의 흐름: 멈춤·저장·교체",
      diagram: {
        nodes: [REQ("Node에 배치"), S1(), S2(), S3(), S4()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**Pod 하나**는 멈추고, 저장하고, 교체된다",
      narration: "Node에 배치된 Pod 하나가 실행을 이어 가려면 네 가지를 거친다. 상태 읽기, 저장 볼륨, 교체 조절, SLO와 경보를 차례로 본다.",
      mentions: ["Pod 하나", "상태 읽기", "저장 볼륨", "교체 조절", "SLO와 경보"],
    },
    {
      label: "상태",
      title: "STATUS 한 단어 뒤의 멈춘 단계를 읽는다",
      subtitle: "Pod 상태와 Event",
      diagram: {
        nodes: [REQ("재시작 대기"), S1("accent"), S2(), S3(), S4()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**상태 읽기**는 reason과 Event로 원인을 좁힌다",
      narration: "상태 읽기의 가정 사례에서 뜨자마자 죽는 컨테이너는 일곱 번에 14초를 돌고 610초를 기다린다. 재시작 대기는 원인이 아니라 다음 시도를 미룬다는 표시다.",
      mentions: ["상태 읽기", "재시작 대기"],
    },
    {
      label: "볼륨",
      title: "디스크는 Pod가 갈 곳을 알고 만들어야 한다",
      subtitle: "PVC와 PV",
      diagram: {
        nodes: [REQ("20Gi 요청"), S1(), S2("accent"), S3(), S4()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**저장 볼륨**은 Bound 뒤에도 붙이고 마운트해야 한다",
      narration: "가정한 사례에서 PostgreSQL의 20Gi 요청은 저장 볼륨이 Bound가 돼도 존 a에 생긴 디스크와 존 c의 Pod가 어긋나 멈춘다. Node를 먼저 고르면 같은 존에 디스크를 만든다.",
      mentions: ["저장 볼륨", "20Gi 요청"],
    },
    {
      label: "교체",
      title: "옛 Pod를 내려도 Ready 수를 지킨다",
      subtitle: "rollout·PDB·HPA",
      diagram: {
        nodes: [REQ("Ready 3 이상"), S1(), S2(), S3("accent"), S4()],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**교체 조절**의 네 장치는 Ready 수를 함께 읽는다",
      narration: "replicas 4라고 가정하면 교체 조절 중에도 Ready 3 이상이 남고 Pod는 최대 5개가 뜬다. 종료하는 Pod는 30초 예산 안에서 새 연결을 끊고 남은 요청을 끝낸다.",
      mentions: ["교체 조절", "Ready 3 이상"],
    },
    {
      label: "운영",
      title: "실패할 수 있는 몫이 배포를 허락한다",
      subtitle: "SRE와 SLO",
      diagram: {
        nodes: [REQ("30일 99.9%"), S1(), S2(), S3(), S4("accent")],
        edges: [{ from: "s3", to: "s4" }],
        pulses: [{ from: "s3", to: "s4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s4"],
      },
      takeaway: "**SLO와 경보**는 남은 실패 몫으로 배포를 정한다",
      narration: "SLO와 경보의 출발은 30일 99.9%라는 약속이다. 이는 43.2분만큼의 실패를 허락한다는 뜻이고, 그 몫을 14.4배 속도로 쓰면 사람을 깨운다.",
      mentions: ["SLO와 경보", "30일 99.9%"],
    },
  ],
};
