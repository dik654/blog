import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 주인공은 "주장 한 줄"(C0·R0)이고 장면마다 칸을 하나씩 더해 그 주장을 따진다.
 * 100헥타르 장부는 본문의 설명용 가정이다. 칸에 적은 주장은 검토 대상이지 결론이 아니다.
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
  id: "ph-iland-ov",
  tag: "출발 물음",
  question: "정말 빈 땅일까?",
  scenes: steps("그 땅은 비었다", [["국가 계획서", "미이용 100ha", "store"], ["계절 지도", "60·20·20"], ["두 논쟁", "서로 다름"]], [
    { label: "계획서", title: "계획서는 빈 땅이라 적었다", subtitle: "(가정) 100헥타르",
      takeaway: "**국가 계획서**에는 미이용 100ha",
      narration: "(가정) 개발을 하려는 국가 계획서는 이 땅 100헥타르를 미이용지로 표시한다.", mentions: ["국가 계획서", "100ha"] },
    { label: "계절", title: "다른 지도에는 이용이 있다", subtitle: "(가정) 공동체의 기록",
      takeaway: "**계절 지도**에는 60·20·20",
      narration: "계절 지도에는 순환 경작·채집지 60, 물길과 의례 장소 20, 회복 구역 20이 적혀 있다.", mentions: ["계절 지도"] },
    { label: "두 논쟁", title: "하나의 전통으로 묶지 않는다", subtitle: "원주민 사상과 해방 철학",
      takeaway: "**두 논쟁**은 서로 다른 전통이다",
      narration: "원주민 철학과 라틴아메리카 해방 철학은 서로 다르지만, 지워진 것을 묻는 두 논쟁을 여기서 이어 본다.", mentions: ["두 논쟁"] },
  ]),
};

export const LAYERS_SPEC: ShortExplainerSpec = {
  id: "ph-iland-layer",
  tag: "네 층",
  question: "면적이 다 말할까?",
  scenes: steps("선이 전부다", [["지도·관계", "이용과 책임"], ["권한", "누가 심사?"], ["지식", "어떤 증거?"]], [
    { label: "지도", title: "무엇을 셌는지에 달렸다", subtitle: "지도와 관계",
      takeaway: "**지도·관계**가 빈칸의 뜻을 바꾼다",
      narration: "지도·관계의 층에서는 어떤 활동을 이용으로 셌는지, 땅·물·조상에 대한 책임이 있는지 묻는다.", mentions: ["지도·관계"] },
    { label: "권한", title: "이름 붙이는 사람이 있다", subtitle: "허가와 이의",
      takeaway: "**권한**은 누가 심사하는지 정한다",
      narration: "권한의 층은 누가 이름을 붙이고 허가하며 이의를 심사하는지 묻는다.", mentions: ["권한"] },
    { label: "지식", title: "번역되지 않은 앎", subtitle: "대장과 구전",
      takeaway: "**지식**은 증거 형식을 따진다",
      narration: "지식의 층은 토지대장, 구전 역사, 계절 관찰, 공동체 법 가운데 무엇이 증거로 인정되는지 묻는다.", mentions: ["지식"] },
  ]),
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-iland-time",
  tag: "긴 충돌",
  question: "지움은 언제까지였나?",
  scenes: steps("옛일일 뿐이다", [["정복", "발견·무주지"], ["독립 뒤", "제도가 지속"], ["1960~70년대", "해방 철학"]], [
    { label: "정복", title: "법의 말이 땅을 바꿨다", subtitle: "발견과 무주지",
      takeaway: "**정복**의 말이 땅을 비게 했다",
      narration: "정복 때는 발견·무주지 같은 말로 사람이 살던 땅을 차지할 수 있는 공간으로 바꿨다.", mentions: ["정복"] },
    { label: "독립 뒤", title: "나라가 바뀌어도 남았다", subtitle: "대장·언어·개발",
      takeaway: "**독립 뒤**에도 밀어낸 경우가 많았다",
      narration: "독립 뒤에도 토지대장, 언어, 교육, 자원 개발 제도가 원주민의 법과 관계를 주변으로 민 경우가 많았다.", mentions: ["독립 뒤"] },
    { label: "해방", title: "누가 보편을 말했나", subtitle: "부흥과 자결도 함께",
      takeaway: "**1960~70년대** 해방 철학이 물었다",
      narration: "1960~70년대 해방 철학은 보편을 말해 온 주체를 비판했고, 원주민 부흥 사상은 언어·법·땅의 관계를 다시 세우려 한다.", mentions: ["1960~70년대"] },
  ]),
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-iland-need",
  tag: "칭찬의 함정",
  question: "칭찬이면 존중일까?",
  scenes: steps("자연과 산다", [["서로 다름", "지역·세대 등"], ["정의하는 이", "누구 자료?"], ["지식 채취", "권리는 빠짐", "warn"]], [
    { label: "차이", title: "한 덩어리가 아니다", subtitle: "공동체 안팎",
      takeaway: "**서로 다름**을 먼저 본다",
      narration: "공동체끼리도 서로 다름이 있고, 안에도 성별·세대·계급의 갈등이 있다.", mentions: ["서로 다름"] },
    { label: "정의", title: "공통점은 누가 말했나", subtitle: "출처를 밝힌다",
      takeaway: "**정의하는 이**와 자료를 밝힌다",
      narration: "땅과의 관계를 공통점이라 할 때도 정의하는 이와 사용한 공동체 자료를 밝혀야 한다.", mentions: ["정의하는 이"] },
    { label: "채취", title: "지식만 가져갈 수 있다", subtitle: "생태 정보와 권리",
      takeaway: "**지식 채취**는 권리를 빠뜨릴 수 있다",
      narration: "생태 정보만 가져가는 지식 채취는 토지 권리와 자기 결정을 인정하지 않을 수 있다.", mentions: ["지식 채취"] },
  ]),
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-iland-name",
  tag: "세 이름",
  question: "무엇이라 부를까?",
  scenes: steps("지도는 중립", [["땅의 규범", "관계와 실천"], ["식민적 지움", "없게 만듦", "warn"], ["해방 철학", "여러 흐름"]], [
    { label: "규범", title: "관계에서 기준을 기른다", subtitle: "땅에 근거한 규범",
      takeaway: "**땅의 규범**은 생활의 기준이다",
      narration: "땅의 규범, 곧 땅에 근거한 규범은 조상·물·생명과의 관계와 실천에서 옳은 행동의 기준을 기른다.", mentions: ["땅의 규범"] },
    { label: "지움", title: "있던 것을 없게 만든다", subtitle: "지도·법·교육",
      takeaway: "**식민적 지움**은 만드는 과정이다",
      narration: "식민적 지움은 지도·법·교육이 원래 있던 사람과 권리를 없거나 과거인 것으로 만드는 과정이다.", mentions: ["식민적 지움"] },
    { label: "해방", title: "요구에서 철학이 시작한다", subtitle: "현실의 책임",
      takeaway: "**해방 철학**은 한 갈래가 아니다",
      narration: "해방 철학은 지배와 의존의 바깥에 놓인 사람의 요구에서 시작하는 여러 흐름이다.", mentions: ["해방 철학"] },
  ]),
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "ph-iland-proc",
  tag: "결정 절차",
  question: "어떻게 결정할까?",
  scenes: steps("회의면 동의다", [["겹친 지도", "시기를 확인"], ["동의·거부권", "귀속도 공개"], ["공사 뒤", "다시 측정"]], [
    { label: "겹치기", title: "언제 쓰는지부터 본다", subtitle: "(가정) 60·20·20",
      takeaway: "**겹친 지도**에서 시기를 확인한다",
      narration: "겹친 지도에서 물길·묘지·채집 경로의 시기를 확인하고, 통역과 자료는 공동체가 통제한다.", mentions: ["겹친 지도"] },
    { label: "동의", title: "반대와 거부의 길을 연다", subtitle: "대안과 이익·피해",
      takeaway: "**동의·거부권** 절차를 공개한다",
      narration: "개발 대안과 동의·거부권 절차, 이익과 피해의 귀속을 공개하고 반대 의견도 기록한다.", mentions: ["동의·거부권"] },
    { label: "사후", title: "합의 뒤에도 잰다", subtitle: "물과 생계",
      takeaway: "**공사 뒤**의 변화까지 책임진다",
      narration: "합의가 있어도 공사 뒤 물과 생계의 변화를 공동체 기준으로 다시 잰다.", mentions: ["공사 뒤"] },
  ]),
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-iland-src",
  tag: "원문 개관",
  question: "정복은 끝났을까?",
  scenes: steps("과거의 사건", [["계속 구조", "토지를 전유"], ["부흥 사상", "언어·법·땅"], ["개관의 범위", "단일 철학 X", "muted"]], [
    { label: "구조", title: "한 번의 사건으로 볼까", subtitle: "Stanford 철학백과",
      takeaway: "**계속 구조**라는 분석이 소개된다",
      narration: "개관은 정착 식민주의를 계속 구조, 곧 토지와 삶을 거듭 전유하는 구조로 보는 분석을 소개한다.", mentions: ["계속 구조"] },
    { label: "부흥", title: "인정의 틀 밖에서도", subtitle: "원주민 부흥",
      takeaway: "**부흥 사상**은 관계를 되살린다",
      narration: "부흥 사상은 국가의 인정 틀에만 머물지 않고 언어·법·통치와 땅의 관계를 되살리려 한다.", mentions: ["부흥 사상"] },
    { label: "범위", title: "개관이 말하지 않는 것", subtitle: "당사자 확인",
      takeaway: "**개관의 범위**를 넘지 않는다",
      narration: "개관의 범위는 모든 원주민의 단일 철학까지 가지 않으며, 실제 주장은 당사자 절차에서 확인해야 한다.", mentions: ["개관의 범위"] },
  ]),
};

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "ph-iland-univ",
  tag: "보편의 자리",
  question: "누가 보편을 말했나?",
  scenes: steps("보편은 하나다", [["비판 대상", "식민·성차별"], ["남반구 대화", "여러 세계"], ["내부 이견", "주체·목표", "warn"]], [
    { label: "비판", title: "무엇을 비판했나", subtitle: "1960년대 말부터",
      takeaway: "**비판 대상**은 한 가지가 아니었다",
      narration: "해방 철학의 비판 대상은 식민주의, 제국주의, 의존, 인종주의, 성차별이었다.", mentions: ["비판 대상"] },
    { label: "대화", title: "유럽만 상대하지 않는다", subtitle: "읽고 비판하기",
      takeaway: "**남반구 대화**도 말한다",
      narration: "유럽 철학을 읽고 비판하는 한편 남반구 대화와 여러 세계를 말하기도 한다.", mentions: ["남반구 대화"] },
    { label: "이견", title: "주변도 하나가 아니다", subtitle: "젠더·인종 등",
      takeaway: "**내부 이견**을 지워서는 안 된다",
      narration: "주체와 목표, 대중 개념, 젠더·인종·성적 다양성을 두고 내부 이견이 크다.", mentions: ["내부 이견"] },
  ]),
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-iland-limit",
  tag: "경계",
  question: "한 이름이면 하나일까?",
  scenes: steps("한 지역 한 사상", [["자기 이름", "국경보다 오램"], ["대신 말하기", "할 수 없다", "warn"], ["각자 근거", "권리·선택"]], [
    { label: "이름", title: "지역 이름도 역사의 산물", subtitle: "식민 언어와 국가",
      takeaway: "**자기 이름**과 영토가 먼저 있었다",
      narration: "라틴아메리카는 식민의 역사에서 나온 이름이고, 공동체의 자기 이름과 영토는 국경보다 오래됐다.", mentions: ["자기 이름"] },
    { label: "대리", title: "함께 연구해도 따진다", subtitle: "동의·번역·자료",
      takeaway: "**대신 말하기**는 할 수 없다",
      narration: "해방 철학이 원주민 사상을 대신해 말하기는 할 수 없고, 공동 연구도 동의·번역·자료 통제를 따져야 한다.", mentions: ["대신 말하기"] },
    { label: "근거", title: "숫자가 주장을 대신 못 한다", subtitle: "100헥타르 장부",
      takeaway: "**각자 근거**로 확인한다",
      narration: "법적 권리, 생태 관계, 구전 역사, 구성원의 선택은 각자 근거로 확인한다.", mentions: ["각자 근거"] },
  ]),
};
