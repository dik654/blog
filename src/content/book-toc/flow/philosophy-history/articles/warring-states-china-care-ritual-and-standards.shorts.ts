// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: philosophy-history/warring-states-china-care-ritual-and-standards.
 * 장 "고대의 판단"의 "통치의 기준" 칸(222,99)에서 확대한다. 주인공 "주장 한 줄"(C0·R0)에 지금 따질 주장을 쓴다.
 * 예산 숫자는 본문의 설명용 가정이다. 선은 따져 본다는 표시일 뿐 결론이 아니다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const claim = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
const budget = (role: string) => N("budget", "예산 100", role, 1, 0, "store");
const look = (to: string) => ({ edges: [{ from: "claim", to, dashed: true, dir: "none" as const }], pulses: [{ from: "claim", to, kind: "request" as const }] });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-standards",
  tag: "통치의 기준",
  question: "무엇을 기준 삼을까?",
  scenes: [
    {
      label: "예산",
      title: "군비를 줄여야 한다는 말부터",
      subtitle: "1절 · 설명용 예산 (가정)",
      diagram: {
        nodes: [claim("군비를 줄일까"), budget("네 곳에 배정"), N("a", "군비 50", "국경 방어", 0, 1, "accent"), N("b", "구제 20", "백성의 생계", 1, 1), N("c", "의례 20", "전통의 질서", 0, 2), N("d", "행정 10", "관리 통제", 1, 2)],
        ...look("a"),
        highlight: ["a"],
        zoom: { path: ["3권 철학사", "고대의 판단", "통치의 기준"], origin: { x: 222, y: 99 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } },
      },
      takeaway: "**예산 100**은 늘지 않으니 어딘가는 덜어야 한다.",
      narration: "한 나라의 예산 100이 군비 50, 구제 20, 의례 20, 행정 10으로 나뉘어 있다(가정). 전국시대의 사상가들은 무엇을 먼저 줄일지 다르게 답했다.",
      mentions: ["예산 100", "군비 50", "구제 20"],
    },
    {
      label: "갈림",
      title: "평화를 원해도 셈이 다르다",
      subtitle: "2절 · 목적과 수단",
      diagram: {
        nodes: [claim("무엇이 좋은 결과?"), budget("같은 장부"), N("a", "목적", "생계? 생존?", 0, 1, "accent"), N("b", "사람 가정", "교육? 이익?", 1, 1), N("c", "행정 수단", "세금·전쟁", 0, 2)],
        ...look("a"),
        highlight: ["a", "b"],
      },
      takeaway: "**목적**과 **사람 가정**이 갈리면 처방도 갈린다.",
      narration: "좋은 결과를 무엇으로 셀지라는 목적, 사람이 어떻게 달라지는지에 대한 사람 가정, 그리고 행정 수단을 함께 본다.",
      mentions: ["목적", "사람 가정", "행정 수단"],
    },
    {
      label: "새 배분",
      title: "뺀 25를 구제와 행정에",
      subtitle: "3절 · 계산 (가정)",
      diagram: {
        nodes: [claim("구제 40이 옳은가"), budget("합계 그대로"), N("a", "군비 35", "15 줄임", 0, 1), N("b", "구제 40", "20 더함", 1, 1, "accent"), N("c", "의례 10", "10 줄임", 0, 2), N("d", "행정 15", "5 더함", 1, 2)],
        ...look("b"),
        highlight: ["b", "d"],
      },
      takeaway: "**구제 40**을 얻은 대신 **의례 10**이 남는다.",
      narration: "군비 35, 구제 40, 의례 10, 행정 15로 바꿔도 합계는 100이다. 묵가는 비용을 묻고 유가는 조정 기능의 손실을, 법가 흐름은 집행을 먼저 따질 수 있다.",
      mentions: ["군비 35", "구제 40", "의례 10", "행정 15"],
      textOnly: ["묵가"], // 3절에서 묻는 시선일 뿐. 학파 상자는 4장면에 둔다
    },
    {
      label: "논쟁망",
      title: "서로 비판하고 빌려 썼다",
      subtitle: "4절 · 후대의 학파 이름",
      diagram: {
        nodes: [claim("학파는 상자일까"), budget("여러 시선"), N("a", "묵가", "유가를 비판", 0, 1, "accent"), N("b", "맹자·순자", "묵가를 반박", 1, 1, "accent"), N("c", "한비자", "언어를 빌림", 0, 2)],
        edges: [{ from: "a", to: "b", dir: "both", dashed: true }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["a", "b", "c"],
      },
      takeaway: "**묵가**와 **맹자·순자**는 닫힌 상자가 아니다.",
      narration: "묵가는 유가의 두꺼운 장례와 음악을 비판했고 맹자·순자는 묵가를 반박했다. 한비자는 유가와 도가의 언어도 새로 썼다.",
      mentions: ["묵가", "맹자·순자", "한비자"],
    },
    {
      label: "겸애",
      title: "똑같이 좋아하라는 말이 아니다",
      subtitle: "5절 · 범위와 긴장",
      diagram: {
        nodes: [claim("감정을 같게?"), budget("누구의 이익"), N("a", "겸애", "서로의 이익", 0, 1, "accent"), N("b", "차별 행동", "남을 해침", 1, 1, "warn"), N("c", "남는 긴장", "누가 계산하나", 0, 2, "warn")],
        ...look("a"),
        highlight: ["a", "c"],
      },
      takeaway: "**겸애**가 겨누는 것은 **차별 행동**이다.",
      narration: "겸애는 남을 해쳐 자기 편만 이롭게 하는 차별 행동을 비판한다. 누가 이익을 계산하고 반대를 허용하는지는 남는 긴장이다.",
      mentions: ["겸애", "차별 행동", "남는 긴장"],
    },
    {
      label: "세 이름",
      title: "범위·수양·표준을 가른다",
      subtitle: "6절 · 세 도구",
      diagram: {
        nodes: [claim("같은 말일까"), budget("세 기준"), N("a", "겸애", "도덕의 범위", 0, 1), N("b", "의례 수양", "사람을 기름", 1, 1, "accent"), N("c", "행정 표준", "관리를 묶음", 0, 2, "accent")],
        ...look("b"),
        highlight: ["b", "c"],
      },
      takeaway: "**행정 표준**은 현대 법치와 같은 말이 아니다.",
      narration: "겸애는 범위를, 의례 수양은 사람을 기르는 형식을, 행정 표준은 관리를 묶는 장치를 가리킨다.",
      mentions: ["겸애", "의례 수양", "행정 표준"],
    },
    {
      label: "검사",
      title: "좋은 목적도 집행에서 뒤집힌다",
      subtitle: "7절 · 세 장부",
      diagram: {
        nodes: [claim("구제 40이 갔나"), budget("새 배분"), N("a", "결과", "곡물·의료", 0, 1, "accent"), N("b", "행동", "속임은 없나", 1, 1), N("c", "권력", "신뢰? 과시?", 0, 2)],
        ...look("a"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**결과**·**행동**·**권력**을 따로 본다.",
      narration: "결과와 행동, 권력의 장부를 나눠 확인한다. 한 철의 결과만으로 학파 전체를 판정하지 않는다.",
      mentions: ["결과", "행동", "권력"],
    },
    {
      label: "원문",
      title: "묵가는 겸애 한 마디보다 넓다",
      subtitle: "8절 · Stanford 개관",
      diagram: {
        nodes: [claim("묵가=겸애?"), budget("한 예일 뿐"), N("a", "윤리·정치", "이론", 0, 1), N("b", "언어·지식", "유추 논증", 1, 1, "accent"), N("c", "기술 탐구", "넓은 관심", 0, 2)],
        ...look("b"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**윤리·정치**부터 **기술 탐구**까지가 묵가다.",
      narration: "Stanford 개관은 묵가가 윤리·정치 이론, 언어·지식과 유추 논증, 기술 탐구를 발전시켰다고 설명한다.",
      mentions: ["윤리·정치", "언어·지식", "기술 탐구"],
    },
    {
      label: "fa",
      title: "법률 하나로는 모자란다",
      subtitle: "9절 · 법·술·세",
      diagram: {
        nodes: [claim("한비자의 fa=법?"), budget("집행의 기준"), N("a", "법(法)", "상앙", 0, 1), N("b", "술(術)", "신불해", 1, 1), N("c", "세(勢)", "신도", 0, 2)],
        ...look("a"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**법(法)** 곁에 **술(術)**과 **세(勢)**가 있다.",
      narration: "fa는 표준과 방법도 가리킨다. 한비자는 법(法)과 술(術)을 종합·보완하고 세(勢)는 다른 편에서 다뤘다. 명확한 기준이 권리 보장인 것은 아니다.",
      mentions: ["법(法)", "술(術)", "세(勢)"],
    },
    {
      label: "한계",
      title: "지금의 정치어로 덮지 않는다",
      subtitle: "10절 · 남는 거리",
      diagram: {
        nodes: [claim("진보냐 보수냐?"), budget("당시의 장부"), N("a", "현대 정치어", "좌우·법치", 0, 1, "warn"), N("b", "당시 문제", "전쟁·친족·관료", 1, 1, "accent"), N("c", "다음 시간축", "제국기 이후", 0, 2, "muted")],
        ...look("b"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**현대 정치어**보다 **당시 문제**를 먼저 본다.",
      narration: "현대 정치어를 그대로 대입하면 당시 문제가 사라진다. 제국기 이후의 변화는 다음 시간축이 필요하다.",
      mentions: ["현대 정치어", "당시 문제", "다음 시간축"],
    },
  ],
};
