import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/oof-risk-estimation의 절 머리 흐름 그림. 절 안 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 숫자는 해당 절 본문의 가정 값이다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 장면마다 상자 하나가 더 붙는다. 첫 장면은 두 상자, 마지막 장면은 네 상자다. */
function chain(boxes: readonly Box[], steps: readonly Step[]) {
  return steps.map(([label, title, subtitle, takeaway, narration], k) => {
    const nodes: ShortNode[] = boxes.slice(0, k + 2).map(([name, role], i) => ({ ...SLOTS[i], label: name, role, tone: i === k + 1 ? "accent" : "base" }));
    const edges = nodes.slice(1).map((node, i) => ({ from: SLOTS[i].id, to: node.id }));
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [SLOTS[k + 1].id] },
      takeaway,
      narration,
      mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
    };
  });
}

export const OOF_CONTRACT: ShortExplainerSpec = {
  id: "oofh-contract",
  tag: "2절 입출력",
  question: "어떤 순서로 하나?",
  scenes: chain(
    [["한 묶음", "학습에서 제외"], ["예측", "빼 둔 행만"], ["원래 자리", "행 ID로"], ["가중 평균", "정한 무게"]],
    [
      ["빼기", "한 묶음을 빼고 나머지로 배운다", "빼 둔 행만 예측", "**한 묶음**을 뺀 모델이 **예측**한다", "한 묶음을 평가용으로 빼고, 나머지로 배운 모델의 예측을 그 행에만 쓴다."],
      ["붙이기", "예측을 원래 위치에 붙인다", "자리를 바꿔 반복", "**원래 자리**에 답이 하나씩 모인다", "예측을 행 ID로 원래 자리에 돌려놓고 다른 묶음에서도 반복한다."],
      ["평균", "정답과 견줘 평균낸다", "처음 정한 가중치", "**가중 평균**은 모든 행이 채워진 뒤에 낸다", "원래 자리의 답을 정답과 견주고 처음 정한 무게로 가중 평균을 낸다."],
    ],
  ),
};

export const OOF_INSIDE: ShortExplainerSpec = {
  id: "oofh-inside",
  tag: "4절 출처",
  question: "어느 모델의 답인가?",
  scenes: chain(
    [["출력 한 줄", "행 ID"], ["묶음 ID", "어느 평가분"], ["학습 모델", "80행 또는 20행"], ["하나씩", "누락·중복 검사"]],
    [
      ["이름", "출력마다 행과 묶음을 적는다", "순서에 기대지 않음", "**출력 한 줄**에 **묶음 ID**를 붙인다", "출력 한 줄마다 행 ID와 묶음 ID를 함께 적는다."],
      ["모델", "묶음이 가리키는 모델이 정해진다", "첫 20행은 80행 모델", "**학습 모델**은 그 행을 안 배운 쪽이다", "묶음 ID를 보면 학습 모델을 알 수 있다. 첫 20행은 80행으로 만든 쪽이다."],
      ["검사", "행마다 답이 정확히 하나인지 본다", "길이 100으로는 부족", "**하나씩**인지 확인한 뒤 점수를 낸다", "학습 모델이 맞는지 본 뒤 행마다 답이 하나씩인지 검사한다."],
    ],
  ),
};

export const OOF_TERMS: ShortExplainerSpec = {
  id: "oofh-terms",
  tag: "6절 이름",
  question: "무엇이라 부르나?",
  scenes: chain(
    [["안 배운 답", "OOF 예측"], ["평가 번호", "fold ID"], ["행 손실", "OOF loss"], ["다시 합침", "pooled 위험"]],
    [
      ["예측", "그 행이 빠진 모델의 답이다", "out-of-fold", "**안 배운 답**에 **평가 번호**를 붙인다", "안 배운 답이 OOF 예측이고, 평가 번호가 fold ID다."],
      ["손실", "정답과 견줘 행 손실을 낸다", "재예측은 섞지 않음", "**행 손실**은 안 배운 답에서만 낸다", "평가 번호별로 낸 답을 정답과 견준 것이 행 손실이다."],
      ["위험", "모든 행을 다시 합친다", "pooled OOF risk", "**다시 합침**으로 전체 위험을 구한다", "행 손실을 모두 모아 다시 합침으로 pooled 위험을 낸다."],
    ],
  ),
};

export const OOF_POOL: ShortExplainerSpec = {
  id: "oofh-pooling",
  tag: "7절 합치기",
  question: "무엇으로 나누나?",
  scenes: chain(
    [["20행 합", "4"], ["80행 합", "32"], ["분자", "4+32 = 36"], ["분모 100", "0.36"]],
    [
      ["합", "두 묶음의 손실 합을 구한다", "평균 0.2와 0.4", "**20행 합**은 4, **80행 합**은 32다", "평균에 행 수를 곱하면 20행 합 4와 80행 합 32가 된다."],
      ["분자", "두 합을 더한다", "행마다 w=1", "**분자**는 36이다", "80행 합까지 더하면 분자는 36이다."],
      ["나누기", "전체 행 수로 나눈다", "0.30과 다름", "**분모 100**으로 나눠 0.36이다", "분자 36을 분모 100으로 나눈 0.36이 행 평균이다. 가중치 합은 양수여야 한다."],
    ],
  ),
};

export const OOF_PAPER: ShortExplainerSpec = {
  id: "oofh-paper",
  tag: "8절 논문 식",
  question: "식이 같은 값을 주나?",
  scenes: chain(
    [["각 행 오차", "eᵢ"], ["합 36", "∑eᵢ"], ["n=100", "ē = 0.36"], ["의존성", "표준오차 주의"]],
    [
      ["합", "행을 뺀 모델의 오차를 모은다", "Bates 등 v4 §2", "**각 행 오차**를 더하면 **합 36**이다", "각 행 오차 eᵢ를 모으면 합 36이 된다."],
      ["평균", "전체 행 수로 나눈다", "식 (2)", "**n=100**을 넣으면 ē=0.36이다", "합 36을 n=100으로 나눈다. 논문은 같은 크기 fold를 가정한다."],
      ["주의", "행과 fold의 오차는 서로 의존한다", "좁은 구간의 위험", "**의존성** 때문에 독립 표본처럼 보면 안 된다", "n=100의 행을 독립으로 보면 의존성을 놓쳐 구간이 너무 좁게 나올 수 있다."],
    ],
  ),
};

export const OOF_ESTIMAND: ShortExplainerSpec = {
  id: "oofh-estimand",
  tag: "9절 추정 대상",
  question: "0.36은 누구의 값?",
  scenes: chain(
    [["모델 둘", "80행·20행 학습"], ["섞은 값", "0.36"], ["최종 모델", "100행 학습"], ["단정 불가", "조건부 분석"]],
    [
      ["출처", "두 모델의 평가를 섞은 값이다", "학습 크기가 다름", "**모델 둘**의 **섞은 값**이다", "0.36은 모델 둘의 평가를 섞은 값이다."],
      ["다름", "최종 모델은 어느 쪽도 아니다", "전체로 다시 학습", "**최종 모델**은 섞은 값의 주인이 아니다", "섞은 값을 낸 두 모델과 100행의 최종 모델은 다르다."],
      ["한계", "미래 손실을 0.36이라 못 박지 못한다", "OLS 정리는 조건부", "**단정 불가**가 이 점수의 경계다", "최종 모델의 미래 손실은 단정 불가다. 논문의 조건을 모든 모델로 넓히지 않는다."],
    ],
  ),
};
