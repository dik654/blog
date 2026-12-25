import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(질문) · texas · pjm · ireland · singapore · japan.
 * 센터와 계통은 모든 장면에 같은 자리에 두고, 아래 두 칸만 나라별 규칙으로 바꾼다.
 * 값은 각 나라 공식 문서를 연 것: 텍사스 SB6 법안문(75MW, 최소 10만 달러), FERC 명령(세 서비스, 2차 해설의 50MW),
 * 아일랜드 CRU/2025236(10MVA, 80%), IMDA 로드맵(300MW), 일본 총무성 게재 정리 1.0(안)(여유 공개, GW급 거점).
 */
const CENTER = (tone?: ShortNode["tone"]): ShortNode => ({ id: "center", label: "센터", role: "대형 부하", x: C[0], y: R[0], tone });
const GRID = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "grid", label: "계통", role, x: C[1], y: R[0], tone });

export const RULES_SHORT: ShortExplainerSpec = {
  id: "dc-grid-rules",
  tag: "해외 규칙",
  question: "대형 센터가 붙으려 할 때 나라마다 무엇을 요구하나?",
  scenes: [
    {
      label: "질문",
      title: "붙고 싶은 센터와 모자란 계통",
      subtitle: "나라마다 이 사이에 다른 것을 끼웁니다",
      diagram: {
        nodes: [CENTER("accent"), GRID("자리 모자람", "warn"), { id: "paper", label: "서류", role: "나라마다", x: C[0], y: R[1], tone: "muted" }, { id: "plant", label: "설비", role: "나라마다", x: C[1], y: R[1], tone: "muted" }],
        edges: [{ from: "center", to: "grid" }],
        pulses: [{ from: "center", to: "grid", kind: "request" }],
        highlight: ["center", "grid"],
      },
      takeaway: "센터와 **계통** 사이에 무엇을 끼우나",
      narration: "대형 센터가 전기를 달라고 하면 계통 쪽은 자리가 모자라니, 나라마다 그 사이에 서류나 설비, 배분 같은 조건을 끼워 넣는 방식이 다릅니다.",
      mentions: ["센터", "계통"],
    },
    {
      label: "텍사스",
      title: "신청서와 보증금으로 거른다",
      subtitle: "법이 75MW 문턱을 둡니다",
      diagram: {
        nodes: [CENTER(), GRID("자리 모자람"), { id: "form", label: "신청서", role: "75MW 이상", x: C[0], y: R[1], tone: "accent" }, { id: "bond", label: "보증금", role: "$/MW로 산정", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "center", to: "form" }, { from: "form", to: "bond" }, { from: "bond", to: "grid" }],
        pulses: [{ from: "form", to: "bond", kind: "payload" }],
        highlight: ["form", "bond"],
      },
      takeaway: "허수 신청을 **보증금**으로 거릅니다",
      narration: "텍사스 법은 75MW 이상의 접속 신청서에 부지 증명과 보증, 최소 10만 달러의 검토 수수료를 요구해서, 자리를 잡아 두려는 신청이 쉽게 쌓이지 않게 막습니다.",
      mentions: ["신청서", "75MW", "보증금"],
    },
    {
      label: "PJM",
      title: "발전소 옆에 붙으면 메뉴를 고른다",
      subtitle: "연방 규제기관이 서비스 세 가지를 명령했습니다",
      diagram: {
        nodes: [CENTER(), GRID("자리 모자람"), { id: "plant", label: "발전소", role: "바로 옆", x: C[0], y: R[1], tone: "accent" }, { id: "menu", label: "송전 메뉴", role: "세 가지 중 택일", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "center", to: "plant" }, { from: "plant", to: "menu" }, { from: "menu", to: "grid" }],
        pulses: [{ from: "plant", to: "menu", kind: "request" }],
        highlight: ["plant", "menu"],
      },
      takeaway: "**발전소** 옆 부하는 서비스를 골라야 합니다",
      narration: "미국 동부 PJM에서는 발전소에 바로 붙는 부하도 기본 서비스와 확정 계약수요, 비확정 계약수요 가운데 하나를 반드시 택하도록 연방 규제기관이 명령한 이 송전 메뉴가 핵심입니다.",
      mentions: ["발전소", "송전 메뉴"],
    },
    {
      label: "아일랜드",
      title: "자기 발전기를 가져와야 붙는다",
      subtitle: "10MVA 이상은 접속 용량만큼",
      diagram: {
        nodes: [CENTER(), GRID("자리 모자람"), { id: "gen", label: "발전·저장", role: "접속 용량만큼", x: C[0], y: R[1], tone: "accent" }, { id: "mkt", label: "전력시장", role: "참여 의무", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "center", to: "gen" }, { from: "gen", to: "mkt" }, { from: "mkt", to: "grid" }],
        pulses: [{ from: "gen", to: "mkt", kind: "payload" }],
        highlight: ["gen", "mkt"],
      },
      takeaway: "**발전·저장**을 같이 가져오면 붙여 줍니다",
      narration: "아일랜드는 10MVA 이상 센터에 접속 용량만큼의 급전 가능한 발전이나 저장을 따로 갖추고 전력시장에 참여하게 하며, 그것이 서기 전에는 전체 용량을 쓰지 못합니다.",
      mentions: ["발전·저장", "전력시장"],
    },
    {
      label: "싱가포르",
      title: "정부가 총량을 나눠 준다",
      subtitle: "근래 로드맵은 최소 300MW",
      diagram: {
        nodes: [CENTER(), GRID("자리 모자람"), { id: "quota", label: "총량", role: "300MW 이상", x: C[0], y: R[1], tone: "accent" }, { id: "terms", label: "조건 경쟁", role: "효율·저탄소", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "center", to: "quota" }, { from: "quota", to: "terms" }, { from: "terms", to: "grid" }],
        pulses: [{ from: "quota", to: "terms", kind: "request" }],
        highlight: ["quota", "terms"],
      },
      takeaway: "정해진 **총량** 안에서 조건으로 겨룹니다",
      narration: "싱가포르 정부는 로드맵에서 가까운 시일 안에 최소 300MW를 더 내놓겠다고 하면서 앞으로의 배분은 효율과 저탄소 에너지 제안을 받아 조건 경쟁으로 하겠다고 밝혔습니다.",
      mentions: ["총량", "조건 경쟁"],
    },
    {
      label: "일본",
      title: "빈 자리를 지도로 보여 준다",
      subtitle: "새 거점은 전기와 통신을 먼저 깐다",
      diagram: {
        nodes: [CENTER(), GRID("자리 모자람"), { id: "map", label: "여유 지도", role: "공개", x: C[0], y: R[1], tone: "accent" }, { id: "hub", label: "GW급 거점", role: "먼저 정비", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "center", to: "map" }, { from: "map", to: "hub" }, { from: "hub", to: "grid" }],
        pulses: [{ from: "map", to: "hub", kind: "payload" }],
        highlight: ["map", "hub"],
      },
      takeaway: "**여유 지도**로 빈 곳을 알리고 거점을 만듭니다",
      narration: "일본의 정리 문서는 전력 여유가 있는 곳을 지도로 공개해 그쪽으로 센터를 유도하고, 따로 GW급 집적 거점을 여럿 골라 전기와 통신을 먼저 깔겠다는 GW급 거점 구상을 적었습니다.",
      mentions: ["여유 지도", "GW급 거점"],
    },
  ],
};
