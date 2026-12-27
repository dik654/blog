import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/model-selection-bias의 절 머리 흐름 그림. 숫자와 조건은 해당 절 본문의 값이다. */
type Step = readonly [box: string, role: string, title: string, takeaway: string, narration: string];

/** 구체물 아래로 상자가 놓이는 순서(지그재그). */
const SLOTS = [[C[1], R[1]], [C[0], R[2]], [C[1], R[3]], [C[0], R[3]]] as const;

/** 구체물 하나에서 시작해 장면마다 상자 하나를 잇는다. */
function scenes(subtitle: string, object: readonly [string, string], steps: readonly Step[]) {
  return steps.map(([box, , title, takeaway, narration], index) => {
    const nodes: ShortNode[] = [
      { id: "obj", label: object[0], role: object[1], x: C[0], y: R[0], tone: "store" },
      ...steps.slice(0, index + 1).map(([label, role], i): ShortNode => ({
        id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === index ? "accent" : "base",
      })),
    ];
    const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
    const last = edges[edges.length - 1];
    return {
      label: box,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [`n${index}`] },
      takeaway,
      narration,
      mentions: [box],
    };
  });
}

export const MSB_FLOW: ShortExplainerSpec = {
  id: "msb-flow",
  tag: "2절 흐름",
  question: "무엇을 순서대로 하나?",
  scenes: scenes("2절 · 네 순서", ["세 후보", "A·B·C"], [
    ["후보 고정", "비교 조건도", "후보와 비교 조건부터 정한다", "**후보 고정**이 점수보다 먼저다", "후보 고정 단계에서는 무엇을 어떤 조건으로 비교할지 먼저 정한다."],
    ["점수 관측", "한 자료에서", "한 자료에서 점수를 관측한다", "**점수 관측**은 선택에 쓰인다", "점수 관측은 정해 둔 자료 하나로 후보마다 점수를 얻는 일이다."],
    ["최고 선택", "설정 고정", "높은 후보를 골라 고정한다", "**최고 선택** 뒤에는 설정을 바꾸지 않는다", "최고 선택에서는 가장 높은 후보를 고르고 설정을 고정한다."],
    ["새 자료", "선택에 안 씀", "선택에 안 쓴 자료로 확인한다", "**새 자료**도 보고 바꾸면 선택 자료다", "새 자료는 선택에 쓰지 않은 평가이며, 이것을 보고 또 바꾸면 다시 선택 자료가 된다."],
  ]),
};

export const MSB_INSIDE: ShortExplainerSpec = {
  id: "msb-inside",
  tag: "4절 나누기",
  question: "0.74 안에 무엇이?",
  scenes: scenes("4절 · B의 관측", ["후보 B", "관측 0.74"], [
    ["평균 0.70", "B의 실제 값", "B의 평균은 0.70으로 가정한다", "**평균 0.70**은 업무에선 알 수 없다", "평균 0.70은 B가 평가 분포에서 얻는 값으로 둔 가정이다."],
    ["흔들림", "이번엔 +0.04", "이번 시행은 0.04 높게 나왔다", "**흔들림**은 표본과 학습 무작위성에서 온다", "흔들림은 평가 표본과 학습의 무작위성 등이 만든 몫이며 B는 이번에 0.04 높았다."],
    ["관측 0.74", "둘이 섞인 값", "0.74에는 둘이 함께 들어 있다", "**관측 0.74**만 보면 둘을 못 가른다", "관측 0.74에는 B의 평균과 그 시행의 몫이 함께 들어 있다."],
    ["최고만 남김", "A는 버려짐", "선택은 평가와 별개의 동작이다", "**최고만 남김**이 보고값을 올린다", "최고만 남김 단계에서 음의 몫을 받은 A는 버려지고 양의 몫이 큰 B가 남는다."],
  ]),
};

export const MSB_FRESH: ShortExplainerSpec = {
  id: "msb-fresh",
  tag: "5절 새 검증",
  question: "다시 읽으면 새 검증?",
  scenes: scenes("5절 · B를 고른 뒤", ["후보 B", "최고 0.74"], [
    ["B 고정", "0.74로 골랐음", "먼저 B를 고정한다", "**B 고정**이 새 평가의 출발이다", "B 고정은 0.74를 보고 고른 후보를 더 바꾸지 않는 것이다."],
    ["같은 자료", "다시 0.74", "같은 자료는 재현만 해 준다", "**같은 자료**는 우연을 못 떼어 낸다", "같은 자료에서 다시 계산하면 산출 과정은 재현되지만 우연은 그대로 남는다."],
    ["새 자료", "값은 흔들림", "새 자료가 새 정보를 준다", "**새 자료** 점수도 0.70은 아닐 수 있다", "새 자료의 평가는 선택 당시의 우연과 분리되지만 그 점수도 흔들린다."],
    ["반복 평균", "한 번과 구분", "한 번의 시험과 평균은 다르다", "**반복 평균**과 한 번의 점수를 구분한다", "반복 평균은 여러 번 되풀이했을 때의 값이라 한 번의 시험 결과와 다르다."],
  ]),
};

export const MSB_TERMS: ShortExplainerSpec = {
  id: "msb-terms",
  tag: "6절 이름",
  question: "무슨 이름이 붙나?",
  scenes: scenes("6절 · 세 가지 이름", ["세 후보", "A·B·C"], [
    ["true score", "후보의 평균", "평균에는 실제 점수라는 이름", "**true score**는 평가 분포의 평균이다", "true score는 후보가 평가 분포에서 얻는 평균이다."],
    ["noise", "평균과의 차이", "벗어난 값은 검증 잡음", "**noise**는 이번 관측의 몫이다", "noise는 이번 관측이 평균에서 벗어난 값이다."],
    ["argmax", "번호를 고름", "고르는 연산과 점수는 다르다", "**argmax**는 어느 후보인지를 고른다", "argmax는 가장 높은 후보의 번호를 고르는 연산이며 보고할 점수값과는 구분한다."],
    ["optimism", "보고의 낙관", "최고값 보고는 낙관이 된다", "**optimism**은 고른 값이 높아 보이는 현상", "selection optimism은 관측 최고값을 고르며 보고 점수가 낙관적으로 보이는 현상이다."],
  ]),
};

export const MSB_PAPER: ShortExplainerSpec = {
  id: "msb-paper",
  tag: "8절 논문",
  question: "기록에 무엇을 남기나?",
  scenes: scenes("8절 · 실험 기록", ["후보 B", "관측 0.74"], [
    ["선택 기준", "유한 자료", "기준 자체에도 과적합한다", "**선택 기준**의 분산이 중요하다", "선택 기준은 유한한 자료에서 계산하므로 그 자체에 과적합할 수 있다."],
    ["시도 순서", "A·B·C", "무엇을 어떤 순서로 해 봤나", "**시도 순서**를 남긴다", "시도 순서에는 후보 A·B·C와 같은 자료를 몇 번 봤는지를 함께 적는다."],
    ["동결 시점", "설정·모델", "언제 고정했는지 남긴다", "**동결 시점** 뒤의 후보는 새 탐색이다", "동결 시점을 적어 두면 최고점을 본 뒤 만든 후보가 처음 비교와 다른 절차임이 드러난다."],
    ["외부 분할", "절차째 평가", "선택 절차 전체를 다시 돌린다", "**외부 분할**로 성능 범위를 확인한다", "외부 분할 안에서 선택 절차 전체를 다시 실행하면 성능의 범위를 확인할 수 있다."],
  ]),
};

export const MSB_LIMIT: ShortExplainerSpec = {
  id: "msb-limit",
  tag: "9절 한계",
  question: "편향 크기를 정하나?",
  scenes: scenes("9절 · 달라지는 조건", ["후보 B", "0.70+0.04"], [
    ["후보 상관", "함께 흔들림", "후보끼리 얼마나 함께 움직이나", "**후보 상관**에 따라 차이가 달라진다", "후보 상관이 크면 같은 잡음을 받으므로 최고값의 이득이 달라진다."],
    ["자료 크기", "분포와 함께", "평가 자료의 크기와 분포", "**자료 크기**와 분포도 차이를 바꾼다", "자료 크기와 분포, 학습 무작위성도 흔들림의 크기를 바꾼다."],
    ["탐색 방식", "결과를 활용", "이전 결과를 쓰면 더 넓어진다", "**탐색 방식**이 선택 절차를 정한다", "탐색 방식이 전처리와 지표까지 고르면 선택 절차가 넓어진다."],
    ["분포 이동", "다른 문제", "새 국가·시점은 따로 본다", "**분포 이동**은 별도 검증이 필요하다", "분포 이동은 최고값 편향과 다른 문제라 새 국가나 시점에서 따로 검증한다."],
  ]),
};

export const MSB_REVIEW: ShortExplainerSpec = {
  id: "msb-review",
  tag: "10절 확인",
  question: "세 가지를 답하나?",
  scenes: scenes("10절 · 확인 질문", ["세 후보", "A·B·C"], [
    ["어느 후보", "3절", "0.69·0.74·0.71 중 무엇을?", "**어느 후보**인지와 차이를 답해 본다", "어느 후보를 고르며 낙관 차이가 얼마인지 먼저 답해 본다."],
    ["최고 평균", "7절", "두 후보의 최고값 평균은?", "**최고 평균**과 한 시행을 구분한다", "최고 평균은 두 독립 후보의 네 경우에서 나온다."],
    ["재현 0.74", "5절", "같은 자료의 0.74는 새 평가일까", "**재현 0.74**가 검증인지 판단한다", "재현 0.74가 선택에 쓰지 않은 평가를 하나 더한 것인지 판단해 본다."],
  ]),
};
