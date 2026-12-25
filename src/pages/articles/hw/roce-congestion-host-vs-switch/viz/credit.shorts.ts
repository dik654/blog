import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: who-controls(InfiniBand의 크레딧). 일단 보내고 넘칠 것 같으면 멈추는 PFC와, 자리를 확인한 만큼만 보내는 크레딧을 한 링크에서 나란히 본다.
 * 칸 수 4는 그림용 가정이다(숫자 100KB 여유 버퍼는 본문 3절의 가정과 같다). 멈춤·크레딧은 분홍 원, 데이터는 하늘색 네모.
 */

const SEND = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "send", label: "송신 NIC", role, x: C[0], y: R[0], tone });
const RECV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "recv", label: "받는 쪽 버퍼", role, x: C[0], y: R[2], tone });
const FLIGHT: ShortNode = { id: "flight", label: "길 위의 패킷", role: "멈춤이 닿는 동안", x: C[1], y: R[1], tone: "warn" };
const SPARE: ShortNode = { id: "spare", label: "여유 버퍼", role: "100KB를 남겨 둠", x: C[1], y: R[2], tone: "store" };

export const ROCE_CREDIT_VS_PAUSE_SHORT: ShortExplainerSpec = {
  id: "roce-credit-vs-pause",
  tag: "RoCE 혼잡 제어 · 비교",
  question: "먼저 허락받는 크레딧과 나중에 멈추는 PFC는 무엇이 다를까?",
  scenes: [
    {
      label: "일단 보냄",
      title: "PFC에서는 송신이 일단 보냅니다",
      subtitle: "받는 쪽 자리를 묻지 않습니다",
      diagram: {
        nodes: [SEND("묻지 않고 보냄"), RECV("차오르는 중", "accent")],
        edges: [{ from: "send", to: "recv", label: "데이터" }],
        pulses: [
          { from: "send", to: "recv", kind: "payload" },
          { from: "send", to: "recv", kind: "payload", delay: 0.5 },
        ],
        highlight: ["recv"],
      },
      takeaway: "PFC는 **일단 보내고** 넘칠 것 같을 때 막습니다",
      narration: "PFC를 쓰는 이더넷에서 송신 NIC는 받는 쪽 버퍼에 자리가 있는지 묻지 않고 보냅니다. 받는 쪽 버퍼는 차오르다가 멈춤선에 닿을 때 반응합니다.",
      mentions: ["송신 NIC", "받는 쪽 버퍼"],
    },
    {
      label: "멈춤",
      title: "멈추라는 요청이 가는 동안에도 패킷은 옵니다",
      subtitle: "그래서 여유 버퍼가 따로 필요합니다",
      diagram: {
        nodes: [SEND("멈춤을 받음", "muted"), RECV("멈춤선 넘음", "warn"), FLIGHT, SPARE],
        edges: [{ from: "send", to: "recv", dir: "both", label: "멈춰" }],
        pulses: [{ from: "recv", to: "send", kind: "request" }, { from: "flight", to: "spare", kind: "payload", delay: 0.6 }],
        highlight: ["flight", "spare"],
      },
      takeaway: "닿는 동안 오는 패킷을 **여유 버퍼**가 받아 냅니다",
      narration: "받는 쪽 버퍼가 멈춤선을 넘어 멈추라는 요청을 보내도 이미 길 위의 패킷은 그대로 도착합니다. 이 패킷이 넘치지 않게 여유 버퍼 100KB를 따로 남겨 둡니다.",
      mentions: ["길 위의 패킷", "여유 버퍼", "멈춤선"],
    },
    {
      label: "크레딧",
      title: "InfiniBand는 빈 자리를 먼저 알려 줍니다",
      subtitle: "받는 쪽이 비워 둔 자리의 수가 크레딧입니다",
      diagram: {
        nodes: [SEND("크레딧을 기다림"), RECV("빈 자리 4칸", "accent")],
        edges: [{ from: "send", to: "recv", dir: "both", label: "크레딧" }],
        pulses: [{ from: "recv", to: "send", kind: "request" }],
        highlight: ["recv"],
      },
      takeaway: "받는 쪽이 **빈 자리 4칸**을 먼저 알려 줍니다",
      narration: "InfiniBand의 링크 계층에서는 받는 쪽 버퍼가 비워 둔 자리의 수를 크레딧으로 먼저 송신 NIC에 알립니다. 송신은 그 알림을 받기 전에는 보내지 않습니다.",
      mentions: ["송신 NIC", "받는 쪽 버퍼", "크레딧"],
    },
    {
      label: "허락만큼",
      title: "송신은 받은 4칸만큼만 보냅니다",
      subtitle: "자리가 확인된 패킷만 나갑니다",
      diagram: {
        nodes: [SEND("4칸만 보냄", "accent"), RECV("4칸이 찰 자리", "base")],
        edges: [{ from: "send", to: "recv", label: "데이터" }],
        pulses: [
          { from: "send", to: "recv", kind: "payload" },
          { from: "send", to: "recv", kind: "payload", delay: 0.4 },
          { from: "send", to: "recv", kind: "payload", delay: 0.8 },
        ],
        highlight: ["send"],
      },
      takeaway: "보낸 만큼 **자리**가 이미 있어 넘칠 일이 없습니다",
      narration: "송신 NIC는 크레딧으로 받은 4칸만큼만 데이터를 내보냅니다. 받는 쪽 버퍼에는 그 패킷이 들어올 자리가 이미 비어 있으므로 도착해도 넘치지 않습니다.",
      mentions: ["송신 NIC", "받는 쪽 버퍼", "데이터"],
    },
    {
      label: "0이면 대기",
      title: "크레딧이 0이면 송신은 가만히 기다립니다",
      subtitle: "멈춤 요청이 필요 없습니다",
      diagram: {
        nodes: [SEND("크레딧 0, 대기", "muted"), RECV("꽉 참, 비우는 중", "warn")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }],
        highlight: ["send"],
      },
      takeaway: "**크레딧 0**이면 송신이 스스로 멈춰 서 있습니다",
      narration: "받는 쪽 버퍼가 꽉 차서 새 크레딧이 없으면 송신 NIC는 아무것도 보내지 않고 기다립니다. 정지 신호가 오갈 필요가 없어 여유 버퍼도 필요하지 않습니다.",
      mentions: ["송신 NIC", "받는 쪽 버퍼", "크레딧 0"],
      // 여유 버퍼는 2번 장면의 상자이고, 여기서는 "필요 없다"는 부정으로만 부른다.
      textOnly: ["여유 버퍼"],
    },
  ],
};
