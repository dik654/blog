// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-evaluation, 장면 5 why-unit, 장면 6 validation-terms, 장면 7 risk, 장면 8 paper-cv-foundation, 장면 9 split-family, 장면 10 boundary
// 글 머리 큰 그림: ai/cross-validation(4권 1부 3장 1편). 장 그림의 "새 대상 분리" 칸을 확대한다. 숫자는 모두 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "자료에서 모델", "검증 설계", "새 대상 분리"], origin: { x: 222, y: 25 } } as const;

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
  id: "flow-cv",
  tag: "3.1 교차검증",
  question: "처음 보는 사람도 맞힐까?",
  scenes: [
    scene("개요", "행을 어디에 두느냐에 따라 점수의 뜻이 달라진다", "1절 · 새 대상", "누구의 기록?", ["과거 점수", "익숙한 사람"], ["새 대상", "처음 보는 사람"], "**과거 점수**는 **새 대상**의 성적이 아니다", "자료 한 행이 학습에 들어간 사람의 것이면 점수에 다시 알아본 몫이 섞일 수 있다. 과거 점수 대신 새 대상을 묻는다."),
    scene("입출력", "새 대상의 행을 빼 두고 예측한 뒤 비교한다", "2절 · 예행연습", "빼 둔 행", ["빼 두기", "학습에서 제외"], ["예측 비교", "정답과 견줌"], "**빼 두기**를 마친 행에서 **예측 비교**를 한다", "자료 한 행은 빼 두기로 학습에서 떨어진다. 그 행을 예측해 정답과 맞추는 것이 예측 비교다."),
    scene("사례", "A·B 4개로 배우고 C·D 4개로 평가한다", "3절 · 손실 [0,0,0,1]", "C·D의 행", ["행 평균", "1/4 = 0.25"], ["사람 평균", "(0+1)/2"], "**행 평균** 0.25와 **사람 평균** 0.50이 갈린다", "같은 자료 한 행의 손실도 행 평균으로 세면 0.25, 사람 평균으로 세면 0.50이다. 이 값은 가정 사례다."),
    scene("연결", "누구의 행인지 남겨 사람별로 먼저 묶는다", "4절 · 나누기와 합치기", "주인을 적은 행", ["사람별 묶음", "C 0, D 1"], ["같은 무게", "0.50"], "**사람별 묶음** 뒤 **같은 무게**로 합친다", "자료 한 행마다 주인을 남겨야 C의 세 결과를 먼저 모은다. 사람별 묶음 둘을 같은 무게로 합친다."),
    scene("이유", "어느 평균인지는 결과를 보기 전에 정한다", "5절 · 목표의 선택", "세는 무게", ["사람 비용", "0.50"], ["기록 비용", "0.25"], "**사람 비용**과 **기록 비용**은 다른 질문이다", "자료 한 행에 비용이 생기면 기록 비용 0.25가, 사람이 단위면 사람 비용 0.50이 맞을 수 있다."),
    scene("이름", "새로 만날 것과 틀림의 값에 이름을 붙인다", "6절 · 배포 단위와 loss", "배포 단위의 행", ["loss", "실패를 숫자로"], ["estimand", "평균낼 목표"], "**estimand**는 **loss**와 평균 방식을 함께 정한다", "자료 한 행의 실패를 숫자로 바꾼 것이 loss다. 어떤 분포와 무게로 평균낼지까지 정하면 estimand다."),
    scene("식", "절차 A에 D를 넣고 새 대상 Z에서 손실을 잰다", "7절 · 평균 0.50", "새 대상 Z", ["절차 A", "D = A·B 학습"], ["손실 평균", "C 0, D 1"], "**절차 A**의 위험은 **손실 평균**으로 읽는다", "절차 A가 A·B의 행으로 모델을 만들면 새 대상의 자료 한 행은 처음 보는 것이다. 손실 평균은 0.50이다."),
    scene("문서", "같은 대상의 반복 기록은 함께 옮긴다", "8절 · scikit-learn 1.7.2", "같은 대상의 행", ["GroupKFold", "통째로 이동"], ["따로 집계", "0.50 구현"], "**GroupKFold**는 나누고 **따로 집계**는 직접 한다", "C의 기록이 한 행이라도 A·B 쪽에 섞이면 요구를 어긴다. GroupKFold로 함께 옮기되 사람별 평균은 따로 집계한다."),
    scene("분할", "질문이 다르면 평가 칸의 모양도 다르다", "9절 · 대상과 시간", "분할되는 행", ["새 대상", "그룹을 격리"], ["미래 기간", "walk-forward"], "**새 대상**과 **미래 기간**은 다른 분할이다", "자료 한 행을 대상 기준으로 떼면 새 대상 질문이고, 시간 기준으로 떼면 미래 기간 질문이다."),
    scene("경계", "환경이 바뀌면 다시 평가한다", "10절 · 두 명의 결과", "다시 잴 행", ["두 명 0.50", "넓히지 않음"], ["새 환경", "다시 평가"], "**두 명 0.50**은 **새 환경**의 보장이 아니다", "자료 한 행이 새 환경에서 오면 두 명 0.50은 그대로 옮기지 못할 수 있다. 새 환경의 자료로 다시 잰다."),
  ],
};
