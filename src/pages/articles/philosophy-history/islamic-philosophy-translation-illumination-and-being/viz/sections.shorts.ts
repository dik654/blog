import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸은 주장 한 줄(그 절에서 따질 주장이며 결론이 아니다), 아래로 한 칸씩 더한다.
 * 9세기 번역 문헌 한 권은 글의 가정 사례다. picture 절은 TwoBranchesViz가 머리 그림이다.
 */
type Item = readonly [label: string, role: string];

function chain(items: readonly Item[], step: number): ShortDiagram {
  const nodes = items.slice(0, step + 1).map(([label, role], i): ShortNode => ({ id: `n${i}`, label, role, x: C[0], y: R[i], w: 284, tone: i === step ? "accent" : "base" }));
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    pulses: [{ from: nodes[step - 1].id, to: nodes[step].id, kind: "request" }],
    highlight: [nodes[step].id],
  };
}

const OVERVIEW: readonly Item[] = [["주장 한 줄", "책을 옮기면 끝"], ["번역자", "낱말을 고른다"], ["주석가", "논증을 고친다"], ["철학자", "새 문제를 만든다"]];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-is-over",
  tag: "한 권의 책",
  question: "번역하면 끝일까?",
  scenes: [
    { label: "번역", title: "먼저 낱말이 골라진다", subtitle: "(가정) 9세기 문헌 한 권", diagram: chain(OVERVIEW, 1), takeaway: "**번역자**의 낱말 선택부터가 판단이다", narration: "주장 한 줄은 책을 옮기면 끝이라는 것이다. 9세기 무렵 문헌 한 권을 아랍어로 옮긴다고 가정하면 번역자부터 낱말을 골라야 한다.", mentions: ["주장 한 줄", "번역자"] },
    { label: "주석", title: "논증이 고쳐진다", subtitle: "옮긴 뒤의 작업", diagram: chain(OVERVIEW, 2), takeaway: "**주석가**의 손에서 논증이 달라진다", narration: "옮긴 글은 거기서 멈추지 않고 주석가가 논증을 고친다.", mentions: ["주석가", "논증"] },
    { label: "새 문제", title: "다른 학문과 만난다", subtitle: "계시·법학·신학·의학", diagram: chain(OVERVIEW, 3), takeaway: "**철학자**는 같은 책에서 새 문제를 만든다", narration: "철학자는 계시, 법학, 신학, 의학과 만나는 자리에서 새 문제를 만든다.", mentions: ["철학자", "새 문제"] },
  ],
};

const BLACK_BOX: readonly Item[] = [["주장 한 줄", "읽는 법은 하나"], ["번역과 논증", "언어에 맞춰 명제로"], ["신학과 법학", "계시·규범의 근거"], ["조명과 신비", "직관·영적 실천"]];

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "ph-is-box",
  tag: "네 작업",
  question: "무엇을 지식으로 볼까?",
  scenes: [
    { label: "논증", title: "옮기고 명제로 세운다", subtitle: "번역·논증", diagram: chain(BLACK_BOX, 1), takeaway: "**번역과 논증**은 개념을 명제로 세운다", narration: "주장 한 줄은 문헌을 읽는 법이 하나라는 것이다. 번역과 논증은 개념을 새 언어에 맞추고 증명할 수 있는 명제로 세운다.", mentions: ["주장 한 줄", "번역과 논증", "명제"] },
    { label: "근거", title: "다른 근거를 묻는다", subtitle: "계시와 규범", diagram: chain(BLACK_BOX, 2), takeaway: "**신학과 법학**은 다른 근거를 따진다", narration: "같은 문헌 앞에서 신학과 법학은 계시와 규범의 근거를 묻는다.", mentions: ["신학과 법학", "계시", "규범"] },
    { label: "직관", title: "논리만으로 충분한가", subtitle: "훈련된 직관", diagram: chain(BLACK_BOX, 3), takeaway: "**조명과 신비** 전통은 직관도 지식에 넣는다", narration: "조명과 신비 전통은 논리만으로 충분한지 물으며 훈련된 직관과 영적 실천을 지식 안에 둔다.", mentions: ["조명과 신비", "직관", "영적 실천"] },
  ],
};

const CASE: readonly Item[] = [["8~10세기", "번역 운동, 절정 9세기"], ["11세기", "이븐 시나: 존재·본질"], ["12세기", "수흐라와르디: 조명"], ["17세기", "물라 사드라: 존재"]];

export const CASE_SPEC: ShortExplainerSpec = {
  id: "ph-is-case",
  tag: "네 정거장",
  question: "새 사상은 옛것을 지울까?",
  scenes: [
    { label: "11세기", title: "번역 다음에 체계", subtitle: "설명용 시간표", diagram: chain(CASE, 1), takeaway: "**8~10세기** 번역 뒤에 **11세기** 체계가 선다", narration: "시간표의 첫 칸은 8~10세기 번역 운동이고 다음 칸은 11세기 이븐 시나의 존재와 본질 체계다.", mentions: ["8~10세기", "11세기", "이븐 시나"] },
    { label: "12세기", title: "빛의 철학이 더해진다", subtitle: "조명철학", diagram: chain(CASE, 2), takeaway: "**12세기**에는 **수흐라와르디**의 조명철학이 온다", narration: "12세기에는 수흐라와르디의 조명철학이 더해진다.", mentions: ["12세기", "수흐라와르디"] },
    { label: "17세기", title: "존재를 중심에 둔 종합", subtitle: "교체가 아니라 겹침", diagram: chain(CASE, 3), takeaway: "**17세기** 종합도 앞 칸을 지우지 않는다", narration: "17세기 물라 사드라는 존재를 중심에 둔 종합을 내놓는다. 그렇다고 앞 사상이 완전히 교체된 것은 아니다.", mentions: ["17세기", "물라 사드라"] },
  ],
};

const NEED: readonly Item[] = [["주장 한 줄", "알가잘리 뒤 철학 끝"], ["알가잘리", "세 주장 비판"], ["논리는 사용", "철학적 논증도"], ["이어진 전통", "주석·조명·신비"]];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-is-need",
  tag: "비판과 소멸",
  question: "비판받으면 사라질까?",
  scenes: [
    { label: "비판", title: "무엇을 겨냥했나", subtitle: "『철학자들의 모순』", diagram: chain(NEED, 1), takeaway: "**알가잘리**는 **세 주장**을 특히 비판했다", narration: "주장 한 줄은 알가잘리 뒤에 철학이 끝났다는 것이다. 알가잘리가 특히 강하게 비판한 것은 세 주장이었다.", mentions: ["주장 한 줄", "알가잘리", "세 주장"] },
    { label: "도구", title: "비판자도 논증을 쓴다", subtitle: "논리와 논증", diagram: chain(NEED, 2), takeaway: "**논리는 사용**했으니 논증을 버린 것은 아니다", narration: "비판자인 알가잘리도 논리는 사용했고 철학적 논증도 폭넓게 썼다.", mentions: ["논리는 사용", "철학적 논증"] },
    { label: "지속", title: "반론 뒤에도", subtitle: "여러 지역", diagram: chain(NEED, 3), takeaway: "**이어진 전통**이 끝났다는 말과 어긋난다", narration: "이븐 루시드의 반론 뒤에도 주석, 조명철학, 신비 형이상학의 전통은 이어졌다.", mentions: ["이어진 전통", "주석", "조명", "신비"] },
  ],
};

const NAMES: readonly Item[] = [["주장 한 줄", "세 말은 같은 층"], ["번역·주석 사슬", "전달 경로"], ["조명적 앎", "인식 방법"], ["존재의 우위", "존재론"]];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-is-names",
  tag: "세 이름",
  question: "세 말은 같은 층일까?",
  scenes: [
    { label: "경로", title: "문헌이 움직이는 길", subtitle: "첫째 이름", diagram: chain(NAMES, 1), takeaway: "**번역·주석 사슬**은 전달 경로의 이름이다", narration: "주장 한 줄은 세 말이 같은 층이라는 것이다. 번역·주석 사슬은 문헌의 전달 경로를 가리킨다.", mentions: ["주장 한 줄", "번역·주석 사슬", "전달 경로"] },
    { label: "방법", title: "어떻게 아는가", subtitle: "수흐라와르디 계열", diagram: chain(NAMES, 2), takeaway: "**조명적 앎**은 인식 방법을 가리킨다", narration: "조명적 앎은 논증과 함께 직접적 현전이나 훈련된 직관을 중시하는 인식 방법이다.", mentions: ["조명적 앎", "인식 방법"] },
    { label: "존재", title: "무엇이 실재하는가", subtitle: "물라 사드라", diagram: chain(NAMES, 3), takeaway: "**존재의 우위**는 존재론의 주장이다", narration: "존재의 우위는 본질보다 존재의 실재성을 앞세우는 존재론이다.", mentions: ["존재의 우위", "존재론"] },
  ],
};

const MECHANISM: readonly Item[] = [["주장 한 줄", "‘존재’ 뜻은 그대로"], ["아랍어 어휘", "존재·본질·원인"], ["이븐 시나", "가능·필연적 존재"], ["후대의 재구성", "빛·존재의 우위"]];

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "ph-is-mech",
  tag: "존재의 이동",
  question: "뜻이 그대로 복사될까?",
  scenes: [
    { label: "번역", title: "어휘가 정리된다", subtitle: "아리스토텔레스·신플라톤", diagram: chain(MECHANISM, 1), takeaway: "**아랍어 어휘**로 존재와 원인이 정리된다", narration: "주장 한 줄은 존재라는 말의 뜻이 그대로라는 것이다. 문헌이 옮겨지며 아랍어 어휘가 정리된다.", mentions: ["주장 한 줄", "아랍어 어휘"] },
    { label: "체계", title: "전제를 두고 다툰다", subtitle: "11세기", diagram: chain(MECHANISM, 2), takeaway: "**이븐 시나**의 체계는 논쟁의 대상이 된다", narration: "이븐 시나는 가능·필연적 존재를 체계화하고 신학자와 후대 철학자는 그 전제를 다툰다.", mentions: ["이븐 시나", "가능·필연적 존재"] },
    { label: "재구성", title: "빛과 존재의 우위", subtitle: "12세기·17세기", diagram: chain(MECHANISM, 3), takeaway: "**후대의 재구성**도 앞 논쟁을 없애지 않는다", narration: "수흐라와르디는 빛을, 물라 사드라는 존재의 우위를 중심으로 후대의 재구성을 했지만 앞선 논쟁은 남았다.", mentions: ["후대의 재구성", "빛", "존재의 우위"] },
  ],
};

const SOURCE: readonly Item[] = [["주장 한 줄", "가치는 유럽 도움"], ["번역된 이론", "본질·존재·능동지성"], ["라틴 서방", "여러 분야에 영향"], ["내부의 질문", "아랍어·페르시아어"]];

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-is-src",
  tag: "라틴 서방",
  question: "도움만으로 매길까?",
  scenes: [
    { label: "번역", title: "이론이 건너간다", subtitle: "SEP 2025년 개정", diagram: chain(SOURCE, 1), takeaway: "**번역된 이론**이 서방으로 건너갔다", narration: "주장 한 줄은 이슬람 철학의 가치가 유럽에 준 도움이라는 것이다. 본질과 존재, 능동지성 같은 번역된 이론이 건너갔다.", mentions: ["주장 한 줄", "번역된 이론", "능동지성"] },
    { label: "영향", title: "여러 분야가 바뀐다", subtitle: "자연철학에서 윤리까지", diagram: chain(SOURCE, 2), takeaway: "**라틴 서방**의 여러 분야가 영향을 받았다", narration: "라틴 서방에서는 자연철학, 심리학, 형이상학, 논리, 윤리의 여러 분야에 영향이 미쳤다.", mentions: ["라틴 서방", "여러 분야"] },
    { label: "내부", title: "넘겨준 것만이 아니다", subtitle: "독립된 연구 대상", diagram: chain(SOURCE, 3), takeaway: "**내부의 질문**은 따로 연구할 대상이다", narration: "그렇지만 아랍어·페르시아어 안에서 오간 내부의 질문은 그 자체로 연구 대상이다.", mentions: ["내부의 질문", "아랍어·페르시아어"] },
  ],
};

const COMPARISON: readonly Item[] = [["주장 한 줄", "직관이면 논증 끝"], ["수흐라와르디", "조명·빛의 언어"], ["이스파한·사드라", "철학·직관·수행"], ["따로 읽기", "무엇을 증거로 봤나"]];

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "ph-is-comp",
  tag: "논증과 직관",
  question: "직관은 논증을 버릴까?",
  scenes: [
    { label: "빛", title: "체계를 다시 짠다", subtitle: "SEP 신비철학 개관", diagram: chain(COMPARISON, 1), takeaway: "**수흐라와르디**는 빛의 언어로 다시 짰다", narration: "주장 한 줄은 직관을 강조하면 논증이 끝난다는 것이다. 수흐라와르디는 이븐 시나 철학을 조명과 빛의 언어로 재구성했다.", mentions: ["주장 한 줄", "수흐라와르디", "빛의 언어"] },
    { label: "종합", title: "셋을 함께 둔다", subtitle: "16~17세기", diagram: chain(COMPARISON, 2), takeaway: "**이스파한·사드라**는 셋을 종합했다", narration: "이스파한·사드라의 흐름은 철학·직관·수행을 종합했다.", mentions: ["이스파한·사드라", "수행"] },
    { label: "읽기", title: "저자마다 확인한다", subtitle: "훈련과 텍스트", diagram: chain(COMPARISON, 3), takeaway: "**따로 읽기**로 증거의 기준을 확인한다", narration: "저자마다 무엇을 증거로 봤는지 따로 읽어야 한다.", mentions: ["따로 읽기", "증거"] },
  ],
};

const LIMITS: readonly Item[] = [["주장 한 줄", "한 종교·한 언어"], ["여러 참여자", "무슬림·기독교·유대교"], ["여러 언어", "아랍·페르시아·라틴"], ["남은 범위", "오스만·무굴 등"]];

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-is-lim",
  tag: "범위",
  question: "한 덩어리 전통일까?",
  scenes: [
    { label: "사람", title: "누가 참여했나", subtitle: "아랍어 지식권", diagram: chain(LIMITS, 1), takeaway: "**여러 참여자**가 한 지식권에 있었다", narration: "주장 한 줄은 한 종교와 한 언어의 전통이라는 것이다. 무슬림뿐 아니라 기독교·유대교의 여러 참여자가 있었다.", mentions: ["주장 한 줄", "여러 참여자", "무슬림"] },
    { label: "언어", title: "무엇으로 썼나", subtitle: "경계도 시대마다", diagram: chain(LIMITS, 2), takeaway: "**여러 언어**가 쓰였다", narration: "아랍어, 페르시아어, 라틴어 같은 여러 언어가 쓰였다.", mentions: ["여러 언어", "라틴"] },
    { label: "빈칸", title: "이 글 밖의 것", subtitle: "8~17세기의 입구", diagram: chain(LIMITS, 3), takeaway: "**남은 범위**는 별도 글의 몫이다", narration: "오스만·무굴을 비롯해 아프리카와 동남아시아의 철학은 여기서 다루지 못한다.", mentions: ["남은 범위", "오스만·무굴"] },
  ],
};
