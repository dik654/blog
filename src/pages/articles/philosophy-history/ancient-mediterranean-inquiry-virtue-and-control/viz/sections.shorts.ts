import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 주인공은 "주장 한 줄"(C0·R0)이고 장면마다 칸을 하나씩 더해 그 주장을 따진다.
 * 선수의 10시간은 본문의 설명용 가정이다.
 */
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [[C[1], R[1]], [C[0], R[2]], [C[1], R[3]]] as const;

function steps(claim: string, cells: readonly Cell[], texts: readonly Omit<ShortScene, "diagram">[]): ShortScene[] {
  return texts.map((text, step) => {
    const nodes: ShortNode[] = [
      { id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" },
      ...cells.slice(0, step + 1).map(([label, role, tone], i) => ({
        id: `n${i}`, x: SLOTS[i][0], y: SLOTS[i][1], label, role, tone: tone ?? ("base" as const),
      })),
    ];
    return {
      ...text,
      diagram: {
        nodes,
        edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
        pulses: [{ from: nodes[step].id, to: nodes[step + 1].id, kind: "request" as const }],
        highlight: [nodes[step + 1].id],
      },
    };
  });
}

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-amed-ov",
  tag: "출발 물음",
  question: "어디까지 내 몫일까?",
  scenes: steps("다 내게 달렸다", [["고르는 일", "연습·회복", "store"], ["못 정하는 일", "날씨·승리", "warn"], ["세 가지 물음", "시대가 다름"]], [
    { label: "고르기", title: "시간은 내가 나눌 수 있다", subtitle: "(가정) 10시간",
      takeaway: "**고르는 일**은 연습과 회복이다",
      narration: "(가정) 선수는 10시간을 놓고 연습 6시간, 수면 계획 2시간, 회복 2시간을 고른다. 모두 스스로 고를 수 있는 일이다.", mentions: ["고르는 일"] },
    { label: "못 정함", title: "승패는 마음대로 못 한다", subtitle: "상대와 날씨",
      takeaway: "**못 정하는 일**에 승리가 들어 있다",
      narration: "상대의 실수와 날씨, 최종 승리는 스스로 정할 수 없는 일이다.", mentions: ["못 정하는 일", "승리"] },
    { label: "세 물음", title: "한 계보가 아닌 세 물음", subtitle: "문답·좋은 삶·통제",
      takeaway: "**세 가지 물음**은 서로 다른 조건에서 났다",
      narration: "문답, 좋은 삶, 통제 구분이라는 세 가지 물음은 도시와 정치 조건이 바뀌는 동안 따로 생겨났다.", mentions: ["세 가지 물음"] },
  ]),
};

export const TOOLS_SPEC: ShortExplainerSpec = {
  id: "ph-amed-four",
  tag: "네 갈래",
  question: "삶을 어디서 볼까?",
  scenes: steps("연습이 답이다", [["질문", "반례로 시험"], ["성품·공동체", "반복·법·교육"], ["통제", "내 몫을 가름"]], [
    { label: "질문", title: "안다고 믿는 말을 시험한다", subtitle: "문답",
      takeaway: "**질문**과 반례가 믿음을 건드린다",
      narration: "문답은 안다고 믿는 말에 질문과 반례를 댄다.", mentions: ["질문"] },
    { label: "성품", title: "반복과 삶의 조건을 본다", subtitle: "성품과 공동체",
      takeaway: "**성품·공동체**는 한 번의 결정 너머를 본다",
      narration: "성품·공동체 쪽에서는 반복한 선택이 어떤 사람을 만드는지, 법과 교육이 좋은 삶을 돕는지 막는지를 묻는다.", mentions: ["성품·공동체"] },
    { label: "통제", title: "맡을 수 없는 것을 가른다", subtitle: "판단·행동과 결과",
      takeaway: "**통제**의 구분은 내 몫과 결과를 가른다",
      narration: "통제의 구분은 내 판단과 행동에 달린 것을 결과처럼 완전히 맡을 수 없는 것과 가른다.", mentions: ["통제"] },
  ]),
};

export const CASE_SPEC: ShortExplainerSpec = {
  id: "ph-amed-case",
  tag: "10시간 사례",
  question: "왜 따로 적을까?",
  scenes: steps("연습하면 이긴다", [["내 행동", "6·2·2시간", "store"], ["승리 100%", "보장 불가", "warn"], ["덕의 물음", "무엇을 반복?"]], [
    { label: "행동", title: "항목마다 확인할 수 있다", subtitle: "(가정) 합계 10시간",
      takeaway: "**내 행동**은 6·2·2시간으로 확인한다",
      narration: "(가정) 연습 6시간, 수면과 식사 2시간, 회복 2시간은 했는지 확인할 수 있는 내 행동이다.", mentions: ["내 행동"] },
    { label: "결과", title: "이길 확률은 채울 수 없다", subtitle: "바라는 결과",
      takeaway: "**승리 100%**는 만들 수 없다",
      narration: "아무리 나눠도 승리 100%는 만들 수 없다. 문답은 이 주장의 숨은 전제를 찾는다.", mentions: ["승리 100%"] },
    { label: "덕", title: "질 수 있어도 무엇을 고를까", subtitle: "덕의 관점",
      takeaway: "**덕의 물음**은 반복할 선택을 향한다",
      narration: "덕의 물음은 패배 가능성 속에서도 어떤 선택을 반복할지를 향한다.", mentions: ["덕의 물음"] },
  ]),
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-amed-city",
  tag: "시대의 무대",
  question: "무대는 어떻게 바뀌었나?",
  scenes: steps("삶의 답은 하나", [["아테네", "법정과 공론"], ["남은 배제", "노예제·성별", "warn"], ["왕국과 제국", "삶의 훈련"]], [
    { label: "아테네", title: "법정과 공론이 있던 도시", subtitle: "소크라테스·플라톤",
      takeaway: "**아테네**에서 문답이 벌어졌다",
      narration: "소크라테스는 아테네에서 활동했고 플라톤과 아리스토텔레스는 지식·교육·정체와 좋은 삶을 이었다.", mentions: ["아테네"] },
    { label: "범위", title: "저술은 배제도 함께 안고 있다", subtitle: "시민의 실제 범위",
      takeaway: "**남은 배제**까지 함께 읽는다",
      narration: "이들의 저술에는 좁은 시민 범위와 노예제·성별에 따른 배제가 담겨 있다.", mentions: ["남은 배제"] },
    { label: "제국", title: "불안정한 조건에서 삶을 훈련한다", subtitle: "알렉산드로스 이후",
      takeaway: "**왕국과 제국**으로 무대가 넓어졌다",
      narration: "왕국과 제국의 시대에 스토아와 에피쿠로스 학파는 삶을 훈련하는 방법을 발전시켰다. 시대만으로 내용이 정해진 것은 아니다.", mentions: ["왕국과 제국"] },
  ]),
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-amed-need",
  tag: "자료와 덕",
  question: "이름만으로 충분할까?",
  scenes: steps("이름이 같으면 같다", [["증언", "서로 다르다"], ["두 물음", "발언·논증"], ["두 학파의 덕", "관계가 다름"]], [
    { label: "증언", title: "남의 기록을 거쳐 읽는다", subtitle: "직접 쓴 글 없음",
      takeaway: "**증언**은 서로 다르다",
      narration: "소크라테스는 플라톤·크세노폰·아리스토파네스 같은 서로 다른 증언을 거쳐 읽는다.", mentions: ["증언"] },
    { label: "분리", title: "인물의 말과 대화편의 논증", subtitle: "두 가지를 섞지 않는다",
      takeaway: "**두 물음**을 따로 둔다",
      narration: "인물이 실제로 한 말과 플라톤의 대화편이 펴는 논증은 두 물음이다.", mentions: ["두 물음"] },
    { label: "덕", title: "말이 같아도 관계가 다르다", subtitle: "아리스토텔레스와 스토아",
      takeaway: "**두 학파의 덕**은 같지 않다",
      narration: "두 학파의 덕은 행복·외부 재화·감정·우주 질서가 맺는 관계에서 갈린다.", mentions: ["두 학파의 덕"] },
  ]),
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-amed-names",
  tag: "세 도구",
  question: "도구마다 무슨 일을 하나?",
  scenes: steps("연습은 늘 좋다", [["문답 검사", "반례 찾기"], ["덕의 습관", "반복·판단"], ["통제 구분", "책임과 한계"]], [
    { label: "문답", title: "정의에서 모순을 찾는다", subtitle: "소크라테스식",
      takeaway: "**문답 검사**는 앎의 한계를 드러낸다",
      narration: "문답 검사는 상대의 정의에서 모순이나 반례를 찾아 앎의 한계를 드러낸다.", mentions: ["문답 검사"] },
    { label: "습관", title: "반복하며 판단을 기른다", subtitle: "좋은 삶",
      takeaway: "**덕의 습관**은 상황 판단을 기른다",
      narration: "덕의 습관은 좋은 행동을 반복하며 상황에 맞는 판단을 길러 좋은 삶을 이룬다는 생각이다.", mentions: ["덕의 습관"] },
    { label: "통제", title: "우리에게 달린 것을 가른다", subtitle: "『엥케이리디온』 1장",
      takeaway: "**통제 구분**은 체념 명령이 아니다",
      narration: "통제 구분은 판단·의도·행동을 몸·평판·승리와 가른다. 바꿀 수 있는 부당함까지 체념하라는 뜻은 아니다.", mentions: ["통제 구분"] },
  ]),
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-amed-src",
  tag: "MIT 24.01",
  question: "강의는 어디까지인가?",
  scenes: steps("목록이 곧 정전", [["예시 이름", "플라톤~칸트"], ["실제 읽기", "~보부아르"], ["고대 첫 구간", "빠진 목소리", "warn"]], [
    { label: "설명", title: "이름은 예시로 든 것이다", subtitle: "such as",
      takeaway: "**예시 이름**은 전체 목록이 아니다",
      narration: "강의 설명은 플라톤에서 칸트까지 예시 이름을 들며 마음, 신, 지식의 토대와 좋은 삶을 묻는다.", mentions: ["예시 이름"] },
    { label: "일정", title: "읽기는 칸트 뒤로 이어진다", subtitle: "2026-10-09 확인",
      takeaway: "**실제 읽기**는 보부아르까지 간다",
      narration: "실제 읽기는 칸트 뒤로 밀, 더글러스, 뒤부아, 보부아르까지 이어진다.", mentions: ["실제 읽기"] },
    { label: "경계", title: "여기서는 첫 구간만 본다", subtitle: "고대 지중해",
      takeaway: "**고대 첫 구간**엔 빠진 목소리가 있다",
      narration: "여기서 다루는 고대 첫 구간의 읽기에는 여성·노예·비시민의 목소리와 다른 지역의 사유가 거의 없다.", mentions: ["고대 첫 구간"] },
  ]),
};

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "ph-amed-diff",
  tag: "학파의 이견",
  question: "잘 나눴다는 근거는?",
  scenes: steps("평가는 하나다", [["번영", "성품·공동체"], ["평정", "통제"], ["즐거움·고통", "다른 중심"]], [
    { label: "번영", title: "성품과 공동체를 중심에 둔다", subtitle: "한 가지 기준",
      takeaway: "**번영**을 두면 성품을 본다",
      narration: "성품과 공동체의 번영을 중심에 두고 10시간 계획을 볼 수 있다.", mentions: ["번영"] },
    { label: "평정", title: "흔들리지 않는 삶을 묻는다", subtitle: "다른 기준",
      takeaway: "**평정**을 두면 통제를 본다",
      narration: "평정과 통제를 중심에 두면 같은 계획을 좋게 보는 이유가 달라진다.", mentions: ["평정"] },
    { label: "즐거움", title: "쾌락과 감정의 자리도 다르다", subtitle: "학파마다 다른 답",
      takeaway: "**즐거움·고통**도 중심이 될 수 있다",
      narration: "즐거움·고통을 중심에 둘 수도 있다. 외부 재화와 쾌락, 감정을 두고 학파의 답은 서로 달랐다.", mentions: ["즐거움·고통"] },
  ]),
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-amed-limit",
  tag: "읽기의 경계",
  question: "어디서 시작했다고 할까?",
  scenes: steps("그리스가 시작", [["남은 문헌", "일부의 저술", "muted"], ["빠진 사람", "여성·노예", "warn"], ["다른 지역", "동시의 논쟁"]], [
    { label: "문헌", title: "남은 글은 걸러진 것이다", subtitle: "계층과 후대 편집",
      takeaway: "**남은 문헌**이 전부는 아니다",
      narration: "남은 문헌은 특정 계층의 저술이고 후대의 편집을 거쳤다.", mentions: ["남은 문헌"] },
    { label: "시민", title: "시민이라는 말의 바깥", subtitle: "아테네의 제도",
      takeaway: "**빠진 사람**과 논증은 따로 검토한다",
      narration: "아테네 시민에는 여성·노예·외국 거주자가 빠졌다. 빠진 사람들의 문제와 논증의 힘은 따로 검토한다.", mentions: ["빠진 사람"] },
    { label: "바깥", title: "출발점을 하나로 정하지 않는다", subtitle: "중국·인도·서아시아·아프리카",
      takeaway: "**다른 지역**에도 지식 전통이 있었다",
      narration: "같은 시기 다른 지역, 곧 중국·인도·서아시아와 아프리카에도 독자적인 논쟁이 있었다.", mentions: ["다른 지역"] },
  ]),
};
