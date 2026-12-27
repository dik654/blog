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
    scene("이름", "안 배운 답을 OOF 예측이라 부른다", "6절 · pooled 위험", "OOF 행", ["OOF 예측", "안 배운 답"], ["pooled 위험", "다시 합침"], "**OOF 예측**을 모아 **pooled 위험**을 낸다", "자료 한 행의 안 배운 답이 OOF 예측이고, 모두 다시 합친 값이 pooled 위험이다."),
    scene("합치기", "분자 36을 분모 100으로 나눈다", "7절 · 가중 평균", "손실 낸 행", ["분자 36", "4+32"], ["분모 100", "20+80"], "**분자 36**과 **분모 100**으로 0.36", "자료 한 행이 w=1이면 분자 36, 분모 100이 된다. 가중치가 다르면 가중 합을 쓴다."),
    scene("논문", "논문의 행별 평균 식도 같은 값을 준다", "8절 · 식 (2)", "오차 eᵢ", ["식 (2)", "ē = 0.36"], ["의존성", "구간 주의"], "**식 (2)**는 값을, **의존성**은 주의를 준다", "자료 한 행의 오차를 식 (2)에 넣으면 0.36이다. 행들의 의존성 때문에 표준오차는 따로 조심한다."),
    scene("대상", "0.36은 두 학습 크기의 평가를 섞은 값이다", "9절 · 최종 모델", "평가된 행", ["두 모델", "80행·20행"], ["최종 모델", "따로 있음"], "**두 모델**의 값은 **최종 모델**의 값이 아니다", "자료 한 행의 손실은 두 모델에서 왔다. 100행의 최종 모델은 또 다른 모델이다."),
    scene("경계", "AUC는 합치면 0.75가 될 수 있다", "10절 · 순위 지표", "점수 받은 행", ["fold AUC", "각각 1"], ["pooled AUC", "0.75"], "**fold AUC** 1이어도 **pooled AUC**는 0.75", "자료 한 행의 점수 순서를 보는 AUC는 행 평균으로 못 나눈다. fold AUC는 1인데 pooled AUC는 0.75다."),
  ],
};
