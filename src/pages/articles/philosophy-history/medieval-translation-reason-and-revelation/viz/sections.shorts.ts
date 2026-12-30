// 절 첫 그림. 주인공은 "주장"이고 값·사례는 본문과 같다(네 기록·이동 3번은 설명용 가정).
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 상자 하나를 더하는 장면. from은 이 상자로 선을 긋는 앞 상자 번호(0은 주장)다. */
type Step = {
  box: readonly [label: string, role: string, tone?: ShortNode["tone"]];
  from?: number;
  label: string;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
};

const SLOTS = [[0, 0], [1, 1], [0, 2], [1, 3]] as const;

/** 첫 장면은 주장과 상자 하나로 시작하고, 뒤 장면은 하나씩 더한다. */
function grow(claim: string, steps: readonly Step[]): readonly ShortScene[] {
  const boxes: Step["box"][] = [["주장", claim, "accent"], ...steps.map((s) => s.box)];
  return steps.map(({ box: _box, from: _from, ...text }, i) => {
    const nodes: ShortNode[] = boxes.slice(0, i + 2).map(([label, role, tone], k) => ({
      id: `n${k}`, label, role, x: C[SLOTS[k][0]], y: R[SLOTS[k][1]], tone: tone ?? (k === i + 1 ? "accent" : "base"),
    }));
    const edges = steps.slice(0, i + 1).flatMap((s, k) => (s.from === undefined ? [] : [{ from: `n${s.from}`, to: `n${k + 1}` }]));
    const from = steps[i].from;
    return {
      ...text,
      diagram: {
        nodes,
        edges,
        pulses: from === undefined ? [] : [{ from: `n${from}`, to: `n${i + 1}`, kind: "request" as const }],
        highlight: [`n${i + 1}`],
      },
    };
  });
}

export const MED_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-med-over",
  tag: "네 권의 책",
  question: "네 언어면 같은 질문?",
  scenes: grow("세계에 시작?", [
    { box: ["그리스어 원문", "첫 번째 책"], from: 0, label: "원문", title: "한 질문이 책에 적혀 있다", subtitle: "(가정) 도서관", takeaway: "**그리스어 원문**에서 주장을 처음 만난다", narration: "(가정) 도서관의 그리스어 원문에서 ‘세계에 시작?’이라는 질문을 만난다.", mentions: ["그리스어 원문", "세계에 시작?"] },
    { box: ["아랍어 주석", "새 독자"], from: 1, label: "주석", title: "옮기면 읽는 사람이 바뀐다", subtitle: "(가정) 두 번째 책", takeaway: "**아랍어 주석**은 **새 독자**를 만난다", narration: "아랍어 주석에서 질문은 새 독자를 만나고 새 논쟁 상대 앞에 놓인다.", mentions: ["아랍어 주석", "새 독자"] },
    { box: ["두 번역", "히브리어·라틴어"], from: 2, label: "번역", title: "다시 두 언어로 건너간다", subtitle: "(가정) 셋째·넷째 책", takeaway: "**두 번역**은 다른 공동체가 읽는다", narration: "그 주석을 옮긴 히브리어 번역과 라틴어 대학의 번역, 이 두 번역은 서로 다른 독자에게 간다.", mentions: ["두 번역", "히브리어", "라틴어"] },
  ]),
};

export const MED_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "ph-med-box",
  tag: "네 층",
  question: "옮기면 뜻이 남을까?",
  scenes: grow("낱말 하나", [
    { box: ["번역·주석", "낱말·전제"], from: 0, label: "번역", title: "낱말을 고르고 전제를 채운다", subtitle: "번역자와 주석가", takeaway: "**번역·주석**에서 **낱말·전제**가 달라진다", narration: "주장 속 낱말 하나를 번역자가 고르고, 번역·주석 과정에서 낱말·전제가 채워지거나 바뀐다.", mentions: ["번역·주석", "낱말·전제", "낱말 하나"] },
    { box: ["권위 인용", "문헌의 말"], from: 1, label: "권위", title: "권위를 끌어와도 증명은 아니다", subtitle: "인용의 몫", takeaway: "**권위 인용**만으로 결론이 서지는 않는다", narration: "권위 있는 문헌을 끌어오는 권위 인용은 문헌의 말을 보일 뿐이다.", mentions: ["권위 인용", "문헌의 말"] },
    { box: ["증명", "전제→결론"], label: "논증", title: "결론이 따라 나오는지 따로 본다", subtitle: "논증의 몫", takeaway: "**증명**은 **전제→결론**이 서는지 본다", narration: "증명은 결론이 전제에서 따라 나오는지, 곧 전제→결론이 서는지를 따진다.", mentions: ["증명", "전제→결론"] },
  ]),
};

export const MED_CASE_SHORT: ShortExplainerSpec = {
  id: "ph-med-case",
  tag: "네 기록",
  question: "몇 번 옮겨졌을까?",
  scenes: grow("문장 1개", [
    { box: ["아랍어 기록", "번역·주석"], from: 0, label: "1번", title: "첫 이동에서 주석이 붙는다", subtitle: "(가정) 이동 1번", takeaway: "**아랍어 기록**에 **번역·주석**이 붙는다", narration: "(가정) 그리스어 문장 1개가 아랍어 기록이 되며 번역·주석이 붙는다.", mentions: ["아랍어 기록", "번역·주석", "문장 1개"] },
    { box: ["히브리어", "이동 2번째"], from: 1, label: "2번", title: "한 갈래가 히브리어로 간다", subtitle: "(가정) 갈래 하나", takeaway: "**히브리어**는 아랍어에서 갈라진다", narration: "아랍어 기록에서 한 갈래가 히브리어로 간다. 이동 2번째다.", mentions: ["히브리어", "이동 2번째", "아랍어 기록"] },
    { box: ["라틴어", "이동 3번째"], from: 1, label: "3번", title: "다른 갈래는 라틴어로 간다", subtitle: "(가정) 갈래 둘", takeaway: "기록 4개, 이동은 적어도 **3번**이다", narration: "라틴어는 히브리어를 거치지 않고 아랍어 기록에서 갈라진다. 이동 3번째이고 기록은 4개, 이동은 적어도 3번이다.", mentions: ["라틴어", "이동 3번째"] },
  ]),
};

export const MED_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-med-need",
  tag: "이성과 계시",
  question: "두 진영이면 끝일까?",
  scenes: grow("신에 대한 말", [
    { box: ["증명됨", "이성의 몫"], from: 0, label: "증명", title: "이성이 증명하는 주장", subtitle: "갈라 보기 1", takeaway: "**증명됨**이라고 말할 몫이 있다", narration: "신에 대한 말 가운데 ‘이성의 몫’으로 증명되었다고 할 수 있는 주장이 있다.", mentions: ["증명됨", "이성의 몫", "신에 대한 말"] },
    { box: ["가능", "증명은 안 됨"], from: 0, label: "가능", title: "가능하지만 증명되지 않는 주장", subtitle: "갈라 보기 2", takeaway: "**가능**하다고 곧 증명된 것은 아니다", narration: "어떤 주장은 가능하기는 해도 ‘증명은 안 됨’ 쪽에 남는다.", mentions: ["가능", "증명은 안 됨"] },
    { box: ["언어의 한계", "말이 막힘"], from: 0, label: "한계", title: "말이 막히는 자리도 있다", subtitle: "갈라 보기 3", takeaway: "**언어의 한계**를 드러내는 말도 있다", narration: "어떤 말은 신을 두고 인간 언어의 한계, 곧 ‘말이 막힘’을 드러낸다.", mentions: ["언어의 한계", "말이 막힘"] },
  ]),
};

export const MED_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-med-names",
  tag: "세 도구",
  question: "세 도구는 무엇을 볼까?",
  scenes: grow("세계에 시작?", [
    { box: ["번역·주석망", "지식의 이동"], from: 0, label: "주석망", title: "옮겨 가며 새 논쟁이 생긴다", subtitle: "첫째 도구", takeaway: "**번역·주석망**은 **지식의 이동**을 본다", narration: "한 주장이 번역·요약·주석·반박·재번역을 거치는 관계가 번역·주석망이고, 지식의 이동을 다룬다.", mentions: ["번역·주석망", "지식의 이동", "주장"] },
    { box: ["문답", "논쟁의 얼개"], from: 1, label: "문답", title: "찬반을 세우고 답한다", subtitle: "둘째 도구", takeaway: "**문답**은 **논쟁의 얼개**를 드러낸다", narration: "스콜라식 문답은 찬반 논거를 세우고 구분·답변 뒤 반론마다 다시 답하는 방식이라 논쟁의 얼개가 드러난다.", mentions: ["문답", "논쟁의 얼개"] },
    { box: ["부정 신학", "말의 범위"], from: 2, label: "부정", title: "무엇이 아닌지를 말한다", subtitle: "셋째 도구", takeaway: "**부정 신학**은 **말의 범위**를 지킨다", narration: "부정 신학은 신이 무엇이 아닌지를 말해 말의 범위를 지킨다.", mentions: ["부정 신학", "말의 범위"] },
  ]),
};

export const MED_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "ph-med-mech",
  tag: "토론 따라가기",
  question: "시작이 있을까?",
  scenes: grow("세계에 시작", [
    { box: ["첫 원인", "논거"], from: 0, label: "논거", title: "논거를 먼저 세운다", subtitle: "질문 뒤 논거", takeaway: "**첫 원인**이 필요하다는 **논거**", narration: "세계에 시작이 있다는 주장에, 변화에는 첫 원인이 필요하다는 논거를 붙인다.", mentions: ["첫 원인", "논거", "세계에 시작"] },
    { box: ["영원한 운동", "반론", "warn"], from: 1, label: "반론", title: "영원한 운동도 기댈 수 있다", subtitle: "논거 뒤 반론", takeaway: "**영원한 운동**도 원인에 의존할 수 있다", narration: "반론은 영원한 운동도 원인에 의존할 수 있다고 말한다.", mentions: ["영원한 운동", "반론"] },
    { box: ["경계 기록", "허용 범위"], from: 2, label: "경계", title: "어디까지 말할지 표시한다", subtitle: "답변과 경계", takeaway: "**경계 기록**에 **허용 범위**를 적는다", narration: "철학적 증명과 경전 해석의 허용 범위를 경계 기록에 적고, 증명 불가능하다고 남긴 부분도 둔다.", mentions: ["경계 기록", "허용 범위"] },
  ]),
};

export const MED_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-med-src",
  tag: "학술 개관",
  question: "어느 길로 옮겼을까?",
  scenes: grow("‘암흑기’라는 말", [
    { box: ["네 큰 갈래", "개관의 분류"], from: 0, label: "갈래", title: "네 언어 갈래를 함께 본다", subtitle: "Stanford 철학백과", takeaway: "**네 큰 갈래**를 함께 읽는다", narration: "‘암흑기’라는 말을 개관의 분류인 네 큰 갈래에 대조한다.", mentions: ["네 큰 갈래", "개관의 분류"] },
    { box: ["되돌아간 번역", "라틴어에서도"], from: 1, label: "되돌이", title: "라틴어에서도 되돌아간다", subtitle: "양방향 번역", takeaway: "**되돌아간 번역**도 있다", narration: "라틴어에서도 그리스어와 히브리어로 되돌아간 번역 사례를 보여 준다.", mentions: ["되돌아간 번역", "라틴어에서도"] },
    { box: ["시대 이름", "지역마다 다름", "warn"], from: 2, label: "한계", title: "‘중세’는 지역마다 다르다", subtitle: "이름의 한계", takeaway: "**시대 이름** 하나를 모두에 쓰지 않는다", narration: "‘중세’라는 시대 이름은 라틴 유럽의 후대 구분에서 나왔으니 ‘지역마다 다름’을 따로 본다.", mentions: ["시대 이름", "지역마다 다름"] },
  ]),
};

export const MED_COMPARE_SHORT: ShortExplainerSpec = {
  id: "ph-med-cmp",
  tag: "마이모니데스",
  question: "답이 한 줄일까?",
  scenes: grow("율법과 철학", [
    { box: ["안내서", "새 논증"], from: 0, label: "저작", title: "긴장을 다루며 새로 논증한다", subtitle: "『안내서』", takeaway: "**안내서**는 **새 논증**을 편다", narration: "율법과 철학의 긴장을 『당혹한 이들을 위한 안내서』가 다루며 새 논증을 편다.", mentions: ["안내서", "새 논증", "율법과 철학"] },
    { box: ["근거 부족", "일부 주장", "warn"], from: 1, label: "한계", title: "철학도 모자란 데가 있다", subtitle: "지식의 한계", takeaway: "**일부 주장**의 **근거 부족**을 짚었다", narration: "천문학과 형이상학의 일부 주장에는 근거가 부족하다고 지적했다.", mentions: ["근거 부족", "일부 주장"] },
    { box: ["해석이 갈린다", "문자와 비의"], from: 2, label: "독자", title: "번역문을 어떻게 읽을까?", subtitle: "히브리어·라틴어", takeaway: "**문자** 그대로 읽을지 숨은 뜻을 찾을지에 따라 해석이 갈린다", narration: "중세의 독자들은 번역된 글에서 문자와 비의, 곧 겉으로 드러난 말과 그 안에 숨은 뜻을 어디까지 구별할지 다르게 봤다. 철학을 어디까지 받아들일지를 두고도 의견이 갈렸다.", mentions: ["해석이 갈린다", "문자와 비의"] },
  ]),
};

export const MED_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-med-lim",
  tag: "남은 것과 빠진 것",
  question: "누가 남았을까?",
  scenes: grow("남은 문헌", [
    { box: ["남성 엘리트", "대학·종교"], from: 0, label: "남음", title: "많이 남은 목소리가 있다", subtitle: "보존의 차이", takeaway: "**남성 엘리트** 문헌이 많이 남았다", narration: "남은 문헌은 대학·종교 기관의 남성 엘리트 것이 많다.", mentions: ["남성 엘리트", "대학·종교", "남은 문헌"] },
    { box: ["덜 남은 지식", "구전·여성", "muted"], from: 1, label: "빠짐", title: "같은 비율로 남지 않았다", subtitle: "빠진 목소리", takeaway: "**덜 남은 지식**도 함께 떠올린다", narration: "구전·여성의 저술과 소수 공동체의 생활 철학은 덜 남아 있는 지식이다.", mentions: ["덜 남은 지식", "구전·여성"] },
    { box: ["권력과 충돌", "박해·추방", "warn"], from: 2, label: "조건", title: "번역이 화해를 뜻하지 않는다", subtitle: "이동의 조건", takeaway: "**권력과 충돌**은 그대로 있었다", narration: "박해·추방·개종 강요와 문헌 소실도 이동의 조건이었고, 번역이 권력과 충돌을 지우지 않는다.", mentions: ["권력과 충돌", "박해·추방"] },
  ]),
};
