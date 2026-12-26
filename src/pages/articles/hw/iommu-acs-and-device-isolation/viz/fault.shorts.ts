import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: fault(5절). 표에 없는 주소는 버려지고 로그 한 줄이 남는다. 로그 틀은 리눅스 VT-d 코드, 예상 형태다. */
const NIC: ShortNode = { id: "nic", label: "NIC", role: "3b:00.0이 쓰기", x: C[0], y: R[0], tone: "warn" };
const GATE: ShortNode = { id: "gate", label: "문지기", role: "표에 없는 주소", x: C[1], y: R[0], tone: "accent" };
const RAM: ShortNode = { id: "ram", label: "RAM", role: "닿지 않음", x: C[1], y: R[1], tone: "muted" };
const LOG: ShortNode = { id: "log", label: "폴트 로그", role: "DMA Write", x: C[0], y: R[1], tone: "warn" };
const WHO: ShortNode = { id: "who", label: "누가·어디", role: "장치 번호·주소", x: C[0], y: R[2], tone: "accent" };
const WHY: ShortNode = { id: "why", label: "왜", role: "쓰기 허가 없음", x: C[1], y: R[2], tone: "accent" };

export const IOMMU_FAULT_SHORT: ShortExplainerSpec = {
  id: "iommu-fault",
  tag: "IOMMU와 ACS",
  question: "표에 없는 주소는 어떻게 될까?",
  scenes: [
    {
      label: "버림",
      title: "표에 없는 주소는 RAM에 닿지 않는다",
      subtitle: "문지기가 그냥 버린다",
      diagram: { nodes: [NIC, GATE, RAM], edges: [{ from: "nic", to: "gate" }, { from: "gate", to: "ram", dir: "none", dashed: true }], pulses: [{ from: "nic", to: "gate", kind: "payload" }], highlight: ["gate"] },
      takeaway: "**문지기**에서 버려져 RAM은 그대로다",
      narration: "NIC 3b:00.0이 표에 없는 주소에 쓰려 하면 문지기가 패킷을 버리고 RAM에는 아무것도 닿지 않는다.",
      mentions: ["문지기", "RAM", "NIC"],
    },
    {
      label: "기록",
      title: "대신 로그 한 줄이 남는다",
      subtitle: "방향과 번호와 주소를 적는다",
      diagram: { nodes: [NIC, GATE, RAM, LOG], edges: [{ from: "nic", to: "gate" }, { from: "gate", to: "log" }], pulses: [{ from: "gate", to: "log", kind: "request" }], highlight: ["log"] },
      takeaway: "**폴트 로그**가 문제 장치를 찾는 단서다",
      narration: "문지기는 읽기인지 쓰기인지와 요청한 장치, 폴트 주소, 이유를 폴트 로그 한 줄에 적는다.",
      mentions: ["폴트 로그", "문지기"],
    },
    {
      label: "읽기",
      title: "앞은 누가 어디서, 뒤는 왜 막혔는지",
      subtitle: "소스의 틀에서 짠 예상 형태",
      diagram: { nodes: [NIC, GATE, RAM, LOG, WHO, WHY], edges: [{ from: "nic", to: "gate" }, { from: "gate", to: "log" }, { from: "log", to: "who" }, { from: "who", to: "why" }], highlight: ["who", "why"] },
      takeaway: "뒤의 문장이 **왜** 막혔는지 알려 준다",
      narration: "앞부분의 누가·어디는 3b:00.0과 fault addr이고, 뒤의 왜는 PTE Write access is not set처럼 표의 어느 칸에서 막혔는지를 말한다.",
      mentions: ["누가·어디", "왜"],
    },
  ],
};
