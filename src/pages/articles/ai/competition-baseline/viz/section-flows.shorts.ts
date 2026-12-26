import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/competition-baseline의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const CB_OVERVIEW: ShortExplainerSpec = {
  id: "cb-overview",
  tag: "1절 첫 실행",
  question: "비교 기준이 되려면?",
  scenes: [
    scene("빠짐", "평가 행 일부가 빠지면 비교하기 어렵다", "행 다섯 개", "평가 대상", [["빠진 행", "점수가 흔들림"]], "**빠진 행**이 있으면 기준이 못 된다", "자료 한 행이라도 빠진 행이 있으면 새 모델의 점수가 좋아 보여도 기준으로 쓰기 어렵다.", ["빠진 행"]),
    scene("섞임", "다른 실행의 예측이 섞여도 안 된다", "같은 실행", "예측 하나", [["빠진 행", "점수가 흔들림"], ["같은 실행", "출처가 하나"]], "**같은 실행**에서 나와야 한다", "다른 실행의 예측이 섞이지 않고 같은 실행에서 나온 것인지 확인해야 한다.", ["같은 실행"]),
    scene("재생", "입력에서 제출까지 다시 만든다", "첫 기준선", "입력부터", [["빠진 행", "점수가 흔들림"], ["같은 실행", "출처가 하나"], ["다시 만들기", "평가·제출 파일"]], "**다시 만들기**가 첫 baseline의 조건이다", "입력에서 평가와 제출 파일까지 다시 만들기가 되는 첫 실행이 필요하다.", ["다시 만들기"]),
  ],
};

export const CB_BOX: ShortExplainerSpec = {
  id: "cb-blackbox",
  tag: "2절 하나로 잇기",
  question: "무엇을 잇나?",
  scenes: [
    scene("고정", "버전과 행 이름을 고정한다", "입력", "행 이름 1", [["버전과 행 ID", "고정"]], "**버전과 행 ID**를 먼저 고정한다", "입력의 버전과 행 ID를 고정해야 자료 한 행을 끝까지 따라갈 수 있다.", ["버전과 행 ID"]),
    scene("분할·예측", "행마다 예측과 모델을 남긴다", "학습·평가 분리", "평가 행", [["버전과 행 ID", "고정"], ["행별 예측", "쓴 모델까지"]], "**행별 예측**과 모델을 함께 둔다", "학습 행과 평가 행을 나눈 뒤 행별 예측과 사용한 모델을 보관한다.", ["행별 예측"]),
    scene("제출", "검사한 다음 점수와 파일을 만든다", "순서 맞추기", "제출 대상", [["버전과 행 ID", "고정"], ["행별 예측", "쓴 모델까지"], ["검사 후 제출", "누락·중복 뒤"]], "**검사 후 제출**한다", "누락과 중복을 확인하고 나서 점수를 계산하는 검사 후 제출 순서를 지킨다.", ["검사 후 제출"]),
  ],
};

export const CB_INSIDE: ShortExplainerSpec = {
  id: "cb-inside",
  tag: "4절 무엇을 남기나",
  question: "행 옆에 무엇이?",
  scenes: [
    scene("ID", "예측마다 row ID가 필요하다", "원래 행", "행 하나", [["원래 row ID", "예측의 주인"]], "**원래 row ID**가 예측의 주인이다", "예측에는 원래 row ID가 붙어 어느 자료 한 행의 것인지 알 수 있어야 한다.", ["원래 row ID"]),
    scene("묶음", "평가 묶음과 학습 행을 남긴다", "만든 모델", "평가 묶음", [["원래 row ID", "예측의 주인"], ["학습에 쓴 행", "평가 행은 제외"]], "**학습에 쓴 행**에 평가 행이 없어야 한다", "평가 묶음 ID와 그 모델이 학습에 쓴 행을 함께 둔다. 평가 행이 들어 있으면 본 자료의 평가다.", ["학습에 쓴 행"]),
    scene("전처리", "통계도 학습 행으로만 계산한다", "평균·범주 통계", "통계에 안 듦", [["원래 row ID", "예측의 주인"], ["학습에 쓴 행", "평가 행은 제외"], ["전처리 범위", "학습 행만"]], "**전처리 범위**도 기록한다", "평균이나 범주 통계를 배우는 전처리 범위는 해당 학습 행만이어야 한다.", ["전처리 범위"]),
  ],
};

export const CB_WHY: ShortExplainerSpec = {
  id: "cb-why",
  tag: "5절 두 검사",
  question: "개수가 맞으면 끝인가?",
  scenes: [
    scene("개수", "예측 다섯 개라는 조건은 속는다", "총개수", "다섯 행 중 하나", [["총개수 5", "3번 누락"]], "**총개수 5**는 누락과 중복을 숨긴다", "총개수 5만 보면 3번 누락과 4번 중복을 둘 다 놓친다.", ["총개수 5"]),
    scene("횟수", "행별 횟수를 센다", "coverage", "3번 행", [["총개수 5", "3번 누락"], ["행별 횟수", "0회와 2회"]], "**행별 횟수**가 두 문제를 찾는다", "행별 횟수를 세면 3번은 0회, 4번은 2회라는 것이 드러난다.", ["행별 횟수"]),
    scene("한계", "그래도 누수는 따로 검사한다", "환자·시간", "같은 환자", [["총개수 5", "3번 누락"], ["행별 횟수", "0회와 2회"], ["누수 검사", "횟수로 못 잡음"]], "**누수 검사**는 횟수가 대신하지 않는다", "같은 환자의 다른 행이 학습에 들어오는 문제나 미래 정보는 누수 검사가 따로 잡아야 한다.", ["누수 검사"]),
  ],
};

export const CB_SOURCE: ShortExplainerSpec = {
  id: "cb-source",
  tag: "8절 공식 API",
  question: "문서는 무엇을 말하나?",
  scenes: [
    scene("한 번씩", "표본마다 test set 하나에 속한다", "1.7.2 문서", "행 하나", [["한 번씩 평가", "공식 함수"]], "**한 번씩 평가**가 공식 조건이다", "scikit-learn 1.7.2 cross_val_predict 문서는 표본마다 한 번씩 평가되고 대응하는 학습 모델의 예측을 받는다고 설명한다.", ["한 번씩 평가"]),
    scene("인덱스", "ID와 위치는 다르다", "0-based", "ID 1은 위치 0", [["한 번씩 평가", "공식 함수"], ["0부터 인덱스", "[0,1,2]"]], "**0부터 인덱스**를 쓴다", "ID [1,2,3]은 0부터 인덱스로는 [0,1,2]다.", ["0부터 인덱스"]),
    scene("경계", "OOF 점수가 늘 일반화 추정은 아니다", "문서의 주의", "평균이 갈림", [["한 번씩 평가", "공식 함수"], ["0부터 인덱스", "[0,1,2]"], ["추정 한계", "행 평균 0.068"]], "**추정 한계**도 문서가 말한다", "OOF 예측을 지표에 넣은 값은 cross_val_score와 늘 같지는 않고 늘 적절한 일반화 추정인 것도 아니라는 추정 한계를 문서가 적는다.", ["추정 한계"]),
  ],
};

export const CB_BOUNDARY: ShortExplainerSpec = {
  id: "cb-boundary",
  tag: "9절 제출 연결",
  question: "순서는 왜 중요한가?",
  scenes: [
    scene("순서", "요구 순서가 [t2,t1]이면 값도 그 순서", "ID 순서", "제출할 한 행", [["[t2,t1] 순서", "값도 함께"]], "**[t2,t1] 순서**대로 값을 놓는다", "자료 한 행의 값은 [t2,t1] 순서를 따라 놓아야 한다. ID만 정렬하면 결과가 뒤바뀐다.", ["[t2,t1] 순서"]),
    scene("연결", "hash와 분할과 checksum을 한 run에", "manifest", "run에 기록", [["[t2,t1] 순서", "값도 함께"], ["같은 run 연결", "무엇을 비교할지"]], "**같은 run 연결**이 비교의 근거다", "입력·schema hash, 분할, 설정, 환경, 모델, OOF, 제출 값, checksum을 같은 run 연결로 묶는다.", ["같은 run 연결"]),
    scene("한계", "재현은 품질을 보장하지 않는다", "coverage의 범위", "반복 CV는 다름", [["[t2,t1] 순서", "값도 함께"], ["같은 run 연결", "무엇을 비교할지"], ["보장 아님", "누수는 별도"]], "**보장 아님**을 적어 둔다", "재현은 품질 보장 아님이고, 반복 교차검증이면 기대 coverage도 달라질 수 있다.", ["보장 아님"]),
  ],
};
