import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * gita-action-results-and-release의 절 머리 흐름 그림(1·3·4·6·9·10절). 다른 절은 기존 그림이 절 머리를 맡는다.
 * 주인공은 글 머리 그림과 같은 ‘주장 한 줄’이고, 값은 해당 절 본문의 것이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, C[0], R[0], "accent");
const link = (from: string, to: string) => ({ edges: [{ from, to }], pulses: [{ from, to, kind: "request" as const }] });

/* 1절 overview */
export const GITA_OVERVIEW: ShortExplainerSpec = {
  id: "ph-gita-ov",
  tag: "1절 농부의 선택",
  question: "수확은 내 것일까?",
  scenes: [
    {
      label: "일한다",
      title: "씨앗을 고르고 물길을 손본다",
      subtitle: "(가정) 농부의 밭",
      diagram: { nodes: [CLAIM("수확을 원한다"), N("work", "농부의 일", "씨앗·물길", C[1], R[0]), N("crop", "거둘 것", "아직 없음", C[1], R[1], "muted")], ...link("claim", "work") },
      takeaway: "수확을 원하니 **농부의 일**이 시작된다",
      narration: "농부는 씨앗을 고르고 물길을 손보며 제때 일할 수 있다. 수확을 원하지 않는다면 농사를 지을 이유가 없다.",
      mentions: ["농부의 일"],
    },
    {
      label: "못 정함",
      title: "비와 시장은 혼자 정하지 못한다",
      subtitle: "손이 닿지 않는 조건",
      diagram: { nodes: [CLAIM("다 내 뜻대로"), N("work", "농부의 일", "씨앗·물길", C[1], R[0]), N("world", "바깥 조건", "비·병충해·값", C[1], R[1], "store")], ...link("claim", "world"), highlight: ["world"] },
      takeaway: "**바깥 조건**까지 농부의 의지로 정하지는 못한다",
      narration: "비의 양과 병충해, 이웃의 수로 관리와 시장 가격 같은 바깥 조건은 혼자 정할 수 없어서, 수확 전부를 자기 의지의 산물로 볼 수 없다.",
      mentions: ["바깥 조건"],
    },
    {
      label: "『기타』",
      title: "싸우기를 거부한 사람에게 묻는 대화",
      subtitle: "아르주나와 크리슈나",
      diagram: { nodes: [CLAIM("그만두면 될까"), N("work", "아르주나", "싸움을 거부", C[1], R[0]), N("world", "크리슈나", "대화 상대", C[1], R[1])], ...link("claim", "world"), highlight: ["work", "world"] },
      takeaway: "**아르주나**의 거부에서 행위의 물음이 열린다",
      narration: "전쟁을 앞두고 싸우기를 거부하는 아르주나와 크리슈나가 나누는 대화가 결과에 대한 집착을 줄이면서 왜 행위를 버리지 않는지를 묻는다.",
      mentions: ["아르주나", "크리슈나"],
    },
  ],
};

/* 3절 case */
export const GITA_CASE: ShortExplainerSpec = {
  id: "ph-gita-case",
  tag: "3절 조건 100",
  question: "어디까지 내 손일까?",
  scenes: [
    {
      label: "바꿀 몫",
      title: "밭 준비와 지금의 행위를 적는다",
      subtitle: "(가정) 설명용 숫자",
      diagram: { nodes: [CLAIM("내가 바꾼다"), N("prep", "밭 준비", "35", C[1], R[0]), N("act", "지금 행위", "25", C[1], R[1])], ...link("claim", "prep") },
      takeaway: "**밭 준비** 35와 **지금 행위** 25를 먼저 적는다",
      narration: "수확을 만드는 조건 100 가운데 밭 준비가 35, 파종과 물 관리 같은 지금 행위가 25라고 해 보자. 농부가 크게 바꿀 수 있는 몫이다.",
      mentions: ["밭 준비", "지금 행위"],
    },
    {
      label: "못 정할 몫",
      title: "날씨와 시장이 나머지를 차지한다",
      subtitle: "20과 20",
      diagram: { nodes: [CLAIM("내가 다 정한다"), N("prep", "밭 준비", "35", C[1], R[0]), N("act", "지금 행위", "25", C[1], R[1]), N("sky", "날씨·토양", "20", C[0], R[1], "store"), N("men", "사람·시장", "20", C[0], R[2], "store")], ...link("claim", "sky"), highlight: ["sky", "men"] },
      takeaway: "**날씨·토양**과 **사람·시장**은 영향만 줄 뿐이다",
      narration: "날씨·토양 20과 다른 사람·시장의 조건 20은 농부가 영향만 줄 뿐 혼자 결정하지 못한다. 앞의 둘을 더한 60과 이 40이 갈린다.",
      mentions: ["날씨·토양", "사람·시장"],
    },
    {
      label: "소유",
      title: "100 전체를 내 자격으로 삼지 않는다",
      subtitle: "실측 비율이 아닌 사고 도구",
      diagram: { nodes: [CLAIM("다 내 공이다"), N("own", "바꿀 몫", "60", C[1], R[0]), N("rest", "대비할 몫", "40", C[1], R[1], "store")], ...link("claim", "rest"), highlight: ["own", "rest"] },
      takeaway: "**바꿀 몫**을 해내고 **대비할 몫**에 대비한다",
      narration: "농부는 바꿀 몫 60을 제대로 해내고 대비할 몫 40에 대비하지만, 수확 100 전체를 자기 통제나 도덕적 자격의 증거로 삼지 않는다.",
      mentions: ["바꿀 몫", "대비할 몫"],
    },
  ],
};

/* 4절 picture */
export const GITA_PICTURE: ShortExplainerSpec = {
  id: "ph-gita-pic",
  tag: "4절 놓기와 무시",
  question: "놓으면 안 챙길까?",
  scenes: [
    {
      label: "첫 농부",
      title: "집착이 없다며 물길도 안 본다",
      subtitle: "(가정)",
      diagram: { nodes: [CLAIM("결과는 상관없다"), N("first", "첫 농부", "확인 안 함", C[1], R[0], "warn"), N("ditch", "밭의 도랑", "그대로 둠", C[1], R[1], "muted")], ...link("claim", "first") },
      takeaway: "**첫 농부**는 결과를 놓은 것이 아니라 무시한다",
      narration: "첫 농부는 결과에 집착하지 않는다며 물길도 확인하지 않는다. 무집착이라는 같은 말 아래 무관심이 숨은 경우다.",
      mentions: ["첫 농부"],
    },
    {
      label: "둘째 농부",
      title: "날씨를 보고 이웃과 물 시간을 맞춘다",
      subtitle: "(가정)",
      diagram: { nodes: [CLAIM("할 일은 챙긴다"), N("first", "첫 농부", "확인 안 함", C[1], R[0], "muted"), N("second", "둘째 농부", "물길 손봄", C[1], R[1])], ...link("claim", "second"), highlight: ["second"] },
      takeaway: "**둘째 농부**는 결과를 더 진지하게 다룬다",
      narration: "둘째 농부는 날씨 자료를 보고 물길을 손보며 이웃과 사용 시간을 맞춘다. 폭우로 실패해도 모든 것을 자기 존재의 실패로 묶지는 않는다.",
      mentions: ["둘째 농부"],
    },
    {
      label: "끊는 것",
      title: "무집착이 끊는 연결을 본다",
      subtitle: "수단과 현재의 행위",
      diagram: { nodes: [CLAIM("무엇을 끊나"), N("means", "수단 안 가림", "끊는다", C[1], R[0], "warn"), N("late", "먼 보상", "현재를 망침", C[1], R[1], "warn")], ...link("claim", "means"), highlight: ["means", "late"] },
      takeaway: "**수단 안 가림**과 **먼 보상** 탓의 흔들림을 끊는 태도다",
      narration: "무집착은 결과를 위해 수단을 가리지 않는 쪽으로 가거나, 아직 오지 않은 먼 보상 때문에 지금의 올바른 행위를 망치는 연결을 끊는 태도에 가깝다.",
      mentions: ["수단 안 가림", "먼 보상"],
    },
  ],
};

/* 6절 names */
export const GITA_NAMES: ShortExplainerSpec = {
  id: "ph-gita-names",
  tag: "6절 세 이름",
  question: "무엇이라 부를까?",
  scenes: [
    {
      label: "다르마",
      title: "처지에서 요구되는 올바른 일",
      subtitle: "직무 기술서와 같지는 않다",
      diagram: { nodes: [CLAIM("내 일은 무엇?"), N("dharma", "다르마", "올바른 의무", C[1], R[0]), N("job", "직무 기술서", "같지는 않음", C[1], R[1], "muted")], ...link("claim", "dharma") },
      takeaway: "**다르마**는 기분과 별개로 요구되는 행위와 의무다",
      narration: "다르마는 질서·관계·처지에서 요구되는 올바른 행위와 의무를 폭넓게 가리킨다. 오늘의 직무 기술서와 정확히 같지는 않다.",
      mentions: ["다르마"],
    },
    {
      label: "요가와 집착",
      title: "하되 붙잡지 않는 길과 그 반대",
      subtitle: "열매를 대하는 태도",
      diagram: { nodes: [CLAIM("열매는 내 것?"), N("dharma", "다르마", "올바른 의무", C[1], R[0]), N("yoga", "카르마 요가", "붙잡지 않음", C[1], R[1], "accent"), N("cling", "결과 집착", "내 소유여야", C[0], R[1], "warn")], ...link("claim", "cling"), highlight: ["yoga", "cling"] },
      takeaway: "**카르마 요가**는 행하고 **결과 집착**은 소유하려 한다",
      narration: "카르마 요가는 열매를 자기 보상으로 붙잡지 않고 행위를 수행하는 길이고, 결과 집착은 특정 성과를 반드시 내 뜻과 소유로 만들어야 한다는 매임이다.",
      mentions: ["카르마 요가", "결과 집착"],
    },
    {
      label: "해탈",
      title: "되풀이에서 풀려나는 궁극 목표",
      subtitle: "윤회와 mokṣa",
      diagram: { nodes: [CLAIM("끝은 어디?"), N("loop", "윤회", "행위의 되풀이", C[1], R[0], "warn"), N("free", "해탈(mokṣa)", "풀려남", C[1], R[1], "store")], ...link("claim", "free"), highlight: ["loop", "free"] },
      takeaway: "**해탈(mokṣa)**은 **윤회**에서 풀려나는 목표다",
      narration: "해탈(mokṣa)은 행위와 그 결과가 다시 행위를 낳는 되풀이, 곧 윤회에서 풀려나는 궁극 목표를 가리킨다.",
      mentions: ["해탈(mokṣa)", "윤회"],
    },
  ],
};

/* 9절 comparison */
export const GITA_COMPARISON: ShortExplainerSpec = {
  id: "ph-gita-cmp",
  tag: "9절 3.19",
  question: "일상의 행위도 같을까?",
  scenes: [
    {
      label: "계속",
      title: "집착 없이 해야 할 행위를 한다",
      subtitle: "3.19의 요청",
      diagram: { nodes: [CLAIM("손을 떼라?"), N("do", "해야 할 일", "집착 없이 늘", C[1], R[0]), N("idle", "손 떼기", "권하지 않음", C[1], R[1], "muted")], ...link("claim", "do") },
      takeaway: "**해야 할 일**은 집착 없이 계속한다",
      narration: "3.19는 집착 없이 해야 할 일을 계속 수행하라고 말한다. 전쟁 직전 한 번의 결단만이 아니라 반복되는 행위의 태도를 문제 삼는다.",
      mentions: ["해야 할 일"],
    },
    {
      label: "지고",
      title: "그렇게 행하는 사람은 지고에 이른다",
      subtitle: "주석 전통의 읽기",
      diagram: { nodes: [CLAIM("일하면 닿는다"), N("do", "해야 할 일", "집착 없이 늘", C[1], R[0]), N("top", "지고(param)", "해탈로 읽음", C[1], R[1], "store")], ...link("claim", "top"), highlight: ["top"] },
      takeaway: "주석 전통은 **지고(param)**를 해탈로 읽는다",
      narration: "3.19는 그렇게 행하는 사람이 지고(param)에 이른다고 덧붙이고, 주석 전통은 이 지고를 해탈로 읽는다.",
      mentions: ["지고(param)"],
    },
    {
      label: "남는 맥락",
      title: "서사와 주석의 차이는 남는다",
      subtitle: "생산성 문구로 합치지 않는다",
      diagram: { nodes: [CLAIM("한 줄로 끝?"), N("war", "전쟁 서사", "계층적 의무", C[1], R[0]), N("note", "후대 주석", "설명이 갈림", C[1], R[1])], ...link("claim", "note"), highlight: ["war", "note"] },
      takeaway: "**전쟁 서사**와 **후대 주석**의 차이를 지우지 않는다",
      narration: "아르주나의 전쟁 서사와 계층적 의무라는 맥락은 사라지지 않고, 후대 주석은 지식·헌신·행위의 관계와 해탈의 길을 다르게 설명한다.",
      mentions: ["전쟁 서사", "후대 주석"],
    },
  ],
};

/* 10절 limits */
export const GITA_LIMITS: ShortExplainerSpec = {
  id: "ph-gita-lim",
  tag: "10절 한계",
  question: "어디서 멈춰야 할까?",
  scenes: [
    {
      label: "회피",
      title: "예상되는 피해를 외면한다",
      subtitle: "내 몫이 아니라는 말",
      diagram: { nodes: [CLAIM("내 몫 아니다"), N("harm", "예상 피해", "외면함", C[1], R[0], "warn"), N("dodge", "책임 회피", "무집착 아님", C[1], R[1], "warn")], ...link("claim", "harm") },
      takeaway: "**예상 피해**를 외면하면 책임 회피다",
      narration: "예상 피해를 볼 수 있는데도 결과는 내 몫이 아니라며 외면하면, 그것은 무집착이 아니라 책임 회피다.",
      mentions: ["예상 피해"],
    },
    {
      label: "따질 것",
      title: "의무를 정하는 쪽도 따진다",
      subtitle: "역할과 피해",
      diagram: { nodes: [CLAIM("의무면 따른다"), N("harm", "예상 피해", "남에게", C[1], R[0], "warn"), N("who", "다르마 기준", "누가 정하나", C[1], R[1]), N("role", "맡은 역할", "부당한가", C[0], R[1])], ...link("claim", "who"), highlight: ["who", "role"] },
      takeaway: "**다르마 기준**과 **맡은 역할**은 계속 따질 대상이다",
      narration: "무엇이 옳은 의무인지 가르는 다르마 기준을 누가 정하는지, 맡은 역할 자체가 부당하지 않은지, 남에게 어떤 피해가 가는지를 계속 따져야 한다.",
      mentions: ["다르마 기준", "맡은 역할"],
    },
    {
      label: "범위",
      title: "한 전통의 대표 답으로 세우지 않는다",
      subtitle: "이 글이 다루는 한 문제",
      diagram: { nodes: [CLAIM("이게 전부다"), N("many", "여러 읽기", "베단타·박티", C[1], R[0]), N("one", "이 글의 범위", "집착 줄이기", C[1], R[1], "store")], ...link("claim", "one"), highlight: ["many", "one"] },
      takeaway: "**여러 읽기** 가운데 **이 글의 범위**는 한 문제다",
      narration: "『기타』는 베단타·박티와 정치적 해석을 거치며 여러 읽기를 낳았다. 이 글의 범위는 행위에 참여하면서 결과를 소유하려는 집착을 어떻게 줄일지라는 한 문제다.",
      mentions: ["여러 읽기", "이 글의 범위"],
    },
  ],
};
