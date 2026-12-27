/**
 * 절 머리 작은 흐름 그림(warring-states-china). 3절·4절은 기존 BudgetShiftViz·DebateNetworkViz가 절 머리를 맡는다.
 * 예산 숫자는 본문의 설명용 가정이다. 선은 따져 보는 순서일 뿐 결론이 아니다.
 */
import type { ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 상자 자리는 처음부터 고정하고 아직 보지 않은 상자는 흐리게 둔다. 장면마다 하나를 켜고 직전 상자에서 요청 점을 보낸다. */
function steps(nodes: readonly ShortNode[], words: readonly Omit<ShortScene, "diagram">[]): ShortScene[] {
  return words.map((word, i) => {
    const shown = nodes.map((node, n) => (n > i + 1 ? { ...node, tone: "muted" as const } : node));
    const last = shown[i + 1];
    const prev = shown[i];
    return {
      ...word,
      diagram: {
        nodes: shown,
        edges: [{ from: prev.id, to: last.id, dashed: true, dir: "none" }],
        pulses: [{ from: prev.id, to: last.id, kind: "request" }],
        highlight: [last.id],
      },
    };
  });
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-std-overview",
  tag: "전국시대",
  question: "예산 100을 어디에?",
  scenes: steps(
    [N("a", "예산 100", "쓸 돈은 한정", 0, 0, "accent"), N("b", "네 항목", "50·20·20·10", 1, 0), N("c", "전국시대", "453~221 BCE", 1, 1, "store"), N("d", "여러 답", "먼저 줄일 곳", 0, 1)],
    [
      { label: "장부", title: "돈은 100뿐인데 바라는 것은 넷", subtitle: "(가정) 설명용 예산", takeaway: "**네 항목**이 **예산 100**을 나눠 갖는다.", narration: "예산 100을 군비, 흉년 구제, 큰 의례, 행정의 네 항목에 50·20·20·10으로 나눠 둔다.", mentions: ["예산 100", "네 항목"] },
      { label: "시대", title: "나라들이 다투던 때", subtitle: "시작 연도는 서술마다 조금 다름", takeaway: "**전국시대**는 221년 진의 통일로 끝난다.", narration: "Stanford 철학백과의 표기로 전국시대는 기원전 453~221년이다.", mentions: ["전국시대"] },
      { label: "답", title: "무엇을 먼저 줄일까", subtitle: "유가·묵가·도가·법가", takeaway: "같은 장부에 **여러 답**이 나왔다.", narration: "여러 사상가가 먼저 줄일 곳과 세울 기준을 두고 여러 답을 내놓았다.", mentions: ["여러 답"] },
    ],
  ),
};

export const BLACK_BOX_SHORT: ShortExplainerSpec = {
  id: "ph-std-blackbox",
  tag: "갈림길",
  question: "무엇부터 다를까?",
  scenes: steps(
    [N("a", "평화", "같은 바람", 0, 0, "accent"), N("b", "좋은 결과", "무엇을 셀까", 1, 0), N("c", "사람 가정", "교육? 이익?", 1, 1), N("d", "행정 수단", "선발·세금·전쟁", 0, 1)],
    [
      { label: "목적", title: "좋은 결과부터 다르게 센다", subtitle: "생계·생존·욕망 줄이기", takeaway: "**평화**를 바라도 **좋은 결과**는 갈린다.", narration: "평화를 함께 바라도 좋은 결과로 생계를 셀지 국가의 생존을 셀지는 갈린다.", mentions: ["평화", "좋은 결과"] },
      { label: "사람", title: "사람은 어떻게 달라질까", subtitle: "사람에 대한 가정", takeaway: "**사람 가정**이 처방을 바꾼다.", narration: "교육과 모범으로 달라진다고 볼지, 이익을 제도로 돌려야 한다고 볼지가 사람 가정의 차이다.", mentions: ["사람 가정"] },
      { label: "수단", title: "생각이 제도의 언어가 된다", subtitle: "선발·보고·의례·세금·전쟁", takeaway: "사상은 **행정 수단**을 설계한다.", narration: "인재 선발과 명령 보고, 의례, 세금, 전쟁이 모두 행정 수단으로 설계된다.", mentions: ["행정 수단"] },
    ],
  ),
};

export const NEED_SHORT: ShortExplainerSpec = {
  id: "ph-std-need",
  tag: "겸애",
  question: "똑같이 좋아하라?",
  scenes: steps(
    [N("a", "겸애", "서로의 이익", 0, 0, "accent"), N("b", "차별 행동", "남을 해쳐 이득", 1, 0, "warn"), N("c", "정책 기준", "공격 전쟁 축소", 1, 1), N("d", "남는 긴장", "누가 계산하나", 0, 1, "warn")],
    [
      { label: "겨냥", title: "감정보다 행동을 겨눈다", subtitle: "묵가의 비판", takeaway: "**겸애**는 **차별 행동**을 비판한다.", narration: "겸애는 다른 집과 나라를 해쳐 자기 편만 이롭게 하는 차별 행동을 비판한다.", mentions: ["겸애", "차별 행동"] },
      { label: "기준", title: "정책을 재는 잣대", subtitle: "전쟁·등용·생활", takeaway: "**정책 기준**으로 쓰인다.", narration: "공격 전쟁을 줄이고 유능한 사람을 쓰며 생활에 보탬이 되는지가 정책 기준이다.", mentions: ["정책 기준"] },
      { label: "긴장", title: "목표만으로 정해지지 않는 것", subtitle: "위계적 통일과 상동", takeaway: "**남는 긴장**은 이익을 누가 세느냐다.", narration: "위계적 통일과 상동도 강조되므로, 누가 계산하고 반대를 허용하는지는 남는 긴장이다.", mentions: ["남는 긴장"] },
    ],
  ),
};

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-std-names",
  tag: "세 이름",
  question: "세 기준은 무엇?",
  scenes: steps(
    [N("a", "세 기준", "따로 묻는다", 0, 0, "accent"), N("b", "겸애", "도덕의 범위", 1, 0), N("c", "의례 수양", "사람을 기름", 1, 1), N("d", "행정 표준", "관리를 묶음", 0, 1)],
    [
      { label: "범위", title: "누구의 이익까지 셀까", subtitle: "묵가", takeaway: "**겸애**는 도덕의 범위를 묻는다.", narration: "세 기준 가운데 겸애는 서로의 이익을 함께 헤아리라는 묵가의 원리다.", mentions: ["세 기준", "겸애"] },
      { label: "형식", title: "되풀이가 사람을 기른다", subtitle: "유가", takeaway: "**의례 수양**은 욕망과 판단을 길들인다.", narration: "의례 수양은 형식과 역할을 되풀이하는 유가의 접근이다.", mentions: ["의례 수양"] },
      { label: "장치", title: "명령이 끝까지 닿게", subtitle: "법가 계열", takeaway: "**행정 표준**은 현대 법치와 같지 않다.", narration: "행정 표준은 말과 성과, 상벌을 공개된 기준에 맞춘다.", mentions: ["행정 표준"] },
    ],
  ),
};

export const MECHANISM_SHORT: ShortExplainerSpec = {
  id: "ph-std-mechanism",
  tag: "세 장부",
  question: "구제 40은 갔을까?",
  scenes: steps(
    [N("a", "구제 40", "약속한 몫", 0, 0, "accent"), N("b", "결과 장부", "곡물·의료", 1, 0), N("c", "행동 장부", "기준을 속였나", 1, 1), N("d", "권력 장부", "신뢰? 과시?", 0, 1)],
    [
      { label: "결과", title: "실제로 전달됐는가", subtitle: "방어와 공격 억제도 확인", takeaway: "**구제 40**은 **결과 장부**로 확인한다.", narration: "구제 40이 곡물과 의료로 닿았는지 결과 장부에 적는다.", mentions: ["구제 40", "결과 장부"] },
      { label: "행동", title: "관리는 기준을 지켰는가", subtitle: "집행의 정직함", takeaway: "**행동 장부**는 속임을 살핀다.", narration: "관리가 기준을 속이지 않았는지는 행동 장부에서 따로 본다.", mentions: ["행동 장부"] },
      { label: "권력", title: "의례는 무엇으로 작동했나", subtitle: "한 철로 판정하지 않는다", takeaway: "**권력 장부**는 신뢰와 과시를 가른다.", narration: "의례가 신뢰를 쌓았는지 과시에 그쳤는지는 권력 장부의 물음이다.", mentions: ["권력 장부"] },
    ],
  ),
};

export const SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-std-source",
  tag: "원문 범위",
  question: "묵가는 겸애뿐일까?",
  scenes: steps(
    [N("a", "SEP 묵가", "개관 항목", 0, 0, "accent"), N("b", "윤리·정치", "이론", 1, 0), N("c", "언어·지식", "유추 논증", 1, 1), N("d", "기술 탐구", "넓은 관심", 0, 1)],
    [
      { label: "이론", title: "윤리와 정치를 함께 다룬다", subtitle: "Stanford 철학백과", takeaway: "**SEP 묵가** 개관은 **윤리·정치**를 잇는다.", narration: "SEP 묵가 항목은 윤리·정치 이론의 발전을 설명한다.", mentions: ["SEP 묵가", "윤리·정치"] },
      { label: "논증", title: "말과 앎도 연구했다", subtitle: "언어·지식·유추", takeaway: "**언어·지식** 논의도 있었다.", narration: "언어·지식에 관한 논의와 유추 논증도 발전시켰다.", mentions: ["언어·지식"] },
      { label: "기술", title: "한 낱말로 줄일 수 없다", subtitle: "예산 사례는 한 예", takeaway: "**기술 탐구**까지 묵가의 폭이다.", narration: "기술 탐구까지 보면 예산 100 사례가 묵가 전체를 대표하지 않는다는 점이 드러난다.", mentions: ["기술 탐구"] },
    ],
  ),
};

export const COMPARISON_SHORT: ShortExplainerSpec = {
  id: "ph-std-comparison",
  tag: "법가라는 이름",
  question: "fa는 곧 법일까?",
  scenes: steps(
    [N("a", "fa", "표준·모범·방법", 0, 0, "accent"), N("b", "법(法)", "상앙", 1, 0), N("c", "술(術)", "신불해", 1, 1), N("d", "세(勢)", "신도 · 난세 편", 0, 1)],
    [
      { label: "법", title: "법률보다 넓은 말", subtitle: "상앙의 법", takeaway: "**fa**를 법률 하나로 좁히지 않는다.", narration: "fa는 표준·모범·규정·방법을 가리킬 수 있고, 상앙의 법(法)이 거론된다.", mentions: ["fa", "법(法)"] },
      { label: "술", title: "정법 편이 잇는 두 가지", subtitle: "「정법(定法)」", takeaway: "한비자는 법에 **술(術)**을 더해 보완한다.", narration: "한비자는 「정법」 편에서 신불해의 술(術)까지 종합·보완하는 사람으로 자처했다.", mentions: ["술(術)"] },
      { label: "세", title: "권세는 다른 편에서", subtitle: "「난세(難勢)」", takeaway: "**세(勢)**는 「정법」이 아닌 **난세 편**에 있다.", narration: "신도의 세(勢)는 난세 편에서 옹호하고 보완했으며, 「정법」 원문은 신도를 언급하지 않는다.", mentions: ["세(勢)", "난세 편"] },
    ],
  ),
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-std-limits",
  tag: "남는 거리",
  question: "지금 말로 옮길까?",
  scenes: steps(
    [N("a", "고대 문헌", "편집·전승", 0, 0, "accent"), N("b", "현대 정치어", "좌우·법치", 1, 0, "warn"), N("c", "당시 문제", "전쟁·친족·관료", 1, 1), N("d", "다음 시간축", "제국기 이후", 0, 1, "muted")],
    [
      { label: "대입", title: "오늘의 말을 끼우면", subtitle: "후대 분류의 영향", takeaway: "**고대 문헌**에 **현대 정치어**를 덮지 않는다.", narration: "고대 문헌은 여러 세대를 거쳤으므로 현대 정치어를 그대로 대입하기 어렵다.", mentions: ["고대 문헌", "현대 정치어"] },
      { label: "문제", title: "빠지는 것은 당시의 사정", subtitle: "전쟁·친족·관료제", takeaway: "그대로 대입하면 **당시 문제**가 사라진다.", narration: "전쟁·친족·관료제라는 당시 문제를 남겨 두어야 한다.", mentions: ["당시 문제"] },
      { label: "다음", title: "이 글 밖에 남는 것", subtitle: "성리학·불교·동아시아", takeaway: "**다음 시간축**은 따로 잡는다.", narration: "제국기 유학과 성리학, 불교와의 상호작용, 한국·일본·베트남의 변형은 다음 시간축이 필요하다.", mentions: ["다음 시간축"] },
    ],
  ),
};
