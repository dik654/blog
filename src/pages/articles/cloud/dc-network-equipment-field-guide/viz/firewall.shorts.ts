import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: firewall-numbers(그림 D, 처리량 세 줄).
 * 공유 숫자: 한 공급자 데이터시트(200급 모델) 39 → 9 → 6 Gbps, TLS 복호화 7 Gbps. 5년 묶음 정가는 본체 정가의 약 4.1배.
 */
const NODES: readonly ShortNode[] = [
  { id: "fw", label: "방화벽 처리량", role: "39 Gbps", x: C[0], y: R[0], tone: "muted" },
  { id: "ips", label: "IPS 켠 처리량", role: "9 Gbps", x: C[0], y: R[1] },
  { id: "thr", label: "위협 방어", role: "6 Gbps", x: C[0], y: R[2], tone: "accent" },
  { id: "tls", label: "TLS 복호화", role: "7 Gbps", x: C[1], y: R[1], tone: "store" },
  { id: "sub", label: "구독", role: "해마다 청구", x: C[1], y: R[3], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "fw", to: "ips", label: "검사 추가" },
  { from: "ips", to: "thr", label: "앱·악성코드" },
  { from: "tls", to: "ips", dir: "none", dashed: true },
  { from: "thr", to: "sub", dashed: true },
];

export const FIREWALL_SHORT: ShortExplainerSpec = {
  id: "dcnet-firewall-lines",
  tag: "방화벽 · 데이터시트 숫자 세 줄",
  question: "데이터시트 맨 위 처리량 39를 믿고 장비를 고르면 무엇이 틀어질까?",
  scenes: [
    {
      label: "맨 윗줄",
      title: "맨 윗줄은 검사를 끈 값에 가깝습니다",
      subtitle: "큰 UDP 패킷 기준",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 66, y: 118, text: "큰 UDP 패킷 · 검사 거의 없음", anchor: "middle" }, { x: 66, y: 160, text: "여기서 시작해 내려갑니다", anchor: "middle", tone: "muted" }] }),
      takeaway: "맨 윗줄 **39**는 검사를 거의 안 한 값입니다",
      narration: "방화벽 처리량 39 Gbps는 큰 UDP 패킷을 그냥 통과시킨 값이어서, 내용 검사를 켠 상태의 숫자가 아닙니다.",
      mentions: ["방화벽 처리량", "39 Gbps"],
    },
    {
      label: "IPS",
      title: "IPS를 켜면 관이 좁아집니다",
      subtitle: "39 → 9",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "fw", to: "ips", kind: "payload" }] }),
      takeaway: "IPS를 켜면 **9 Gbps**까지 내려갑니다",
      narration: "IPS 켠 처리량은 9 Gbps로, 검사 하나를 더했을 뿐인데 처리량이 약 4분의 1 수준으로 내려갑니다.",
      mentions: ["IPS 켠 처리량", "9 Gbps"],
    },
    {
      label: "위협 방어",
      title: "앱 식별과 악성코드 검사까지 켭니다",
      subtitle: "39 → 9 → 6",
      diagram: grow(NODES, EDGES, 3, { pulses: [{ from: "ips", to: "thr", kind: "payload" }] }),
      takeaway: "실제로 쓸 숫자는 **위협 방어 6 Gbps**입니다",
      narration: "앱 식별과 악성코드 검사까지 켜면 위협 방어 6 Gbps가 되어, 맨 윗줄의 약 6.5분의 1까지 내려갑니다.",
      mentions: ["위협 방어", "6 Gbps"],
    },
    {
      label: "TLS",
      title: "TLS 복호화 검사는 따로 줄이 있습니다",
      subtitle: "암호화된 트래픽 안을 보는 값",
      diagram: grow(NODES, EDGES, 4, { highlight: ["tls"] }),
      takeaway: "암호화된 안을 보려면 **TLS 복호화** 줄을 봅니다",
      narration: "TLS 복호화 검사는 따로 7 Gbps로 적혀 있는데, 트래픽 대부분이 암호화돼 있다면 이 줄이 용량을 정합니다.",
      mentions: ["TLS 복호화", "7 Gbps"],
    },
    {
      label: "구독",
      title: "본체 값에 구독이 해마다 더해집니다",
      subtitle: "5년이면 본체의 몇 배",
      diagram: grow(NODES, EDGES, 5, { highlight: ["sub"] }),
      takeaway: "맨 윗줄이 아니라 **위협 방어 줄**을 봅니다",
      narration: "위협 방어 기능은 구독이 있어야 켜지고 구독은 해마다 청구되기 때문에, 5년 묶음 정가는 본체 정가의 약 4.1배까지 올라갑니다.",
      mentions: ["구독", "위협 방어"],
    },
  ],
};
