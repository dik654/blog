// 절 첫 그림. 주인공은 "주장"이고 값은 본문과 같다(창고 100자루·표본 10자루·젖은 2자루는 설명용 가정).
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

const SLOTS = [[0, 0], [1, 1], [0, 2], [1, 3], [0, 3]] as const;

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

export const SM_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-sm-over",
  tag: "곡물 창고",
  question: "아는 것과 하는 것",
  scenes: grow("2자루가 젖었다", [
    { box: ["표본 10자루", "2자루 습기"], from: 0, label: "발견", title: "10자루를 먼저 살핀다", subtitle: "(가정) 창고 100자루", takeaway: "**표본 10자루**에서 **2자루 습기**를 발견한다", narration: "(가정) 곡물 100자루 가운데 표본 10자루를 살펴 2자루 습기를 발견했고, 여기서 나오는 주장은 2자루가 젖었다는 것이다.", mentions: ["표본 10자루", "2자루 습기", "주장", "2자루가 젖었다"] },
    { box: ["더 조사", "환기 구조"], from: 1, label: "조사", title: "더 조사하고 고친다", subtitle: "앎을 넓히는 일", takeaway: "**더 조사**하며 **환기 구조**를 고친다", narration: "표본을 더 조사하고 환기 구조를 고치는 일이 하나다.", mentions: ["더 조사", "환기 구조"] },
    { box: ["보내지 않기", "이웃에게"], from: 1, label: "행동", title: "썩은 곡물은 막는다", subtitle: "같은 행동은 아니다", takeaway: "**보내지 않기**는 조사와 다른 행동이다", narration: "이미 썩은 곡물을 이웃에게 보내지 않는 일은 조사와 이어져 있어도 같은 행동은 아니다.", mentions: ["보내지 않기", "이웃에게"] },
  ]),
};

export const SM_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "ph-sm-box",
  tag: "네 층",
  question: "무엇을 먼저 볼까?",
  scenes: grow("원리면 충분할까", [
    { box: ["이치", "마땅한 질서"], from: 0, label: "이치", title: "마땅히 작동하는 질서", subtitle: "첫째 층", takeaway: "**이치**는 **마땅한 질서**다", narration: "원리면 충분할까를 따지려면 먼저 이치, 곧 사물과 관계의 마땅한 질서를 본다.", mentions: ["이치", "마땅한 질서", "원리면 충분할까"] },
    { box: ["기", "재료와 힘"], from: 1, label: "기", title: "질서는 재료로 드러난다", subtitle: "둘째 층", takeaway: "**기**는 질서가 드러나는 **재료와 힘**이다", narration: "기는 그 질서가 드러나는 재료와 힘이라 자루마다 습기와 온도가 다르다.", mentions: ["재료와 힘"] },
    { box: ["마음", "욕망 조절"], label: "마음", title: "알고 욕망을 조절한다", subtitle: "셋째 층", takeaway: "**마음**은 **욕망 조절**의 자리다", narration: "마음은 이치를 알고 욕망 조절을 맡는 자리다.", mentions: ["마음", "욕망 조절"] },
    { box: ["실천", "관계에서"], from: 3, label: "실천", title: "앎이 관계에서 드러난다", subtitle: "넷째 층", takeaway: "**실천**은 **관계에서** 앎이 드러나는 과정이다", narration: "실천은 앎이 실제 관계에서 드러나는 과정이며, 두 사상가는 무엇을 먼저 살피는지에서 갈린다.", mentions: ["실천"] },
  ]),
};

export const SM_PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-sm-pic",
  tag: "긴 변화",
  question: "공자 말의 반복일까?",
  scenes: grow("공자 말 반복?", [
    { box: ["불교·도가", "긴 논쟁"], from: 0, label: "논쟁", title: "비판하며 새로 답한다", subtitle: "송대", takeaway: "**불교·도가**와의 **긴 논쟁**에서 출발한다", narration: "‘공자 말 반복?’ 하고 묻기 전에 불교·도가와의 긴 논쟁을 본다.", mentions: ["불교·도가", "긴 논쟁", "공자 말 반복?"] },
    { box: ["주희", "과거시험 권위"], from: 1, label: "주희", title: "주석과 수양을 정리한다", subtitle: "송대의 정리", takeaway: "**주희**의 해석은 **과거시험 권위**를 얻었다", narration: "주희는 고전 주석과 수양 과정을 정리했고 그 해석은 교육과 과거시험 권위를 얻었다.", mentions: ["주희", "과거시험 권위"] },
    { box: ["왕양명", "양지와 통일"], from: 2, label: "왕양명", title: "굳은 공부를 비판한다", subtitle: "명대", takeaway: "**왕양명**은 **양지와 통일**을 강조했다", narration: "왕양명은 공부가 출세 준비로 굳을 수 있다고 보고 마음의 양지와 통일, 곧 앎·행동의 통일을 강조했다.", mentions: ["왕양명", "양지와 통일"] },
  ]),
};

export const SM_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-sm-need",
  tag: "격물과 양지",
  question: "하나로 줄일 수 있나?",
  scenes: grow("격물은 수집?", [
    { box: ["주희의 격물", "사물·문헌·관계"], from: 0, label: "격물", title: "이치를 끝까지 살핀다", subtitle: "주희", takeaway: "**주희의 격물**은 **사물·문헌·관계**를 본다", narration: "‘격물은 수집?’이라는 물음에 주희의 격물은 사물·문헌·관계의 이치를 탐구하는 수양이라고 답한다.", mentions: ["주희의 격물", "사물·문헌·관계", "격물은 수집?"] },
    { box: ["자기 교정", "욕망을 바로"], from: 1, label: "교정", title: "자기 욕망도 고친다", subtitle: "외우기만이 아니다", takeaway: "**자기 교정**이 함께 들어간다", narration: "책 문구 암기에 그치지 않고 욕망을 바로 잡는 자기 교정이 들어간다.", mentions: ["자기 교정", "욕망을 바로"] },
    { box: ["왕양명의 양지", "행동으로 드러남", "warn"], label: "양지", title: "옳다고 느끼면 충분할까?", subtitle: "왕양명", takeaway: "왕양명은 **양지**가 구체적인 **행동**으로 드러나야 한다고 보았다", narration: "자기 직감이 언제나 옳다고 믿어도 된다는 뜻일까? 왕양명은 눈앞의 일에서 옳음을 알고 그대로 행동하는 데까지 나아가야 한다고 보았다.", mentions: ["양지", "행동"] },
  ]),
};

export const SM_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-sm-name",
  tag: "세 이름",
  question: "세 이름은 무엇을 맡나?",
  scenes: grow("2자루는 해롭다", [
    { box: ["이치와 기", "질서와 재료"], from: 0, label: "이치·기", title: "질서와 드러남", subtitle: "첫째 이름", takeaway: "**이치와 기**는 **질서와 재료**를 함께 본다", narration: "2자루는 해롭다는 주장 뒤에는 이치와 기, 곧 질서와 재료의 구분이 있다.", mentions: ["이치와 기", "질서와 재료", "2자루는 해롭다"] },
    { box: ["격물궁리", "사물의 이치"], from: 1, label: "격물", title: "끝까지 살펴 넓힌다", subtitle: "둘째 이름", takeaway: "**격물궁리**란 사물의 **이치**를 끝까지 살피는 일이다", narration: "격물궁리는 사물과 일의 이치를 살펴 앎을 넓히는 공부다.", mentions: ["격물궁리", "이치"] },
    { box: ["지행합일", "알면 격리"], from: 2, label: "지행", title: "앎에 행동이 들어 있다", subtitle: "셋째 이름", takeaway: "**지행합일**에서 **알면 격리**까지 간다", narration: "왕양명의 지행합일을 창고에 대입하면 알면 격리하는 데까지가 앎이다.", mentions: ["지행합일", "알면 격리"] },
  ]),
};

export const SM_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "ph-sm-mech",
  tag: "한 바퀴",
  question: "무엇부터 할까?",
  scenes: grow("2자루부터 뺄까", [
    { box: ["발견·조사", "위치와 습도"], from: 0, label: "조사", title: "위치와 습도를 적는다", subtitle: "표본 10자루", takeaway: "**발견·조사**로 **위치와 습도**를 남긴다", narration: "2자루부터 뺄까를 따지며 발견·조사 단계에서 위치와 습도를 적는다.", mentions: ["발견·조사", "위치와 습도", "2자루부터 뺄까"] },
    { box: ["욕망 검사", "숨기고 싶나"], from: 1, label: "욕망", title: "숨기려는 마음을 본다", subtitle: "같은 때에", takeaway: "**욕망 검사**는 **숨기고 싶나**를 묻는다", narration: "욕망 검사는 손실 보고를 숨기고 싶나 살피는 일이다.", mentions: ["욕망 검사", "숨기고 싶나"] },
    { box: ["격리와 공개", "2 · 90자루"], from: 2, label: "행동", title: "2자루는 빼고 알린다", subtitle: "확인과 계획", takeaway: "**격리와 공개**는 **2 · 90자루**를 나눈다", narration: "격리와 공개에서 2자루는 격리하고 90자루의 검사 계획을 알린다.", mentions: ["격리와 공개", "2자루", "90자루"] },
    { box: ["되돌아봄", "놓쳤나·피했나"], from: 3, label: "반성", title: "결과로 앎을 고친다", subtitle: "행동 뒤", takeaway: "**되돌아봄**에서 **놓쳤나·피했나**를 본다", narration: "행동 뒤의 되돌아봄은 문제를 놓쳤나·피했나 다시 묻는다.", mentions: ["되돌아봄", "놓쳤나·피했나"] },
  ]),
};

export const SM_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-sm-src",
  tag: "학술 개관",
  question: "새로 생긴 유학일까?",
  scenes: grow("‘신유학’은 새 것?", [
    { box: ["SEP 개관", "두 경쟁자"], from: 0, label: "개관", title: "주희와 왕양명을 중심에", subtitle: "Stanford 철학백과", takeaway: "**SEP 개관**은 **두 경쟁자**를 둔다", narration: "Stanford 철학백과, 곧 SEP 개관은 주희와 왕양명을 두 경쟁자로 둔다.", mentions: ["SEP 개관", "두 경쟁자"] },
    { box: ["함께 볼 것", "불교·도가·교육"], from: 1, label: "연결", title: "논쟁과 교육까지 본다", subtitle: "개관의 범위", takeaway: "**함께 볼 것**은 **불교·도가·교육**이다", narration: "함께 볼 것은 불교·도가·교육과 형이상학·윤리의 연결이다.", mentions: ["함께 볼 것", "불교·도가·교육"] },
    { box: ["현대 분류", "저자별 확인", "warn"], label: "분류", title: "이름은 현대의 묶음이다", subtitle: "‘신유학’", takeaway: "**현대 분류**라서 **저자별 확인**이 필요하다", narration: "‘신유학’은 새 것? 유학이 끊겼다 생겼다는 뜻이 아니라 현대 분류이므로 저자별 확인이 필요하다.", mentions: ["현대 분류", "저자별 확인", "‘신유학’은 새 것?"] },
  ]),
};

export const SM_COMPARE_SHORT: ShortExplainerSpec = {
  id: "ph-sm-cmp",
  tag: "앎과 행동",
  question: "알고도 반대로 할까?",
  scenes: grow("옳다고 말한다", [
    { box: ["악취 비유", "알면 싫어함"], from: 0, label: "비유", title: "알아차림과 반응", subtitle: "왕양명", takeaway: "**악취 비유**에서는 **알면 싫어함**이 함께다", narration: "옳다고 말한다는 것만으로 앎일까? 악취 비유에서는 알면 싫어함이 함께 일어난다.", mentions: ["악취 비유", "알면 싫어함", "옳다고 말한다"] },
    { box: ["반대 행동", "아직 덜 앎", "warn"], from: 1, label: "진단", title: "말과 행동이 어긋난다", subtitle: "왕양명의 진단", takeaway: "**반대 행동**이 이어지면 **아직 덜 앎**", narration: "계속 반대 행동을 한다면 아직 덜 안 것이라는 게 왕양명의 진단이다.", mentions: ["반대 행동", "아직 덜 앎"] },
    { box: ["구체적 일", "앎을 바로"], label: "조사", title: "조사는 여전히 필요하다", subtitle: "사욕에 가릴 수 있다", takeaway: "**구체적 일**에서 **앎을 바로** 잡는다", narration: "양지가 사욕에 가릴 수 있으므로 구체적 일에서 앎을 바로 잡아야 한다.", mentions: ["구체적 일", "앎을 바로"] },
  ]),
};

export const SM_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-sm-lim",
  tag: "남는 한계",
  question: "어디까지 말할 수 있나?",
  scenes: grow("복종의 윤리?", [
    { box: ["질서 정당화", "신분·성별"], from: 0, label: "정당화", title: "질서를 받친 쓰임", subtitle: "한쪽 쓰임", takeaway: "**질서 정당화**에 쓰이기도 했다", narration: "‘복종의 윤리?’ 하고 보면 신분·성별 질서 정당화에 쓰인 면이 있다.", mentions: ["질서 정당화", "신분·성별", "복종의 윤리?"] },
    { box: ["비판의 근거", "군주·책임"], label: "비판", title: "비판에도 쓰였다", subtitle: "다른 쓰임", takeaway: "같은 개념이 **비판의 근거**도 됐다", narration: "같은 개념이 군주·책임을 따지는 비판의 근거로도 쓰였으니 제도마다 확인한다.", mentions: ["비판의 근거", "군주·책임"] },
    { box: ["빠진 목소리", "여성·서원 등", "muted"], label: "빠짐", title: "두 사람이 전부가 아니다", subtitle: "별도 시간축", takeaway: "**빠진 목소리**는 따로 찾는다", narration: "빠진 목소리인 ‘여성·서원 등’과 조선·일본·베트남의 논쟁에는 별도 시간축이 필요하다.", mentions: ["빠진 목소리", "여성·서원 등"] },
  ]),
};
