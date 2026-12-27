import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #boundary. 정부 형태는 열리는 경로를 말할 뿐이고 결과는 다른 조건과 함께 정해진다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const FORM = (tone: ShortNode["tone"] = "base") => N("form", "정부 형태", "생존 규칙", C[0], R[0], tone);
const PATH = (tone: ShortNode["tone"] = "base") => N("path", "열리는 경로", "P 부결 뒤", C[0], R[1], tone);
const PARTY = (tone: ShortNode["tone"] = "base") => N("party", "정당·선거", "체계와 규칙", C[1], R[0], tone);
const RULE = (tone: ShortNode["tone"] = "base") => N("rule", "권한·관행", "입법·해산", C[1], R[1], tone);
const END = (role: string, tone: ShortNode["tone"] = "base") => N("end", "실제 결과", role, C[0], R[2], tone);
const OPEN: ShortEdge = { from: "form", to: "path" };
const TO_END: ShortEdge[] = [{ from: "path", to: "end" }, { from: "party", to: "rule", dir: "none" }, { from: "rule", to: "end", dashed: true }];

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "pl-gov-bound",
  tag: "비교의 한계",
  question: "형태만 알면 결과를 알까?",
  scenes: [
    {
      label: "경로",
      title: "형태는 다음에 열리는 길을 정한다",
      subtitle: "우열을 가리는 비교가 아니다",
      diagram: { nodes: [FORM("accent"), PATH("accent"), END("아직 모름", "muted")], edges: [OPEN, { from: "path", to: "end", dashed: true }], pulses: [{ from: "form", to: "path", kind: "request" }], highlight: ["path"] },
      takeaway: "**정부 형태**는 **열리는 경로**를 말한다",
      narration: "정부 형태는 같은 갈등 다음에 열리는 경로를 말한다. 어느 쪽이 더 나은 결과를 낸다는 주장은 아니다.",
      mentions: ["정부 형태", "열리는 경로"],
    },
    {
      label: "함께",
      title: "결과는 다른 조건이 함께 정한다",
      subtitle: "정당 체계·선거·권한·관행",
      diagram: { nodes: [FORM(), PATH(), PARTY("accent"), RULE("accent"), END("교착·타협?", "muted")], edges: [OPEN, ...TO_END], highlight: ["party", "rule"] },
      takeaway: "**실제 결과**는 **정당·선거**와 **권한·관행**에도 달렸다",
      narration: "실제 결과가 교착·불안정·타협 가운데 무엇이 될지는 정당·선거 조건과 권한·관행이 함께 정한다.",
      mentions: ["실제 결과", "정당·선거", "권한·관행"],
    },
    {
      label: "의석",
      title: "헌법이 같아도 의석에 따라 다르다",
      subtitle: "단독 과반과 140·140·20",
      diagram: { nodes: [FORM(), PATH(), PARTY(), RULE(), END("의석 따라 다름"), N("seat", "의석 분포", "140·140·20", C[1], R[2], "accent")], edges: [OPEN, ...TO_END, { from: "seat", to: "end" }], highlight: ["seat"] },
      takeaway: "**의석 분포**가 바뀌면 같은 헌법도 다르게 움직인다",
      narration: "가당이 단독 과반일 때와 의석 분포가 140·140·20일 때는 같은 헌법도 전혀 다르게 움직일 수 있다.",
      mentions: ["의석 분포", "140·140·20"],
    },
    {
      label: "다음",
      title: "그 의석은 어디서 올까?",
      subtitle: "다음 글의 질문",
      diagram: { nodes: [FORM(), PATH(), PARTY(), RULE(), END("의석 따라 다름"), N("seat", "의석 분포", "140·140·20", C[1], R[2]), N("vote", "선거 제도", "표를 의석으로", C[1], R[3], "accent")], edges: [OPEN, ...TO_END, { from: "seat", to: "end" }, { from: "vote", to: "seat" }], pulses: [{ from: "vote", to: "seat", kind: "payload" }], highlight: ["vote"] },
      takeaway: "**선거 제도**가 **의석 분포**를 만드는 과정이 앞에 있다",
      narration: "여기서는 의석 분포를 주어진 것으로 두었다. 같은 득표가 어떤 의석이 되는지는 선거 제도에 달렸다.",
      mentions: ["의석 분포", "선거 제도"],
    },
  ],
};
