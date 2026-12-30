import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/kubernetes-network-packet-path의 절 머리 흐름 그림.
 * 절 안에 절 전체를 보이는 그림이 없는 절에만 둔다(pod-boundary, calico-path, edge-mesh는 기존 그림을 쓴다).
 * 숫자와 주소는 모두 글에 있는 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
export const KP_OVERVIEW: ShortExplainerSpec = {
  id: "kp-overview",
  tag: "1절 첫 실패",
  question: "같은 접속 실패일까?",
  scenes: [
    {
      label: "404",
      title: "404는 누군가 응답을 만들었다는 증거다",
      subtitle: "응답 코드가 보일 때",
      diagram: {
        nodes: [N("req", "요청 하나", "HTTP 404", C[0], R[0], "accent"), N("app", "응답한 곳", "server·proxy", C[1], R[0], "store"), N("code", "응답 코드", "만들어 보냄", C[1], R[1])],
        edges: [{ from: "req", to: "app" }, { from: "app", to: "code" }],
        pulses: [{ from: "req", to: "app", kind: "request" }],
        highlight: ["app"],
      },
      takeaway: "**응답한 곳**은 server나 앞단 proxy다",
      narration: "요청 하나에 404가 돌아왔다면 응답한 곳이 있다. server나 앞단 proxy가 그 응답을 만들었다.",
      mentions: ["요청 하나", "응답한 곳", "404"],
    },
    {
      label: "timeout",
      title: "시간 초과만으로는 어디에서 멈췄는지 알 수 없다",
      subtitle: "더 확인해야 할 때",
      diagram: {
        nodes: [N("req", "요청 하나", "timeout", C[0], R[0], "warn"), N("app", "응답한 곳", "없음", C[1], R[0], "muted"), N("stop", "멈춘 곳", "주소·route", C[0], R[1], "warn"), N("more", "남은 후보", "정책·listener", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "stop" }, { from: "stop", to: "more" }],
        highlight: ["stop", "more"],
      },
      takeaway: "**멈춘 곳**은 네 후보를 확인해야 정해진다",
      narration: "timeout에는 응답한 곳이 없다. 멈춘 곳이 주소 선택이나 route인지, 남은 후보인 정책이나 listener인지 더 확인해야 한다.",
      mentions: ["멈춘 곳", "남은 후보", "timeout"],
    },
    {
      label: "대조",
      title: "연결을 경계마다 차례로 대조한다",
      subtitle: "첫 실패 경계를 찾는 법",
      diagram: {
        nodes: [N("req", "요청 하나", "경계를 따라", C[0], R[0], "accent"), N("app", "응답한 곳", "마지막에 확인", C[1], R[0], "muted"), N("stop", "멈춘 곳", "주소·route", C[0], R[1]), N("more", "남은 후보", "정책·listener", C[1], R[1]), N("six", "여섯 경계", "하나씩 확인", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "stop" }, { from: "stop", to: "six" }],
        pulses: [{ from: "req", to: "stop", kind: "request" }],
        highlight: ["six"],
      },
      takeaway: "**여섯 경계**를 하나씩 확인해 첫 실패를 찾는다",
      narration: "그래서 전체 경로를 여섯 경계로 나누고, 출발 주소와 바뀐 목적지, 다음 홉, 헤더, 허용 규칙을 차례로 대조한다.",
      mentions: ["여섯 경계"],
    },
  ],
};

/* 2절 map */
const Q = () => N("q", "요청 하나", "여섯 곳을 지남", C[0], R[0], "muted");
const B1 = (tone: ShortNode["tone"] = "base") => N("b1", "주소 공간", "ip addr", C[1], R[0], tone);
const B2 = (tone: ShortNode["tone"] = "base") => N("b2", "Pod 고르기", "EndpointSlice", C[1], R[1], tone);
const B3 = (tone: ShortNode["tone"] = "base") => N("b3", "node 길", "ip route get", C[0], R[1], tone);
const B4 = (tone: ShortNode["tone"] = "base") => N("b4", "운반", "tunnel·capture", C[0], R[2], tone);
const B5 = (tone: ShortNode["tone"] = "base") => N("b5", "허용 규칙", "ruleset·log", C[1], R[2], tone);
const B6 = (tone: ShortNode["tone"] = "base") => N("b6", "서버", "ss·access log", C[1], R[3], tone);
export const KP_MAP: ShortExplainerSpec = {
  id: "kp-map",
  tag: "2절 여섯 경계",
  question: "어디를 지날까?",
  scenes: [
    {
      label: "출발",
      title: "자기 주소를 보고, 실제 Pod를 고른다",
      subtitle: "경계 1·2",
      diagram: { nodes: [Q(), B1("accent"), B2("accent")], edges: [{ from: "b1", to: "b2" }], pulses: [{ from: "b1", to: "b2", kind: "request" }] },
      takeaway: "**주소 공간** 다음에 **Pod 고르기**가 온다",
      narration: "첫 경계는 출발 프로그램이 보는 주소 공간이다. 다음은 가상 주소 뒤의 Pod 고르기다.",
      mentions: ["주소 공간", "Pod 고르기"],
    },
    {
      label: "운반",
      title: "node로 갈 길을 고르고 실어 나른다",
      subtitle: "경계 3·4",
      diagram: { nodes: [Q(), B1(), B2(), B3("accent"), B4("accent")], edges: [{ from: "b1", to: "b2" }, { from: "b2", to: "b3" }, { from: "b3", to: "b4" }], pulses: [{ from: "b3", to: "b4", kind: "payload" }], highlight: ["b3", "b4"] },
      takeaway: "**node 길**을 정한 뒤 **운반** 방식을 본다",
      narration: "목적지 Pod가 있는 node 길을 고른다. 운반은 그대로 보내거나 node 주소로 한 번 감싸는 일이다.",
      mentions: ["node 길", "운반"],
    },
    {
      label: "도착",
      title: "허용 규칙을 지나 서버가 받는다",
      subtitle: "경계 5·6",
      diagram: { nodes: [Q(), B1(), B2(), B3(), B4(), B5("accent"), B6("accent")], edges: [{ from: "b1", to: "b2" }, { from: "b2", to: "b3" }, { from: "b3", to: "b4" }, { from: "b4", to: "b5" }, { from: "b5", to: "b6" }], pulses: [{ from: "b5", to: "b6", kind: "request" }], highlight: ["b5", "b6"] },
      takeaway: "**허용 규칙**과 **서버**까지가 여섯 경계다",
      narration: "통신 허용 규칙을 실제 패킷에 적용한 다음, 서버가 받은 연결과 HTTP 응답 시간을 확인한다.",
      mentions: ["허용 규칙", "서버"],
    },
  ],
};

/* 3절 case */
export const KP_CASE: ShortExplainerSpec = {
  id: "kp-case",
  tag: "3절 세 주소",
  question: "주소가 왜 셋일까?",
  scenes: [
    {
      label: "보냄",
      title: "클라이언트는 가상 주소로 GET을 보낸다",
      subtitle: "GET /items/42",
      diagram: { nodes: [N("cli", "client", "10.244.1.12", C[0], R[0], "accent"), N("vip", "가상 주소", "10.96.20.15", C[1], R[0]), N("get", "보낸 요청", "GET /items/42", C[1], R[1])], edges: [{ from: "cli", to: "vip" }, { from: "vip", to: "get" }], pulses: [{ from: "cli", to: "vip", kind: "request" }] },
      takeaway: "**client**의 목적지는 **가상 주소**다",
      narration: "node A의 client가 가상 주소 10.96.20.15의 8080으로 GET /items/42를 보낸다. 가정한 요청이다.",
      mentions: ["client", "가상 주소", "10.96.20.15"],
    },
    {
      label: "선택",
      title: "준비된 서버 하나가 실제 목적지가 된다",
      subtitle: "node B의 Pod",
      diagram: { nodes: [N("cli", "client", "10.244.1.12", C[0], R[0]), N("vip", "가상 주소", "10.96.20.15", C[1], R[0], "muted"), N("back", "선택된 Pod", "10.244.2.34", C[1], R[1], "accent")], edges: [{ from: "cli", to: "vip" }, { from: "vip", to: "back" }], pulses: [{ from: "vip", to: "back", kind: "request" }], highlight: ["back"] },
      takeaway: "**선택된 Pod**는 10.244.2.34의 8080이다",
      narration: "준비된 server 가운데 node B의 10.244.2.34가 뽑힌다. 이 선택된 Pod가 실제 목적지다.",
      mentions: ["선택된 Pod", "10.244.2.34"],
    },
    {
      label: "크기",
      title: "감쌀 몫을 비우면 Pod 쪽은 1450 B다",
      subtitle: "물리망 1500 B(가정)",
      diagram: { nodes: [N("cli", "client", "10.244.1.12", C[0], R[0]), N("vip", "가상 주소", "10.96.20.15", C[1], R[0], "muted"), N("back", "선택된 Pod", "10.244.2.34", C[1], R[1]), N("wire", "물리망", "1500 B 가정", C[0], R[1], "accent"), N("ifc", "Pod 쪽", "1450 B", C[0], R[2], "accent")], edges: [{ from: "cli", to: "vip" }, { from: "vip", to: "back" }, { from: "wire", to: "ifc" }], highlight: ["wire", "ifc"] },
      takeaway: "**물리망** 1500 B에서 **Pod 쪽**은 1450 B를 쓴다",
      narration: "물리망의 최대 크기를 1500 B로 두면, 바깥 헤더로 감싸는 이 사례에서 Pod 쪽 interface는 1450 B를 쓴다.",
      mentions: ["물리망", "Pod 쪽", "1450 B"],
    },
  ],
};

/* 5절 service-path */
const CONN = (role: string, tone: ShortNode["tone"] = "base") => N("conn", "새 연결", role, C[0], R[0], tone);
const SVC = (tone: ShortNode["tone"] = "base") => N("svc", "Service", "selector", C[1], R[0], tone);
const EPS = (tone: ShortNode["tone"] = "base") => N("eps", "Ready 목록", "EndpointSlice", C[1], R[1], tone);
const DP = (tone: ShortNode["tone"] = "base") => N("dp", "주소 변환", "데이터 플레인", C[0], R[1], tone);
export const KP_SERVICE: ShortExplainerSpec = {
  id: "kp-service",
  tag: "5절 backend 선택",
  question: "누가 주소를 바꿀까?",
  scenes: [
    {
      label: "가상",
      title: "Service 주소를 가진 별도 process는 없다",
      subtitle: "고르는 규칙일 뿐",
      diagram: { nodes: [CONN("10.96.20.15", "accent"), SVC("accent"), N("no", "별도 서버", "없음", C[1], R[1], "muted")], edges: [{ from: "conn", to: "svc" }] },
      takeaway: "**Service**는 server가 아니라 선택 규칙이다",
      narration: "새 연결이 10.96.20.15의 8080을 부른다. Service는 그 주소에서 요청을 받아 다시 보내는 process가 아니다.",
      mentions: ["새 연결", "Service"],
    },
    {
      label: "후보",
      title: "selector와 Ready 목록이 후보를 만든다",
      subtitle: "EndpointSlice",
      diagram: { nodes: [CONN("10.96.20.15"), SVC(), EPS("accent")], edges: [{ from: "conn", to: "svc" }, { from: "svc", to: "eps" }], highlight: ["eps"] },
      takeaway: "**Ready 목록**이 실제 Pod 후보다",
      narration: "Service는 selector와 Ready 목록을 연결한다. 이 목록이 비었으면 바꿀 목적지가 없다.",
      mentions: ["Service", "Ready 목록"],
    },
    {
      label: "변환",
      title: "node 데이터 플레인이 Pod 주소로 바꾼다",
      subtitle: "DNAT 또는 socket rewrite",
      diagram: { nodes: [CONN("10.244.2.34", "accent"), SVC(), EPS(), DP("accent")], edges: [{ from: "conn", to: "svc" }, { from: "svc", to: "eps" }, { from: "eps", to: "dp" }], pulses: [{ from: "eps", to: "dp", kind: "request" }], highlight: ["dp"] },
      takeaway: "**주소 변환**은 packet 단계나 socket 단계에서 일어난다",
      narration: "주소 변환이 새 연결의 목적지를 10.244.2.34의 8080으로 바꾼다. 구현에 따라 DNAT이거나 connect() 때의 socket rewrite다.",
      mentions: ["주소 변환", "새 연결", "10.244.2.34"],
    },
    {
      label: "기억",
      title: "기존 연결은 처음 고른 곳을 이어 쓴다",
      subtitle: "conntrack",
      diagram: { nodes: [CONN("10.244.2.34"), SVC(), EPS(), DP(), N("ct", "conntrack", "선택을 기록", C[0], R[2], "store")], edges: [{ from: "conn", to: "svc" }, { from: "svc", to: "eps" }, { from: "eps", to: "dp" }, { from: "dp", to: "ct" }], pulses: [{ from: "dp", to: "ct", kind: "payload" }], highlight: ["ct"] },
      takeaway: "**conntrack** 때문에 새 연결로 따로 시험한다",
      narration: "conntrack에 남은 선택을 기존 연결이 이어 쓴다. 규칙을 바꾼 뒤에는 새 연결을 따로 시험한다.",
      mentions: ["conntrack", "새 연결"],
    },
  ],
};

/* 7절 mtu-egress */
const WIRE = (tone: ShortNode["tone"] = "base") => N("wire", "물리망", "1500 B", C[0], R[0], tone);
const HEAD = (tone: ShortNode["tone"] = "base") => N("head", "바깥 header", "VXLAN 50 B", C[1], R[0], tone);
const INNER = (tone: ShortNode["tone"] = "base", size = "1450 B") => N("inner", "안쪽 packet", size, C[1], R[1], tone);
const EXT = (tone: ShortNode["tone"] = "base") => N("ext", "밖으로", "natOutgoing", C[0], R[1], tone);
export const KP_MTU: ShortExplainerSpec = {
  id: "kp-mtu",
  tag: "7절 크기와 SNAT",
  question: "무엇이 바뀔까?",
  scenes: [
    {
      label: "header",
      title: "패킷을 감싸려면 바깥쪽 헤더를 넣을 공간이 필요하다",
      subtitle: "한도 1500 B",
      diagram: { nodes: [WIRE(), HEAD("accent"), INNER("base", "1500 B")], edges: [{ from: "head", to: "wire" }, { from: "head", to: "inner" }], highlight: ["head"] },
      takeaway: "**바깥 header**도 **물리망** 한도 안에 든다",
      narration: "물리망이 1500 B까지만 나르는데 VXLAN의 바깥 header가 50 B를 차지한다. IP-in-IP라면 20 B다.",
      mentions: ["물리망", "바깥 header"],
    },
    {
      label: "뺄셈",
      title: "1500에서 50을 빼면 1450이다",
      subtitle: "IPv4 VXLAN",
      diagram: { nodes: [WIRE(), HEAD(), INNER("accent")], edges: [{ from: "head", to: "wire" }, { from: "head", to: "inner" }], highlight: ["inner"] },
      takeaway: "**안쪽 packet**은 1450 B까지다",
      narration: "바깥 header 몫을 뺀 안쪽 packet은 1450 B다. IP-in-IP 경로에서는 1480 B가 된다.",
      mentions: ["안쪽 packet", "바깥 header"],
    },
    {
      label: "송신",
      title: "pool 밖으로 갈 때만 source를 바꾼다",
      subtitle: "외부 송신",
      diagram: { nodes: [WIRE(), HEAD(), INNER(), EXT("accent"), N("snat", "node IP", "모든 pool 밖", C[0], R[2], "accent")], edges: [{ from: "head", to: "wire" }, { from: "head", to: "inner" }, { from: "ext", to: "snat" }], pulses: [{ from: "ext", to: "snat", kind: "request" }], highlight: ["snat"] },
      takeaway: "**node IP** 변환에는 두 조건이 다 필요하다",
      narration: "밖으로 나갈 때 natOutgoing이 켜져 있고 목적지가 모든 pool 밖이면 Pod source를 node IP로 바꾼다.",
      mentions: ["밖으로", "natOutgoing", "node IP"],
    },
    {
      label: "응답",
      title: "응답은 기록을 따라 원래 Pod로 돌아온다",
      subtitle: "conntrack",
      diagram: { nodes: [WIRE(), HEAD(), INNER(), EXT(), N("snat", "node IP", "모든 pool 밖", C[0], R[2]), N("ct", "conntrack", "원래대로", C[1], R[2], "store")], edges: [{ from: "head", to: "wire" }, { from: "head", to: "inner" }, { from: "ext", to: "snat" }, { from: "snat", to: "ct" }], pulses: [{ from: "snat", to: "ct", kind: "payload" }], highlight: ["ct"] },
      takeaway: "**conntrack**의 변환 기록이 응답을 되돌린다",
      narration: "응답은 conntrack에 적힌 변환 관계를 거꾸로 따라 원래 Pod socket에 닿는다.",
      mentions: ["conntrack"],
    },
  ],
};

/* 8절 policy-dataplane */
const DECL = (tone: ShortNode["tone"] = "base") => N("decl", "정책 선언", "NetworkPolicy", C[0], R[0], tone);
const PLUG = (tone: ShortNode["tone"] = "base") => N("plug", "plugin", "지원해야 함", C[0], R[1], tone);
const HOOK = (tone: ShortNode["tone"] = "base") => N("hook", "kernel 규칙", "nft·eBPF", C[0], R[2], tone);
export const KP_POLICY: ShortExplainerSpec = {
  id: "kp-policy",
  tag: "8절 선언과 집행",
  question: "YAML이 막을까?",
  scenes: [
    {
      label: "선언",
      title: "YAML만으로는 packet이 막히지 않는다",
      subtitle: "원하는 상태",
      diagram: { nodes: [DECL("accent"), N("target", "대상 Pod", "app: catalog", C[1], R[0]), N("source", "보내는 쪽", "frontend", C[1], R[1])] },
      takeaway: "**정책 선언**은 허용할 흐름을 적은 것이다",
      narration: "정책 선언은 어떤 endpoint 사이의 ingress와 egress를 허용할지 적는다. 그 자체가 packet을 막지는 않는다.",
      mentions: ["정책 선언"],
    },
    {
      label: "프로그램",
      title: "plugin이 node의 규칙으로 만든다",
      subtitle: "실제 집행 위치",
      diagram: { nodes: [DECL(), PLUG("accent"), HOOK("accent")], edges: [{ from: "decl", to: "plug" }, { from: "plug", to: "hook" }], pulses: [{ from: "decl", to: "plug", kind: "request" }], highlight: ["plug", "hook"] },
      takeaway: "**kernel 규칙**이 생겨야 효력이 난다",
      narration: "network plugin이 정책을 지원하고 node 데이터 플레인에 올려야 한다. kernel 규칙은 iptables, nftables 또는 eBPF hook에 놓인다.",
      mentions: ["plugin", "kernel 규칙"],
    },
    {
      label: "시험",
      title: "새 연결의 결과가 선언과 맞는지 본다",
      subtitle: "집행 확인",
      diagram: { nodes: [DECL(), PLUG(), HOOK(), N("flow", "새 연결", "허용·거부", C[1], R[2], "accent")], edges: [{ from: "decl", to: "plug" }, { from: "plug", to: "hook" }, { from: "hook", to: "flow" }], pulses: [{ from: "hook", to: "flow", kind: "request" }], highlight: ["flow"] },
      takeaway: "**새 연결**로 선언과 집행의 일치를 확인한다",
      narration: "선언과 kernel 규칙을 읽은 뒤에는 새 연결이 실제로 허용되거나 거부되는지 확인한다.",
      mentions: ["kernel 규칙", "새 연결"],
    },
  ],
};

/* 10절 evidence */
const API = (tone: ShortNode["tone"] = "base") => N("api", "API 선언", "kubectl get", C[1], R[0], tone);
const FIX = () => N("fix", "대상 고정", "Pod·시각", C[0], R[0]);
const EP = () => N("ep", "backend", "EndpointSlice", C[1], R[1], "store");
const ROUTE = (tone: ShortNode["tone"] = "base") => N("route", "kernel route", "ip route get", C[0], R[1], tone);
const CAP = (tone: ShortNode["tone"] = "base") => N("cap", "capture", "바깥과 안쪽", C[0], R[2], tone);
export const KP_EVIDENCE: ShortExplainerSpec = {
  id: "kp-evidence",
  tag: "10절 증거 순서",
  question: "무엇부터 볼까?",
  scenes: [
    {
      label: "선언",
      title: "API가 고른 backend부터 확인한다",
      subtitle: "시각과 대상을 고정",
      diagram: { nodes: [FIX(), API("accent"), EP()], edges: [{ from: "fix", to: "api" }, { from: "api", to: "ep" }] },
      takeaway: "**API 선언**에서 조사를 시작한다",
      narration: "namespace, Pod, node, 요청 시각을 고정하고 API 선언을 본다. EndpointSlice가 비었으면 selector와 readiness가 먼저다.",
      mentions: ["API 선언", "EndpointSlice"],
    },
    {
      label: "길",
      title: "node가 그 Pod로 보내는 길을 본다",
      subtitle: "next hop과 interface",
      diagram: { nodes: [FIX(), API(), EP(), ROUTE("accent")], edges: [{ from: "api", to: "route" }], pulses: [{ from: "api", to: "route", kind: "request" }], highlight: ["route"] },
      takeaway: "**kernel route**가 설치안과 맞는지 본다",
      narration: "다음은 kernel route다. 목적지의 next hop과 tunnel 또는 direct interface가 설치안과 맞아야 한다.",
      mentions: ["kernel route"],
    },
    {
      label: "packet",
      title: "바깥 packet과 안쪽 packet을 함께 본다",
      subtitle: "VXLAN 판독",
      diagram: { nodes: [FIX(), API(), EP(), ROUTE(), CAP("accent")], edges: [{ from: "api", to: "route" }, { from: "route", to: "cap" }], pulses: [{ from: "route", to: "cap", kind: "payload" }], highlight: ["cap"] },
      takeaway: "**capture**에 무엇이 없는지가 다음 조사처를 정한다",
      narration: "capture에서 안쪽만 보이면 encapsulation과 route를, 바깥만 보이면 underlay ACL, MTU, decap을 조사한다.",
      mentions: ["capture"],
    },
    {
      label: "상태",
      title: "정책과 연결 상태가 옛 결정을 붙드는지 본다",
      subtitle: "conntrack과 ruleset",
      diagram: { nodes: [FIX(), API(), EP(), ROUTE(), CAP(), N("state", "연결 상태", "conntrack", C[1], R[2], "accent")], edges: [{ from: "api", to: "route" }, { from: "route", to: "cap" }, { from: "cap", to: "state" }], highlight: ["state"] },
      takeaway: "**연결 상태**와 새 연결을 나눠 시험한다",
      narration: "마지막으로 연결 상태와 정책, route peer, pool mode를 본다. 네 가지 증거가 같은 설명을 가리켜야 한다.",
      mentions: ["연결 상태"],
    },
  ],
};

/* 11절 source-map */
const OLD = (tone: ShortNode["tone"] = "muted") => N("old", "예전 실습", "IPVS·Ingress", C[0], R[0], tone);
const PROXY = (tone: ShortNode["tone"] = "base") => N("proxy", "proxy mode", "기본 iptables", C[1], R[0], tone);
const NFT = () => N("nft", "nftables", "후속 경로", C[1], R[1], "muted");
const GW = (tone: ShortNode["tone"] = "base") => N("gw", "Gateway API", "새 L7 설계", C[0], R[1], tone);
const CAL = (tone: ShortNode["tone"] = "base") => N("cal", "Calico mode", "설치마다 다름", C[0], R[2], tone);
export const KP_SOURCE: ShortExplainerSpec = {
  id: "kp-source",
  tag: "11절 바뀐 점",
  question: "지금도 맞을까?",
  scenes: [
    {
      label: "proxy",
      title: "IPVS는 v1.35부터 deprecated다",
      subtitle: "v1.37 기본값은 iptables",
      diagram: { nodes: [OLD(), PROXY("accent"), NFT()], edges: [{ from: "old", to: "proxy" }], highlight: ["proxy"] },
      takeaway: "**proxy mode**는 cluster에서 직접 확인한다",
      narration: "예전 실습이 IPVS를 목표로 잡았더라도 v1.37의 proxy mode 기본값은 iptables다. nftables도 검토한다.",
      mentions: ["예전 실습", "proxy mode"],
    },
    {
      label: "진입",
      title: "Ingress는 동결, Calico는 mode를 확인",
      subtitle: "외부 진입과 CNI",
      diagram: { nodes: [OLD(), PROXY(), NFT(), GW("accent"), CAL("accent")], edges: [{ from: "old", to: "proxy" }, { from: "proxy", to: "gw" }, { from: "gw", to: "cal" }], highlight: ["gw", "cal"] },
      takeaway: "**Gateway API**와 **Calico mode**를 새로 본다",
      narration: "새 L7 설계는 Gateway API를 먼저 본다. Calico mode는 BIRD와 IP-in-IP로 고정되어 있지 않다.",
      mentions: ["Gateway API", "Calico mode"],
    },
    {
      label: "대체",
      title: "eBPF와 mesh도 설정에 따라 다르다",
      subtitle: "당연하다고 두지 않기",
      diagram: { nodes: [OLD(), PROXY(), NFT(), GW(), CAL(), N("opt", "eBPF·mesh", "설정에 달림", C[1], R[2], "accent")], edges: [{ from: "old", to: "proxy" }, { from: "proxy", to: "gw" }, { from: "gw", to: "cal" }, { from: "cal", to: "opt" }], highlight: ["opt"] },
      takeaway: "**eBPF·mesh**는 켠 방식부터 확인한다",
      narration: "eBPF·mesh 쪽은 kube-proxy 대체 여부와 sidecar 또는 ambient 선택이 설정에 달렸다.",
      mentions: ["eBPF·mesh"],
    },
  ],
};

/* 12절 limits */
const VER = (tone: ShortNode["tone"] = "base") => N("ver", "확인 기준", "2026-10-08", C[0], R[0], tone);
const REAL = (tone: ShortNode["tone"] = "base") => N("real", "실제 cluster", "지원 matrix", C[1], R[0], tone);
const ASSUME = (tone: ShortNode["tone"] = "base") => N("assume", "가정 값", "IP·MTU 1500", C[0], R[1], tone);
const NOTE = () => N("note", "upgrade note", "우선 확인", C[1], R[1], "store");
export const KP_LIMITS: ShortExplainerSpec = {
  id: "kp-limits",
  tag: "12절 한계",
  question: "어디까지 맞을까?",
  scenes: [
    {
      label: "버전",
      title: "문서 버전보다 실제 cluster가 우선이다",
      subtitle: "조합 검증은 아니다",
      diagram: { nodes: [VER(), REAL("accent"), NOTE()], edges: [{ from: "ver", to: "real" }, { from: "real", to: "note" }], highlight: ["real"] },
      takeaway: "**실제 cluster**의 지원 표가 먼저다",
      narration: "확인 기준의 버전들을 한 cluster에서 조합해 검증한 것은 아니다. 실제 cluster의 지원 matrix와 upgrade note가 우선한다.",
      mentions: ["확인 기준", "실제 cluster"],
    },
    {
      label: "가정",
      title: "주소와 크기는 재현용 가정이다",
      subtitle: "환경이 다르면 달라진다",
      diagram: { nodes: [VER(), REAL(), NOTE(), ASSUME("accent")], edges: [{ from: "ver", to: "real" }, { from: "real", to: "note" }, { from: "ver", to: "assume" }], highlight: ["assume"] },
      takeaway: "**가정 값**은 환경마다 다시 잰다",
      narration: "예시의 IP, port, node 수, MTU 1500은 가정 값이다. VLAN이나 offload가 있으면 header와 관측 결과가 달라진다.",
      mentions: ["가정 값"],
    },
    {
      label: "네 경로",
      title: "네 경로를 그리고 증거로 확인한다",
      subtitle: "안다는 말의 기준",
      diagram: { nodes: [VER(), REAL(), NOTE(), ASSUME(), N("four", "네 경로", "다 그리기", C[0], R[2], "accent")], edges: [{ from: "ver", to: "real" }, { from: "real", to: "note" }, { from: "ver", to: "assume" }, { from: "assume", to: "four" }], highlight: ["four"] },
      takeaway: "**네 경로**를 그릴 수 있어야 안다고 할 수 있다",
      narration: "같은 node와 다른 node, Service와 egress의 네 경로를 그리고 route와 capture, policy와 conntrack으로 확인한다.",
      mentions: ["네 경로"],
    },
  ],
};
