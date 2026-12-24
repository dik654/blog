import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: spray-who-reorders. 패킷을 여러 길로 뿌릴 때 순서 복원을 누가 맡는가.
 * 한 쌍의 서버가 보내는 큰 흐름 하나를 두 길로 나눠 보내는 장면(그림을 단순하게 하려고 길을 둘로 줄임).
 * 요청·제어(분홍 원)와 실제 데이터(하늘색 네모)를 나눠 그린다. 수치는 쓰지 않는다.
 */

const SEND = (role: string): ShortNode => ({ id: "send", label: "송신 NIC", role, x: C[0], y: R[0] });
const SW = (role: string): ShortNode => ({ id: "sw", label: "스위치", role, x: C[1], y: R[0] });
const PA = (tone?: ShortNode["tone"]): ShortNode => ({ id: "pa", label: "길 A", x: C[0], y: R[1], tone });
const PB = (tone?: ShortNode["tone"]): ShortNode => ({ id: "pb", label: "길 B", x: C[1], y: R[1], tone });
const RECV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "recv", label: "수신 NIC", role, x: C[0], y: R[2], tone });

const BASE_EDGES = [
  { from: "send", to: "sw" },
  { from: "sw", to: "pa" },
  { from: "sw", to: "pb" },
  { from: "pa", to: "recv" },
  { from: "pb", to: "recv" },
] as const;

export const SPRAY_REORDER_SHORT: ShortExplainerSpec = {
  id: "ethernet-spray-reorder",
  tag: "사례 · 순서 복원",
  question: "패킷을 여러 길로 뿌리면 순서는 누가 맞출까?",
  scenes: [
    {
      label: "한 길",
      title: "흐름 하나는 한 길로만 갑니다",
      subtitle: "해시가 길을 고정합니다",
      diagram: {
        nodes: [SEND("큰 흐름 하나"), SW("해시로 길 선택"), PA("muted"), PB(), RECV("순서대로 도착")],
        edges: [...BASE_EDGES],
        pulses: [
          { from: "send", to: "sw", kind: "payload" },
          { from: "sw", to: "pb", kind: "payload", delay: 0.8 },
          { from: "pb", to: "recv", kind: "payload", delay: 1.6 },
        ],
        highlight: ["pb"],
      },
      takeaway: "순서는 지켜지지만 **한 길**만 붐빕니다",
      narration: "송신 NIC가 보낸 큰 흐름 하나를 스위치가 해시로 길 B에 고정합니다. 수신 NIC에는 순서대로 도착하지만 그 길 하나만 붐빕니다.",
      mentions: ["송신 NIC", "스위치", "길 B", "수신 NIC"],
    },
    {
      label: "뿌림",
      title: "패킷을 두 길에 나눠 뿌립니다",
      subtitle: "길은 고르게 차지만 도착이 뒤섞입니다",
      diagram: {
        nodes: [SEND("패킷마다 길 선택"), SW("두 길로 전달"), PA(), PB(), RECV("순서가 뒤섞여 도착", "warn")],
        edges: [...BASE_EDGES],
        pulses: [
          { from: "sw", to: "pa", kind: "payload" },
          { from: "sw", to: "pb", kind: "payload", delay: 0.4 },
          { from: "pa", to: "recv", kind: "payload", delay: 1.2 },
          { from: "pb", to: "recv", kind: "payload", delay: 1.0 },
        ],
        highlight: ["pa", "recv"],
      },
      takeaway: "길은 고르게 차지만 **순서**가 뒤섞입니다",
      narration: "패킷마다 길을 고르면 길 A와 길 B가 고르게 차지만 걸리는 시간이 달라, 수신 NIC에는 순서가 뒤섞여 도착합니다.",
      mentions: ["길 A", "길 B", "수신 NIC"],
    },
    {
      label: "오인",
      title: "표준 RoCE NIC는 어긋남을 손실로 봅니다",
      subtitle: "처음부터 다시 보내라고 요청합니다",
      diagram: {
        nodes: [SEND("패킷마다 길 선택"), SW("두 길로 전달"), PA(), PB(), RECV("어긋남을 손실로 봄", "warn"), { id: "retry", label: "재전송", role: "중복 전송 낭비", x: C[1], y: R[2], tone: "warn" }],
        edges: [...BASE_EDGES, { from: "recv", to: "retry" }],
        pulses: [{ from: "recv", to: "retry", kind: "request" }],
        highlight: ["retry"],
      },
      takeaway: "받는 NIC가 못 받아 주면 살포는 **손해**입니다",
      narration: "순서 어긋남을 손실로 보는 수신 NIC는 재전송을 요청합니다. 이미 도착한 데이터를 다시 보내므로 길을 고르게 쓴 이득이 사라집니다.",
      mentions: ["재전송", "수신 NIC"],
    },
    {
      label: "위층",
      title: "한 사업자는 위층 라이브러리에 맡겼습니다",
      subtitle: "메시지의 뜻을 아는 곳에서 줄을 세웁니다",
      diagram: {
        nodes: [SEND("패킷마다 길 선택"), SW("두 길로 전달"), PA(), PB(), RECV("순서 없이 올려보냄"), { id: "lib", label: "위층 라이브러리", role: "필요한 곳만 정렬", x: C[1], y: R[2], tone: "accent" }],
        edges: [...BASE_EDGES, { from: "recv", to: "lib" }],
        pulses: [{ from: "recv", to: "lib", kind: "payload" }],
        highlight: ["lib"],
      },
      takeaway: "순서 복원을 **위층**으로 올렸습니다",
      narration: "AWS의 방식은 수신 NIC가 순서 없이 올려 보내고, 메시지 뜻을 아는 위층 라이브러리가 필요한 곳만 순서를 맞춥니다. 메시지 경계가 있는 전송에서만 성립합니다.",
      mentions: ["위층 라이브러리", "수신 NIC"],
    },
    {
      label: "NIC",
      title: "다른 사업자는 NIC 안에서 맞춥니다",
      subtitle: "기존 응용을 고치지 않으려는 선택입니다",
      diagram: {
        nodes: [SEND("패킷마다 길 선택"), SW("두 길로 전달"), PA(), PB(), RECV("재정렬 후 순서대로"), { id: "buf", label: "재정렬 버퍼", role: "NIC 칩 안 메모리", x: C[1], y: R[2], tone: "accent" }],
        edges: [...BASE_EDGES, { from: "recv", to: "buf", dir: "both" }],
        pulses: [{ from: "recv", to: "buf", kind: "payload" }],
        highlight: ["buf"],
      },
      takeaway: "**NIC 안**에서 줄을 세워 응용은 그대로입니다",
      narration: "Google Falcon과 NVIDIA 조합은 수신 NIC의 재정렬 버퍼에 어긋난 패킷을 받아 두었다가 순서대로 응용에 올립니다. 응용은 그대로 동작합니다.",
      mentions: ["재정렬 버퍼", "수신 NIC"],
    },
    {
      label: "없앰",
      title: "순서가 필요 없게 만든 사례도 있습니다",
      subtitle: "데이터 한 조각이 패킷 하나입니다",
      diagram: {
        nodes: [SEND("조각 하나 = 패킷"), SW("두 길로 전달"), PA(), PB(), RECV("도착하는 대로 처리"), { id: "blk", label: "독립 조각", role: "서로 순서 무관", x: C[1], y: R[2], tone: "store" }],
        edges: [...BASE_EDGES, { from: "recv", to: "blk" }],
        pulses: [{ from: "recv", to: "blk", kind: "payload" }],
        highlight: ["blk"],
      },
      takeaway: "조각마다 독립이면 **순서 복원**이 필요 없습니다",
      narration: "Alibaba의 스토리지 전송은 데이터 블록 하나를 패킷 하나에 담아 수신 NIC가 도착하는 대로 처리하는 독립 조각으로 만듭니다. 스토리지에서만 가능해 학습 통신에 그대로 옮길 수는 없습니다.",
      mentions: ["독립 조각", "수신 NIC"],
    },
  ],
};
