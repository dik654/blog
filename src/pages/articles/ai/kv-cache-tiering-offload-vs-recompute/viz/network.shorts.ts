import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: network(NIC를 나눠 쓰는 원격 계층). 값은 모두 설명용 가정. */
export const KV_NIC_SHARE_SHORT: ShortExplainerSpec = {
  id: "kv-nic-share",
  tag: "KV 계층 · 망",
  question: "동시에 가져가면 어떨까?",
  scenes: [
    {
      label: "혼자",
      title: "혼자 가져가면 10 GB/s를 다 쓴다",
      subtitle: "100 Gbps NIC 하나",
      diagram: {
        nodes: [
          row("nic", "서버의 NIC", "실효 10 GB/s", 0, "store"),
          row("one", "요청 하나", "몫 10 GB/s", 1, "accent"),
        ],
        edges: [{ from: "nic", to: "one" }],
        pulses: [{ from: "nic", to: "one", kind: "payload" }],
        highlight: ["one"],
      },
      takeaway: "**요청 하나**면 3.3 GB/s를 넘긴다",
      narration: "다른 서버의 NIC가 실효 10 GB/s일 때 요청 하나만 가져가면 3.3 GB/s보다 빠르다.",
      mentions: ["요청 하나"],
    },
    {
      label: "넷",
      title: "넷이 가져가면 몫은 2.5 GB/s",
      subtitle: "10 ÷ 4",
      diagram: {
        nodes: [
          row("nic", "서버의 NIC", "실효 10 GB/s", 0, "store"),
          row("one", "요청 넷", "몫 2.5 GB/s씩", 1, "warn"),
          row("line", "기준선", "3.3 GB/s보다 낮음", 2, "warn"),
        ],
        edges: [{ from: "nic", to: "one" }, { from: "one", to: "line", dir: "none" }],
        pulses: [{ from: "nic", to: "one", kind: "payload" }],
        highlight: ["line"],
      },
      takeaway: "나눈 몫이 **기준선** 아래로 떨어진다",
      narration: "같은 NIC를 요청 넷이 한꺼번에 쓰면 요청마다 2.5 GB/s라 기준선 3.3 GB/s 아래다.",
      mentions: ["기준선", "요청 넷"],
    },
    {
      label: "나눠 두기",
      title: "사본을 여러 서버에 두거나 요청을 가까이 보낸다",
      subtitle: "인기 있는 앞부분일수록",
      diagram: {
        nodes: [
          row("nic", "서버 여러 대", "사본을 나눠 둠", 0, "accent"),
          row("one", "요청 넷", "몫이 늘어남", 1),
          row("line", "스케줄러", "사본 가까이 보냄", 2, "accent"),
        ],
        edges: [{ from: "nic", to: "one" }, { from: "line", to: "one" }],
        pulses: [{ from: "nic", to: "one", kind: "payload" }],
        highlight: ["nic", "line"],
      },
      takeaway: "대역폭은 **동시 요청 수**로 나눠 잡는다",
      narration: "그래서 사본을 여러 서버에 두거나 스케줄러가 요청을 사본 가까이 보낸다. 원격 계층은 선로 속도를 동시 요청 수로 나눈 값으로 잡아야 한다.",
      mentions: ["스케줄러"],
    },
  ],
};
