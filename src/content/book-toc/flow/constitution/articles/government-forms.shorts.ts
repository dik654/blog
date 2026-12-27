// 장면 1 overview, 2 two-axes, 3 presidential, 4 parliamentary, 5 power-index, 6 semi-presidential, 7 boundary
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: constitution/government-forms. 1권 1부 2장 "헌정과 정부 형태"의 "정부의 존속" 칸(222,99)을 확대한 그림이다.
 * 구체물은 예산안 P 하나이고 늘 왼쪽 위에 둔다. 아래로는 P의 부결이 정부에 닿는 길, 오른쪽은 그 길을 정하는 것이다.
 * 숫자(300석, 140·140·20, 151, 160, 2·2·2, 1/3)는 모두 글에 있는 가상 사례의 값이다.
 */
const ZOOM = { path: ["1권 공동 결정", "헌정과 정부 형태", "정부의 존속"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string, tone: Tone = "base") => N("p", "예산안 P", role, C[0], R[0], tone);
const RULE = (label: string, role: string, tone: Tone = "base") => N("rule", label, role, C[0], R[1], tone);
const END = (label: string, role: string, tone: Tone = "base") => N("end", label, role, C[0], R[2], tone);
const S = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: Tone = "base") => N(id, label, role, C[1], R[row], tone);
const FLOW: ShortEdge[] = [{ from: "p", to: "rule" }, { from: "rule", to: "end" }];
const send = (from: string, to: string) => [{ from, to, kind: "request" as const }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-gov-forms",
  tag: "정부의 존속",
  question: "부결되면 정부도 물러날까?",
  scenes: [
    {
      label: "출발",
      title: "예산안 P가 졌다. 다음 장면은?",
      subtitle: "1절 · 같은 부품, 다른 연결",
      diagram: {
        nodes: [P("151표에 미달", "accent"), END("행정부", "남을까?", "muted")],
        edges: [{ from: "p", to: "end", dashed: true }],
        zoom: ZOOM,
        highlight: ["p"],
      },
      takeaway: "**예산안 P**의 패배가 **행정부**까지 번질까?",
      narration: "300석 가상 의회에서 예산안 P가 나당·다당의 반대로 졌다. 행정부가 남는지는 정부 형태의 연결 규칙에 달렸다.",
      mentions: ["예산안 P", "행정부"],
    },
    {
      label: "두 질문",
      title: "생존과 선거 기원을 따로 묻는다",
      subtitle: "2절 · 먼저 확인할 것",
      diagram: {
        nodes: [P("부결"), RULE("생존 규칙", "신임에 매였나", "accent"), END("행정부", "존속 여부"), S("origin", "선거 기원", "따로 뽑았나", 1, "accent")],
        edges: [...FLOW, { from: "origin", to: "rule", dir: "none" }],
        pulses: send("p", "rule"),
        zoom: ZOOM,
        highlight: ["rule", "origin"],
      },
      takeaway: "**생존 규칙**과 **선거 기원**은 다른 질문이다",
      narration: "생존 규칙은 신임을 잃으면 물러나야 하는지를 묻고, 선거 기원은 의회 다수와 별도로 정해졌는지를 묻는다.",
      mentions: ["생존 규칙", "선거 기원"],
    },
    {
      label: "대통령제",
      title: "대통령은 남고 P만 막힌다",
      subtitle: "3절 · 생존의 분리",
      diagram: {
        nodes: [P("부결"), RULE("대통령제", "신임과 분리", "accent"), END("대통령", "임기 계속", "accent"), S("two", "두 위임", "대통령·160석", 1, "warn")],
        edges: [...FLOW, { from: "two", to: "rule", dir: "none" }],
        pulses: send("rule", "end"),
        zoom: ZOOM,
        highlight: ["end", "two"],
      },
      takeaway: "**대통령**은 남고 **두 위임**이 맞선 채로 있다",
      narration: "대통령제에서는 P가 져도 대통령의 임기가 보통 이어진다. 대통령과 160석이 두 위임을 주장해 교착이 오래 남을 수 있다.",
      mentions: ["대통령제", "두 위임", "160석"],
    },
    {
      label: "의원내각제",
      title: "151석이 정부의 생존도 정한다",
      subtitle: "4절 · 생존의 의존",
      diagram: {
        nodes: [P("부결"), RULE("의원내각제", "151석 신임", "accent"), END("정부", "신임 절차", "accent"), S("next", "새 과반", "160석이면 교체", 2), S("poll", "해산·총선", "조건부", 3, "muted")],
        edges: [...FLOW, { from: "end", to: "next" }, { from: "next", to: "poll", dashed: true, dir: "none" }],
        pulses: send("end", "next"),
        zoom: ZOOM,
        highlight: ["next", "poll"],
      },
      takeaway: "**새 과반**이 서면 정부가 바뀔 수 있다",
      narration: "의원내각제에서는 별도의 신임 절차로 내각을 바꿀 수 있다. 새 과반이 없으면 소수정부가 남거나 조건부로 해산·총선에 간다.",
      mentions: ["의원내각제", "새 과반", "해산·총선"],
    },
    {
      label: "투표력",
      title: "20석 다당의 표결력은 1/3",
      subtitle: "5절 · Banzhaf 지수",
      diagram: {
        nodes: [P("151표 필요"), RULE("과반 연합", "두 당이면 통과", "accent"), END("다당 20석", "투표력 1/3", "accent"), S("swing", "결정적 횟수", "2·2·2", 1, "store")],
        edges: [{ from: "p", to: "rule" }, { from: "end", to: "rule" }, { from: "rule", to: "swing", dir: "none" }],
        pulses: send("end", "rule"),
        zoom: ZOOM,
        highlight: ["end", "swing"],
      },
      takeaway: "**결정적 횟수**로 재면 **다당 20석**도 1/3이다",
      narration: "140·140·20석에서 결정적 횟수는 2·2·2라서 다당 20석의 형식적 투표력은 1/3이다. 실제 장관 몫이 1/3이라는 뜻은 아니다.",
      mentions: ["결정적 횟수", "2·2·2", "다당 20석", "1/3"],
    },
    {
      label: "준대통령제",
      title: "대통령과 총리를 따로 따라간다",
      subtitle: "6절 · 이중 행정부",
      diagram: {
        nodes: [P("누가 맡나?"), RULE("총리·내각", "160석이 지탱", "accent"), END("총리 책임", "의회에 책임"), S("prez", "대통령", "고정 임기", 1, "accent")],
        edges: [...FLOW, { from: "prez", to: "rule", label: "임명" }],
        pulses: send("p", "rule"),
        zoom: ZOOM,
        highlight: ["rule", "prez"],
      },
      takeaway: "**대통령**이 남아도 **총리·내각**은 160석에 기댈 수 있다",
      narration: "나당·다당 160석이 총리·내각을 지탱하면 대통령과 총리의 편이 갈리는 동거정부가 생길 수 있다. 권한 배분은 조문에서 찾는다.",
      mentions: ["총리·내각", "대통령", "160석"],
    },
    {
      label: "한계",
      title: "형태는 길을 말할 뿐 결과는 아니다",
      subtitle: "7절 · 함께 정하는 것",
      diagram: {
        nodes: [P("부결"), RULE("정부 형태", "열리는 경로", "accent"), END("실제 결과", "아직 모름", "muted"), S("etc", "다른 조건", "정당·권한·관행", 1, "accent"), S("vote", "선거 제도", "의석을 만든다", 2, "store")],
        edges: [...FLOW, { from: "etc", to: "end" }, { from: "vote", to: "etc", dir: "none" }],
        pulses: send("rule", "end"),
        zoom: ZOOM,
        highlight: ["etc", "vote"],
      },
      takeaway: "**실제 결과**는 **다른 조건**까지 봐야 안다",
      narration: "정부 형태만으로는 실제 결과를 알 수 없다. 정당·권한·관행 같은 다른 조건과, 의석을 만드는 선거 제도까지 이어서 본다.",
      mentions: ["정부 형태", "실제 결과", "다른 조건", "선거 제도"],
    },
  ],
};
