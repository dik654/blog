import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #resolver-trace. kubelet이 적은 값이 glibc의 분기를 거쳐 질의 순서가 된다. */
export const RESOLVER_SHORT: ShortExplainerSpec = {
  id: "lnet-resolver",
  tag: "glibc와 kubelet",
  question: "누가 질의를 정하는가?",
  scenes: [
    {
      label: "kubelet",
      title: "kubelet이 resolv.conf를 쓴다",
      subtitle: "ClusterFirst 정책",
      diagram: {
        nodes: [
          { id: "kl", label: "kubelet", role: "GetPodDNS", x: C[0], y: R[0], tone: "base" },
          { id: "rc", label: "resolv.conf", role: "ndots:5", x: C[1], y: R[0], tone: "store" },
          { id: "three", label: "search 셋", role: "뒤에 쓰임", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "kl", to: "rc" }, { from: "kl", to: "three" }],
        pulses: [{ from: "kl", to: "rc", kind: "payload" }],
        highlight: ["rc"],
      },
      takeaway: "**kubelet**이 search 세 항목과 ndots:5를 적어 준다",
      narration: "kubelet의 GetPodDNS는 nameserver를 클러스터 DNS로 바꾸고 search 세 항목과 ndots:5를 resolv.conf에 적는다. search 셋은 뒤의 루프에서 쓰인다.",
      mentions: ["kubelet", "resolv.conf", "ndots:5", "search 셋"],
    },
    {
      label: "점 세기",
      title: "glibc가 점을 세고 갈라진다",
      subtitle: "384행의 첫 분기",
      diagram: {
        nodes: [
          { id: "kl", label: "kubelet", role: "GetPodDNS", x: C[0], y: R[0], tone: "base" },
          { id: "rc", label: "resolv.conf", role: "ndots:5", x: C[1], y: R[0], tone: "store" },
          { id: "three", label: "search 셋", role: "뒤에 쓰임", x: C[0], y: R[1], tone: "base" },
          { id: "dots", label: "점 2개", role: "5보다 적음", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "kl", to: "rc" }, { from: "rc", to: "dots" }],
        pulses: [{ from: "rc", to: "dots", kind: "request" }],
        highlight: ["dots"],
      },
      takeaway: "**점 2개**라 이름 그대로 묻는 첫 분기를 지나친다",
      narration: "glibc는 api.example.com에서 점 2개를 센다. ndots:5보다 적고 끝점도 없어 첫 분기를 지나친다.",
      mentions: ["점 2개", "ndots:5"],
    },
    {
      label: "search",
      title: "search 목록을 하나씩 붙인다",
      subtitle: "414~423행의 루프",
      diagram: {
        nodes: [
          { id: "kl", label: "kubelet", role: "GetPodDNS", x: C[0], y: R[0], tone: "base" },
          { id: "rc", label: "resolv.conf", role: "ndots:5", x: C[1], y: R[0], tone: "store" },
          { id: "dots", label: "점 2개", role: "5보다 적음", x: C[1], y: R[1], tone: "base" },
          { id: "three", label: "search 셋", role: "NXDOMAIN", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "kl", to: "rc" }, { from: "rc", to: "dots" }, { from: "dots", to: "three" }],
        pulses: [{ from: "dots", to: "three", kind: "request" }],
        highlight: ["three"],
      },
      takeaway: "**search 셋**이 모두 NXDOMAIN이면 루프를 빠져나온다",
      narration: "search 셋을 하나씩 붙여 묻는데, 셋 다 NXDOMAIN이면 루프가 끝난다.",
      mentions: ["search 셋", "NXDOMAIN"],
    },
    {
      label: "절대 이름",
      title: "마지막으로 이름 그대로 묻는다",
      subtitle: "508~511행",
      diagram: {
        nodes: [
          { id: "kl", label: "kubelet", role: "GetPodDNS", x: C[0], y: R[0], tone: "base" },
          { id: "rc", label: "resolv.conf", role: "ndots:5", x: C[1], y: R[0], tone: "store" },
          { id: "dots", label: "점 2개", role: "5보다 적음", x: C[1], y: R[1], tone: "base" },
          { id: "three", label: "search 셋", role: "NXDOMAIN", x: C[0], y: R[1], tone: "base" },
          { id: "abs", label: "절대 이름", role: "넷째 벌", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "kl", to: "rc" }, { from: "rc", to: "dots" }, { from: "dots", to: "three" }, { from: "three", to: "abs" }],
        pulses: [{ from: "three", to: "abs", kind: "request" }],
        highlight: ["abs"],
      },
      takeaway: "**절대 이름**이 네 번째 벌이라 A·AAAA까지 8 질의가 된다",
      narration: "tried_as_is가 0이면 마지막에 절대 이름을 묻는다. 이것이 넷째 벌이고 A·AAAA를 함께 보내니 모두 8 질의다.",
      mentions: ["절대 이름", "넷째 벌"],
    },
  ],
};
