import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. overview·case·source 절은 기존 그림이 절 첫 그림을 맡는다. */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

function draw(boxes: readonly Box[], edges: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" }));
  return { nodes, edges: edges.map(([from, to]) => ({ from, to })), highlight };
}

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-de-box",
  tag: "네 칸",
  question: "인구 숫자에 무엇이 섞였나?",
  scenes: [
    {
      label: "자연증가",
      title: "출생에서 사망을 뺀다",
      subtitle: "첫째 칸과 둘째 칸",
      diagram: draw([["birth", "출생", "더함", 0, 0, "accent"], ["death", "사망", "뺌", 1, 1]], [], ["birth", "death"]),
      takeaway: "**출생**에서 **사망**을 뺀 값이 자연증가다",
      narration: "인구 변화의 첫 부분은 출생에서 사망을 뺀 자연증가다.",
      mentions: ["출생", "사망"],
    },
    {
      label: "이주",
      title: "순이주를 더해야 인구 변화다",
      subtitle: "셋째 칸",
      diagram: draw([["birth", "출생", "더함", 0, 0], ["death", "사망", "뺌", 1, 0], ["mig", "순이주", "더함", 0, 1, "accent"], ["age", "나이 비중", "학교·연금", 1, 1]], [["birth", "mig"]], ["mig", "age"]),
      takeaway: "총인구가 같아도 **나이 비중**에 따라 필요가 다르다",
      narration: "자연증가에 순이주를 더한다. 총인구가 같아도 나이 비중이 다르면 학교·연금과 돌봄, 노동 공급이 달라진다.",
      mentions: ["순이주", "나이 비중", "학교·연금"],
    },
    {
      label: "집 안",
      title: "임금 밖의 시간이 있다",
      subtitle: "넷째 칸",
      diagram: draw([["birth", "출생", "더함", 0, 0], ["death", "사망", "뺌", 1, 0], ["mig", "순이주", "더함", 0, 1], ["age", "나이 비중", "학교·연금", 1, 1], ["home", "무급 노동", "식사·돌봄", 0, 2, "store"], ["share", "배분", "누가 맡나", 1, 2, "warn"]], [["birth", "mig"], ["home", "share"]], ["home", "share"]),
      takeaway: "**무급 노동**의 **배분**이 유급 노동과 출산 선택을 바꾼다",
      narration: "가구의 식사·돌봄·청소 같은 무급 노동이 누구에게 배분되는지에 따라 시장 노동과 출산·학업 선택이 바뀐다.",
      mentions: ["무급 노동", "배분", "식사·돌봄"],
    },
  ],
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-de-pic",
  tag: "긴 흐름",
  question: "출산은 왜 뒤따라 줄까?",
  scenes: [
    {
      label: "전근대",
      title: "사망이 많고 출생도 많다",
      subtitle: "감염병과 기근",
      diagram: draw([["old", "높은 사망", "감염병·기근", 0, 0, "warn"], ["many", "많은 출생", "노동·노후", 1, 1]], [["old", "many"]], ["old", "many"]),
      takeaway: "**많은 출생**은 노동과 노후 안전을 위한 선택이기도 했다",
      narration: "감염병·기근과 영아 사망이 많던 때에는 노동과 노후를 위해 많은 출생을 택하기도 했다.",
      mentions: ["많은 출생", "감염병·기근"],
    },
    {
      label: "사망",
      title: "사망이 먼저 내려간다",
      subtitle: "보건의 변화",
      diagram: draw([["old", "높은 사망", "감염병·기근", 0, 0], ["many", "많은 출생", "노동·노후", 1, 0], ["health", "보건·영양", "백신·상하수", 0, 1, "accent"], ["young", "어린 세대", "빠르게 증가", 1, 1]], [["old", "many"], ["old", "health"], ["health", "young"]], ["health", "young"]),
      takeaway: "**보건·영양**이 좋아지면 **어린 세대**가 늘 수 있다",
      narration: "상하수도·영양·백신·기초 보건이 사망을 먼저 낮추면 어린 세대가 빠르게 늘 수 있다.",
      mentions: ["보건·영양", "어린 세대"],
    },
    {
      label: "출산",
      title: "조건이 바뀌면 출산도 준다",
      subtitle: "뒤이은 변화",
      diagram: draw([["old", "높은 사망", "감염병·기근", 0, 0], ["many", "많은 출생", "노동·노후", 1, 0], ["health", "보건·영양", "백신·상하수", 0, 1], ["young", "어린 세대", "빠르게 증가", 1, 1], ["less", "출산 감소", "교육·주거비", 0, 2, "accent"], ["aged", "고령화", "돌봄·연금", 1, 2, "warn"]], [["old", "many"], ["old", "health"], ["health", "young"], ["health", "less"], ["less", "aged"]], ["less", "aged"]),
      takeaway: "낮은 출생이 오래 가면 **고령화**의 무게가 커진다",
      narration: "여성 교육, 주거비, 피임 접근 등이 바뀌면 출산 감소가 올 수 있고, 오래 이어지면 고령화로 돌봄·연금이 무거워진다.",
      mentions: ["출산 감소", "고령화", "돌봄·연금"],
    },
  ],
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-de-need",
  tag: "집 안 배분",
  question: "소득 100은 누구 몫일까?",
  scenes: [
    {
      label: "한 덩이",
      title: "가구를 한 명처럼 본 가정",
      subtitle: "소득 100 (가정)",
      diagram: draw([["inc", "가구 소득", "100", 0, 0, "store"], ["same", "똑같이 쓴다", "보장 없음", 1, 1, "warn"]], [["inc", "same"]], ["inc", "same"]),
      takeaway: "**가구 소득** 100이 모두에게 똑같이 쓰인다는 **보장 없음**",
      narration: "(가정) 가구 소득 100이 있어도 모든 구성원에게 똑같이 쓰인다고 볼 수 없다.",
      mentions: ["가구 소득", "보장 없음"],
    },
    {
      label: "통제",
      title: "누가 벌고 갖고 쓰는가",
      subtitle: "배분을 가르는 것",
      diagram: draw([["inc", "가구 소득", "100", 0, 0], ["same", "똑같이 쓴다", "보장 없음", 1, 0], ["who", "통제권", "돈·재산·시간", 0, 1, "accent"], ["use", "배분", "영양·교육", 1, 1]], [["inc", "same"], ["inc", "who"], ["who", "use"]], ["who", "use"]),
      takeaway: "**통제권**에 따라 **영양·교육**의 배분이 달라진다",
      narration: "누가 돈을 벌고 재산을 가지며 시간을 통제하는지에 따라 영양·교육·의료와 여가의 배분이 달라진다.",
      mentions: ["통제권", "영양·교육"],
    },
    {
      label: "빈자리",
      title: "현금이 늘어도 빈 곳이 생긴다",
      subtitle: "여성·아동의 시장 노동",
      diagram: draw([["inc", "가구 소득", "100", 0, 0], ["same", "똑같이 쓴다", "보장 없음", 1, 0], ["who", "통제권", "돈·재산·시간", 0, 1], ["use", "배분", "영양·교육", 1, 1], ["cash", "현금소득", "늘 수 있음", 0, 2, "accent"], ["gap", "돌봄 공백", "학습·건강", 1, 2, "warn"]], [["inc", "same"], ["inc", "who"], ["who", "use"], ["cash", "gap"]], ["cash", "gap"]),
      takeaway: "**현금소득**만 세면 **돌봄 공백**이 빠진다",
      narration: "여성과 아이의 시장 노동이 늘면 현금소득은 커질 수 있지만 학습·건강과 무급 돌봄의 공백이 생길 수 있다.",
      mentions: ["현금소득", "돌봄 공백"],
    },
  ],
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-de-name",
  tag: "세 이름",
  question: "무엇을 어떻게 부를까?",
  scenes: [
    {
      label: "전환",
      title: "사망률이 먼저, 출생률이 뒤에",
      subtitle: "사람 수의 도구",
      diagram: draw([["tr", "인구 전환", "장기 변화", 0, 0, "accent"], ["order", "순서", "사망→출생", 1, 1]], [["tr", "order"]], ["tr", "order"]),
      takeaway: "**인구 전환**은 **사망→출생** 순서의 장기 변화다",
      narration: "높은 출생·사망에서 사망률이 먼저 낮아지고 출생률이 뒤따라 낮아지는 변화가 인구 전환이다.",
      mentions: ["인구 전환", "사망→출생"],
    },
    {
      label: "생산",
      title: "집 안에서 만드는 생활 서비스",
      subtitle: "집 안의 도구",
      diagram: draw([["tr", "인구 전환", "장기 변화", 0, 0], ["order", "순서", "사망→출생", 1, 0], ["hp", "가구 생산", "시간·물건", 0, 1, "accent"], ["svc", "서비스", "식사·학습", 1, 1]], [["tr", "order"], ["hp", "svc"]], ["hp", "svc"]),
      takeaway: "**가구 생산**은 사지 않고 만드는 **식사·학습**이다",
      narration: "시장에서 사지 않고 집 안의 시간과 물건으로 식사·돌봄·학습을 만드는 일이 가구 생산이다.",
      mentions: ["가구 생산", "식사·학습"],
    },
    {
      label: "부양",
      title: "나이 비중을 보는 관계",
      subtitle: "세대의 도구",
      diagram: draw([["tr", "인구 전환", "장기 변화", 0, 0], ["order", "순서", "사망→출생", 1, 0], ["hp", "가구 생산", "시간·물건", 0, 1], ["svc", "서비스", "식사·학습", 1, 1], ["dr", "부양 구조", "어린이·노인", 0, 2, "accent"], ["emp", "함께 볼 것", "고용·제도", 1, 2]], [["tr", "order"], ["hp", "svc"], ["dr", "emp"]], ["dr", "emp"]),
      takeaway: "**부양 구조**만으로는 부담이 정해지지 않아 **고용·제도**를 본다",
      narration: "일할 나이 인구에 견줘 어린이·노인이 얼마나 되는지가 부양 구조다. 실제 부담은 고용·제도와 함께 본다.",
      mentions: ["부양 구조", "고용·제도", "어린이·노인"],
    },
  ],
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-de-mech",
  tag: "긴 경로",
  question: "사망 감소는 어디로 갈까?",
  scenes: [
    {
      label: "가구",
      title: "생존이 늘면 선택을 다시 한다",
      subtitle: "자녀의 생존",
      diagram: draw([["live", "생존 증가", "자녀", 0, 0, "accent"], ["inv", "다시 정함", "교육·건강", 1, 1]], [["live", "inv"]], ["live", "inv"]),
      takeaway: "**생존 증가**는 출생 수와 **교육·건강** 투자를 다시 정하게 한다",
      narration: "자녀의 생존 가능성이 높아지면 출생 수와 자녀 한 명당 교육·건강 투자를 다시 정할 수 있다.",
      mentions: ["생존 증가", "교육·건강"],
    },
    {
      label: "시간",
      title: "결혼과 일의 시기가 바뀐다",
      subtitle: "학교와 일자리",
      diagram: draw([["live", "생존 증가", "자녀", 0, 0], ["inv", "다시 정함", "교육·건강", 1, 0], ["acc", "접근 개선", "학교·일자리", 0, 1], ["when", "선택 변화", "결혼·유급노동", 1, 1, "accent"]], [["live", "inv"], ["acc", "when"]], ["acc", "when"]),
      takeaway: "**접근 개선**이 결혼 시기와 **유급노동** 선택을 바꾼다",
      narration: "학교와 일자리 접근이 좋아지면 결혼·출산 시기와 여성의 유급노동 선택도 달라진다.",
      mentions: ["접근 개선", "유급노동"],
    },
    {
      label: "세대",
      title: "큰 세대가 자라고 늙는다",
      subtitle: "국가의 다음 문제",
      diagram: draw([["live", "생존 증가", "자녀", 0, 0], ["inv", "다시 정함", "교육·건강", 1, 0], ["acc", "접근 개선", "학교·일자리", 0, 1], ["when", "선택 변화", "결혼·유급노동", 1, 1], ["big", "큰 세대", "저축·생산", 0, 2, "store"], ["old", "노년", "연금·돌봄", 1, 2, "warn"]], [["live", "inv"], ["acc", "when"], ["big", "old"]], ["big", "old"]),
      takeaway: "**큰 세대**가 늙으면 **연금·돌봄**이 다음 문제다",
      narration: "큰 세대가 노동시장에 들어오면 저축과 생산이 늘 여지가 있고, 늙으면 연금·의료·돌봄의 제공이 문제가 된다.",
      mentions: ["큰 세대", "연금·돌봄"],
    },
  ],
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-de-cmp",
  tag: "LSE 과정",
  question: "산업화에 무엇을 넣나?",
  scenes: [
    {
      label: "범위",
      title: "가족의 선택을 성장 설명에",
      subtitle: "과정이 다루는 것",
      diagram: draw([["lse", "LSE 과정", "가족경제", 0, 0, "accent"], ["list", "다루는 것", "결혼·노동·교육", 1, 1]], [["lse", "list"]], ["lse", "list"]),
      takeaway: "**LSE 과정**은 **결혼·노동·교육**을 함께 다룬다",
      narration: "LSE의 가족경제 과정은 결혼 선택, 여성·아동의 시장 참여, 임금, 교육과 보건을 다룬다.",
      mentions: ["LSE 과정", "결혼·노동·교육"],
    },
    {
      label: "주장",
      title: "가구 형성과 근면 혁명",
      subtitle: "강의 안내의 설명",
      diagram: draw([["lse", "LSE 과정", "가족경제", 0, 0], ["list", "다루는 것", "결혼·노동·교육", 1, 0], ["form", "가구 형성", "여성의 주도권", 0, 1], ["ind", "근면 혁명", "소비 욕구", 1, 1, "accent"]], [["lse", "list"], ["form", "ind"]], ["form", "ind"]),
      takeaway: "안내는 **가구 형성**과 **근면 혁명**을 잇는다고 본다",
      narration: "강의 안내는 여성의 주도권이 낳은 가구 형성 방식을 말하고, 소비 욕구가 시장 참여를 늘려 근면 혁명을 만들었다고 본다.",
      mentions: ["가구 형성", "근면 혁명", "소비 욕구"],
    },
    {
      label: "경쟁",
      title: "다른 설명과 견준다",
      subtitle: "임금과 아동 노동",
      diagram: draw([["lse", "LSE 과정", "가족경제", 0, 0], ["list", "다루는 것", "결혼·노동·교육", 1, 0], ["form", "가구 형성", "여성의 주도권", 0, 1], ["ind", "근면 혁명", "소비 욕구", 1, 1], ["rival", "다른 설명", "임금·아동노동", 0, 2], ["male", "남성 임금", "가족 대신 못함", 1, 2, "warn"]], [["lse", "list"], ["form", "ind"], ["rival", "ind"]], ["rival", "male"]),
      takeaway: "**남성 임금** 하나로 가족의 생활을 대신할 수 없다",
      narration: "소비 욕구 설명은 임금·아동노동의 효과를 말하는 다른 설명과 경쟁할 수 있다. 성인 남성 임금만으로 가족 생활을 대신하면 안 된다.",
      mentions: ["다른 설명", "남성 임금", "임금·아동노동"],
    },
  ],
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-de-lim",
  tag: "범위",
  question: "같은 단계를 밟을까?",
  scenes: [
    {
      label: "속도",
      title: "속도를 바꾸는 것들",
      subtitle: "의료·교육 밖",
      diagram: draw([["pace", "전환 속도", "나라마다", 0, 0, "accent"], ["out", "영향", "전쟁·정책", 1, 1]], [["out", "pace"]], ["pace", "out"]),
      takeaway: "**전환 속도**는 **전쟁·정책**에도 흔들린다",
      narration: "속도는 의료·교육뿐 아니라 전쟁, 강제 이주, 주거, 가족법, 출산 정책의 영향을 받는다.",
      mentions: ["전환 속도", "전쟁·정책"],
    },
    {
      label: "평균",
      title: "평균 안의 차이",
      subtitle: "계층과 지역",
      diagram: draw([["pace", "전환 속도", "나라마다", 0, 0], ["out", "영향", "전쟁·정책", 1, 0], ["avg", "국가 평균", "하나의 값", 0, 1], ["in", "내부 차이", "계층·지역", 1, 1, "accent"]], [["out", "pace"], ["avg", "in"]], ["avg", "in"]),
      takeaway: "**국가 평균** 안에서도 **계층·지역** 시기가 다르다",
      narration: "국가 평균 하나의 값 안에서도 계층과 지역별 전환 시기는 다르다.",
      mentions: ["국가 평균", "계층·지역"],
    },
    {
      label: "부양비",
      title: "높아도 자동은 아니다",
      subtitle: "결과를 바꾸는 것",
      diagram: draw([["pace", "전환 속도", "나라마다", 0, 0], ["out", "영향", "전쟁·정책", 1, 0], ["avg", "국가 평균", "하나의 값", 0, 1], ["in", "내부 차이", "계층·지역", 1, 1], ["dep", "높은 부양비", "약화 단정 못함", 0, 2, "warn"], ["alt", "바꾸는 것", "노동·이민 등", 1, 2]], [["out", "pace"], ["avg", "in"], ["alt", "dep"]], ["dep", "alt"]),
      takeaway: "**높은 부양비**가 경제를 자동으로 약하게 하지는 않는다",
      narration: "건강한 고령자의 노동, 생산성, 이민, 돌봄 기술과 연금 설계가 같은 인구 구조의 결과를 바꿀 수 있다.",
      mentions: ["높은 부양비"],
    },
  ],
};
