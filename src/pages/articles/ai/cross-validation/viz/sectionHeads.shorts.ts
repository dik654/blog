import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/cross-validation의 절 머리 흐름 그림. 절 안 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 숫자는 해당 절 본문의 가정 값이다. */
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

export const CV_OVERVIEW: ShortExplainerSpec = {
  id: "cvh-overview",
  tag: "1절 새 대상",
  question: "점수는 믿을 만한가?",
  scenes: chain(
    [["과거 점수", "잘 맞힘"], ["같은 사람", "양쪽에 섞임"], ["새 대상", "처음 만남"], ["실패 무게", "누구를 셀까"]],
    [
      ["섞임", "잘 맞힌 점수에 함정이 있다", "같은 사람이 양쪽에", "**과거 점수**에 익숙한 사람을 알아본 몫이 섞일 수 있다", "과거 점수가 높아도 같은 사람의 기록이 학습과 평가 양쪽에 있으면 그대로 믿기 어렵다."],
      ["새 대상", "묻고 싶은 것은 처음 만나는 대상이다", "같은 사람과는 다른 질문", "**새 대상**에 쓸 수 있는지를 따로 물어야 한다", "같은 사람을 다시 알아보는 일과 새 대상을 맞히는 일은 다른 질문이다."],
      ["무게", "누구의 실패를 같은 무게로 셀지 정한다", "나누기 전에 정하는 것", "**실패 무게**를 정한 뒤에 자료를 나눈다", "새 대상이 정해지면 실패 무게도 함께 정한다. 그다음에야 나누는 방법이 정해진다."],
    ],
  ),
};

export const CV_CONTRACT: ShortExplainerSpec = {
  id: "cvh-contract",
  tag: "2절 입출력",
  question: "무슨 순서로 하나?",
  scenes: chain(
    [["새 대상", "무엇이 처음인가"], ["빼 두기", "학습에서 제외"], ["예측 비교", "정답과 견줌"], ["평균", "정한 무게대로"]],
    [
      ["빼기", "새 대상의 기록을 먼저 뺀다", "학습이 보지 못하게", "**새 대상**의 기록은 **빼 두기**부터 한다", "실제로 새로 만날 새 대상을 정하고, 그 기록은 빼 두기로 학습에서 떼어 놓는다."],
      ["비교", "처음 보는 기록을 예측해 견준다", "빼 둔 것만 예측", "**예측 비교**는 빼 둔 기록에서만 한다", "빼 두기를 마친 기록을 예측하고 예측 비교로 정답과 맞춰 본다."],
      ["평균", "처음 정한 무게로 합친다", "뒤에 바꾸지 않음", "**평균**의 단위와 무게는 처음 정한 대로 둔다", "예측 비교의 결과를 처음 정한 단위와 무게대로 평균낸다."],
    ],
  ),
};

export const CV_INSIDE: ShortExplainerSpec = {
  id: "cvh-inside",
  tag: "4절 연결",
  question: "결과를 어떻게 묶나?",
  scenes: chain(
    [["A·B 학습", "C·D는 안 봄"], ["결과에 이름", "누구 기록인지"], ["사람별 평균", "C 0, D 1"], ["같은 무게", "0.50"]],
    [
      ["기록", "결과마다 주인을 적는다", "나중에 묶으려고", "**A·B 학습** 뒤 **결과에 이름**을 남긴다", "A·B 학습을 마친 예측기가 C·D를 예측하면 결과에 이름을 붙인다."],
      ["묶기", "C의 세 결과를 먼저 묶는다", "사람 안에서 평균", "**사람별 평균**을 먼저 구한다", "결과에 이름이 있어야 C의 세 결과를 모아 사람별 평균 0을 낼 수 있다. D는 1이다."],
      ["합치기", "두 사람을 같은 무게로 합친다", "(0+1)/2", "**같은 무게**로 합치면 0.50이 된다", "사람별 평균 둘을 같은 무게로 합친다. 행을 그냥 평균하면 C가 더 크게 반영된다."],
    ],
  ),
};

export const CV_WHY: ShortExplainerSpec = {
  id: "cvh-why",
  tag: "5절 목표",
  question: "어느 평균을 고를까?",
  scenes: chain(
    [["예측 결과", "손실 0·0·0·1"], ["사람 질문", "0.50"], ["기록 질문", "0.25"], ["미리 정함", "보기 전에 고정"]],
    [
      ["사람", "사람 한 명의 실패를 묻는다", "C와 D가 같은 무게", "**사람 질문**의 답은 0.50이다", "예측 결과가 같아도 사람 질문이면 두 사람을 같은 무게로 센다."],
      ["기록", "비용이 기록마다 생기면 다르다", "기록 비중을 반영", "**기록 질문**의 답은 0.25다", "사람 질문과 달리 기록 질문은 기록 넷을 같은 무게로 센다."],
      ["고정", "고르는 일은 결과보다 앞선다", "낮은 값을 골라 쓰지 않는다", "**미리 정함**이 없으면 질문이 바뀐다", "기록 질문으로 갈아타 낮은 값을 보고하지 않도록 미리 정함이 필요하다."],
    ],
  ),
};

export const CV_RISK: ShortExplainerSpec = {
  id: "cvh-risk",
  tag: "7절 위험 식",
  question: "식은 무엇을 담나?",
  scenes: chain(
    [["학습 자료 D", "A·B"], ["절차 A", "전처리와 학습"], ["새 대상 Z", "C와 D"], ["손실 평균", "0.50"]],
    [
      ["학습", "절차가 자료를 모델로 바꾼다", "f_D = A(D)", "**절차 A**가 D로 모델을 만든다", "학습 자료 D를 절차 A에 넣으면 모델이 나온다."],
      ["적용", "모델을 새 대상에 댄다", "학습에 없던 C와 D", "**새 대상 Z**에서 실패를 잰다", "절차 A가 만든 모델로 새 대상 Z를 예측해 손실을 잰다."],
      ["평균", "D와 Z의 변동을 함께 평균낸다", "고정 모델 평가와 다름", "D와 Z에 걸친 **손실 평균**이 절차의 위험이다", "새 대상 Z의 손실을 모아 손실 평균을 낸다. 이번 가정의 사람 평균 0.50은 그 추정값이다."],
    ],
  ),
};

export const CV_PAPER: ShortExplainerSpec = {
  id: "cvh-paper",
  tag: "8절 공식 문서",
  question: "문서는 뭘 요구하나?",
  scenes: chain(
    [["반복 기록", "같은 대상"], ["섞이면", "가정 위험"], ["GroupKFold", "함께 옮김"], ["따로 집계", "0.50은 직접"]],
    [
      ["문제", "같은 대상의 기록은 서로 닮는다", "scikit-learn 1.7.2", "**반복 기록**이 **섞이면** 가정이 깨질 수 있다", "문서는 반복 기록이 양쪽에 섞이면 독립 가정이 깨질 수 있다고 설명한다."],
      ["도구", "대상 식별자를 함께 옮긴다", "보지 못한 그룹 조건", "**GroupKFold**는 대상을 통째로 옮긴다", "섞이면 안 되므로 GroupKFold가 같은 대상의 기록을 한쪽에 둔다."],
      ["집계", "무게까지 바꿔 주지는 않는다", "나누기와 합치기는 별개", "**따로 집계**해야 사람별 0.50이 나온다", "GroupKFold는 나누기만 한다. 사람별 무게는 따로 집계로 구현한다."],
    ],
  ),
};

export const CV_BOUNDARY: ShortExplainerSpec = {
  id: "cvh-boundary",
  tag: "10절 새 환경",
  question: "0.50은 어디까지?",
  scenes: chain(
    [["두 명 결과", "0.50"], ["환경 변화", "센서·정책"], ["다시 평가", "새 기간·장소"], ["수 보고", "대상과 기록"]],
    [
      ["변화", "과거 자료가 대표하지 못할 수 있다", "나라·센서·기록 정책", "**환경 변화** 뒤에는 0.50을 그대로 못 쓸 수 있다", "두 명 결과 0.50은 환경 변화가 생기면 새 장면을 대표하지 못할 수 있다."],
      ["재평가", "새 자료에서 다시 잰다", "운영 중 실패도 확인", "**다시 평가**로 확인한다", "환경 변화가 있으면 새 기간과 장소에서 다시 평가한다."],
      ["크기", "근거의 크기를 함께 적는다", "두 명은 작다", "**수 보고**가 근거의 크기를 드러낸다", "다시 평가할 때도 대상 수와 기록 수를 함께 적는 수 보고가 필요하다."],
    ],
  ),
};
