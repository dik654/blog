import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 작은 흐름 그림. 장면마다 상자를 하나씩 아래로 더한다.
 * mechanism·comparison 절은 기존 CandidateNarrowingViz·FelicityBranchViz가 절 머리를 맡는다.
 */
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 상자를 무대 폭 전체로 위에서 아래로 쌓는다. 첫 장면은 상자 둘에서 시작한다. */
function diagram(cells: readonly Cell[]) {
  const nodes: ShortNode[] = cells.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: C[0], y: R[i], w: 284, tone: tone ?? (i === cells.length - 1 ? "accent" : "base") }));
  const edges = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  return { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "request" as const }], highlight: [nodes[nodes.length - 1].id] };
}

/** cells[i]까지 그린 장면들. */
function flow(cells: readonly Cell[], scenes: readonly Omit<ShortScene, "diagram">[]): ShortScene[] {
  return scenes.map((scene, i) => ({ ...scene, diagram: diagram(cells.slice(0, cells.length - scenes.length + i + 1)) }));
}

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-ref-overview",
  tag: "두 문장",
  question: "어디서 만날까?",
  scenes: flow([
  ["받은 문자", "은행 앞 6시"], ["앞 대화", "대출? 단풍?"], ["가리키는 곳", "기관? 나무?"], ["둘째 문장", "10만원 갚겠다"],
], [
  { label: "낱말", title: "같은 낱말 ‘은행’", subtitle: "(가정) 친구의 문자", takeaway: "**받은 문자**의 뜻은 **앞 대화**가 가른다", narration: "받은 문자는 은행 앞에서 여섯 시에 만나자고 한다. 어느 은행인지는 앞 대화를 봐야 한다.", mentions: ["받은 문자", "앞 대화"] },
  { label: "대상", title: "가리키는 곳이 달라진다", subtitle: "대출 이야기와 단풍 이야기", takeaway: "**가리키는 곳**은 금융기관일 수도 은행나무일 수도 있다", narration: "대출 이야기였다면 가리키는 곳은 금융기관이고 단풍 구경 이야기였다면 은행나무다.", mentions: ["가리키는 곳"] },
  { label: "약속", title: "말이 관계를 바꾼다", subtitle: "갚겠다는 한 문장", takeaway: "**둘째 문장**은 조건이 맞으면 약속을 만든다", narration: "둘째 문장 ‘내일 10만원을 갚겠습니다’는 알맞은 관계와 조건에서 약속을 만든다.", mentions: ["둘째 문장"] },
  ]),
};

export const LAYERS_SPEC: ShortExplainerSpec = {
  id: "ph-ref-layers",
  tag: "네 층",
  question: "어디서 어긋날까?",
  scenes: flow([
  ["익힌 쓰임", "낱말의 후보"], ["장소와 관계", "후보 좁히기"], ["어느 대상", "‘저기’는?"], ["무슨 행위", "폐회 선언?"],
], [
  { label: "좁히기", title: "쓰임에서 후보가 나온다", subtitle: "단서가 후보를 좁힌다", takeaway: "**익힌 쓰임**의 후보를 **장소와 관계**가 좁힌다", narration: "익힌 쓰임이 후보를 내놓으면 장소와 관계, 앞 문장이 그 후보를 좁힌다.", mentions: ["익힌 쓰임", "장소와 관계"] },
  { label: "대상", title: "‘저기’가 정해지지 않을 때", subtitle: "손가락이 안 보이면", takeaway: "**어느 대상**인지 모르면 뜻이 닫히지 않는다", narration: "‘저기’라고 해도 손가락 방향이 안 보이면 어느 대상인지 정해지지 않는다.", mentions: ["어느 대상"] },
  { label: "행위", title: "알아들어도 성립하지 않는다", subtitle: "권한 없는 손님", takeaway: "**무슨 행위**인지 알아도 **폐회**는 안 될 수 있다", narration: "권한 없는 손님의 폐회 선언은 무슨 행위인지 알아듣더라도 성립하지 않는다.", mentions: ["무슨 행위", "폐회"] },
  ]),
};

export const CASE_SPEC: ShortExplainerSpec = {
  id: "ph-ref-case",
  tag: "두 사례",
  question: "무엇이 달라질까?",
  scenes: flow([
  ["맥락 없음", "60 : 40"], ["통장 이야기", "금융 쪽 증가"], ["진지한 상환", "약속·기대"], ["무대·강요", "조건이 다름", "warn"],
], [
  { label: "앞 문장", title: "해석 후보가 움직인다", subtitle: "(가정) 100명", takeaway: "**맥락 없음**의 60:40이 **통장 이야기**로 움직인다", narration: "맥락 없음에서 60명과 40명으로 갈린 해석이, 통장 이야기가 붙으면 금융기관 쪽으로 크게 늘 수 있다.", mentions: ["맥락 없음", "통장 이야기"] },
  { label: "약속", title: "갚겠다는 말이 약속이 된다", subtitle: "채무자와 채권자", takeaway: "**진지한 상환** 말을 상대가 알아들으면 약속이 생긴다", narration: "진지한 상환 약속을 상대가 알아들으면 약속과 기대가 생긴다.", mentions: ["진지한 상환"] },
  { label: "다른 조건", title: "글자가 같아도 다르다", subtitle: "배우의 대사, 억지로 한 말", takeaway: "**무대·강요**의 말은 성립 조건이 다르다", narration: "무대·강요의 말은 글자가 같아도 약속의 성립 조건이 달라진다.", mentions: ["무대·강요"] },
  ]),
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-ref-content",
  tag: "내용과 힘",
  question: "같은 말, 다른 일?",
  scenes: flow([
  ["전달 내용", "10만원 지급"], ["말하는 방식", "말투·권한"], ["발화의 힘", "예상·약속…"], ["간접 부탁", "창문 닫아 줄래?"],
], [
  { label: "내용", title: "내용은 하나다", subtitle: "말하는 방식은 여럿", takeaway: "**전달 내용**은 같아도 **말하는 방식**은 여럿이다", narration: "전달 내용은 내일의 지급 하나지만 말하는 방식은 말투와 권한에 따라 여럿이다.", mentions: ["전달 내용", "말하는 방식"] },
  { label: "힘", title: "하는 일이 갈린다", subtitle: "예상·질문·명령·약속", takeaway: "**발화의 힘**이 예상과 약속을 가른다", narration: "같은 내용이 예상, 질문, 명령, 약속이 되는 차이가 발화의 힘이다.", mentions: ["발화의 힘"] },
  { label: "간접", title: "질문 모양의 부탁", subtitle: "표현이 달라도 같은 일", takeaway: "**간접 부탁**은 문법은 질문, 하는 일은 부탁이다", narration: "‘창문을 닫아 줄래요?’는 문법으로는 질문이지만 상황에서는 간접 부탁이 될 수 있다.", mentions: ["간접 부탁"] },
  ]),
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-ref-need",
  tag: "문장 밖",
  question: "사전이면 될까?",
  scenes: flow([
  ["문장 속 낱말", "영업일·예"], ["공개된 맥락", "달력·질문"], ["자리와 상대", "누가 누구에게"], ["제도 변화", "임명·선고"],
], [
  { label: "맥락", title: "낱말만으로는 모른다", subtitle: "계약과 법정", takeaway: "**문장 속 낱말**은 **공개된 맥락**으로 풀린다", narration: "영업일이나 예 같은 문장 속 낱말은 어느 달력, 어느 질문인지 공개된 맥락을 찾아야 풀린다.", mentions: ["문장 속 낱말", "공개된 맥락"] },
  { label: "자리", title: "누가 누구에게 말했나", subtitle: "기록해야 할 것", takeaway: "**자리와 상대**를 글자만큼 적어 둔다", narration: "누가 어떤 자리에서 누구에게 말했는지, 곧 자리와 상대를 기록해야 한다.", mentions: ["자리와 상대"] },
  { label: "제도", title: "말이 의무를 바꾼다", subtitle: "약속·동의·임명", takeaway: "알맞은 사람의 말은 **제도 변화**를 낳는다", narration: "약속, 동의, 선고, 임명은 알맞은 사람과 절차에서 제도 변화를 낳는다.", mentions: ["제도 변화"] },
  ]),
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-ref-names",
  tag: "용어",
  question: "이름이 뭘까?",
  scenes: flow([
  ["지시", "대상을 가리킴"], ["기술", "성질로 좁힘"], ["맥락 의미", "때·곳·대화"], ["발화수반력", "주장·약속…"],
], [
  { label: "대상", title: "가리키기와 좁히기", subtitle: "‘이 글을 쓴 사람’", takeaway: "**지시**는 가리키고 **기술**은 성질로 좁힌다", narration: "대상을 가리키는 관계가 지시이고, 성질을 말해 대상을 좁히는 표현이 기술이다.", mentions: ["지시", "기술"] },
  { label: "맥락", title: "상황이 보태는 몫", subtitle: "화자·시간·장소", takeaway: "**맥락 의미**는 상황이 해석에 보태는 부분이다", narration: "화자, 시간, 장소, 앞뒤 대화가 해석에 보태는 부분이 맥락 의미다.", mentions: ["맥락 의미"] },
  { label: "힘", title: "말하면서 하는 일", subtitle: "‘비가 온다’", takeaway: "**발화수반력**은 말로 주장·약속을 하는 힘이다", narration: "내용을 말하면서 주장, 질문, 약속, 명령을 해내는 힘이 발화수반력이다.", mentions: ["발화수반력"] },
  ]),
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-ref-source",
  tag: "러셀 1905",
  question: "없는 왕을 어떻게?",
  scenes: flow([
  ["현재 프랑스 왕", "기술구"], ["낯선 이름?", "러셀: 아니다", "warn"], ["존재·유일성", "문장 전체 분석"], ["왕이 없어도", "뜻과 거짓 설명"],
], [
  { label: "이름", title: "이름처럼 붙잡지 않는다", subtitle: "러셀의 생각", takeaway: "**현재 프랑스 왕**은 **낯선 이름**과 다르게 읽는다", narration: "러셀은 현재 프랑스 왕 같은 기술구가 낯선 이름처럼 대상을 직접 붙잡는다고 보지 않았다.", mentions: ["현재 프랑스 왕", "낯선 이름"] },
  { label: "분석", title: "문장 전체를 푼다", subtitle: "두 조건", takeaway: "문장을 **존재·유일성** 조건으로 분석한다", narration: "문장 전체를 존재·유일성의 조건으로 분석한다.", mentions: ["존재·유일성"] },
  { label: "결과", title: "가리킬 대상이 없어도", subtitle: "뜻은 남는다", takeaway: "**왕이 없어도** 무엇을 주장하는지 설명된다", narration: "그런 왕이 없어도 문장이 무엇을 주장하며 왜 거짓인지 설명할 수 있다.", mentions: ["왕이 없어도"] },
  ]),
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-ref-limits",
  tag: "한계",
  question: "하나면 충분할까?",
  scenes: flow([
  ["속마음 하나", "알 길 없음", "warn"], ["사전 하나", "장소 미정", "warn"], ["함께 필요", "쓰임·맥락·관계"], ["남는 물음", "기계의 이해?"],
], [
  { label: "둘 다", title: "하나로는 정해지지 않는다", subtitle: "자기만의 뜻, 사전의 두 뜻", takeaway: "**속마음 하나**도 **사전 하나**도 모자란다", narration: "속마음 하나만으로는 듣는 이가 알 수 없고 사전 하나만으로는 장소가 정해지지 않는다.", mentions: ["속마음 하나", "사전 하나"] },
  { label: "함께", title: "여럿이 같이 필요하다", subtitle: "문장 구조까지", takeaway: "**함께 필요**한 것은 쓰임, 구조, 맥락, 관계다", narration: "함께 필요한 것은 공동 쓰임, 문장 구조, 공개 맥락과 관계다.", mentions: ["함께 필요"] },
  { label: "다른 글", title: "기계가 이해하는가", subtitle: "마음·언어 글의 물음", takeaway: "**남는 물음**, 곧 기계의 이해는 다른 글에서 다룬다", narration: "남는 물음인 기계의 이해는 행동 기준과 내적 이해를 다루는 다른 글에서 이어진다.", mentions: ["남는 물음"] },
  ]),
};
