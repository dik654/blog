// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 5장 "자유와 해석"의 첫 글(장 흐름의 "상호 인정" 칸, 222·25).
 * 주인공은 첫 칸의 ‘주장 한 줄’이고 분홍 원이 절 순서대로 움직인다. 책상 60분과 연구자 가·나는 본문의 가정 사례다.
 */
const ZOOM = { path: ["3권 철학사", "자유와 해석", "상호 인정"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 주장에서 시작해 상자를 ㄹ자 순서로 잇는다. 분홍 원은 마지막 선 위를 움직인다. */
const D = (nodes: ShortNode[]): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to], zoom: ZOOM };
};

const RULE_A = (tone: Tone = "warn") => N("a", "규칙 A", "60 대 0", 1, 0, tone);
const COND = (label = "경험·주체", role = "조건·이유", tone: Tone = "base") => N("cond", label, role, 1, 1, tone);
const OTHER = (label = "자연·인정", role = "질서·타인", tone: Tone = "base") => N("other", label, role, 0, 1, tone);
const RULE_B = (label = "규칙 B", role = "30·30/40·20", tone: Tone = "store") => N("b", label, role, 0, 2, tone);
const AFTER = (label = "칸트 뒤", role = "서로 비판", tone: Tone = "base") => N("after", label, role, 1, 2, tone);
const SPIRIT = (label = "정신의 활동", role = "제도도 분석", tone: Tone = "base") => N("spirit", label, role, 1, 3, tone);
const SELF = (label = "자기 활동", role = "이유 세움", tone: Tone = "base") => N("self", label, role, 0, 3, tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-idealism",
  tag: "5장 상호 인정",
  question: "자유는 혼자 정할까?",
  scenes: [
    { label: "주장", title: "먼저 왔으니 전부 쓴다", subtitle: "1절 · 책상 60분 (가정)",
      diagram: D([CLAIM("먼저면 내 60분"), N("a", "연구자 가", "60분", 1, 0), N("na", "연구자 나", "0분", 1, 1, "warn")]),
      takeaway: "**연구자 가**가 **60분**을 쓰면 나는 **0분**이다",
      narration: "주장 한 줄은 먼저 왔으니 60분이 내 것이라는 말이다. 연구자 가가 60분을 다 쓰면 연구자 나는 0분이라, 둘이 함께 따를 규칙이 되지 못한다.",
      mentions: ["주장 한 줄", "연구자 가", "60분", "연구자 나", "0분"] },
    { label: "네 물음", title: "한 말을 네 물음으로 나눈다", subtitle: "2절 · 정신이라 부르기 전에",
      diagram: D([CLAIM("나는 자유롭다"), RULE_A(), COND("경험·주체", "조건·이유", "accent"), OTHER("자연·인정", "질서·타인", "accent")]),
      takeaway: "**경험·주체**와 **자연·인정**을 갈라 묻는다",
      narration: "경험·주체 쪽은 판단의 조건과 이유를 세우는 나를 묻고, 자연·인정 쪽은 자연의 질서와 타인의 자유를 묻는다.",
      mentions: ["경험·주체", "자연·인정"] },
    { label: "수치", title: "60분을 함께 나누는 규칙", subtitle: "3절 · 설명용 장부",
      diagram: D([CLAIM("함께 고칠까?"), RULE_A("muted"), COND(), OTHER(), RULE_B("규칙 B", "30·30/40·20", "accent")]),
      takeaway: "**규칙 B**는 둘 다 규칙 고치기에 참여한다",
      narration: "규칙 B는 30·30/40·20 가운데 어느 쪽이든, 둘이 이유를 묻고 규칙을 고칠 수 있다. 정확히 반인지가 핵심은 아니다.",
      mentions: ["규칙 B", "30·30/40·20"] },
    { label: "논쟁", title: "하나의 답으로 곧장 가지 않았다", subtitle: "4절 · 피히테·셸링·헤겔",
      diagram: D([CLAIM("함께 고칠까?"), RULE_A("muted"), COND(), OTHER(), RULE_B(), AFTER("칸트 뒤", "서로 비판", "accent")]),
      takeaway: "**칸트 뒤**의 철학자들은 **서로 비판**했다",
      narration: "칸트 뒤 피히테·셸링·헤겔은 서로 비판하며 다른 체계를 세웠다. 혁명·전쟁과 제도의 변화도 자유를 묻게 한 배경이었다.",
      mentions: ["칸트 뒤", "서로 비판"] },
    { label: "오해", title: "정신은 영상 상자가 아니다", subtitle: "5절 · 활동과 제도",
      diagram: D([CLAIM("모두 생각?"), RULE_A("muted"), COND(), OTHER(), RULE_B(), AFTER(), SPIRIT("정신의 활동", "제도도 분석", "accent")]),
      takeaway: "**정신의 활동**은 바깥 세계를 지우지 않는다",
      narration: "주장 한 줄 ‘모두 생각?’으로 줄이면 활동과 제도가 사라진다. 정신의 활동에는 판단과 고치기가 들어가고 헤겔은 제도도 분석했다.",
      mentions: ["정신의 활동", "모두 생각?", "제도도 분석"] },
    { label: "이름", title: "세 이름을 붙인다", subtitle: "6절 · 조건·활동·인정",
      diagram: D([CLAIM("이름을 붙인다"), RULE_A("muted"), COND("초월론 조건", "경험의 전제", "accent"), OTHER("상호 인정", "이의·수정", "accent"), RULE_B(), AFTER(), SPIRIT(), SELF("자기 활동", "이유 세움", "accent")]),
      takeaway: "**상호 인정**에는 **이의·수정**의 자격이 든다",
      narration: "초월론 조건은 경험의 전제, 자기 활동은 이유 세움, 상호 인정은 상대가 주체로서 이의·수정할 자격을 갖는 관계다.",
      mentions: ["초월론 조건", "자기 활동", "상호 인정", "이의·수정"] },
    { label: "한 바퀴", title: "충돌 뒤에 시간표와 절차", subtitle: "7절 · 제도까지",
      diagram: D([CLAIM("규칙을 고친다"), RULE_A("muted"), COND("초월론 조건", "경험의 전제"), OTHER("상호 인정", "이의·수정"), RULE_B("공동 제도", "접근·보호", "accent"), AFTER(), SPIRIT(), SELF()]),
      takeaway: "**공동 제도**의 **접근·보호**가 있어야 자유가 실제다",
      narration: "60 대 0은 이의를 부르고 시간표와 절차가 생긴다. 다만 충돌이 늘 좋은 답을 주지는 않아, 공동 제도와 접근·보호가 필요하다.",
      mentions: ["공동 제도", "접근·보호"] },
    { label: "개관", title: "마음을 활동으로 본 관념론", subtitle: "8절 · SEP 관념론",
      diagram: D([CLAIM("정신은 활동"), RULE_A("muted"), COND("초월론 조건", "경험의 전제"), OTHER("상호 인정", "이의·수정"), RULE_B("공동 제도", "접근·보호"), AFTER("SEP 관념론", "활동과 연결", "accent"), SPIRIT(), SELF()]),
      takeaway: "**SEP 관념론**은 실재를 **활동과 연결**한다",
      narration: "SEP 관념론 개관은 후기 칸트 철학이 실재를 자기의식의 활동과 연결했다고 설명하며, 버클리의 비물질론과 구분한다.",
      mentions: ["SEP 관념론", "활동과 연결"] },
    { label: "부름", title: "상대의 응답이 있어야 한다", subtitle: "9절 · 피히테의 인정",
      diagram: D([CLAIM("상대도 자유"), RULE_A("muted"), COND("초월론 조건", "경험의 전제"), OTHER("상호 인정", "이의·수정"), RULE_B("공동 제도", "접근·보호"), AFTER("SEP 관념론", "활동과 연결"), SPIRIT("SEP 인정", "상호 조건", "accent"), SELF()]),
      takeaway: "**SEP 인정** 개관: 자유의 요구는 **상호 조건**이다",
      narration: "SEP 인정 개관에서 피히테의 요구는 상대도 제한을 받아들여 응답할 때 성립하는 상호 조건이다. 다월의 비판도 함께 소개된다.",
      mentions: ["SEP 인정", "상호 조건"] },
    { label: "경계", title: "유럽이 완성이라는 읽기를 경계", subtitle: "10절 · 목적론",
      diagram: D([CLAIM("유럽이 완성?"), RULE_A("muted"), COND("초월론 조건", "경험의 전제"), OTHER("상호 인정", "이의·수정"), RULE_B("공동 제도", "접근·보호"), AFTER("SEP 관념론", "활동과 연결"), SPIRIT("SEP 인정", "상호 조건"), SELF("후대 비판", "식민·인종", "warn")]),
      takeaway: "**후대 비판**은 지역 서열과 배제를 드러낸다",
      narration: "헤겔의 역사 철학에는 지역 서열화가 담겨 있다. 후대 비판은 식민·인종·성별의 배제를 묻고, 주장 ‘유럽이 완성?’을 그대로 받지 않는다.",
      mentions: ["후대 비판", "식민·인종", "유럽이 완성?"] },
  ],
};
