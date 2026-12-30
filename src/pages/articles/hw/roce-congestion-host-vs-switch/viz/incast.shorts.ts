import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: worked-example(숫자로 따라가기). 큐 길이가 시간에 따라 오르는 사다리 그림.
 * 숫자는 ../../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자(모두 설명용 가정)와 같다:
 *   쌓이는 속도 37.5KB/µs, 표시선 500KB(13.3µs), 멈춤선 2,000KB(53.3µs), 가득 3,000KB(80µs),
 *   반응 10µs면 875KB(PFC 안 걸림), 반응 50µs면 2,375KB(멈춤선 넘음).
 * 왼쪽 열은 눈금(가득·멈춤선·표시선), 오른쪽 열의 큐 상자가 시간에 따라 사다리를 오른다. 눈금 사이 간격은 눈금용이고 축척이 아니다.
 */

const RUNG_FULL: ShortNode = { id: "full", label: "가득 3MB", role: "넘치면 버림", x: C[0], y: R[0], tone: "warn" };
const RUNG_PFC: ShortNode = { id: "pfc", label: "멈춤선 2MB", role: "멈춤 요청", x: C[0], y: R[1], tone: "muted" };
const RUNG_ECN: ShortNode = { id: "ecn", label: "표시선 500KB", role: "표시 시작", x: C[0], y: R[2], tone: "muted" };
const SENDER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "senders", label: "송신 4대", role, x: C[1], y: R[0], tone });
const QUEUE = (y: number, role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "queue", label: "스위치 큐", role, x: C[1], y, tone });

export const ROCE_QUEUE_LADDER_SHORT: ShortExplainerSpec = {
  id: "roce-queue-ladder",
  tag: "RoCE 혼잡 제어 · 숫자",
  question: "큐는 언제 어디까지 오를까?",
  scenes: [
    {
      label: "빈 큐",
      title: "큐가 빈 채로 300Gbps가 쌓이기 시작한다",
      subtitle: "(가정) 마이크로초당 37.5KB",
      diagram: {
        nodes: [RUNG_FULL, RUNG_PFC, RUNG_ECN, SENDER("+37.5KB/µs"), QUEUE(224, "0KB · 비어 있음", "accent")],
        edges: [{ from: "senders", to: "queue" }],
        pulses: [{ from: "senders", to: "queue", kind: "payload" }],
        highlight: ["queue"],
      },
      takeaway: "들어오는 400G에서 나가는 100G를 뺀 **300Gbps**가 쌓인다",
      narration:
        "송신 4대가 각각 100G로 보내는데 큐에서 나가는 선은 100G뿐이라, 그 차이인 300Gbps, 즉 37.5KB/µs씩 스위치 큐에 쌓인다. 왼쪽 세 눈금은 가득 3MB, 멈춤선 2MB, 표시선 500KB다.",
      mentions: ["송신 4대", "스위치 큐", "37.5KB/µs"],
    },
    {
      label: "13.3µs",
      title: "13.3µs 뒤 큐가 표시선 500KB에 닿는다",
      subtitle: "ECN 표시가 붙기 시작한다",
      diagram: {
        nodes: [RUNG_FULL, RUNG_PFC, RUNG_ECN, SENDER("+37.5KB/µs"), QUEUE(150, "13.3µs · 표시", "accent")],
        edges: [{ from: "senders", to: "queue", label: "표시" }],
        pulses: [{ from: "senders", to: "queue", kind: "payload" }],
        highlight: ["queue", "ecn"],
      },
      takeaway: "500KB ÷ 37.5 = **13.3µs**에 표시가 시작된다",
      narration:
        "500KB를 37.5KB/µs로 나눈 13.3µs 뒤에 스위치 큐가 표시선 500KB에 닿아 패킷에 혼잡 표시가 붙기 시작한다. 멈춤선 2MB까지는 아직 한참 남았다.",
      mentions: ["표시선 500KB", "스위치 큐", "13.3µs"],
    },
    {
      label: "10µs 반응",
      title: "표시가 시작된 뒤 10µs가 지나면 875KB가 쌓인다",
      subtitle: "수신 NIC가 알리면 송신 4대가 감속한다",
      diagram: {
        nodes: [RUNG_FULL, RUNG_PFC, RUNG_ECN, SENDER("합계 100G 이하", "accent"), { id: "recv", label: "수신 NIC", role: "쪽지를 보냄", x: C[1], y: 66 }, QUEUE(131, "10µs 뒤 875KB", "accent")],
        edges: [{ from: "queue", to: "recv" }, { from: "recv", to: "senders" }],
        pulses: [{ from: "queue", to: "recv", kind: "payload" }, { from: "recv", to: "senders", kind: "request", delay: 0.8 }],
        highlight: ["senders"],
      },
      takeaway: "500 + 37.5 × 10 = **875KB**, 멈춤선 2MB 아래다",
      narration:
        "표시된 패킷을 본 수신 NIC가 송신 쪽에 쪽지를 보낸다. 10µs 동안 37.5KB/µs씩 375KB가 더 쌓여 875KB가 된다. 그때부터 송신 4대의 합산 속도가 출력 100G 이하로 유지되면 멈춤선 2MB에 닿지 않는다.",
      mentions: ["수신 NIC", "송신 4대", "875KB", "멈춤선 2MB"],
    },
    {
      label: "50µs 반응",
      title: "반응이 50µs로 늦으면 멈춤선을 넘는다",
      subtitle: "2,375KB가 되기 전에 PFC가 먼저 걸린다",
      diagram: {
        nodes: [RUNG_FULL, RUNG_PFC, RUNG_ECN, SENDER("PFC 멈춤을 받음", "warn"), QUEUE(76, "가정값 2,375KB", "warn")],
        edges: [{ from: "queue", to: "senders", label: "멈춰" }],
        pulses: [{ from: "queue", to: "senders", kind: "request", label: "PAUSE" }],
        highlight: ["pfc", "senders"],
      },
      takeaway: "감속이 없다면 500 + 37.5 × 50 = **2,375KB**다",
      narration:
        "표시가 시작된 뒤 50µs 동안 입력이 그대로면 500KB에 1,875KB가 더해져 2,375KB가 된다. 이 예에서는 그 전에 멈춤선 2MB에 닿아 스위치가 송신 4대에 PFC 멈춤을 요청한다.",
      mentions: ["멈춤선 2MB", "송신 4대", "PFC", "2,375KB"],
    },
    {
      label: "제어 없음",
      title: "아무 제어가 없으면 80µs에 가득 찬다",
      subtitle: "그 뒤 패킷은 버려진다",
      diagram: {
        nodes: [RUNG_FULL, RUNG_PFC, RUNG_ECN, QUEUE(2, "80µs · 가득", "warn")],
        highlight: ["queue", "full"],
      },
      takeaway: "3,000 ÷ 37.5 = **80µs**, 사람이 끼어들 틈이 없다",
      narration:
        "표시도 멈춤도 없으면 3MB를 37.5KB/µs로 나눈 80µs 만에 스위치 큐가 가득 차고 그 뒤 패킷은 버려진다. 가득 3MB 눈금보다 낮게 잡은 멈춤선 2MB와 표시선 500KB가 그 앞에서 막아 주는 장치다.",
      mentions: ["스위치 큐", "가득 3MB", "80µs"],
    },
  ],
};
