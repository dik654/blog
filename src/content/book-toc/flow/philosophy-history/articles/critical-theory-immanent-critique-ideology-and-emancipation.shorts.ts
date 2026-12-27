// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 3권 6장 "확인과 비판"의 둘째 글(장 흐름의 "약속과 배제" 칸, 222·99).
 * 주인공은 첫 칸의 ‘주장 한 줄’(전 직원에게 지급)이고 분홍 원이 절 순서대로 움직인다. 보너스 100은 본문의 가정 사례다.
 * 가운데 선은 글이 따지는 순서이며, 아래 두 칸은 절마다 바뀐다.
 */
const ZOOM = { path: ["3권 철학사", "확인과 비판", "약속과 배제"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
/** 주장 → 약속한 몫 → 실제 배분 → 이번 절의 두 칸. 분홍 원은 마지막 선 위를 움직인다. */
const D = (promise: string, actual: string, extra: ShortNode[] = [], edgeLabel?: string): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const nodes = [
    N("claim", "주장 한 줄", "전 직원에게 지급", 0, 0, "accent"),
    N("promise", "약속한 몫", promise, 1, 0, "store"),
    N("actual", "실제 배분", actual, 1, 1, "warn"),
    ...extra,
  ];
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  if (edgeLabel) edges[1] = { ...edges[1], label: edgeLabel, labelSide: "flip" };
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: extra.length ? extra.map((node) => node.id) : [last.to], zoom: ZOOM };
};
const A = (label: string, role: string, tone: Tone = "base") => N("a", label, role, 0, 1, tone);
const B = (label: string, role: string, tone: Tone = "base") => N("b", label, role, 0, 2, tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-crit",
  tag: "6장 약속과 배제",
  question: "약속은 지켜졌을까?",
  scenes: [
    { label: "어긋남", title: "모두에게 준다던 보너스", subtitle: "1절 · 직원 10명 (가정)",
      diagram: D("직원 10명", "6명만"),
      takeaway: "**실제 배분**은 6명에게만 갔다",
      narration: "주장 한 줄은 전 직원에게 지급한다는 말이다. 약속한 몫의 대상은 10명인데 실제 배분은 6명에게만 갔다.",
      mentions: ["주장 한 줄", "약속한 몫", "실제 배분"] },
    { label: "네 갈래", title: "제도와 생각, 바꿀 힘을 연다", subtitle: "2절 · 유지되는 경로",
      diagram: D("직원 10명", "6명만", [A("제도·생각", "계약·반복 말"), B("바꿀 힘", "규칙 수정?")]),
      takeaway: "**제도·생각**과 **바꿀 힘**을 따로 본다",
      narration: "계약과 반복되는 설명 같은 제도·생각을 보고, 당사자에게 규칙을 고칠 바꿀 힘이 있는지 확인한다.",
      mentions: ["제도·생각", "바꿀 힘"] },
    { label: "계산", title: "예산 100을 두 번 나눈다", subtitle: "3절 · 설명용 숫자",
      diagram: D("각 10", "약 16.7 / 0", [A("총액 100", "둘 다 맞다"), B("남는 차이", "임금·결정권", "muted")]),
      takeaway: "**총액 100**이 맞아도 평등 기준은 깨진다",
      narration: "약속대로면 각 10이고 지금은 약 16.7과 0이다. 총액 100은 둘 다 맞지만, 모두 10을 받아도 남는 차이가 있다.",
      mentions: ["총액 100", "남는 차이"] },
    { label: "학파", title: "한 이론으로 묶이지 않는다", subtitle: "4절 · 1930년대부터",
      diagram: D("각 10", "약 16.7 / 0", [A("초기 학파", "조건·해방"), B("후대 비판", "관점 되묻기", "accent")]),
      takeaway: "**초기 학파**의 관점은 **후대 비판**이 되물었다",
      narration: "초기 학파는 지식의 사회적 조건과 해방의 목적을 물었고, 후대 비판은 그 관점의 한계까지 다시 물었다.",
      mentions: ["초기 학파", "후대 비판"] },
    { label: "당연함", title: "배제가 질서처럼 보인다", subtitle: "5절 · 그럴 수 있다",
      diagram: D("각 10", "약 16.7 / 0", [A("당연한 규칙", "관행·두려움", "warn"), B("비판자 위치", "다시 검사")]),
      takeaway: "**당연한 규칙**도 **비판자 위치**도 검사한다",
      narration: "관행과 두려움이 겹치면 당연한 규칙처럼 보일 수 있다. 그것을 말하는 비판자 위치도 다시 검사해야 한다.",
      mentions: ["당연한 규칙", "비판자 위치"] },
    { label: "이름", title: "세 분석 도구", subtitle: "6절 · 모순·가림·계산",
      diagram: D("각 10", "약 16.7 / 0", [A("이데올로기", "자연스러움"), B("도구적 이성", "수단 계산")], "내재적 비판"),
      takeaway: "**내재적 비판**은 두 몫을 맞대어 본다",
      narration: "약속과 실제를 맞대는 것이 내재적 비판이다. 이데올로기 비판은 자연스러움을 분석하고, 도구적 이성은 수단 계산만 앞선 상태다.",
      mentions: ["내재적 비판", "이데올로기", "도구적 이성"] },
    { label: "과정", title: "추적하고 함께 고친다", subtitle: "7절 · 설명 뒤의 일",
      diagram: D("각 10", "약 16.7 / 0", [A("원인 추적", "점수·발언권"), B("공동 수정", "결과 재확인", "accent")]),
      takeaway: "**공동 수정**의 결과까지 다시 본다",
      narration: "원인 추적으로 누가 점수와 발언권을 얻는지 보고, 당사자들과 공동 수정을 한 뒤 임금·갱신·보복을 다시 확인한다.",
      mentions: ["원인 추적", "공동 수정"] },
    { label: "근거", title: "안의 규범과 남는 물음", subtitle: "8절 · SEP 개관",
      diagram: D("각 10", "약 16.7 / 0", [A("내부 규범", "약속과 모순", "store"), B("남는 물음", "무엇이 기준?", "warn")]),
      takeaway: "**내부 규범**만으로 안 풀리는 **남는 물음**",
      narration: "개관은 내재적 비판이 내부 규범에서 시작한다고 설명한다. 약속 자체가 배제적이면 남는 물음이 생긴다.",
      mentions: ["내부 규범", "남는 물음"] },
    { label: "계보", title: "헤겔을 골라 다시 쓴다", subtitle: "9절 · Oxford 강의",
      diagram: D("각 10", "약 16.7 / 0", [A("헤겔", "자유·인정"), B("후대 이론", "일부는 비판", "accent")]),
      takeaway: "**후대 이론**은 **헤겔**을 골라 쓴다",
      narration: "후대 이론은 헤겔의 전체론과 내부 비판을 쓰면서 목적론과 화해의 결론은 비판한다.",
      mentions: ["헤겔", "후대 이론"] },
    { label: "한계", title: "해방의 이론도 검사받는다", subtitle: "10절 · 누가 빠졌나",
      diagram: D("각 10", "약 16.7 / 0", [A("빠진 목소리", "젠더·인종 등", "warn"), B("당사자 권한", "발언·수정", "accent")]),
      takeaway: "**당사자 권한** 없이 표만 고치면 해방이 아니다",
      narration: "초기 문헌에는 빠진 목소리가 있었다. 사례에서도 자료 접근, 발언, 보복 방지, 수정 같은 당사자 권한을 함께 본다.",
      mentions: ["빠진 목소리", "당사자 권한"] },
  ],
};
