import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: signal-kinds(네 갈래) → ecn-signal(표시) → rtt-signal(지연) → int-signal(측정값) → lossy-recovery(손실) → spray-and-reorder(한 길과 여러 길) → choosing-signal(비교).
 * 쇼츠 장면 순서는 위 순서와 같고, 마지막 장면이 신호 비교다. 숫자는 ../../rdma-congestion-signals.tsx 머리 주석의 공유 숫자(모두 설명용 가정).
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const SEND = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "send", label: "보내는 NIC", role, x: C[0], y: R[0], tone });
const SW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sw", label: "스위치 큐", role, x: C[1], y: R[0], tone });
const RECV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "recv", label: "받는 NIC", role, x: C[0], y: R[1], tone });

export const RDMA_CONGESTION_SIGNALS_SHORT: ShortExplainerSpec = {
  id: "rdma-congestion-signals",
  tag: "혼잡 신호와 손실 복구",
  question: "큐가 쌓였다는 것을 보내는 NIC는 무엇으로 알까?",
  scenes: [
    {
      label: "표시",
      title: "스위치가 패킷에 점을 찍습니다",
      subtitle: "표시는 1비트입니다",
      diagram: {
        nodes: [SEND("속도를 줄임"), SW("길면 표시", "accent"), RECV("표시를 알려 줌")],
        edges: [
          { from: "send", to: "sw" },
          { from: "sw", to: "recv" },
          { from: "recv", to: "send", label: "CNP" },
        ],
        pulses: [
          { from: "send", to: "sw", kind: "payload" },
          { from: "sw", to: "recv", kind: "payload", delay: 0.6 },
          { from: "recv", to: "send", kind: "request", delay: 1.2 },
        ],
        highlight: ["sw"],
      },
      takeaway: "표시는 **1비트**이고 줄이는 일은 보내는 NIC가 합니다",
      narration:
        "스위치는 큐가 길어지면 지나가는 패킷에 혼잡 표시를 찍습니다. 받는 NIC가 표시를 보면 혼잡 통지 쪽지(CNP)를 돌려보내고, 보내는 NIC가 속도를 줄입니다.",
      mentions: ["표시", "CNP", "보내는 NIC", "받는 NIC"],
    },
    {
      label: "지연",
      title: "스위치는 가만히 있고 시간이 늘어납니다",
      subtitle: "왕복 시간의 변화를 봅니다",
      diagram: {
        nodes: [SEND("시각을 잼", "accent"), SW("큐만 쌓임", "muted"), RECV("ACK를 돌려줌")],
        edges: [
          { from: "send", to: "sw" },
          { from: "sw", to: "recv" },
          { from: "recv", to: "send", label: "ACK" },
        ],
        pulses: [
          { from: "send", to: "sw", kind: "payload" },
          { from: "recv", to: "send", kind: "payload", delay: 0.8 },
        ],
        marks: [{ x: 144, y: 190, text: "왕복 시간 8 → 16µs", tone: "accent", anchor: "middle" }],
        highlight: ["send"],
      },
      takeaway: "스위치 도움 없이 **왕복 시간**의 변화로 압니다",
      narration:
        "보내는 NIC는 데이터를 보낸 시각과 ACK가 돌아온 시각의 차이로 왕복 시간을 잽니다. 큐가 쌓이면 이 시간이 늘어나므로 스위치가 아무것도 하지 않아도 혼잡을 짐작할 수 있습니다.",
      mentions: ["왕복 시간", "ACK", "보내는 NIC"],
    },
    {
      label: "측정값",
      title: "스위치가 숫자를 적어 넣습니다",
      subtitle: "큐 길이와 보낸 바이트",
      diagram: {
        nodes: [SEND("창을 맞춤"), SW("측정값 기록", "accent"), RECV("ACK에 복사")],
        edges: [
          { from: "send", to: "sw" },
          { from: "sw", to: "recv" },
          { from: "recv", to: "send", label: "ACK" },
        ],
        pulses: [
          { from: "send", to: "sw", kind: "payload" },
          { from: "sw", to: "recv", kind: "payload", delay: 0.6 },
          { from: "recv", to: "send", kind: "payload", delay: 1.2 },
        ],
        highlight: ["sw"],
      },
      takeaway: "정확한 **측정값**이 ACK에 실려 돌아옵니다",
      narration:
        "각 스위치가 지나가는 패킷에 자기 출력 큐의 길이와 보낸 바이트 수와 시각을 적어 넣습니다. 받는 NIC가 이 측정값을 ACK에 복사해 돌려주면 보내는 NIC가 한 번에 창을 맞춥니다.",
      mentions: ["측정값", "ACK", "보내는 NIC"],
    },
    {
      label: "손실",
      title: "그래도 버려지면 빠진 것만 다시 보냅니다",
      subtitle: "손실을 견디는 전송",
      diagram: {
        nodes: [SEND("3번 재전송"), SW("패킷 버림", "warn"), RECV("3번 빠짐", "accent")],
        edges: [
          { from: "send", to: "sw" },
          { from: "sw", to: "recv" },
          { from: "recv", to: "send", label: "SACK" },
        ],
        pulses: [
          { from: "recv", to: "send", kind: "request" },
          { from: "send", to: "sw", kind: "payload", delay: 0.9 },
        ],
        highlight: ["recv"],
      },
      takeaway: "**SACK**이 알려 준 한 패킷만 다시 보냅니다",
      narration:
        "신호로 속도를 줄여도 큐가 넘치면 패킷이 버려집니다. 받는 NIC가 어느 번호가 빠졌는지 SACK으로 알리면 보내는 NIC는 뒤 패킷 전체가 아니라 빠진 한 패킷만 다시 보냅니다.",
      mentions: ["SACK", "받는 NIC", "보내는 NIC"],
    },
    {
      label: "여러 길",
      title: "한 흐름이 길 둘로 나뉘어 도착합니다",
      subtitle: "순서는 뒤섞여도 됩니다",
      diagram: {
        nodes: [
          { id: "send", label: "보내는 NIC", role: "패킷마다 길을 바꿈", x: C[0], y: R[0] },
          { id: "pb", label: "길 B", role: "큐가 김", x: C[0], y: R[1], tone: "muted" },
          { id: "pa", label: "길 A", role: "큐가 짧음", x: C[1], y: R[1] },
          { id: "recv", label: "받는 NIC", role: "자리에 바로 씀", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [
          { from: "send", to: "pa" },
          { from: "send", to: "pb" },
          { from: "pa", to: "recv" },
          { from: "pb", to: "recv" },
        ],
        pulses: [
          { from: "send", to: "pa", kind: "payload" },
          { from: "send", to: "pb", kind: "payload", delay: 0.4 },
        ],
        highlight: ["pa", "pb", "recv"],
      },
      takeaway: "**여러 길**로 흩으면 도착하는 즉시 제자리에 씁니다",
      narration:
        "한 흐름의 패킷을 길 A와 길 B로 번갈아 보내면 한 길에 몰리지 않습니다. 길마다 큐가 달라 순서가 뒤섞여 도착하지만, 패킷이 자기 자리 번호를 들고 있어 받는 NIC가 메모리에 바로 씁니다.",
      mentions: ["길 A", "길 B", "받는 NIC"],
    },
    {
      label: "비교",
      title: "신호마다 정밀도와 필요한 장비가 다릅니다",
      subtitle: "무엇을 믿고 무엇을 조절하나",
      diagram: {
        nodes: [
          { id: "send", label: "표시", role: "1비트", x: C[0], y: R[0] },
          { id: "pa", label: "지연", role: "연속값", x: C[1], y: R[0] },
          { id: "recv", label: "측정값", role: "정확한 숫자", x: C[0], y: R[1], tone: "accent" },
        ],
        marks: [
          { x: 144, y: 186, text: "정밀도: 표시 < 지연 < 측정값", anchor: "middle" },
        ],
        highlight: ["recv"],
      },
      takeaway: "**정밀할수록** 스위치와 NIC를 더 바꿔야 합니다",
      narration:
        "표시는 1비트라 정밀도가 낮은 대신 스위치가 거의 아무것도 하지 않습니다. 지연은 연속값이지만 합쳐진 값이고, 측정값은 정확하지만 스위치와 NIC를 모두 바꿔야 합니다. 손실은 신호가 아니라 복구 대상입니다.",
      mentions: ["표시", "지연", "측정값"],
    },
  ],
};
