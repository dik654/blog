// 절 첫 그림. 주인공은 "주장 한 줄"이고 사례·값은 본문의 설명용 가로등 가정과 같다.
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 상자 하나를 더하는 장면. from은 이 상자로 선을 긋는 앞 상자 번호(0은 주장 한 줄)다. */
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
/** 상자가 다섯 개면 시계 방향으로 굽는 길에 놓아 선이 겹치지 않게 한다. */
const SLOTS_FIVE = [[0, 0], [1, 1], [1, 2], [0, 2], [0, 3]] as const;

/** 첫 장면은 주장 한 줄과 상자 하나로 시작하고, 뒤 장면은 하나씩 더한다. */
function grow(claim: string, steps: readonly Step[]): readonly ShortScene[] {
  const boxes: Step["box"][] = [["주장 한 줄", claim, "accent"], ...steps.map((s) => s.box)];
  const slots = boxes.length > SLOTS.length ? SLOTS_FIVE : SLOTS;
  return steps.map((step, i) => {
    const { label, title, subtitle, takeaway, narration, mentions } = step;
    const nodes: ShortNode[] = boxes.slice(0, i + 2).map(([name, role, tone], k) => ({
      id: `n${k}`, label: name, role, x: C[slots[k][0]], y: R[slots[k][1]], tone: tone ?? (k === i + 1 ? "accent" : "base"),
    }));
    const edges = steps.slice(0, i + 1).flatMap((s, k) => (s.from === undefined ? [] : [{ from: `n${s.from}`, to: `n${k + 1}` }]));
    return {
      label, title, subtitle, takeaway, narration, mentions,
      diagram: {
        nodes,
        edges,
        pulses: step.from === undefined ? [] : [{ from: `n${step.from}`, to: `n${i + 1}`, kind: "request" as const }],
        highlight: [`n${i + 1}`],
      },
    };
  });
}

export const MM_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-mm-over",
  tag: "세 가지 물음",
  question: "고장을 어떻게 물을까?",
  scenes: grow("불이 꺼진다", [
    { box: ["기술자", "개입과 결과"], from: 0, label: "개입", title: "부품을 바꿔 시험한다", subtitle: "(가정) 민원 10건", takeaway: "**기술자**는 **개입과 결과**를 본다", narration: "(가정) 가로등 불이 꺼진다는 민원에 기술자는 전구·배선·센서를 바꿔 개입과 결과를 시험한다.", mentions: ["불이 꺼진다", "기술자", "개입과 결과"] },
    { box: ["다른 사람", "말의 뜻"], from: 0, label: "뜻", title: "낱말부터 분명히 한다", subtitle: "고장·안전의 뜻", takeaway: "**다른 사람**은 **말의 뜻**을 분명히 한다", narration: "같은 민원을 두고 다른 사람은 ‘고장’과 ‘안전’이라는 말의 뜻부터 문장으로 가린다.", mentions: ["다른 사람", "말의 뜻"] },
    { box: ["보행자", "몸의 경험"], from: 0, label: "경험", title: "어두운 길을 겪은 대로", subtitle: "세 번째 물음", takeaway: "**보행자**는 **몸의 경험**을 기술한다", narration: "보행자는 어두운 길이 몸에 어떻게 닿는지, 곧 몸의 경험을 기술한다.", mentions: ["보행자", "몸의 경험"] },
  ]),
};

export const MM_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "ph-mm-box",
  tag: "네 층",
  question: "불이 켜지면 끝일까?",
  scenes: grow("고치면 끝?", [
    { box: ["결과", "켜지는가"], from: 0, label: "결과", title: "개입 뒤를 본다", subtitle: "첫째 층", takeaway: "**결과** 층은 불이 **켜지는가**를 본다", narration: "고치면 끝이냐는 주장에, 결과 층은 어떤 개입 뒤 불이 켜지는가를 본다.", mentions: ["고치면 끝", "결과", "켜지는가"] },
    { box: ["개념", "정상의 뜻"], from: 1, label: "개념", title: "‘정상’이 가리키는 것", subtitle: "둘째 층", takeaway: "**개념** 층은 **정상의 뜻**을 가린다", narration: "개념 층은 정상의 뜻이 밝기인지 시간인지 보행 안전인지 분명히 한다.", mentions: ["개념", "정상의 뜻"] },
    { box: ["경험", "시야·불안"], from: 2, label: "경험", title: "보행자에게 나타나는 것", subtitle: "셋째 층", takeaway: "**경험** 층은 **시야·불안**과 움직임을 본다", narration: "경험 층은 어둠과 빛이 보행자의 시야·불안과 움직임에 어떻게 나타나는지 기술한다.", mentions: ["경험", "시야·불안"] },
    { box: ["역사", "정책·권력"], from: 3, label: "역사", title: "문제의 경계를 만든 것", subtitle: "넷째 층", takeaway: "**역사** 층은 **정책·권력**이 그은 경계를 묻는다", narration: "역사 층은 설치와 치안 정책, 장애인 접근, 요금과 도시의 정책·권력이 문제의 경계를 만든 과정을 묻는다.", mentions: ["역사", "정책·권력"] },
  ]),
};

export const MM_CASE_SHORT: ShortExplainerSpec = {
  id: "ph-mm-case",
  tag: "세 번의 개입",
  question: "7일이면 안전할까?",
  scenes: grow("원인은 무엇?", [
    { box: ["전구 교체", "다시 꺼짐", "warn"], from: 0, label: "첫날", title: "전구를 바꿔도 꺼진다", subtitle: "(가정) 1차 개입", takeaway: "**전구 교체**는 **다시 꺼짐**으로 끝났다", narration: "(가정) 원인은 무엇이냐는 물음에 첫날 전구 교체를 해 보지만 다시 꺼짐.", mentions: ["원인은 무엇", "전구 교체", "다시 꺼짐"] },
    { box: ["배선 수리", "7일 점등"], from: 1, label: "둘째 날", title: "배선을 고치니 켜졌다", subtitle: "(가정) 2차 개입", takeaway: "**배선 수리** 뒤 **7일 점등**", narration: "둘째 날 배선 수리를 하자 7일 점등이 이어져 원인 가설이 좁혀진다.", mentions: ["배선 수리", "7일 점등"] },
    { box: ["센서 시간", "보행 중 안정"], from: 2, label: "셋째 날", title: "켜지는 시간을 바꾼다", subtitle: "(가정) 3차 개입", takeaway: "**센서 시간**을 바꾸자 **보행 중 안정**", narration: "셋째 날 센서 시간을 바꾸니 보행 중 안정적으로 켜졌다. 그래도 안전한 거리 전체가 증명된 것은 아니다.", mentions: ["센서 시간", "보행 중 안정"] },
  ]),
};

export const MM_PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-mm-pic",
  tag: "갈라진 길",
  question: "한 줄기의 역사일까?",
  scenes: grow("뜻은 어디에?", [
    { box: ["프래그머티즘", "탐구와 행동"], from: 0, label: "1870년대", title: "뜻을 행동 결과에 잇는다", subtitle: "퍼스·제임스·듀이", takeaway: "**프래그머티즘**은 뜻을 **탐구와 행동**에 잇는다", narration: "뜻은 어디에 있느냐는 물음에 퍼스·제임스·듀이의 프래그머티즘은 탐구와 행동의 결과를 가리킨다. 당장의 편리함은 아니다.", mentions: ["뜻은 어디에", "프래그머티즘", "탐구와 행동"] },
    { box: ["분석 철학", "여러 방법"], from: 0, label: "분석", title: "분석도 갈래가 여럿", subtitle: "프레게·러셀·무어 이후", takeaway: "**분석 철학**도 **여러 방법**으로 갈렸다", narration: "프레게·러셀·무어 이후의 분석 철학은 논리 분석, 일상 언어, 과학과 자연주의 같은 여러 방법으로 갈렸다.", mentions: ["분석 철학", "여러 방법"] },
    { box: ["현상학", "경험의 구조"], from: 0, label: "현상학", title: "경험이 주어지는 구조", subtitle: "후설과 그 뒤", takeaway: "**현상학**은 **경험의 구조**를 기술했다", narration: "후설의 현상학은 경험의 구조를 기술했고 하이데거·슈타인·메를로퐁티 등이 저마다 다르게 발전시켰다.", mentions: ["현상학", "경험의 구조"] },
  ]),
};

export const MM_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-mm-need",
  tag: "두 상자",
  question: "둘로 나누면 될까?",
  scenes: grow("둘 중 하나?", [
    { box: ["분석 철학", "명료한 논증"], from: 0, label: "분석", title: "이름표가 말하는 모습", subtitle: "거친 대비 ①", takeaway: "**분석 철학**은 **명료한 논증**만 한 것이 아니다", narration: "둘 중 하나라는 주장에서 분석 철학에는 명료한 논증이라는 이름표가 붙지만 역사·정치·일상 언어도 연구했다.", mentions: ["둘 중 하나", "분석 철학", "명료한 논증"] },
    { box: ["대륙 철학", "역사와 삶"], from: 0, label: "대륙", title: "다른 쪽 이름표", subtitle: "거친 대비 ②", takeaway: "**대륙 철학**에 붙는 **역사와 삶**도 거칠다", narration: "대륙 철학에는 역사와 삶이라는 이름표가 붙지만 현상학도 엄격한 분석을 했다.", mentions: ["대륙 철학", "역사와 삶"] },
    { box: ["실제 한 일", "질문과 증거"], label: "실제", title: "이름보다 한 일을 적는다", subtitle: "가로등 앞에서", takeaway: "**실제 한 일**, 곧 **질문과 증거**를 적는다", narration: "이름표보다 실제 한 일, 곧 어떤 질문과 증거를 썼는지 적는 편이 정확하다.", mentions: ["실제 한 일", "질문과 증거"] },
  ]),
};

export const MM_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-mm-name",
  tag: "세 이름",
  question: "각각 무엇을 볼까?",
  scenes: grow("정상이란?", [
    { box: ["격률", "결과의 차이"], from: 0, label: "격률", title: "참이면 무엇이 달라지나", subtitle: "프래그머틱 격률", takeaway: "**격률**은 예상되는 **결과의 차이**를 본다", narration: "정상이란 무엇인지, 프래그머틱 격률은 그 개념이 참일 때 탐구와 행동에 생길 결과의 차이로 풀어 본다.", mentions: ["정상이란", "격률", "결과의 차이"] },
    { box: ["개념 분석", "구조와 전제"], from: 0, label: "분석", title: "문장의 속을 연다", subtitle: "개념 분석", takeaway: "**개념 분석**은 **구조와 전제**를 드러낸다", narration: "개념 분석은 문장과 논증의 숨은 구조와 전제, 사용 규칙을 분명히 한다.", mentions: ["개념 분석", "구조와 전제"] },
    { box: ["현상학 기술", "나타나는 모습"], from: 0, label: "기술", title: "이론보다 먼저 적는다", subtitle: "현상학적 기술", takeaway: "**현상학 기술**은 **나타나는 모습**을 살핀다", narration: "현상학 기술은 대상이 몸과 의식에 나타나는 모습, 곧 관점·시간·배경을 이론보다 먼저 살핀다.", mentions: ["현상학 기술", "나타나는 모습"] },
  ]),
};

export const MM_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-mm-src",
  tag: "앎과 행위",
  question: "쓸모 있으면 참일까?",
  scenes: grow("켜지면 옳다?", [
    { box: ["아는 일", "행위와 함께"], from: 0, label: "전통", title: "앎은 행위와 붙어 있다", subtitle: "Stanford 철학백과", takeaway: "**아는 일**은 **행위와 함께** 간다", narration: "켜지면 옳다는 주장을 보기 전에, 프래그머티즘에서 아는 일은 세계 안의 행위와 함께 간다.", mentions: ["켜지면 옳다", "아는 일", "행위와 함께"] },
    { box: ["켜진 결과", "중요한 증거"], from: 1, label: "증거", title: "결과는 증거가 된다", subtitle: "가로등 수리", takeaway: "**켜진 결과**는 **중요한 증거**다", narration: "가로등을 고쳐 켜진 결과는 중요한 증거다. 다만 어느 수단이든 정당화하지는 않는다.", mentions: ["켜진 결과", "중요한 증거"] },
    { box: ["더 볼 것", "피해·재시험", "warn"], from: 2, label: "경계", title: "결과만으로는 모자란다", subtitle: "탐구 공동체", takeaway: "**더 볼 것**은 **피해·재시험**이다", narration: "더 볼 것은 장기 결과와 다른 사람의 피해·재시험이 가능한 탐구 공동체다.", mentions: ["더 볼 것", "피해·재시험"] },
  ]),
};

export const MM_COMPARE_SHORT: ShortExplainerSpec = {
  id: "ph-mm-comp",
  tag: "두 분석",
  question: "무엇을 보존할까?",
  scenes: grow("분석은 같다?", [
    { box: ["러셀", "기술 이론"], from: 0, label: "러셀", title: "명제의 속을 분석한다", subtitle: "Stanford 분석 개념사", takeaway: "**러셀**의 **기술 이론**은 명제 구조를 밝혔다", narration: "분석은 같다는 주장에 맞서, 러셀의 기술 이론은 명제의 논리 구조를 밝혔다.", mentions: ["분석은 같다", "러셀", "기술 이론"] },
    { box: ["후설", "현상학적 환원"], from: 0, label: "후설", title: "경험의 의미를 분석한다", subtitle: "비슷한 시기", takeaway: "**후설**의 **현상학적 환원**은 의미 구조를 본다", narration: "비슷한 시기 후설의 현상학적 환원은 경험이 의미를 얻는 구조를 밝혔다.", mentions: ["후설", "현상학적 환원"] },
    { box: ["후대 갈래", "해석·비판 등"], label: "이후", title: "세 방법은 입구일 뿐", subtitle: "20세기 전체는 더 넓다", takeaway: "**후대 갈래**에는 **해석·비판 등**이 더 있다", narration: "후대 갈래로 일상 언어·자연주의·해석·비판 등이 더 생겼으니 세 방법만으로 20세기를 닫지 않는다.", mentions: ["후대 갈래", "해석·비판 등"] },
  ]),
};

export const MM_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-mm-lim",
  tag: "보이는 범위",
  question: "이것이 전부일까?",
  scenes: grow("세 가지면 전부?", [
    { box: ["두 이름", "영어권 대학"], from: 0, label: "구분", title: "구분이 강해진 자리", subtitle: "분석·대륙", takeaway: "**두 이름**은 **영어권 대학**에서 강해졌다", narration: "세 가지면 전부냐고 묻는다. 분석·대륙이라는 두 이름은 특히 영어권 대학 제도에서 강해졌다.", mentions: ["세 가지면 전부", "두 이름", "영어권 대학"] },
    { box: ["밀려난 작업", "주변으로", "warn"], from: 1, label: "주변", title: "같은 때의 다른 철학", subtitle: "지역과 여성 철학자", takeaway: "**밀려난 작업**은 **주변으로** 갔다", narration: "인도·중국·일본·아프리카·라틴아메리카의 철학과 여성 철학자의 작업이 주변으로 밀려났다.", mentions: ["밀려난 작업", "주변으로"] },
    { box: ["남은 갈래", "별도의 글"], label: "남은 일", title: "가로등은 설명용 장면", subtitle: "각 전통 전체가 아님", takeaway: "**남은 갈래**에는 **별도의 글**이 필요하다", narration: "비판이론·실존주의·해석학·논리실증주의·일상 언어 철학 같은 남은 갈래는 별도의 글이 있어야 한다.", mentions: ["남은 갈래", "별도의 글"] },
  ]),
};
