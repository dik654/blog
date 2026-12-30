// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-oof, 장면 5 why-weight, 장면 6 oof-terms, 장면 7 pooling, 장면 8 paper-cv-estimand, 장면 9 estimand, 장면 10 boundary
// 글 머리 큰 그림: ai/oof-risk-estimation(4권 1부 3장 3편). 장 그림의 "빠진 행 예측" 칸을 확대한다. 숫자는 모두 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "자료에서 모델", "검증 설계", "빠진 행 예측"], origin: { x: 66, y: 173 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Box = readonly [label: string, role: string];

/** 주인공(req)에서 시작해 이번 절에서 생기는 두 상자로 이어진다. */
function scene(label: string, title: string, subtitle: string, reqRole: string, first: Box, second: Box, takeaway: string, narration: string) {
  const nodes: ShortNode[] = [
    { id: "req", label: "자료 한 행", role: reqRole, x: C[0], y: R[0], tone: "accent" },
    { id: "s1", label: first[0], role: first[1], x: C[1], y: R[0], tone: "base" },
    { id: "s2", label: second[0], role: second[1], x: C[1], y: R[1], tone: "accent" },
  ];
  const text = norm(takeaway + narration);
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }],
      pulses: [{ from: "s1", to: "s2", kind: "payload" as const }],
      zoom: ZOOM,
      highlight: ["s2"],
    },
    takeaway,
    narration,
    mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-oof",
  tag: "3.3 OOF 예측",
  question: "모든 행을 어떻게 시험하나?",
  scenes: [
    scene("개요", "그 행을 배우지 않은 모델의 답을 받는다", "1절 · 안 배운 답", "평가할 행", ["안 배운 모델", "행을 뺀 학습"], ["그 행의 답", "원래 ID에"], "**안 배운 모델**이 **그 행의 답**을 낸다", "자료 한 행의 점수는 안 배운 모델에게서 받는다. 그 행의 답은 원래 행 ID에 붙는다."),
    scene("입출력", "빼고, 예측하고, 자리를 바꿔 반복한다", "2절 · 원래 위치", "빠진 행", ["예측", "빼 둔 행만"], ["원래 자리", "모아서 평균"], "**예측**은 **원래 자리**로 돌아간다", "자료 한 행은 빠져 있는 동안 예측을 받고 원래 자리에 돌아간다."),
    scene("사례", "20행과 80행의 손실 합은 4와 32다", "3절 · 0.36", "100행 중 하나", ["손실 합", "4와 32"], ["전체 평균", "36/100"], "**손실 합**을 모아 **전체 평균** 0.36", "자료 한 행에는 손실이 하나씩 생긴다. 손실 합 4와 32를 100행으로 나눈 전체 평균은 0.36이다."),
    scene("연결", "출력마다 행 ID와 모델을 기록한다", "4절 · 누락·중복", "답을 받은 행", ["행·묶음 ID", "붙여 둠"], ["하나씩 검사", "누락·중복"], "**행·묶음 ID**로 **하나씩 검사**한다", "자료 한 행의 답에 행·묶음 ID를 붙이고, 답이 정확히 하나인지 하나씩 검사한다."),
    scene("이유", "묶음 평균을 반반으로 세면 작은 묶음이 커진다", "5절 · 1/40 대 1/160", "무게를 받는 행", ["묶음 반반", "1/40·1/160"], ["행마다", "1/100"], "**묶음 반반**과 **행마다** 무게는 다르다", "자료 한 행의 무게는 묶음 반반이면 1/40 또는 1/160, 행마다 세면 1/100이다."),
    scene("이름", "각 행을 학습에서 빼고 얻은 예측을 OOF 예측이라 부른다", "6절 · pooled 위험", "OOF 행", ["OOF 예측", "평가 행의 답"], ["pooled 위험", "다시 합침"], "**OOF 예측**을 모아 **pooled 위험**을 낸다", "자료 한 행을 학습에서 뺀 모델로 그 행을 예측한 결과가 OOF 예측이다. 각 행의 예측을 정답과 비교해 얻은 손실을 한데 모아 평균한 값을 pooled 위험이라고 부른다."),
    scene("합치기", "분자 36을 분모 100으로 나눈다", "7절 · 가중 평균", "손실 낸 행", ["분자 36", "4+32"], ["분모 100", "20+80"], "모든 행에 같은 가중치를 주면 **분자 36**을 **분모 100**으로 나눠 0.36을 얻는다", "100행 모두 가중치가 1이면 분자 36은 4+32, 분모 100은 20+80에서 나온다. 가중치가 다르면 가중 손실을 모두 더한 뒤 가중치의 합으로 나눈다."),
    scene("논문", "논문의 행별 평균 식도 같은 값을 준다", "8절 · 식 (2)", "오차 eᵢ", ["식 (2)", "ē = 0.36"], ["의존성", "구간 주의"], "**식 (2)**에 100행을 넣어 평균을 구하고 표준오차를 계산할 때는 **의존성**을 살핀다", "자료 한 행의 오차를 eᵢ라고 하자. 모든 행의 오차를 더한 36과 행 수 100을 식 (2)에 넣으면 평균은 0.36이다. 학습과 평가에서 자료를 돌려 쓰므로 행 사이의 의존성이 표준오차에 영향을 준다."),
    scene("대상", "0.36은 두 모델이 맡은 평가 자료 100행의 평균 손실이다", "9절 · 최종 모델", "평가된 행", ["두 모델", "80행·20행"], ["최종 모델", "따로 있음"], "**두 모델**의 평가만으로 **최종 모델**의 손실이 0.36이라고 단정할 수 없다", "자료 한 행을 예측하는 모델은 두 모델 중 하나뿐이다. 첫 모델은 80행으로 학습해 20행을 예측하고, 둘째 모델은 20행으로 학습해 80행을 예측한다. 최종 모델은 100행을 모두 써서 다시 학습한다."),
    scene("경계", "AUC는 합치면 0.75가 될 수 있다", "10절 · 순위 지표", "점수 받은 행", ["fold AUC", "각각 1"], ["pooled AUC", "0.75"], "**fold AUC** 1이어도 **pooled AUC**는 0.75", "AUC는 양성과 음성의 점수를 짝지어 비교한다. 두 묶음 안에서 양성 점수가 각각 더 높아 fold AUC는 둘 다 1이다. 한데 모으면 네 쌍 중 세 쌍만 맞으므로 pooled AUC는 0.75다."),
  ],
};
