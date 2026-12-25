import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: approval(8절). 추가 비용 140,000원이 승인 한도 100,000원(설명용 규칙)을 넘어 행위가 셋으로 나뉘는 순서.
 * 숫자는 ../../ontology-actions-writeback-permissions.tsx 머리 주석의 공유 숫자.
 */
const COST: ShortNode = { id: "cost", label: "추가 비용", role: "140,000원", x: C[0], y: R[0], tone: "accent" };
const LIMIT: ShortNode = { id: "limit", label: "승인 한도", role: "100,000원", x: C[1], y: R[0], tone: "store" };
const PROPOSE: ShortNode = { id: "propose", label: "제안", role: "초안 PROPOSED", x: C[0], y: R[1] };
const BUYER: ShortNode = { id: "buyer", label: "구매 담당", role: "에이전트도 가능", x: C[1], y: R[1] };
const APPROVE: ShortNode = { id: "approve", label: "승인", role: "초안에 표시", x: C[0], y: R[2] };
const CHIEF: ShortNode = { id: "chief", label: "구매팀장", role: "제안자와 다른 사람", x: C[1], y: R[2] };
const EXEC: ShortNode = { id: "exec", label: "실행", role: "승인된 초안만", x: C[0], y: R[3], tone: "accent" };
const SYS: ShortNode = { id: "sys", label: "구매 시스템", role: "여기서 처음 부름", x: C[1], y: R[3], tone: "store" };

export const APPROVAL_CHAIN_SHORT: ShortExplainerSpec = {
  id: "ontology-approval-chain",
  tag: "행위 · 제안과 승인",
  question: "추가 비용이 한도를 넘으면 지시는 어떤 순서로 나갈까?",
  scenes: [
    {
      label: "한도",
      title: "추가 비용이 승인 한도를 넘습니다",
      subtitle: "담당자 혼자 누를 수 없는 지시입니다",
      diagram: { nodes: [COST, LIMIT], edges: [{ from: "cost", to: "limit", label: "넘음" }], marks: [{ x: 144, y: 130, text: "넘으면 팀장 승인", anchor: "middle" }], highlight: ["cost", "limit"] },
      takeaway: "140,000원이 한도를 **넘습니다**",
      narration: "대체하면 추가 비용이 140,000원이고, 다온부품유통이 정한 승인 한도는 100,000원이라 담당자 혼자 누를 수 없습니다.",
      mentions: ["추가 비용", "승인 한도"],
    },
    {
      label: "제안",
      title: "먼저 초안 발주를 제안합니다",
      subtitle: "계산한 추가 비용을 같이 적습니다",
      diagram: { nodes: [COST, LIMIT, PROPOSE, BUYER], edges: [{ from: "cost", to: "propose", dir: "none" }, { from: "buyer", to: "propose", label: "제출", labelSide: "flip" }], pulses: [{ from: "buyer", to: "propose", kind: "request" }], highlight: ["propose", "buyer"] },
      takeaway: "제안은 **초안**만 만듭니다",
      narration: "구매 담당이 제안을 제출하면 초안 발주가 PROPOSED 상태로 생기고 추가 비용 140,000원이 기록됩니다. 에이전트가 이 일을 맡아도 위험이 작습니다.",
      mentions: ["제안", "구매 담당"],
    },
    {
      label: "승인",
      title: "구매팀장이 초안을 승인합니다",
      subtitle: "제안한 사람은 승인할 수 없습니다",
      diagram: { nodes: [COST, LIMIT, PROPOSE, BUYER, APPROVE, CHIEF], edges: [{ from: "cost", to: "propose", dir: "none" }, { from: "buyer", to: "propose", dir: "none" }, { from: "propose", to: "approve", label: "초안" }, { from: "chief", to: "approve", label: "승인", labelSide: "flip" }], pulses: [{ from: "chief", to: "approve", kind: "request" }], highlight: ["approve", "chief"] },
      takeaway: "승인은 **사람**의 몫입니다",
      narration: "구매팀장이 초안에 승인을 표시합니다. 제출 기준에 제출자가 제안자와 달라야 한다는 조건이 들어 있습니다.",
      mentions: ["구매팀장", "승인"],
    },
    {
      label: "실행",
      title: "승인된 초안만 실행할 수 있습니다",
      subtitle: "실행이 대체 발주 지시입니다",
      diagram: { nodes: [PROPOSE, BUYER, APPROVE, CHIEF, EXEC], edges: [{ from: "buyer", to: "propose", dir: "none" }, { from: "propose", to: "approve", dir: "none" }, { from: "chief", to: "approve", dir: "none" }, { from: "approve", to: "exec", label: "승인됨" }], pulses: [{ from: "approve", to: "exec", kind: "payload" }], highlight: ["exec"] },
      takeaway: "승인이 없으면 **실행**도 없습니다",
      narration: "구매 담당이 실행 행위를 제출하면, 승인된 초안인 경우에만 실행 행위가 받아들여집니다.",
      mentions: ["실행", "승인"],
    },
    {
      label: "호출",
      title: "구매 시스템은 맨 마지막에 부릅니다",
      subtitle: "앞의 순서대로 호출이 먼저입니다",
      diagram: { nodes: [APPROVE, CHIEF, EXEC, SYS], edges: [{ from: "chief", to: "approve", dir: "none" }, { from: "approve", to: "exec", dir: "none" }, { from: "exec", to: "sys", label: "호출" }], pulses: [{ from: "exec", to: "sys", kind: "request" }], highlight: ["sys"] },
      takeaway: "외부를 건드리는 것은 **실행**뿐입니다",
      narration: "제안과 승인은 온톨로지 안에서만 일어나고, 구매 시스템은 실행에서 처음 부릅니다.",
      mentions: ["구매 시스템", "실행"],
    },
  ],
};
