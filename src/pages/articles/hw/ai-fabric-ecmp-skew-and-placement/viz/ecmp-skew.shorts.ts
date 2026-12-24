import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(쏠림) → few-big-flows·worked-example(장면 1) → wiring-and-placement(장면 2·3)
 *   → hash-tricks(장면 4·5) → host-side-pfc-causes(장면 6).
 * 사례: 서버 두 대(GPU 16개), 리프 둘, 올라가는 링크 4개, 큰 흐름 8개. 숫자는 ../../ai-fabric-ecmp-skew-and-placement.tsx 머리 주석의 공유 숫자(모두 가정).
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다. 멈춤 신호는 제어, 흐름은 값이다.
 * 상자 id는 장면 사이에서 재사용한다(장면마다 새 상자는 둘 이하). 같은 id라도 장면마다 이름과 역할이 다를 수 있다.
 */

const FLOW_COL_Y = 113; // 왼쪽 칸 가운데의 리프: 오른쪽 칸 링크 넷으로 부채꼴 선이 상자를 가로지르지 않는 높이

const SRV_A = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "srvA", label: "서버 A", role, x: C[0], y: R[0], tone });
const LEAF = (role: string, tone?: ShortNode["tone"], y: number = FLOW_COL_Y): ShortNode => ({ id: "leaf", label: "리프 L1", role, x: C[0], y, tone });
const LINK = (id: string, label: string, role: string, row: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x: C[1], y: R[row], tone });

export const ECMP_SKEW_SHORT: ShortExplainerSpec = {
  id: "ai-fabric-ecmp-skew",
  tag: "AI 망 · 쏠림과 배치",
  question: "링크는 남는데 왜 한 링크만 넘칠까?",
  scenes: [
    {
      label: "쏠림",
      title: "큰 흐름 8개가 링크 4개에 고르게 나뉘지 않습니다",
      subtitle: "해시는 주사위입니다",
      diagram: {
        nodes: [
          SRV_A("큰 흐름 8개"),
          LEAF("해시로 길 고름"),
          LINK("l1", "링크 ①", "흐름 3개 · 넘침", 0, "warn"),
          LINK("l2", "링크 ②", "흐름 2개", 1),
          LINK("l3", "링크 ③", "흐름 1개 · 반 빔", 2, "muted"),
          LINK("l4", "링크 ④", "흐름 2개", 3),
        ],
        edges: [
          { from: "srvA", to: "leaf" },
          { from: "leaf", to: "l1" },
          { from: "leaf", to: "l2" },
          { from: "leaf", to: "l3" },
          { from: "leaf", to: "l4" },
        ],
        pulses: [
          { from: "srvA", to: "leaf", kind: "payload" },
          { from: "leaf", to: "l1", kind: "payload" },
          { from: "leaf", to: "l1", kind: "payload", delay: 0.5 },
        ],
        highlight: ["l1", "l3"],
      },
      takeaway: "링크는 남아도 **링크 ①에 흐름 3개**가 몰려 넘칩니다",
      narration:
        "서버 A의 큰 흐름 여덟 개를 리프 L1이 해시로 네 링크에 나눕니다. 이 해시 결과에서는 링크 ①에 흐름 셋이 몰려 넘치고 링크 ③은 흐름 하나뿐이라 절반이 빕니다.",
      mentions: ["서버 A", "리프 L1", "링크 ①", "링크 ③"],
    },
    {
      label: "배선",
      title: "같은 번호의 NIC끼리 같은 리프에 꽂습니다",
      subtitle: "올라갈 일을 줄입니다",
      diagram: {
        nodes: [
          SRV_A("NIC ① ②"),
          { id: "srvB", label: "서버 B", role: "NIC ① ②", x: C[1], y: R[0] },
          { id: "leaf", label: "리프 L1", role: "①번끼리", x: C[0], y: R[1], tone: "accent" },
          { id: "leaf2", label: "리프 L2", role: "②번끼리", x: C[1], y: R[1], tone: "accent" },
          { id: "l1", label: "올라가는 길", role: "번호가 다를 때만", x: C[0], y: R[2], w: 284, tone: "muted" },
        ],
        edges: [
          { from: "srvA", to: "leaf" },
          { from: "srvA", to: "leaf2" },
          { from: "srvB", to: "leaf" },
          { from: "srvB", to: "leaf2" },
          { from: "leaf", to: "l1", dashed: true },
          { from: "leaf2", to: "l1", dashed: true },
        ],
        pulses: [
          { from: "srvA", to: "leaf", kind: "payload" },
          { from: "srvB", to: "leaf2", kind: "payload", delay: 0.5 },
        ],
        highlight: ["leaf", "leaf2"],
      },
      takeaway: "같은 번호끼리의 통신은 **리프 안에서 끝납니다**",
      narration:
        "서버 A와 서버 B의 NIC ①은 리프 L1에, NIC ②는 리프 L2에 꽂습니다. 번호가 같은 GPU끼리의 통신은 리프 안에서 끝나고 번호가 다를 때만 올라가는 길을 탑니다.",
      mentions: ["서버 B", "리프 L2", "올라가는 길", "NIC ①"],
    },
    {
      label: "배치",
      title: "같은 작업의 GPU는 한 리프 아래에 모읍니다",
      subtitle: "흩으면 올라가는 길이 필요합니다",
      diagram: {
        nodes: [
          SRV_A("작업 X 앞 절반"),
          { id: "srvB", label: "서버 B", role: "작업 X 뒤 절반", x: C[1], y: R[0], tone: "warn" },
          { id: "leaf", label: "리프 L1", role: "서버 A만 받음", x: C[0], y: R[1] },
          { id: "leaf2", label: "리프 L2", role: "서버 B만 받음", x: C[1], y: R[1] },
          { id: "l1", label: "올라가는 길", role: "해시가 길을 고름", x: C[0], y: R[2], w: 284, tone: "warn" },
        ],
        edges: [
          { from: "srvA", to: "leaf" },
          { from: "srvB", to: "leaf2" },
          { from: "leaf", to: "l1" },
          { from: "leaf2", to: "l1" },
        ],
        pulses: [
          { from: "leaf", to: "l1", kind: "payload" },
          { from: "leaf2", to: "l1", kind: "payload", delay: 0.5 },
        ],
        marks: [{ x: 144, y: 252, text: "한 리프에 모으면 이 길이 없음", anchor: "middle", tone: "accent" }],
        highlight: ["l1"],
      },
      takeaway: "작업을 **한 리프 아래**에 두면 해시가 필요 없습니다",
      narration:
        "작업 X의 GPU를 서버 A와 서버 B로 흩으면 두 리프를 잇는 올라가는 길을 지나고 거기서 해시가 길을 고릅니다. 한 리프 아래에 모으면 이 길이 아예 필요 없습니다.",
      mentions: ["작업 X", "올라가는 길", "서버 B"],
    },
    {
      label: "한 길",
      title: "연결을 4개로 늘려도 이름표가 같으면 한 길입니다",
      subtitle: "스위치는 헤더의 몇 칸만 봅니다",
      diagram: {
        nodes: [
          SRV_A("연결 4개"),
          LEAF("주소·포트로 해시", "base"),
          LINK("l1", "링크 ①", "연결 4개 전부", 0, "warn"),
          LINK("l2", "나머지 링크", "비어 있음", 2, "muted"),
        ],
        edges: [
          { from: "srvA", to: "leaf" },
          { from: "leaf", to: "l1" },
          { from: "leaf", to: "l2", dashed: true },
        ],
        pulses: [
          { from: "leaf", to: "l1", kind: "payload" },
          { from: "leaf", to: "l1", kind: "payload", delay: 0.4 },
          { from: "leaf", to: "l1", kind: "payload", delay: 0.8 },
        ],
        highlight: ["l1"],
      },
      takeaway: "이름표가 같으면 연결이 4개여도 **한 길**입니다",
      narration:
        "서버 A가 연결 4개를 열어도 주소와 포트가 모두 같으면 리프 L1의 해시 값도 같습니다. 네 연결이 모두 링크 ① 하나로 가고 나머지 링크는 비어 있습니다.",
      mentions: ["연결 4개", "리프 L1", "링크 ①", "나머지 링크"],
    },
    {
      label: "네 길",
      title: "스위치가 연결 번호까지 읽으면 네 길로 갈라집니다",
      subtitle: "해시 입력에 한 칸을 더합니다",
      diagram: {
        nodes: [
          SRV_A("연결 4개"),
          LEAF("연결 번호도 읽음", "accent"),
          LINK("l1", "링크 ①", "연결 1개", 0),
          LINK("l2", "링크 ②", "연결 1개", 1),
          LINK("l3", "링크 ③", "연결 1개", 2),
          LINK("l4", "링크 ④", "연결 1개", 3),
        ],
        edges: [
          { from: "srvA", to: "leaf" },
          { from: "leaf", to: "l1" },
          { from: "leaf", to: "l2" },
          { from: "leaf", to: "l3" },
          { from: "leaf", to: "l4" },
        ],
        pulses: [
          { from: "leaf", to: "l1", kind: "payload" },
          { from: "leaf", to: "l2", kind: "payload", delay: 0.3 },
          { from: "leaf", to: "l3", kind: "payload", delay: 0.6 },
          { from: "leaf", to: "l4", kind: "payload", delay: 0.9 },
        ],
        highlight: ["leaf", "l3", "l4"],
      },
      takeaway: "해시 입력에 **연결 번호**를 더하면 네 길로 나뉩니다",
      narration:
        "리프 L1이 주소와 포트에 더해 연결 번호까지 해시에 넣으면 서버 A의 연결이 링크 ①부터 링크 ④까지 연결 1개씩 갈라집니다. 다만 해시는 확률이라 운이 나쁘면 다시 겹칩니다.",
      mentions: ["연결 번호", "링크 ④", "연결 1개"],
    },
    {
      label: "서버 안",
      title: "멈춰 달라는 신호가 서버 안에서 시작되기도 합니다",
      subtitle: "망 그림만 보면 원인이 안 보입니다",
      diagram: {
        nodes: [
          { id: "pcie", label: "PCIe 길", role: "루프백 + 외부 2:1", x: C[0], y: R[0], tone: "warn" },
          { id: "nic", label: "NIC 버퍼", role: "차올라 멈춰 요청", x: C[0], y: R[1], tone: "accent" },
          LEAF("멈춤을 받음", "base", R[2]),
          { id: "l1", label: "서버 B", role: "같이 멈춤", x: C[1], y: R[2], tone: "warn" },
          { id: "l2", label: "서버 C", role: "같이 멈춤", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [
          { from: "pcie", to: "nic", label: "느려짐" },
          { from: "nic", to: "leaf", label: "멈춰" },
          { from: "leaf", to: "l1" },
          { from: "leaf", to: "l2" },
        ],
        pulses: [
          { from: "nic", to: "leaf", kind: "request" },
          { from: "leaf", to: "l1", kind: "request", delay: 0.6 },
          { from: "leaf", to: "l2", kind: "request", delay: 0.9 },
        ],
        highlight: ["pcie", "nic"],
      },
      takeaway: "**PCIe 길**이 좁아지면 멈춤이 옆 서버로 번집니다",
      narration:
        "서버 안 PCIe 길이 막히면 NIC 버퍼가 차오르고 NIC가 리프 L1에 멈춰 달라고 요청합니다. 이 멈춤이 같은 리프의 서버 B와 서버 C까지 번지는데 망의 링크 그림에는 원인이 나오지 않습니다.",
      mentions: ["PCIe 길", "NIC 버퍼", "서버 B", "서버 C", "멈춰"],
    },
  ],
};
