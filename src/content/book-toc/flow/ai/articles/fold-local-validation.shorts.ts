// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-state, 장면 5 why-fit, 장면 6 fold-terms, 장면 7 pipeline, 장면 8 paper-fold-local, 장면 9 manifest, 장면 10 boundary
// 글 머리 큰 그림: ai/fold-local-validation(4권 1부 3장 2편). 장 그림의 "전처리 경계" 칸을 확대한다. 숫자는 모두 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "자료에서 모델", "검증 설계", "전처리 경계"], origin: { x: 222, y: 99 } } as const;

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
  id: "flow-fold-local",
  tag: "3.2 전처리 경계",
  question: "평균은 누구에게서 배우나?",
  scenes: [
    scene("개요", "평가 행의 값이 평균에 들어가면 시험이 흐려진다", "1절 · 앞단 누수", "평가 쪽 행", ["전체 평균", "값이 끼어듦"], ["특징 유입", "시험이 샘"], "**전체 평균**은 **특징 유입**을 만든다", "자료 한 행이 평가 쪽이어도 전체 평균을 구하면 값이 쓰인다. 그것이 특징 유입이다."),
    scene("입출력", "학습 행에서 배우고 평가 행에는 적용만 한다", "2절 · 저장한 상태", "나뉜 행", ["저장 상태", "학습에서 계산"], ["적용만", "다시 안 배움"], "**저장 상태**를 평가에 **적용만** 한다", "자료 한 행이 학습 쪽이면 저장 상태를 만드는 데 쓰이고, 평가 쪽이면 적용만 받는다."),
    scene("사례", "2와 4에서 배운 평균 3을 8과 10에 댄다", "3절 · [5,7]", "평가 값 8", ["평균 3", "학습 [2,4]"], ["결과 5", "(8−3)/1"], "**평균 3**을 대면 **결과 5**다", "자료 한 행의 값 8에 학습에서 얻은 평균 3과 크기 1을 쓰면 결과 5다. 10은 7이 된다."),
    scene("연결", "뺀 행과 저장한 상태를 함께 기록한다", "4절 · 묶음마다 새로", "뺀 행", ["배정 기록", "어느 묶음"], ["상태 연결", "평균 3 크기 1"], "**배정 기록**과 **상태 연결**을 함께 남긴다", "자료 한 행의 예측에는 배정 기록이 붙는다. 상태 연결로 평균 3 크기 1에서 나왔음을 남긴다."),
    scene("이유", "정답을 안 읽어도 평가 분포가 새어 든다", "5절 · 평균 6", "평가 값", ["평균 6", "전체 네 값"], ["표현 참여", "정답 없이도"], "**평균 6**은 **표현 참여**의 흔적이다", "자료 한 행의 높은 값이 중심을 평균 6으로 옮기면 정답 없이도 표현 참여가 일어난 것이다."),
    scene("이름", "배우는 일은 fit, 적용은 transform이다", "6절 · Pipeline", "평가 행", ["fit", "학습 쪽에서"], ["transform", "평가에 적용"], "**fit**은 학습에서만, **transform**은 적용이다", "자료 한 행이 평가 쪽이면 fit에 쓰지 않고 transform만 받는다."),
    scene("계산", "저장한 수로는 [5,7], 전체로는 [0.63,1.26]", "7절 · 누수의 흔적", "변환되는 행", ["결과 [5,7]", "학습만 fit"], ["전체 fit", "0.63·1.26"], "**결과 [5,7]**과 **전체 fit**의 값은 다르다", "자료 한 행의 변환값은 결과 [5,7]이어야 한다. 전체 fit의 약 0.63과 1.26은 누수가 섞인 값이다."),
    scene("문서", "fit_transform과 transform을 구분해 부른다", "8절 · scikit-learn 1.7.2", "평가 행", ["ddof=0", "크기 1"], ["Pipeline", "안의 fit만"], "**ddof=0**의 크기 1을 **Pipeline**이 묶는다", "자료 한 행을 (x−3)/1로 바꾸는 크기 1은 ddof=0 규칙이다. Pipeline 밖의 계산은 따로 확인한다."),
    scene("기록", "예측마다 행 배정과 상태 검사값을 남긴다", "9절 · seed만으론 부족", "예측된 행", ["행·fold ID", "누구의 결과"], ["배정표", "직접 대조"], "**행·fold ID**와 **배정표**로 추적한다", "자료 한 행의 예측에 행·fold ID를 붙이고 배정표를 남기면 어떤 학습에서 왔는지 본다."),
    scene("경계", "선택이 끝나면 전체로 다시 배울 수 있다", "10절 · 평균 6의 자리", "다시 쓰는 행", ["전체 refit", "평균 6"], ["최종 평가", "계속 닫아 둠"], "**전체 refit**은 **최종 평가**가 닫혀야 한다", "네 행을 모두 쓰는 전체 refit의 평균 6은 정당하다. 다만 최종 평가 자료는 닫아 둔다."),
  ],
};
