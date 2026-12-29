import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/hyperparameter-tuning의 절 머리 흐름 그림. 구체물은 설정 A·B·C다.
 * 절 본문 앞에서 그 절의 흐름을 먼저 보인다. 숫자는 모두 해당 절 본문의 값(대부분 설명용 가정)이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, from: string, tone?: ShortNode["tone"]];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  /** 앞에서부터 그림에 놓는 상자 수 */
  show: number;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  /** 이 장면에서 바뀌는 상자의 역할 말 */
  roles?: Readonly<Record<string, string>>;
}

/** 상자를 장면마다 앞에서부터 더해 가며 from → 자기 선을 잇는다. 마지막으로 더한 상자가 켜진다. */
function flow(tag: string, question: string, boxes: readonly Box[], steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map(({ show, roles, ...text }) => {
      const shown = boxes.slice(0, show);
      const nodes = shown.map(([key, label, role, col, row, , tone], i): ShortNode => ({ id: key, label, role: roles?.[key] ?? role, x: C[col], y: R[row], tone: tone ?? (i === shown.length - 1 ? "accent" : "base") }));
      const edges = shown.filter((box) => box[5] !== "").map((box) => ({ from: box[5], to: box[0] }));
      const last = edges[edges.length - 1];
      return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [shown[shown.length - 1][0]] } };
    }),
  };
}

export const HPO_OVERVIEW: ShortExplainerSpec = {
  id: "hpo-overview",
  ...flow(
  "1절 두 시험",
  "숫자만 남기면?",
  [
    ["abc", "설정 셋", "A·B·C", 0, 0, ""],
    ["best", "최저 손실", "숫자 하나", 0, 1, "abc", "warn"],
    ["lost", "시도 수", "알 수 없음", 1, 1, "best", "warn"],
    ["keep", "함께 남김", "시도·조건", 1, 2, "lost"],
  ],
  [
    { label: "여러 설정", title: "학습률을 바꾸면 결과도 달라진다", subtitle: "설정 셋을 시험", show: 2, takeaway: "**설정 셋**을 같은 자료에서 견준다", narration: "학습률과 깊이를 바꾸면 결과가 달라진다. 설정 셋을 시험해 비교하는 데서 시작한다.", mentions: ["설정 셋"] },
    { label: "숫자만", title: "가장 좋은 숫자만 남기면 내력이 사라진다", subtitle: "무엇이 빠지나", show: 3, takeaway: "**최저 손실** 하나로는 시도 수를 모른다", narration: "최저 손실만 남기면 시도 수와 고른 조건을 알 수 없다.", mentions: ["최저 손실", "시도 수"] },
    { label: "남길 것", title: "시도와 조건을 함께 남긴다", subtitle: "선택과 보고", show: 4, takeaway: "**함께 남김**이 있어야 결과를 읽는다", narration: "몇 번 시도했고 어떤 조건이었는지 함께 남김으로써 선택과 보고를 나눈다.", mentions: ["함께 남김"] },
  ],
  ),
};

export const HPO_CASE: ShortExplainerSpec = {
  id: "hpo-case",
  ...flow(
  "3절 세 후보",
  "B의 값은 둘?",
  [
    ["abc", "A·B·C", "학습률만 다름", 0, 0, ""],
    ["loss", "선택 손실", ".24·.20·.22", 0, 1, "abc"],
    ["b", "B 선택", "0.20", 1, 1, "loss"],
    ["new", "독립 평가", "0.23", 1, 2, "b"],
  ],
  [
    { label: "조건", title: "학습률만 다르게 두고 조건을 맞춘다", subtitle: "2,000번 갱신", show: 2, takeaway: "**A·B·C**의 비용은 10 GPU분씩이다", narration: "A·B·C는 같은 분할과 계산법, 2,000번 갱신과 같은 seed 정책을 쓴다.", mentions: ["A·B·C"] },
    { label: "점수", title: "선택 손실이 가장 작은 B를 고른다", subtitle: "작을수록 좋다", show: 3, takeaway: "30 GPU분을 다 쓰고 **B 선택**이 나온다", narration: "세 후보에 10 GPU분씩, 30 GPU분을 다 쓴다. 선택 손실이 0.24, 0.20, 0.22라서 B 선택이 나온다.", mentions: ["선택 손실", "B 선택"] },
    { label: "새 시험", title: "따로 평가한 0.23을 0.20과 함께 남긴다", subtitle: "두 값", show: 4, takeaway: "**독립 평가** 0.23은 고를 때 본 값이 아니다", narration: "고른 B 절차를 굳혀 독립 평가를 하면 0.23이다. 두 값을 함께 남긴다.", mentions: ["독립 평가"] },
  ],
  ),
};

export const HPO_STUDY: ShortExplainerSpec = {
  id: "hpo-study",
  ...flow(
  "4절 기록",
  "0.23의 내력은?",
  [
    ["cfg", "설정 기록", "학습률·조건", 0, 0, ""],
    ["run", "실행 기록", "점수·비용", 0, 1, "cfg"],
    ["pick", "선택 기록", "본 점수표", 1, 1, "run"],
    ["final", "마지막 평가", "0.23", 1, 2, "pick"],
  ],
  [
    { label: "설정", title: "설정에는 학습률과 고정 조건을 적는다", subtitle: "실행마다 번호", show: 2, takeaway: "**실행 기록**은 고유 번호를 갖는다", narration: "설정 기록에 학습률과 고정 조건을 적고, 실행 기록에는 자료와 갱신 수, 점수와 비용을 적는다.", mentions: ["설정 기록", "실행 기록"] },
    { label: "실패", title: "실패한 실행도 지우지 않는다", subtitle: "이력을 남긴다", show: 2, takeaway: "실패와 재시도도 **실행 기록**에 남는다", narration: "실패했거나 다시 돌린 실행 기록도 지우지 않고 남긴다.", mentions: ["실행 기록"] },
    { label: "연결", title: "선택과 마지막 평가를 잇는다", subtitle: "점수표와 결정", show: 4, takeaway: "**선택 기록** 뒤에 **마지막 평가**가 붙는다", narration: "B를 고른 선택 기록에 A·B·C 점수표를 잇고, 그 뒤에 마지막 평가를 붙인다.", mentions: ["선택 기록", "마지막 평가"] },
  ],
  ),
};

export const HPO_FAIR: ShortExplainerSpec = {
  id: "hpo-fair",
  ...flow(
  "5절 학습량",
  "무엇이 섞이나?",
  [
    ["a", "A", "2,000번", 0, 0, ""],
    ["b", "B", "20,000번", 0, 1, "a", "warn"],
    ["mix", "섞인 차이", "학습률+학습량", 1, 1, "b", "warn"],
    ["fix", "갱신 고정", "후보마다 같게", 1, 2, "mix"],
  ],
  [
    { label: "차이", title: "갱신 수가 다른 두 후보를 놓는다", subtitle: "A와 B", show: 2, takeaway: "**A**와 **B**의 갱신 수가 열 배 다르다", narration: "A는 2,000번, B는 20,000번 갱신했다고 하자.", mentions: ["A", "B"] },
    { label: "섞임", title: "점수 차이에 두 원인이 섞인다", subtitle: "무엇의 효과인가", show: 3, takeaway: "**섞인 차이**로는 학습률을 판단할 수 없다", narration: "A와 B의 점수 차이는 섞인 차이라서 학습률의 효과만 떼어 낼 수 없다.", mentions: ["섞인 차이", "A", "B"] },
    { label: "고정", title: "갱신 수를 고정해 학습률만 바꾼다", subtitle: "같은 조건", show: 4, takeaway: "**갱신 고정**은 비용이 늘 같다는 뜻은 아니다", narration: "갱신 고정으로 학습률만 비교한다. 갱신 수가 같아도 처리 토큰까지 늘 같지는 않다.", mentions: ["갱신 고정"] },
  ],
  ),
};

export const HPO_TERMS: ShortExplainerSpec = {
  id: "hpo-terms",
  ...flow(
  "6절 용어",
  "값 한 벌의 이름은?",
  [
    ["hp", "학습률", "시험 전 정함", 0, 0, ""],
    ["cfg", "값 한 벌", "configuration", 0, 1, "hp"],
    ["trial", "한 번 실행", "Trial", 1, 1, "cfg"],
    ["study", "실행 모음", "Study", 1, 2, "trial"],
  ],
  [
    { label: "hyper", title: "시험 전에 정하는 값이 hyperparameter다", subtitle: "가중치와 구별", show: 2, takeaway: "**학습률**은 학습 중에 안 바뀐다", narration: "학습률처럼 시험 전에 정하는 값이 hyperparameter이고, 학습하며 바뀌는 가중치는 parameter다.", mentions: ["학습률"] },
    { label: "묶음", title: "값 한 벌을 configuration이라 부른다", subtitle: "한 벌의 값", show: 2, takeaway: "**값 한 벌**이 configuration이다", narration: "학습률과 다른 값을 묶은 값 한 벌이 configuration이다.", mentions: ["값 한 벌"] },
    { label: "실행", title: "한 번 실행과 그 모음에 이름을 붙인다", subtitle: "Trial과 Study", show: 4, takeaway: "**실행 모음**이 Study다", narration: "configuration을 정해진 조건에서 평가하는 한 번 실행이 Trial이고, 실행 모음이 Study다.", mentions: ["실행 모음", "한 번 실행"] },
  ],
  ),
};

export const HPO_PAPER: ShortExplainerSpec = {
  id: "hpo-paper",
  ...flow(
  "9절 식(4)",
  "논문은 무엇을 고르나?",
  [
    ["set", "후보 집합", "실제 시험한 것", 0, 0, ""],
    ["psi", "Ψ 값", ".24·.20·.22", 0, 1, "set"],
    ["pick", "λ̂", "B", 1, 1, "psi"],
    ["limit", "보장 없음", "미관측 설정", 1, 2, "pick", "warn"],
  ],
  [
    { label: "후보", title: "식은 시험한 유한한 후보 위에서 정의된다", subtitle: "282쪽 식(4)", show: 2, takeaway: "**후보 집합**에 A·B·C를 넣는다", narration: "논문의 식은 후보 집합의 Ψ 값을 견준다. 넣는 것은 실제로 시험한 설정이다.", mentions: ["후보 집합", "Ψ 값"] },
    { label: "선택", title: "가장 작은 값의 설정이 λ̂다", subtitle: "이상적 최적과 구별", show: 3, takeaway: "**λ̂**는 B다", narration: "Ψ 값이 0.24, 0.20, 0.22면 λ̂는 B다. 전 공간의 최적과는 근사 기호로 구별한다.", mentions: ["λ̂", "Ψ 값"] },
    { label: "한계", title: "관측 못 한 설정과 미래 위험은 모른다", subtitle: "식이 말하지 않는 것", show: 4, takeaway: "미래 위험과 같다는 **보장 없음**", narration: "이 식은 0.20이 실제 미래 위험과 같다는 보장 없음이라는 한계가 있고, 관측하지 않은 설정의 점수도 알 수 없다.", mentions: ["보장 없음"] },
  ],
  ),
};

export const HPO_OUTER: ShortExplainerSpec = {
  id: "hpo-outer",
  ...flow(
  "10절 재선택",
  "0.23을 보고 고치면?",
  [
    ["score", "평가 0.23", "독립 자료", 0, 0, ""],
    ["again", "다시 고름", "학습률 변경", 0, 1, "score", "warn"],
    ["rev", "개정 기록", "이유·공간", 1, 1, "again"],
    ["fresh", "새 독립 자료", "최종 확인", 1, 2, "rev"],
  ],
  [
    { label: "확인", title: "독립 평가 0.23을 본다", subtitle: "마지막 평가", show: 2, takeaway: "**평가 0.23**은 선택 뒤에 얻었다", narration: "고른 B를 독립 자료에서 평가해 평가 0.23을 얻었다.", mentions: ["평가 0.23"] },
    { label: "재선택", title: "보고 다시 고르면 자료가 선택에 들어온다", subtitle: "이미 본 결과", show: 3, takeaway: "**다시 고름** 뒤에는 그 자료를 마지막 시험이라 못 한다", narration: "평가를 보고 다시 고름이 일어나면 그 자료도 선택 과정이 되고, 개정 기록을 남긴다.", mentions: ["다시 고름", "개정 기록"] },
    { label: "새 자료", title: "새 독립 자료로 최종 성능을 확인한다", subtitle: "숨기지 않는다", show: 4, takeaway: "**새 독립 자료**를 마련해야 한다", narration: "이미 본 결과를 감추지 않고, 새 독립 자료에서 최종 성능을 다시 확인한다.", mentions: ["새 독립 자료"] },
  ],
  ),
};

export const HPO_BOUND: ShortExplainerSpec = {
  id: "hpo-bound",
  ...flow(
  "11절 한계",
  "최저 하나면 될까?",
  [
    ["many", "많은 후보", "우연한 최저", 0, 0, ""],
    ["seed", "seed 변동", "흔들림 확인", 0, 1, "many"],
    ["size", "평가 크기", "함께 본다", 1, 1, "seed"],
    ["random", "무작위 탐색", "축을 넓게", 1, 2, "size"],
  ],
  [
    { label: "우연", title: "후보가 많으면 우연히 좋은 점수가 늘어난다", subtitle: "선택용 점수", show: 2, takeaway: "**많은 후보**는 낙관을 키운다", narration: "많은 후보를 시험할수록 우연히 좋은 점수가 나올 수 있다.", mentions: ["많은 후보"] },
    { label: "확인", title: "seed 변동과 평가 크기를 함께 본다", subtitle: "안정성 점검", show: 3, takeaway: "최저값 하나로 안정성을 단정하지 않는다", narration: "seed 변동과 평가 크기를 함께 살핀다. 최저값 하나로는 선택이 안정적이라고 말하지 않는다.", mentions: ["seed 변동", "평가 크기"] },
    { label: "기준선", title: "무작위 탐색은 중요한 축을 다양하게 본다", subtitle: "원 논문의 분석", show: 4, takeaway: "**무작위 탐색**이 늘 최선인 것은 아니다", narration: "몇 축만 중요한 문제라면 무작위 탐색이 격자보다 그 축을 다양하게 본다. 모든 문제의 최선을 보장하지는 않는다.", mentions: ["무작위 탐색"] },
  ],
  ),
};
