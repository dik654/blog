import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(3권 1장 전체 경로, k8s-whole-path). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(222, 25)다.
 * 장면 i ↔ 본문 절: kubernetes-concept-map, kubernetes-request-path-and-cka, kubernetes-network-packet-path (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_k8s-whole-path_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["Kubernetes", "Pod의 일생", "전체 경로"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "Pod 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "개념 지도", role: "누가 맡는가", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "첫 실패 찾기", role: "멈춘 칸 좁힘", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "패킷 경로", role: "주소를 따라감", x: C[0], y: R[1], tone });

export const CLOUD_CHAPTER_K8S_WHOLE_PATH_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-k8s-path",
  tag: "3권 1장 전체 경로",
  question: "Pod는 어떻게 요청을 받을까?",
  scenes: [
    {
      label: "출발",
      title: "replicas: 3 한 줄이 요청을 받기까지",
      subtitle: "장의 흐름: Pod 하나를 따라간다",
      diagram: {
        nodes: [REQ("적어 둔 목표"), S1(), S2(), S3()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**Pod 하나**가 적어 둔 목표에서 응답까지 간다",
      narration: "replicas: 3이라고 적은 것만으로는 요청을 받는 서버가 생기지 않는다. 이 장은 Pod 하나를 놓고 개념 지도, 첫 실패 찾기, 패킷 경로 세 글로 그 길을 따라간다.",
      mentions: ["Pod 하나", "개념 지도", "첫 실패 찾기", "패킷 경로"],
    },
    {
      label: "지도",
      title: "Pod 하나를 만들고 잇는 담당을 먼저 놓는다",
      subtitle: "개념 지도",
      diagram: {
        nodes: [REQ("API에 저장됨"), S1("accent"), S2(), S3()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**개념 지도**로 단계마다 담당과 성공 증거를 잡는다",
      narration: "replicas를 2에서 3으로 늘려도 용량이 곧바로 늘지는 않는다. 개념 지도는 API 저장, Node 배정, 컨테이너 준비, 주소 등록을 차례로 놓고 마지막 성공 다음의 첫 실패를 보게 한다.",
      mentions: ["개념 지도"],
    },
    {
      label: "첫 실패",
      title: "세 번째 Pod가 빠지면 용량이 70에서 멈춘다",
      subtitle: "요청 경로와 CKA",
      diagram: {
        nodes: [REQ("셋 중 둘만 Ready"), S1(), S2("accent"), S3()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**첫 실패 찾기**는 마지막 초록불 다음 칸을 본다",
      narration: "셋 중 둘만 Ready인 상황이다. Pod마다 35 req/s를 처리한다고 가정하면 셋은 105, 둘은 70이다. 첫 실패 찾기는 빠진 셋째 Pod가 저장, 배정, 준비, 등록 가운데 어디서 멈췄는지 명령의 증거로 좁힌다.",
      mentions: ["첫 실패 찾기", "셋 중 둘만 Ready"],
    },
    {
      label: "패킷",
      title: "Ready 주소로 요청 패킷이 건너간다",
      subtitle: "패킷 이동 경로",
      diagram: {
        nodes: [REQ("10.244.2.34"), S1(), S2(), S3("accent")],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**패킷 경로**에서 Service 주소가 Pod 주소로 바뀐다",
      narration: "패킷 경로는 가정한 요청 하나를 따라간다. 목적지 10.96.20.15:8080이 Ready인 10.244.2.34:8080으로 바뀌고, node를 건너 서버에 닿은 뒤 응답이 돌아온다.",
      mentions: ["패킷 경로", "10.244.2.34"],
    },
  ],
};
