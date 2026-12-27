import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #names. 2절의 장치에 표준 이름을 붙인다. */
export const NAMES_SHORT: ShortExplainerSpec = {
  id: "lnet-names",
  tag: "표준 이름",
  question: "장치의 이름은?",
  scenes: [
    {
      label: "veth",
      title: "두 장치가 한 쌍으로 묶인다",
      subtitle: "전선 없이 짝에서 수신",
      diagram: {
        nodes: [
          { id: "pod", label: "Pod", role: "namespace", x: C[0], y: R[0], tone: "base" },
          { id: "veth", label: "veth", role: "가상 장치 쌍", x: C[1], y: R[0], tone: "accent" },
          { id: "host", label: "호스트", role: "짝이 수신", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "pod", to: "veth" }, { from: "veth", to: "host" }],
        pulses: [{ from: "pod", to: "veth", kind: "payload" }],
        highlight: ["veth"],
      },
      takeaway: "**veth** 두 끝을 다른 namespace에 두면 Pod와 호스트가 이어진다",
      narration: "veth는 한쪽에 보낸 프레임이 짝에서 수신되는 가상 장치라서, 두 끝을 다른 namespace에 두면 Pod와 호스트를 잇는다.",
      mentions: ["veth", "namespace", "Pod"],
    },
    {
      label: "bridge",
      title: "포트를 묶은 소프트웨어 스위치",
      subtitle: "MAC 주소로 전달",
      diagram: {
        nodes: [
          { id: "pod", label: "Pod", role: "namespace", x: C[0], y: R[0], tone: "base" },
          { id: "veth", label: "veth", role: "가상 장치 쌍", x: C[1], y: R[0], tone: "base" },
          { id: "br", label: "bridge", role: "cni0", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pod", to: "veth" }, { from: "veth", to: "br" }],
        pulses: [{ from: "veth", to: "br", kind: "payload" }],
        highlight: ["br"],
      },
      takeaway: "**bridge**는 MAC 주소를 보고 프레임을 전달한다",
      narration: "bridge는 여러 장치를 포트로 묶는 소프트웨어 스위치이며, 플란넬·kubenet 계열 CNI의 cni0가 이것이다.",
      mentions: ["bridge", "cni0"],
    },
    {
      label: "라우팅",
      title: "규칙 목록이 표를 고른다",
      subtitle: "표에서 가장 긴 prefix",
      diagram: {
        nodes: [
          { id: "pod", label: "Pod", role: "namespace", x: C[0], y: R[0], tone: "base" },
          { id: "veth", label: "veth", role: "가상 장치 쌍", x: C[1], y: R[0], tone: "base" },
          { id: "br", label: "bridge", role: "cni0", x: C[1], y: R[1], tone: "base" },
          { id: "rule", label: "ip rule", role: "표 고르기", x: C[0], y: R[1], tone: "accent" },
          { id: "lpm", label: "ip route", role: "긴 prefix", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "pod", to: "veth" }, { from: "veth", to: "br" }, { from: "br", to: "rule" }, { from: "rule", to: "lpm" }],
        pulses: [{ from: "rule", to: "lpm", kind: "request" }],
        highlight: ["rule", "lpm"],
      },
      takeaway: "**ip rule**이 표를 고르고 **ip route** 표에서 가장 긴 prefix가 이긴다",
      narration: "라우팅 결정은 ip rule로 표를 고른 뒤, ip route 표에서 가장 길게 일치하는 prefix를 찾는 두 단계다.",
      mentions: ["ip rule", "ip route", "prefix"],
    },
    {
      label: "훅",
      title: "다섯 자리에 함수를 건다",
      subtitle: "conntrack도 여기에 붙는다",
      diagram: {
        nodes: [
          { id: "pod", label: "Pod", role: "namespace", x: C[0], y: R[0], tone: "base" },
          { id: "veth", label: "veth", role: "가상 장치 쌍", x: C[1], y: R[0], tone: "base" },
          { id: "br", label: "bridge", role: "cni0", x: C[1], y: R[1], tone: "base" },
          { id: "rule", label: "ip rule", role: "표 고르기", x: C[0], y: R[1], tone: "base" },
          { id: "lpm", label: "ip route", role: "긴 prefix", x: C[0], y: R[2], tone: "base" },
          { id: "nf", label: "netfilter", role: "훅 다섯 자리", x: C[1], y: R[2], tone: "accent" },
          { id: "ct", label: "conntrack", role: "연결 항목", x: C[1], y: R[3], tone: "store" },
        ],
        edges: [{ from: "pod", to: "veth" }, { from: "veth", to: "br" }, { from: "br", to: "rule" }, { from: "rule", to: "lpm" }, { from: "lpm", to: "nf" }, { from: "nf", to: "ct" }],
        pulses: [{ from: "nf", to: "ct", kind: "request" }],
        highlight: ["nf", "ct"],
      },
      takeaway: "**netfilter** 훅에 **conntrack**이 붙어 연결 항목을 둔다",
      narration: "netfilter는 IP 계층의 다섯 자리에서 등록된 함수를 부르고, conntrack은 같은 훅에 붙어 5-tuple마다 연결 항목을 둔다.",
      mentions: ["netfilter", "conntrack", "다섯 자리"],
    },
  ],
};
