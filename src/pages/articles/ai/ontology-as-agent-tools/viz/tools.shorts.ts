import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: tools(3절) 앞 장면 둘은 sql-fails(2절)와 이어짐, 뒤 장면은 propose(6절)·permissions(5절).
 * 숫자는 ../../ontology-as-agent-tools.tsx 머리 주석의 공유 숫자(SO-1042/2, P-00417, 청솔정밀 S-203, 마루씰 S-311, 140,000원, 한도 100,000원).
 */
const AGENT: ShortNode = { id: "agent", label: "에이전트", role: "질문 받음", x: C[0], y: R[0], tone: "accent" };
const TABLES: ShortNode = { id: "tables", label: "표 수십 장", role: "조인을 추측", x: C[1], y: R[0], tone: "warn" };
const WRONG: ShortNode = { id: "wrong", label: "그럴듯한 답", role: "취소 건 포함", x: C[0], y: R[2], tone: "warn" };
const TOOLS: ShortNode = { id: "tools", label: "도구 셋", role: "이름과 설명", x: C[0], y: R[1] };
const OBJ: ShortNode = { id: "obj", label: "객체와 링크", role: "업무 말", x: C[0], y: R[2], tone: "store" };
const LINE: ShortNode = { id: "line", label: "주문 라인", role: "SO-1042/2", x: C[1], y: R[2], tone: "store" };
const LINE0: ShortNode = { id: "line", label: "주문 라인", role: "SO-1042/2", x: C[1], y: R[0], tone: "store" };
const OFFER: ShortNode = { id: "offer", label: "공급 조건", role: "승인된 둘", x: C[0], y: R[2], tone: "store" };
const OFFER1: ShortNode = { id: "offer", label: "공급 조건", role: "값 보임", x: C[1], y: R[0], tone: "store" };
const DRAFT: ShortNode = { id: "draft", label: "초안", role: "140,000원", x: C[0], y: R[1], tone: "accent" };
const CHIEF: ShortNode = { id: "chief", label: "구매팀장", role: "승인은 사람", x: C[0], y: R[2] };
const USER: ShortNode = { id: "user", label: "사용자 권한", role: "볼 수 있는 것", x: C[0], y: R[0], tone: "store" };
const SUB: ShortNode = { id: "sub", label: "에이전트 권한", role: "그 안의 일부", x: C[0], y: R[1], tone: "accent" };

export const AGENT_TOOLS_SHORT: ShortExplainerSpec = {
  id: "ontology-agent-tools-q3",
  tag: "에이전트 · 객체와 행위",
  question: "에이전트에게 표 대신 무엇을 주면 Q3이 풀릴까?",
  scenes: [
    {
      label: "표",
      title: "표를 주면 조인을 추측합니다",
      subtitle: "질문은 하나인데 길이 여럿입니다",
      diagram: { nodes: [AGENT, TABLES, WRONG], edges: [{ from: "agent", to: "tables", dir: "none" }, { from: "agent", to: "wrong", label: "SQL" }], pulses: [{ from: "agent", to: "wrong", kind: "request" }], highlight: ["tables", "wrong"] },
      takeaway: "열 이름과 코드값을 **추측**해야 합니다",
      narration: "에이전트가 표 수십 장 앞에서 SQL을 쓰면 어떤 표를 어떤 키로 이을지, 승인 열에 어떤 값이 있는지를 짐작해야 하고 그럴듯한 답이 나옵니다.",
      mentions: ["표 수십 장", "SQL", "그럴듯한 답"],
    },
    {
      label: "도구",
      title: "도구 셋을 주면 고를 것이 줄어듭니다",
      subtitle: "조회, 링크 따라가기, 행위 제안",
      diagram: { nodes: [AGENT, TABLES, TOOLS, OBJ], edges: [{ from: "agent", to: "tools", label: "호출" }, { from: "tools", to: "obj", label: "조회" }], pulses: [{ from: "agent", to: "tools", kind: "request" }], highlight: ["tools", "obj"] },
      takeaway: "모델은 **업무 말**로 된 이름만 고릅니다",
      narration: "에이전트 앞에는 도구 셋이 놓이고, 도구가 업무 말로 된 객체와 링크를 읽어 줍니다.",
      mentions: ["도구 셋", "객체와 링크"],
    },
    {
      label: "호출 1",
      title: "첫 호출: 늦는 주문 라인을 읽습니다",
      subtitle: "부품 P-00417이 나옵니다",
      diagram: { nodes: [AGENT, TOOLS, OBJ, LINE], edges: [{ from: "agent", to: "tools", dir: "none" }, { from: "tools", to: "obj", dir: "none" }, { from: "obj", to: "line" }], pulses: [{ from: "line", to: "obj", kind: "payload" }], marks: [{ x: 222, y: 210, text: "부품 P-00417", anchor: "middle" }], highlight: ["line"] },
      takeaway: "첫 호출이 **부품**을 알려 줍니다",
      narration: "주문 라인 SO-1042/2를 조회하면 이 라인이 기다리는 부품이 P-00417이라는 값이 돌아옵니다.",
      mentions: ["주문 라인", "P-00417"],
    },
    {
      label: "호출 2",
      title: "둘째 호출: 승인된 공급 조건만 읽습니다",
      subtitle: "청솔정밀 S-203과 마루씰 S-311",
      diagram: { nodes: [AGENT, LINE0, TOOLS, OFFER], edges: [{ from: "agent", to: "tools", dir: "none" }, { from: "tools", to: "offer", label: "조회" }], pulses: [{ from: "offer", to: "tools", kind: "payload" }], marks: [{ x: 222, y: 172, text: "S-311 7일", anchor: "middle" }], highlight: ["offer"] },
      takeaway: "호출 **두 번**으로 Q3이 풀립니다",
      narration: "부품 P-00417과 승인됨 조건으로 공급 조건을 조회하면 둘이 돌아오고, 현재 공급사가 아닌 S-311 7일, 18,500원이 후보입니다.",
      mentions: ["공급 조건", "S-311 7일"],
    },
    {
      label: "제안",
      title: "행위는 초안까지만 에이전트가 만듭니다",
      subtitle: "승인과 실행은 사람의 몫입니다",
      diagram: { nodes: [AGENT, OFFER1, DRAFT, CHIEF], edges: [{ from: "agent", to: "draft", label: "제안" }, { from: "draft", to: "chief", label: "승인 요청" }], pulses: [{ from: "agent", to: "draft", kind: "request" }], highlight: ["draft", "chief"] },
      takeaway: "140,000원은 **한도**를 넘어 사람이 봅니다",
      narration: "에이전트가 추가 비용 140,000원의 초안을 만들면 한도 100,000원을 넘으므로 구매팀장에게 승인 요청이 갑니다.",
      mentions: ["초안", "구매팀장", "승인 요청"],
    },
    {
      label: "권한",
      title: "에이전트 권한은 사용자 권한 안에 있습니다",
      subtitle: "더 넓어지는 쪽은 없습니다",
      diagram: { nodes: [USER, SUB], edges: [{ from: "sub", to: "user", label: "일부" }], marks: [{ x: 144, y: 200, text: "제안 행위만 열림", anchor: "middle" }], highlight: ["sub"] },
      takeaway: "에이전트가 **더 보는** 일은 없어야 합니다",
      narration: "에이전트 권한은 호출한 사용자 권한 안의 일부로 잡고, 쓰기는 제안 행위만 엽니다.",
      mentions: ["사용자 권한", "에이전트 권한", "제안 행위만"],
    },
  ],
};
