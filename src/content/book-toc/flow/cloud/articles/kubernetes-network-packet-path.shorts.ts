// 장면 1 overview, 2 map, 3 case, 4 pod-boundary, 5 service-path, 6 calico-path,
// 장면 7 mtu-egress, 8 policy-dataplane, 9 edge-mesh, 10 evidence, 11 source-map, 12 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-network-packet-path. 장 흐름(cl-k8s-path)의 "패킷 경로" 칸(C0·R1)을 확대한 그림이다.
 * 장의 주인공 Pod 하나(이름·강조색 그대로)를 도착지에 두고, 요청 하나가 그 주소까지 가는 길에 칸이 하나씩 붙는다.
 * 숫자(10.96.20.15, 10.244.2.34, 4789, 1450 B, 8080)는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_k8s-whole-path_contract.md
 */
const ZOOM = { path: ["Kubernetes", "전체 경로", "패킷 경로"], origin: { x: 66, y: 99 } } as const;

type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const pod = (role: string, tone: Tone = "base") => N("pod", "Pod 하나", role, C[1], R[1], tone);
const req = (role: string, tone: Tone = "base") => N("req", "요청 하나", role, C[0], R[0], tone);
const veth = (tone: Tone = "base") => N("veth", "veth 짝", "eth0↔cali", C[0], R[1], tone);
const svc = (tone: Tone = "base") => N("svc", "Pod 고르기", "Service", C[0], R[2], tone);
const way = (tone: Tone = "base") => N("way", "node 길", "VXLAN 4789", C[0], R[3], tone);
const size = (tone: Tone = "base") => N("size", "크기 한도", "1450 B", C[1], R[3], tone);
const rule = (tone: Tone = "base") => N("rule", "허용 규칙", "8080/TCP", C[1], R[2], tone);
const six = (tone: Tone = "base") => N("six", "여섯 경계", "확인 순서", C[1], R[0], tone);
const door = (tone: Tone = "base") => N("door", "외부 문", "Gateway", C[1], R[0], tone);
const proof = (tone: Tone = "base") => N("proof", "증거 대조", "같은 시각", C[1], R[0], tone);

type Ids = "pod" | "req" | "veth" | "svc" | "way" | "size" | "rule" | "six" | "door" | "proof";
const LINKS: ReadonlyArray<{ from: Ids; to: Ids }> = [
  { from: "req", to: "veth" },
  { from: "veth", to: "svc" },
  { from: "svc", to: "way" },
  { from: "way", to: "size" },
  { from: "size", to: "rule" },
  { from: "rule", to: "pod" },
];

function draw(nodes: ShortNode[], highlight: Ids[], pulse?: { from: Ids; to: Ids }): ShortScene["diagram"] {
  const ids = new Set(nodes.map((node) => node.id));
  return {
    nodes,
    edges: LINKS.filter((link) => ids.has(link.from) && ids.has(link.to)),
    pulses: pulse ? [{ ...pulse, kind: "request" }] : undefined,
    zoom: ZOOM,
    highlight,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kpkt",
  tag: "패킷 경로",
  question: "요청은 어디서 멈출까?",
  scenes: [
    {
      label: "질문",
      title: "Ready Pod가 있어도 요청은 멈출 수 있다",
      subtitle: "1절 · 첫 실패 지점",
      diagram: draw([pod("10.244.2.34", "accent"), req("timeout?", "warn")], ["pod", "req"]),
      takeaway: "**요청 하나**가 **Pod 하나**까지 가는 길을 경계로 나눈다",
      narration: "Ready인 Pod 하나가 있어도 요청 하나가 시간 초과로 끝날 수 있다. 어느 구간에서 멈췄는지 찾아야 한다.",
      mentions: ["Pod 하나", "요청 하나"],
    },
    {
      label: "여섯",
      title: "전체 길을 여섯 경계로 자른다",
      subtitle: "2절 · 전체 지도",
      diagram: draw([pod("10.244.2.34"), req("주소를 대조"), six("accent")], ["six"]),
      takeaway: "**여섯 경계**마다 입력과 출력 주소를 적는다",
      narration: "요청 하나를 여섯 경계로 나눠, 경계마다 입력 주소, 한 일, 출력 주소, 확인 명령을 적는다.",
      mentions: ["요청 하나", "여섯 경계"],
    },
    {
      label: "사건",
      title: "가상 주소로 보낸 GET 한 건",
      subtitle: "3절 · 세 주소",
      diagram: draw([pod("10.244.2.34"), req("10.96.20.15", "accent"), six()], ["req"]),
      takeaway: "**요청 하나**의 목적지는 아직 가상 주소다",
      narration: "요청 하나는 10.96.20.15의 8080으로 GET /items/42를 보낸다. 실제 server인 Pod 하나는 10.244.2.34에 있다.",
      mentions: ["요청 하나", "Pod 하나", "10.96.20.15"],
    },
    {
      label: "Pod 밖",
      title: "Pod의 eth0에서 veth를 건너 나간다",
      subtitle: "4절 · 주소 공간",
      diagram: draw([pod("10.244.2.34"), req("10.96.20.15"), six("muted"), veth("accent")], ["veth"], { from: "req", to: "veth" }),
      takeaway: "**veth 짝**이 Pod의 주소 공간과 host를 잇는다",
      narration: "요청 하나는 network namespace 안 eth0에서 나와 veth 짝을 건너 host에 닿는다.",
      mentions: ["요청 하나", "veth 짝"],
    },
    {
      label: "고르기",
      title: "가상 주소가 Pod 주소로 바뀐다",
      subtitle: "5절 · backend 선택",
      diagram: draw([pod("10.244.2.34", "accent"), req("10.244.2.34"), six("muted"), veth(), svc("accent")], ["svc"], { from: "veth", to: "svc" }),
      takeaway: "**Pod 고르기**가 목적지를 **Pod 하나**로 바꾼다",
      narration: "Pod 고르기는 Service와 Ready EndpointSlice를 보고 node 데이터 플레인이 한다. 이제 목적지는 Pod 하나의 주소다.",
      mentions: ["Pod 고르기", "Pod 하나"],
    },
    {
      label: "길",
      title: "node가 다르면 길을 고르고 감싼다",
      subtitle: "6절 · Calico 경로",
      diagram: draw([pod("10.244.2.34"), req("10.244.2.34"), six("muted"), veth(), svc(), way("accent")], ["way"], { from: "svc", to: "way" }),
      takeaway: "**node 길**은 직접 보내거나 바깥 header로 감싼다",
      narration: "Pod 주소가 정해지면 node 길을 고른다. VXLAN이라면 UDP 4789의 바깥 packet에 넣는다.",
      mentions: ["node 길", "4789"],
    },
    {
      label: "크기",
      title: "header를 더한 만큼 안쪽이 줄어든다",
      subtitle: "7절 · MTU와 SNAT",
      diagram: draw([pod("10.244.2.34"), req("10.244.2.34"), six("muted"), veth(), svc(), way(), size("accent")], ["size"], { from: "way", to: "size" }),
      takeaway: "**크기 한도**는 1500에서 header 몫을 뺀 값이다",
      narration: "물리망 1500 B를 가정하면 VXLAN 경로의 크기 한도는 1450 B다. 큰 packet만 사라지는 원인이 될 수 있다.",
      mentions: ["크기 한도", "1450 B"],
    },
    {
      label: "정책",
      title: "선언한 규칙이 node에서 집행된다",
      subtitle: "8절 · 정책과 데이터 플레인",
      diagram: draw([pod("10.244.2.34"), req("10.244.2.34"), six("muted"), veth(), svc(), way(), size(), rule("accent")], ["rule"], { from: "size", to: "rule" }),
      takeaway: "**허용 규칙**은 plugin이 올려야 효력이 난다",
      narration: "허용 규칙은 YAML에 적는 것으로 끝나지 않는다. network plugin이 node의 데이터 플레인에 올려야 packet이 걸러진다.",
      mentions: ["허용 규칙"],
    },
    {
      label: "진입",
      title: "바깥에서 들어오면 칸이 더 붙는다",
      subtitle: "9절 · Gateway와 mesh",
      diagram: draw([pod("10.244.2.34"), req("host·path"), door("accent"), veth(), svc(), way(), size(), rule()], ["door"]),
      takeaway: "**외부 문**과 mesh proxy는 CNI 뒤에 붙는다",
      narration: "cluster 밖에서 오는 요청은 NodePort, LoadBalancer, Gateway 같은 외부 문을 거친다. mesh는 proxy hop을 더한다.",
      mentions: ["외부 문", "Gateway"],
    },
    {
      label: "증거",
      title: "선언, 길, packet, 상태를 함께 모은다",
      subtitle: "10절 · 검증",
      diagram: draw([pod("10.244.2.34"), req("새 연결"), proof("accent"), veth(), svc(), way(), size(), rule()], ["proof"]),
      takeaway: "**증거 대조**로 마지막 정상 지점을 찾는다",
      narration: "새 연결을 만들고 API 선언, kernel route, capture, 연결 상태를 같은 시각에 맞추는 증거 대조를 한다.",
      mentions: ["증거 대조", "새 연결"],
    },
    {
      label: "현재화",
      title: "예전 기본값을 그대로 믿지 않는다",
      subtitle: "11절 · 다시 확인할 것",
      diagram: draw([pod("10.244.2.34"), req("새 연결"), proof(), veth(), svc("accent"), way("accent"), size(), rule()], ["svc", "way"]),
      takeaway: "**Pod 고르기**와 **node 길**의 mode는 cluster마다 다르다",
      narration: "Pod 고르기의 proxy mode와 node 길의 Calico 설정은 버전과 설치에 따라 다르므로 실제 값을 확인한다.",
      mentions: ["Pod 고르기", "node 길"],
    },
    {
      label: "한계",
      title: "마지막 기준은 실제 cluster 상태다",
      subtitle: "12절 · 한계와 예측",
      diagram: draw([pod("실제 상태", "accent"), req("가정 값"), proof(), veth(), svc(), way(), size(), rule()], ["pod", "req"]),
      takeaway: "**요청 하나**의 주소는 가정이고 판정은 실물로 한다",
      narration: "요청 하나의 IP와 MTU는 재현용 가정이다. Pod 하나까지의 길은 지금 cluster의 route, 규칙, capture로 판정한다.",
      mentions: ["요청 하나", "Pod 하나"],
    },
  ],
};
