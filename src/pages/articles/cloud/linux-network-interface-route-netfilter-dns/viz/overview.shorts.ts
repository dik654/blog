import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview. 한 Pod에서 겪는 세 증상(5초 지연·표 가득 참·자기 Service 무응답)이 서로 다른 계층에 있다. (가정) 상황이다. */
export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "lnet-overview",
  tag: "세 증상",
  question: "어디에서 막히는가?",
  scenes: [
    {
      label: "증상 1",
      title: "첫 바이트까지 가끔 5초가 걸린다",
      subtitle: "(가정) curl https://api.example.com",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "5초 지연", x: C[0], y: R[0], tone: "accent" },
          { id: "dns", label: "DNS 질의", role: "8개가 나감", x: C[1], y: R[0], tone: "warn" },
          { id: "cap", label: "NXDOMAIN", role: "6개", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "req", to: "dns" }, { from: "dns", to: "cap" }],
        pulses: [{ from: "req", to: "dns", kind: "request" }],
        highlight: ["dns"],
      },
      takeaway: "연결 전에 **DNS 질의** 8개가 나가고 6개는 NXDOMAIN이다",
      narration: "요청 하나가 첫 바이트를 받기까지 가끔 5초가 걸린다. 패킷을 잡아 보면 DNS 질의가 여덟 개 나가고 그중 여섯 개는 NXDOMAIN이다.",
      mentions: ["요청 하나", "DNS 질의", "NXDOMAIN"],
    },
    {
      label: "증상 2",
      title: "dmesg에 table full이 찍힌다",
      subtitle: "같은 노드의 커널 로그",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "5초 지연", x: C[0], y: R[0], tone: "accent" },
          { id: "dns", label: "DNS 질의", role: "8개가 나감", x: C[1], y: R[0], tone: "base" },
          { id: "cap", label: "NXDOMAIN", role: "6개", x: C[1], y: R[1], tone: "base" },
          { id: "ct", label: "conntrack", role: "table full", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "req", to: "dns" }],
        highlight: ["ct"],
      },
      takeaway: "**conntrack** 표가 차면 새 연결의 첫 패킷이 버려진다",
      narration: "같은 노드의 dmesg에는 conntrack의 table full 경고가 찍혀 있고, 이때는 새 연결의 첫 패킷이 버려진다.",
      mentions: ["conntrack", "table full"],
    },
    {
      label: "증상 3",
      title: "자기 Service IP의 응답이 없다",
      subtitle: "어떤 Pod만 겪는다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "5초 지연", x: C[0], y: R[0], tone: "accent" },
          { id: "dns", label: "DNS 질의", role: "8개가 나감", x: C[1], y: R[0], tone: "base" },
          { id: "cap", label: "NXDOMAIN", role: "6개", x: C[1], y: R[1], tone: "base" },
          { id: "ct", label: "conntrack", role: "table full", x: C[0], y: R[2], tone: "base" },
          { id: "self", label: "자기 Service", role: "응답 없음", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "req", to: "dns" }],
        highlight: ["self"],
      },
      takeaway: "**자기 Service**로 보낸 요청은 응답이 없고, 세 증상의 계층은 서로 다르다",
      narration: "어떤 Pod는 자기 Service IP로 보낸 요청의 응답을 받지 못한다. 자기 Service, conntrack, DNS 질의는 패킷이 프로세스에 닿기까지 거치는 서로 다른 계층의 일이다.",
      mentions: ["자기 Service", "conntrack", "DNS 질의"],
    },
  ],
};
