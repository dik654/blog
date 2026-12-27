// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: philosophy-history/colonial-modernity-race-and-decolonization.
 * 장 "경험과 관점"의 "시험과 시선" 칸(66,99)에서 확대한다. 주인공 "주장 한 줄"(C0·R0)에 지금 따질 주장을 쓴다.
 * 100명·40명은 본문의 설명용 가정이다. 선은 따져 본다는 표시일 뿐 결론이 아니다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const claim = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
const ledger = () => N("ledger", "심사 100명", "같은 시험", 1, 0, "store");
const look = (to: string) => ({ edges: [{ from: "claim", to, dashed: true, dir: "none" as const }], pulses: [{ from: "claim", to, kind: "request" as const }] });
const VIEW = { x: 0, y: -37, w: 288, h: 272 };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-colonial",
  tag: "시험과 시선",
  question: "같은 시험이면 공평할까?",
  scenes: [
    {
      label: "시험 점수",
      title: "같은 점수면 끝일까",
      subtitle: "1절 · (가정) 100명",
      diagram: { nodes: [claim("점수면 공평?"), ledger(), N("a", "40명", "준비 기회 다름", 0, 1, "accent"), N("b", "평가자", "부족으로 읽음?", 1, 1, "base")], ...look("a"), highlight: ["a"], zoom: { path: ["3권 철학사", "경험과 관점", "시험과 시선"], origin: { x: 66, y: 99 }, sourceView: VIEW } },
      takeaway: "**40명**의 조건이 **평가자**에게 부족으로 읽힐 수 있다.",
      narration: "40명이 같은 준비 기회를 얻지 못했는데 평가자가 그 조건을 능력 부족으로 읽을 수 있다(가정).",
      mentions: ["40명", "평가자"],
    },
    {
      label: "네 자리",
      title: "마음의 편견만은 아니다",
      subtitle: "2절 · 제도와 행동",
      diagram: { nodes: [claim("편견 하나?"), ledger(), N("a", "제도·시선", "자원·정상", 0, 1, "base"), N("b", "이해·행동", "바꾸려 한다", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**제도·시선** 곁에 **이해·행동**을 둔다.",
      narration: "제도·시선을 살피고, 그 안에서 자기 이해·행동이 어떻게 바뀌는지도 본다.",
      mentions: ["제도·시선", "이해·행동"],
    },
    {
      label: "같은 합격선",
      title: "규칙은 같고 조건은 다르다",
      subtitle: "3절 · (가정) 100명",
      diagram: { nodes: [claim("한 규칙=공평?"), ledger(), N("a", "합격선 1개", "100명에 동일", 0, 1, "base"), N("b", "40명", "투자·언어 차별", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**합격선 1개**에는 **40명**의 조건이 안 보인다.",
      narration: "합격선 1개를 모두에게 대면 40명이 겪은 교육 투자 부족과 언어 차별이 보이지 않는다.",
      mentions: ["합격선 1개", "40명"],
    },
    {
      label: "두 현장",
      title: "선언 뒤에 남은 것",
      subtitle: "4절 · 폐지 뒤와 식민",
      diagram: { nodes: [claim("자유면 끝?"), ledger(), N("a", "뒤부아", "노예제 이후", 0, 1, "accent"), N("b", "파농", "식민 체제", 1, 1, "base")], ...look("a"), highlight: ["a"] },
      takeaway: "**뒤부아**와 **파농**은 선언 밖의 삶을 본다.",
      narration: "뒤부아는 노예제 이후의 분리와 폭력을, 파농은 식민 체제의 몸과 언어를 분석한다.",
      mentions: ["뒤부아", "파농"],
    },
    {
      label: "회복과 원인",
      title: "상담 뒤에 남는 것",
      subtitle: "5절 · 상처와 제도",
      diagram: { nodes: [claim("마음만 고치면?"), ledger(), N("a", "개인 회복", "상담도 필요", 0, 1, "base"), N("b", "남은 제도", "원인이 지속", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**개인 회복**만으로 **남은 제도**는 안 멈춘다.",
      narration: "개인 회복이 필요해도 분리와 차별이라는 남은 제도가 있으면 원인은 계속 작동한다.",
      mentions: ["개인 회복", "남은 제도"],
    },
    {
      label: "세 이름",
      title: "경험·구조·실천",
      subtitle: "6절 · 개념 셋",
      diagram: { nodes: [claim("무슨 층일까?"), ledger(), N("a", "이중의식", "두 시선의 긴장", 0, 1, "accent"), N("b", "주체 형성", "지배 과정", 1, 1, "base"), N("c", "탈식민 실천", "집단의 변화", 0, 2)], ...look("a"), highlight: ["a", "b", "c"] },
      takeaway: "**이중의식**·**주체 형성**·**탈식민 실천**.",
      narration: "이중의식은 경험, 주체 형성은 지배 과정, 탈식민 실천은 함께 바꾸는 일을 가리킨다.",
      mentions: ["이중의식", "주체 형성", "탈식민 실천"],
    },
    {
      label: "되돌아오는 길",
      title: "결과가 출발 조건이 된다",
      subtitle: "7절 · (가정) 되먹임",
      diagram: { nodes: [claim("탈락이면 끝?"), ledger(), N("a", "평가·탈락", "신호로 읽힘", 0, 1, "base"), N("b", "다음 격차", "접근이 줄면", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**평가·탈락**이 **다음 격차**로 돌아올 수 있다.",
      narration: "평가·탈락이 좋은 교육과 직업에 닿을 길을 좁히면 다음 격차가 커진다.",
      mentions: ["평가·탈락", "다음 격차"],
    },
    {
      label: "SEP 설명",
      title: "어디서 생기는가",
      subtitle: "8절 · 이중의식",
      diagram: { nodes: [claim("타고난 분열?"), ledger(), N("a", "생물학", "고정 심리 아님", 0, 1, "base"), N("b", "억압 환경", "평가에서 생김", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**생물학**이 아니라 **억압 환경**에서 읽는다.",
      narration: "백과의 설명에서 이 경험은 생물학적 심리가 아니라 억압 환경에서 만들어진 경험이다.",
      mentions: ["생물학", "억압 환경"],
    },
    {
      label: "독립 뒤",
      title: "사건보다 긴 과정",
      subtitle: "9절 · 파농",
      diagram: { nodes: [claim("독립이면 끝?"), ledger(), N("a", "정치 독립", "자동 변화 아님", 0, 1, "base"), N("b", "남는 층", "언어·토지·권력", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**정치 독립** 뒤에도 **남는 층**이 있다.",
      narration: "정치 독립이 교육 언어와 토지, 권력 같은 남는 층을 저절로 바꾸지는 않는다.",
      mentions: ["정치 독립", "남는 층"],
    },
    {
      label: "범위",
      title: "어디까지 말할 수 있나",
      subtitle: "10절 · 내부 차이",
      diagram: { nodes: [claim("한 목소리?"), ledger(), N("a", "두 사람", "뒤부아·파농", 0, 1, "base"), N("b", "다른 경로", "여성·원주민 등", 1, 1, "accent")], ...look("b"), highlight: ["b"] },
      takeaway: "**두 사람** 밖에 **다른 경로**가 있다.",
      narration: "뒤부아와 파농 두 사람이 모든 흑인·식민 경험을 대신하지 않으며 다른 경로가 필요하다.",
      mentions: ["두 사람", "다른 경로"],
    },
  ],
};
