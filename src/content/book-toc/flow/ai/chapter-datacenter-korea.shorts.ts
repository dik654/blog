import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 4부 16장 한국에서 짓고 계약한다) 흐름. 부 층의 이 장 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이다.
 * 장면 i ↔ 본문 절(분류 gpu, 맨 앞 장면은 도입): dc-grid-impact-assessment-korea, dc-colocation-due-diligence-ai,
 * dc-korea-siting-permits-opposition, dc-korea-power-price-ppa-selfgen. 사례 글 두 편은 칸을 두지 않는다.
 * 숫자는 각 글의 값이다. 40MW의 연 532억 원은 글의 설명용 가정, 김포의 날짜는 보도 기준이다.
 * 무대 틀: 센터 계획은 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "한국 계약"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const REQ = (role: string, tone: Tone = "base", label = "센터 계획"): ShortNode => ({ id: "req", label, role, x: C[0], y: R[0], tone });
const GRID = (role: string, tone: Tone = "muted"): ShortNode => ({ id: "grid", label: "전력 심사", role, x: C[1], y: R[0], tone });
const PICK = (role: string, tone: Tone = "muted"): ShortNode => ({ id: "pick", label: "센터 고르기", role, x: C[1], y: R[1], tone });
const TOWN = (role: string, tone: Tone = "muted"): ShortNode => ({ id: "town", label: "인허가·주민", role, x: C[0], y: R[1], tone });
const COST = (role: string, tone: Tone = "muted"): ShortNode => ({ id: "cost", label: "전기 요금", role, x: C[0], y: R[2], tone });

export const DATACENTER_KOREA_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-dc-korea",
  tag: "16장 한국 센터",
  question: "한국에 센터를 어떻게 세울까?",
  scenes: ([
    {
      label: "네 관문",
      title: "한국에 AI 센터를 지으려면 전기부터 확인한다",
      subtitle: "심사·계약·동네·요금",
      diagram: {
        nodes: [REQ("한국에 건설", "accent"), GRID("전기 받기"), PICK("계약 전"), TOWN("동네 설득"), COST("운영 비용")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**센터 계획**에는 건물 밖의 전력과 인허가 일정도 들어간다",
      narration: "한국에 AI 랙을 들일 센터 계획을 세우려면 건물 밖의 조건도 살핀다. 전력 심사를 통과하고, 센터 고르기에서 계약 조건을 되묻고, 인허가·주민 문제를 살핀 뒤 전기 요금까지 따져 본다.",
      mentions: ["센터 계획", "전력 심사", "센터 고르기", "인허가·주민", "전기 요금"],
    },
    {
      label: "심사",
      title: "10MW 이상은 심사를 거쳐야 전기가 들어온다",
      subtitle: "전력계통영향평가와 일정",
      diagram: {
        nodes: [REQ("전기가 먼저"), GRID("10MW 이상", "accent"), PICK("계약 전"), TOWN("동네 설득"), COST("운영 비용")],
        edges: [{ from: "req", to: "grid" }],
        pulses: [{ from: "req", to: "grid", kind: "request" }],
        zoom: ZOOM,
        highlight: ["grid"],
      },
      takeaway: "**전력 심사**는 **10MW 이상** 받고, 일정은 거꾸로 센다",
      narration: "지정 지역에서 10MW 이상을 쓰려면 전력 심사, 곧 전력계통영향평가를 통과해야 한다. 100MW라면 사용 예정일 3년 전에는 한전에 공급을 요청해야 해서, 건물 공사와 따로 도는 달력이 하나 생긴다.",
      mentions: ["전력 심사", "10MW 이상"],
    },
    {
      label: "계약",
      title: "소개서의 MW가 무엇의 크기인지 되묻는다",
      subtitle: "AI 랙을 넣을 센터 고르기",
      diagram: {
        nodes: [REQ("AI 랙 입주", "base", "센터 후보"), GRID("10MW 이상", "base"), PICK("무슨 MW?", "accent"), TOWN("동네 설득"), COST("운영 비용")],
        edges: [{ from: "req", to: "grid" }, { from: "grid", to: "pick" }],
        pulses: [{ from: "grid", to: "pick", kind: "request" }],
        zoom: ZOOM,
        highlight: ["pick"],
      },
      takeaway: "**센터 고르기**의 첫 물음은 **무슨 MW?**인지다",
      narration: "이미 지은 센터 중에서 입주할 센터 후보를 고를 때도 심사 통보서를 확인한다. 한 사업자 자료는 같은 센터에 수전 40MW와 목표 IT 부하 25.44MW를 함께 적었으니, 센터 고르기에서는 각각의 MW가 무엇을 뜻하는지부터 묻고 바닥·수냉·회선을 이어 확인한다.",
      mentions: ["센터 고르기", "무슨 MW?"],
    },
    {
      label: "동네",
      title: "허가를 받고도 착공신고가 돌아올 수 있다",
      subtitle: "인허가, 전자파 논쟁, 지방 분산",
      diagram: {
        nodes: [REQ("착공을 기다림", "base", "센터 부지"), GRID("10MW 이상", "base"), PICK("무슨 MW?", "base"), TOWN("착공신고 반려", "accent"), COST("운영 비용")],
        edges: [{ from: "req", to: "grid" }, { from: "grid", to: "pick" }, { from: "pick", to: "town" }],
        pulses: [{ from: "pick", to: "town", kind: "request" }],
        zoom: ZOOM,
        highlight: ["town"],
      },
      takeaway: "**인허가·주민** 갈등은 **착공신고 반려**로도 나타난다",
      narration: "센터 부지를 고를 때는 민원이 걸려 있는지도 봐야 한다. 보도에 따르면 김포에서는 건축허가를 받은 사업이 2024년 7월 착공신고 반려를 겪고 10월 행정심판에서 뒤집혔다. 인허가·주민 문제는 법적 요건과 별개로 일정을 흔든다.",
      mentions: ["인허가·주민", "착공신고 반려", "센터"],
    },
    {
      label: "요금",
      title: "40MW 센터는 한 해 약 532억 원을 낸다",
      subtitle: "요금, 직접 PPA, 자가 발전",
      diagram: {
        nodes: [REQ("평균 32MW", "base", "40MW 센터"), GRID("10MW 이상", "base"), PICK("무슨 MW?", "base"), TOWN("착공신고 반려", "base"), COST("연 약 532억", "accent")],
        edges: [{ from: "req", to: "grid" }, { from: "grid", to: "pick" }, { from: "pick", to: "town" }, { from: "town", to: "cost" }],
        pulses: [{ from: "town", to: "cost", kind: "request" }],
        zoom: ZOOM,
        highlight: ["cost"],
      },
      takeaway: "**전기 요금**은 계약 40MW 가정에서 **연 약 532억** 원이다",
      narration: "자리를 정했다면 전기를 어디서 얼마에 살지가 남는다. 계약 40MW에 평균 32MW를 쓴다는 가정에서 전기 요금은 연 약 532억 원이다. 지역요금제와 직접 구매, 자가 발전이 이 값을 얼마나 바꾸는지 따진다.",
      mentions: ["전기 요금", "연 약 532억"],
    },
  ] satisfies ShortScene[]).map(withBranches("datacenter-korea")),
};
