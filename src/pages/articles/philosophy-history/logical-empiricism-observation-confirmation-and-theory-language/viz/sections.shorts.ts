// 절 첫 그림. 주인공은 "주장 한 줄"이고 사례·값은 본문의 설명용 경보 가정과 원전 설명에 있는 것만 쓴다.
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 상자 하나를 더하는 장면. from은 이 상자로 선을 긋는 앞 상자 번호(0은 주장 한 줄)다. */
type Step = {
  box: readonly [label: string, role: string, tone?: ShortNode["tone"]];
  from: number;
  label: string;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
};

const SLOTS = [[0, 0], [1, 1], [0, 2], [1, 3], [0, 3]] as const;

/** 첫 장면은 주장 한 줄과 상자 하나로 시작하고, 뒤 장면은 하나씩 더한다. */
function grow(claim: string, steps: readonly Step[]): readonly ShortScene[] {
  const boxes: Step["box"][] = [["주장 한 줄", claim, "accent"], ...steps.map((s) => s.box)];
  return steps.map((step, i) => {
    const { label, title, subtitle, takeaway, narration, mentions } = step;
    const nodes: ShortNode[] = boxes.slice(0, i + 2).map(([name, role, tone], k) => ({
      id: `n${k}`, label: name, role, x: C[SLOTS[k][0]], y: R[SLOTS[k][1]], tone: tone ?? (k === i + 1 ? "accent" : "base"),
    }));
    return {
      label, title, subtitle, takeaway, narration, mentions,
      diagram: {
        nodes,
        edges: steps.slice(0, i + 1).map((s, k) => ({ from: `n${s.from}`, to: `n${k + 1}` })),
        pulses: [{ from: `n${step.from}`, to: `n${i + 1}`, kind: "request" as const }],
        highlight: [`n${i + 1}`],
      },
    };
  });
}

export const LE_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-le-over",
  tag: "경보 시험",
  question: "8번 맞으면 참일까?",
  scenes: grow("20도 넘으면 울림", [
    { box: ["시험 10회", "맞음 8·틀림 2"], from: 0, label: "기록", title: "열 번 시험해 본다", subtitle: "(가정) 경보 장치", takeaway: "**시험 10회** 가운데 두 번은 **맞음 8·틀림 2**의 틀림이다", narration: "20도 넘으면 울림이라는 주장을 시험 10회로 따져 본다. 결과는 맞음 8·틀림 2였다.", mentions: ["20도 넘으면 울림", "시험 10회", "맞음 8·틀림 2"] },
    { box: ["먼저 확인", "보정·전원·기준"], from: 1, label: "점검", title: "참·거짓을 정하기 전에", subtitle: "확인할 것", takeaway: "판정 전에 **보정·전원·기준**을 **먼저 확인**한다", narration: "참인지 거짓인지 정하기 전에 먼저 확인할 것이 있다. 보정·전원·기준과 시험 문장이다.", mentions: ["먼저 확인", "보정·전원·기준"] },
    { box: ["논리경험주의", "문장과 관찰"], from: 0, label: "운동", title: "1920~30년대의 물음", subtitle: "빈·베를린", takeaway: "**논리경험주의**는 **문장과 관찰**의 관계를 다시 세우려 했다", narration: "논리경험주의는 이런 문장과 관찰의 관계를 논리와 함께 새로 세우려 한 1920~30년대의 운동이다.", mentions: ["논리경험주의", "문장과 관찰"] },
  ]),
};

export const LE_PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-le-pic",
  tag: "갈린 학단",
  question: "모두 같은 생각?",
  scenes: grow("검증되면 뜻 있음", [
    { box: ["함께 한 일", "과학 언어 정리"], from: 0, label: "공통", title: "언어를 또렷하게", subtitle: "슐리크·카르납·노이라트", takeaway: "**함께 한 일**은 **과학 언어 정리**였다", narration: "검증되면 뜻 있음이라는 구호 뒤에서 이들이 함께 한 일은 새 논리학으로 과학 언어 정리를 하는 것이었다.", mentions: ["검증되면 뜻 있음", "함께 한 일", "과학 언어 정리"] },
    { box: ["관찰 기록", "개인·공적 문장"], from: 0, label: "갈림", title: "무엇을 기록으로 삼나", subtitle: "첫째 이견", takeaway: "**관찰 기록**을 두고 **개인·공적 문장**으로 갈렸다", narration: "관찰 기록을 개인의 경험으로 둘지 공적으로 검사할 문장으로 둘지, 곧 개인·공적 문장 사이에서 갈렸다.", mentions: ["관찰 기록", "개인·공적 문장"] },
    { box: ["과학 통일", "물리 언어 여부"], from: 0, label: "통일", title: "물리학의 말로?", subtitle: "둘째 이견", takeaway: "**과학 통일**에서도 **물리 언어 여부**가 갈렸다", narration: "과학 통일을 물리학의 언어로 할지, 곧 물리 언어 여부를 두고도 의견이 달랐다.", mentions: ["과학 통일", "물리 언어 여부"] },
    { box: ["망명 이후", "영미 과학철학"], from: 2, label: "이동", title: "흩어지며 퍼진다", subtitle: "전쟁과 그 뒤", takeaway: "**망명 이후** **영미 과학철학**에 큰 영향을 남겼다", narration: "나치즘과 전쟁으로 흩어진 망명 이후, 이 흐름은 영미 과학철학에 큰 영향을 남겼다.", mentions: ["망명 이후", "영미 과학철학"] },
  ]),
};

export const LE_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-le-need",
  tag: "보편 법칙",
  question: "다 못 보면 빈말?",
  scenes: grow("금속은 열에 팽창", [
    { box: ["모든 금속", "과거·미래까지"], from: 0, label: "문장", title: "모든 금속을 말한다", subtitle: "보편 문장", takeaway: "**모든 금속**은 **과거·미래까지** 가리킨다", narration: "금속은 열에 팽창한다는 문장은 모든 금속, 곧 과거·미래까지를 말한다.", mentions: ["금속은 열에 팽창", "모든 금속", "과거·미래까지"] },
    { box: ["완전 검증", "법칙이 밀려남", "warn"], from: 1, label: "문제", title: "한 번에 다 볼 수 없다", subtitle: "완전 검증의 벽", takeaway: "**완전 검증**만 요구하면 **법칙이 밀려남**", narration: "뜻의 조건을 완전 검증에만 묶으면 과학 법칙이 밀려남을 피할 수 없다. 법칙이 밀려남이 문제다.", mentions: ["완전 검증", "법칙이 밀려남"] },
    { box: ["확인", "지지의 정도"], from: 0, label: "전환", title: "얼마나 지지하는가", subtitle: "카르납 등", takeaway: "**확인**은 **지지의 정도**를 따진다", narration: "그래서 카르납 등은 관찰이 이론을 어느 정도 지지하는지, 곧 확인과 지지의 정도를 따졌다.", mentions: ["확인", "지지의 정도"] },
    { box: ["보조 가정", "반증도 복잡"], from: 3, label: "한계", title: "한 번의 반증도", subtitle: "보조 가정", takeaway: "**보조 가정** 때문에 **반증도 복잡**하다", narration: "반증 한 번에 이론을 버리는 규칙도 보조 가정이 끼어 있어 반증도 복잡하다.", mentions: ["보조 가정", "반증도 복잡"] },
  ]),
};

export const LE_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-le-names",
  tag: "세 이름",
  question: "이 말들은 뭘까?",
  scenes: grow("20도 넘으면 울림", [
    { box: ["관찰 문장", "시각·조건 기록"], from: 0, label: "관찰", title: "기록한 문장", subtitle: "첫째 이름", takeaway: "**관찰 문장**은 **시각·조건 기록**이다", narration: "20도 넘으면 울림을 따질 때 관찰 문장은 시각·조건 기록으로, 다른 사람도 검사할 수 있게 쓴다.", mentions: ["20도 넘으면 울림", "관찰 문장", "시각·조건 기록"] },
    { box: ["확인", "지지의 구조"], from: 1, label: "확인", title: "지지를 따진다", subtitle: "둘째 이름", takeaway: "**확인**은 증명이 아닌 **지지의 구조**다", narration: "확인은 증거가 가설을 얼마나 지지하는가라는 지지의 구조를 다룬다. 최종 증명과는 다르다.", mentions: ["확인", "지지의 구조"] },
    { box: ["이론 언어", "전자·장·유전자"], from: 0, label: "이론", title: "안 보이는 것의 말", subtitle: "셋째 이름", takeaway: "**이론 언어**는 **전자·장·유전자**도 담는다", narration: "이론 언어는 전자·장·유전자처럼 바로 보이지 않는 대상을 관찰·측정과 잇는 말이다.", mentions: ["이론 언어", "전자·장·유전자"] },
  ]),
};

export const LE_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "ph-le-mech",
  tag: "재시험",
  question: "어디가 어긋났나?",
  scenes: grow("경보가 울린다", [
    { box: ["입력 정하기", "표시·독립 온도"], from: 0, label: "입력", title: "무엇을 입력으로", subtitle: "먼저 정할 것", takeaway: "**입력 정하기**부터 **표시·독립 온도** 중에서", narration: "경보가 울린다는 예측을 세우려면 입력 정하기가 먼저다. 표시·독립 온도 중 어느 20.0 초과를 쓸지 정한다.", mentions: ["경보가 울린다", "입력 정하기", "표시·독립 온도"] },
    { box: ["상태 기록", "전원·보정"], from: 1, label: "예측", title: "조건을 적고 예측", subtitle: "전원과 보정", takeaway: "**상태 기록**에 **전원·보정**을 남긴다", narration: "상태 기록으로 전원·보정을 적은 뒤 경보가 울려야 한다는 예측을 만든다.", mentions: ["상태 기록", "전원·보정"] },
    { box: ["실패 2회", "공통 조건 찾기"], from: 2, label: "찾기", title: "실패에 겹치는 조건", subtitle: "열 번 뒤", takeaway: "**실패 2회**에서 **공통 조건 찾기**", narration: "열 번의 결과를 모은 뒤 실패 2회에서 공통 조건 찾기를 한다.", mentions: ["실패 2회", "공통 조건 찾기"] },
    { box: ["보정 재시험", "이유·새 예측"], from: 3, label: "재시험", title: "미리 적고 다시", subtitle: "임의 수정 막기", takeaway: "**보정 재시험** 전에 **이유·새 예측**", narration: "보정 재시험을 하기 전에 고치는 이유·새 예측을 적어야 보조 가정을 마음대로 바꾸지 못한다.", mentions: ["보정 재시험", "이유·새 예측"] },
  ]),
};

export const LE_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-le-src",
  tag: "학술 개관",
  question: "검증주의 하나?",
  scenes: grow("모두 같은 원리", [
    { box: ["SEP 개관", "입장이 달랐다"], from: 0, label: "개관", title: "그림을 바로잡다", subtitle: "SEP", takeaway: "**SEP 개관**에 따르면 **입장이 달랐다**", narration: "모두 같은 원리를 가졌다는 그림을 SEP 개관은 바로잡는다. 구성원의 입장이 달랐다.", mentions: ["모두 같은 원리", "SEP 개관", "입장이 달랐다"] },
    { box: ["다툰 것", "법칙·확률·용어"], from: 1, label: "쟁점", title: "바뀌어 간 것들", subtitle: "논쟁 거리", takeaway: "**다툰 것**은 **법칙·확률·용어**였다", narration: "다툰 것은 법칙·확률·용어와 관찰 문장이었다. 곧 보편 법칙의 뜻, 확률적 확인, 이론 용어다.", mentions: ["다툰 것", "법칙·확률·용어"] },
    { box: ["묻는 방식", "규칙·문법 조사"], from: 0, label: "반형이상학", title: "금지만은 아니었다", subtitle: "여러 전략", takeaway: "**묻는 방식**은 **규칙·문법 조사**였다", narration: "반형이상학이 추상 질문을 모조리 금지하진 않았다. 묻는 방식은 경험·논리·언어의 규칙·문법 조사였다.", mentions: ["묻는 방식", "규칙·문법 조사"] },
  ]),
};

export const LE_COMPARISON_SHORT: ShortExplainerSpec = {
  id: "ph-le-comp",
  tag: "두 도구",
  question: "누가 이겼나?",
  scenes: grow("형식이 답이다", [
    { box: ["카르납", "구문과 틀 선택"], from: 0, label: "형식", title: "논리적 구문", subtitle: "카르납", takeaway: "**카르납**은 **구문과 틀 선택**을 다뤘다", narration: "형식이 답이다라는 생각 곁에서 카르납은 과학 언어의 구문과 틀 선택을 다뤘다.", mentions: ["형식이 답이다", "카르납", "구문과 틀 선택"] },
    { box: ["Austin 등", "실제 쓰임"], from: 0, label: "일상", title: "실제 쓰임을 본다", subtitle: "Austin·Ryle", takeaway: "**Austin 등**은 **실제 쓰임**을 살폈다", narration: "Austin 등은 실제 쓰임을 벗어난 철학 문장이 문제를 만든다고 보았다.", mentions: ["Austin 등", "실제 쓰임"] },
    { box: ["후대", "두 도구 결합"], from: 2, label: "결합", title: "함께 쓰기도 한다", subtitle: "후대", takeaway: "**후대**에는 **두 도구 결합**도 있다", narration: "후대는 형식 의미론과 화용론 같은 식으로 두 도구 결합을 하기도 했다. 하나만 고르면 전통 안의 차이를 놓친다.", mentions: ["후대", "두 도구 결합"] },
  ]),
};

export const LE_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-le-lim",
  tag: "관찰의 조건",
  question: "순수한 눈일까?",
  scenes: grow("관찰은 중립적", [
    { box: ["장비와 문장", "이론·측정 규칙"], from: 0, label: "섞임", title: "이미 들어 있는 것", subtitle: "표시와 보정표", takeaway: "**장비와 문장**에 **이론·측정 규칙**이 있다", narration: "관찰은 중립적일까? 장비와 문장에는 이미 이론·측정 규칙이 들어 있다.", mentions: ["관찰은 중립적", "장비와 문장", "이론·측정 규칙"] },
    { box: ["공동 검사", "반복·교차 보정"], from: 1, label: "검사", title: "그래도 제멋대로는 아니다", subtitle: "함께 다투기", takeaway: "**공동 검사**는 **반복·교차 보정**으로", narration: "그렇다고 제멋대로는 아니다. 공동 검사는 반복·교차 보정과 공개된 오류 규칙으로 가능하다.", mentions: ["공동 검사", "반복·교차 보정"] },
    { box: ["노이라트", "주택·성인 교육"], from: 0, label: "배경", title: "정치 속의 학단", subtitle: "노이라트", takeaway: "**노이라트**는 **주택·성인 교육**에도 참여했다", narration: "SEP에 따르면 노이라트는 빈에서 주택·성인 교육 같은 사회주의 정치에 참여하다 망명 뒤에도 통일과학 운동을 이었다.", mentions: ["노이라트", "주택·성인 교육"] },
  ]),
};
