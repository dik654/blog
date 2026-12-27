// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/logical-empiricism-observation-confirmation-and-theory-language.
 * 장 그림 ph-critique의 "관찰과 법칙" 칸(C1·R0, 중심 222,25)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이고
 * 둘째 줄이 지금 따질 주장이다. 경보 시험 10회와 1.5도 오차는 본문의 설명용 가정이다.
 */
const ZOOM = {
  path: ["3권 철학사", "확인과 비판", "관찰과 법칙"],
  origin: { x: 222, y: 25 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 주장 한 줄(왼쪽 위)에서 두 상자로 읽는다. link는 두 상자 사이에 관계가 있는지를 정한다. */
function diagram(claim: string, a: Box, b: Box, link: "fork" | "chain") {
  return {
    nodes: [
      { id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
      { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: a[2] ?? "base" },
      { id: "b", label: b[0], role: b[1], x: C[0], y: R[2], tone: b[2] ?? "accent" },
    ] satisfies ShortNode[],
    edges: link === "chain" ? [{ from: "claim", to: "a" }, { from: "a", to: "b" }] : [{ from: "claim", to: "a" }, { from: "claim", to: "b" }],
    pulses: [{ from: "claim", to: "a", kind: "request" as const }],
    highlight: ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-le-art",
  tag: "경보 시험",
  question: "8번 맞으면 법칙일까?",
  scenes: [
    {
      label: "시험",
      title: "열 번 중 여덟 번",
      subtitle: "1절 · (가정) 경보",
      diagram: { ...diagram("20도 넘으면 울림", ["시험 10회", "맞음 8·틀림 2"], ["먼저 확인", "보정·전원·기준"], "chain"), zoom: ZOOM },
      takeaway: "**시험 10회** 뒤에는 **먼저 확인**할 것이 있다",
      narration: "20도 넘으면 울림이라는 주장에 시험 10회는 맞음 8·틀림 2였다. 판정 전에 먼저 확인할 것은 보정·전원·기준이다.",
      mentions: ["20도 넘으면 울림", "시험 10회", "먼저 확인"],
    },
    {
      label: "묶음",
      title: "예측을 내는 조건들",
      subtitle: "2절 · 기록과 가정",
      diagram: diagram("울려야 한다", ["표시창 21.0", "안 울림", "warn"], ["함께 쓴 가정", "센서·전원·규칙"], "fork"),
      takeaway: "**표시창 21.0**의 침묵은 **함께 쓴 가정**까지 의심한다",
      narration: "울려야 한다는 예측과 달리 표시창 21.0에서 안 울림이 나왔다. 함께 쓴 가정인 센서·전원·규칙도 검사할 후보다.",
      mentions: ["울려야 한다", "표시창 21.0", "함께 쓴 가정"],
    },
    {
      label: "보정",
      title: "21.0도가 19.5도로",
      subtitle: "3절 · +1.5도 오차",
      diagram: diagram("20도를 넘었다", ["표시 1.5 높음", "실패 2회 모두"], ["실제 19.5", "입력 불성립"], "chain"),
      takeaway: "**표시 1.5 높음**을 빼면 **실제 19.5**다",
      narration: "20도를 넘었다는 입력을 다시 본다. 실패 2회 모두 표시 1.5 높음이었다면 시험 3은 실제 19.5로 입력 불성립이다. 그래도 법칙이 증명된 것은 아니다.",
      mentions: ["20도를 넘었다", "표시 1.5 높음", "실제 19.5"],
    },
    {
      label: "학단",
      title: "한 목소리가 아니었다",
      subtitle: "4절 · 빈 학단",
      diagram: diagram("검증되면 뜻 있음", ["관찰 문장", "개인·공적 다툼"], ["과학 통일", "물리 언어 여부"], "fork"),
      takeaway: "**관찰 문장**과 **과학 통일**을 두고 갈렸다",
      narration: "검증되면 뜻 있음이라는 구호 하나로는 부족하다. 관찰 문장은 개인·공적 다툼이 있었고 과학 통일은 물리 언어 여부가 갈렸다.",
      mentions: ["검증되면 뜻 있음", "관찰 문장", "과학 통일"],
    },
    {
      label: "법칙",
      title: "다 볼 수 없는 문장",
      subtitle: "5절 · 검증과 확인",
      diagram: diagram("금속은 열에 팽창", ["완전 검증", "법칙이 밀려남", "warn"], ["점진적 확인", "지지의 정도"], "chain"),
      takeaway: "**완전 검증** 대신 **점진적 확인**을 따진다",
      narration: "금속은 열에 팽창한다는 법칙은 완전 검증만 요구하면 법칙이 밀려남을 겪는다. 그래서 점진적 확인, 곧 지지의 정도를 본다.",
      mentions: ["금속은 열에 팽창", "완전 검증", "점진적 확인"],
    },
    {
      label: "이름",
      title: "세 가지 작업 단위",
      subtitle: "6절 · 용어",
      diagram: diagram("센서가 쟀다", ["관찰 문장", "조건 있는 기록"], ["이론 언어", "안 보이는 대상"], "fork"),
      takeaway: "**관찰 문장**과 **이론 언어**를 구분한다",
      narration: "센서가 쟀다는 말에서 관찰 문장은 조건 있는 기록이고, 이론 언어는 안 보이는 대상까지 담는다. 둘을 잇는 지지 관계가 확인이다.",
      mentions: ["센서가 쟀다", "관찰 문장", "이론 언어"],
    },
    {
      label: "재시험",
      title: "어긋난 곳을 찾는다",
      subtitle: "7절 · 예측과 수정",
      diagram: diagram("경보가 울린다", ["공통 조건", "실패 2회에서"], ["새 예측", "고치기 전에 적기"], "chain"),
      takeaway: "**공통 조건**을 찾고 **새 예측**을 먼저 적는다",
      narration: "경보가 울린다는 예측이 어긋나면 실패 2회에서 공통 조건을 찾는다. 보정 뒤의 새 예측은 결과를 보기 전에 먼저 적는다.",
      mentions: ["경보가 울린다", "공통 조건", "새 예측"],
    },
    {
      label: "개관",
      title: "운동은 더 넓었다",
      subtitle: "8절 · SEP",
      diagram: diagram("모두 같은 원리", ["SEP 개관", "입장이 달랐다"], ["여러 전략", "규칙·문법 조사"], "fork"),
      takeaway: "**SEP 개관**은 **여러 전략**을 보여 준다",
      narration: "모두 같은 원리라는 그림은 SEP 개관에서 바로잡힌다. 입장이 달랐다. 반형이상학에도 규칙·문법 조사 같은 여러 전략이 있었다.",
      mentions: ["모두 같은 원리", "SEP 개관", "여러 전략"],
    },
    {
      label: "두 언어",
      title: "형식과 일상",
      subtitle: "9절 · 진단 도구",
      diagram: diagram("형식이 답이다", ["카르납", "구문과 틀 선택"], ["Austin 등", "실제 쓰임"], "fork"),
      takeaway: "**카르납**과 **Austin 등**은 문제를 다르게 봤다",
      narration: "형식이 답이다라고 끝낼 수 없다. 카르납은 구문과 틀 선택을, Austin 등은 실제 쓰임을 살폈다.",
      mentions: ["형식이 답이다", "카르납", "Austin 등"],
    },
    {
      label: "조건",
      title: "관찰에도 규칙이 있다",
      subtitle: "10절 · 장비와 공동체",
      diagram: diagram("관찰은 중립적", ["이론·규칙", "표시와 보정표"], ["공동 검사", "반복·교차 보정"], "chain"),
      takeaway: "**이론·규칙**이 섞여도 **공동 검사**는 가능하다",
      narration: "관찰은 중립적일까? 표시와 보정표에는 이론·규칙이 들어 있다. 그래도 공동 검사, 곧 반복·교차 보정으로 다툴 수 있다.",
      mentions: ["관찰은 중립적", "이론·규칙", "공동 검사"],
    },
  ],
};
