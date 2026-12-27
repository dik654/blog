// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-time, 장면 5 why-arrival, 장면 6 time-terms, 장면 7 labels, 장면 8 paper-walk-forward, 장면 9 gap-purge, 장면 10 boundary, 장면 11 prediction-questions
// 글 머리 큰 그림: ai/walk-forward-validation(4권 1부 3장 곁가지). 장 그림의 "새 대상 분리" 칸(배포 질문대로 나누기)에서 시간 쪽으로 갈라진다. 구체물은 10월 25일 사건의 자료 한 행이고 날짜는 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "검증 설계", "새 대상 분리", "시간 분할"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];

/** 주인공에서 시작해 이번 절에서 생기는 두 상자로 이어진다. */
function scene(label: string, title: string, subtitle: string, hero: string, first: Box, second: Box, takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "req", label: "자료 한 행", role: hero, x: C[0], y: R[0], tone: "accent" },
    { id: "s1", label: first[0], role: first[1], x: C[1], y: R[0], tone: "base" },
    { id: "s2", label: second[0], role: second[1], x: C[1], y: R[1], tone: "accent" },
  ];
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
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-wf-art",
  tag: "3.1 더 읽기",
  question: "그때 알 수 있었나?",
  scenes: [
    scene("갈라짐", "다음 기간을 묻는 분할", "1절 · 교차검증에서", "10/25 사건", ["교차검증", "나누는 질문"], ["다음 기간", "시간 방향"], "**다음 기간**이 목표면 시간 순으로 나눈다", "자료 한 행의 다음 기간을 맞히는 질문이면 교차검증에서 여기로 갈라진다.", ["교차검증", "다음 기간"]),
    scene("시계", "시각을 고정하고 도착분만 배운다", "2절 · 옮기는 법", "도착 확인", ["예측 시각", "고정"], ["도착분 학습", "앞으로 이동"], "**도착분 학습** 뒤 시각을 앞으로 옮긴다", "자료 한 행은 예측 시각까지 온 것만 도착분 학습에 들어간다.", ["예측 시각", "도착분 학습"]),
    scene("날짜", "10월 25일 정답은 12월 1일에 온다", "3절 · 가정", "10/25 사건", ["30일 관찰", "11/24 종료"], ["7일 보고", "12/1 도착"], "**12/1 도착** 전에는 정답이 없다", "자료 한 행은 30일 관찰과 7일 보고를 거쳐 12/1 도착이다.", ["30일 관찰", "12/1 도착"]),
    scene("세 시각", "사건·입력·정답 시각을 따로 적는다", "4절 · 기록", "세 칸", ["사건 시각", "10/25"], ["정답 시각", "12/1"], "**정답 시각**이 늦으면 학습에 못 쓴다", "자료 한 행에는 사건 시각, 입력 시각, 정답 시각을 따로 적는다.", ["사건 시각", "정답 시각"]),
    scene("미래 답안", "일찍 들어온 정답은 미리 본 답안", "5절 · 이유", "11/1 모델", ["사건일 결합", "잘못된 표"], ["미리 배움", "11/24 결과"], "**사건일 결합**은 점수를 부풀릴 수 있다", "자료 한 행의 사건일 결합은 11월 1일 모델에게 미리 배움이 된다.", ["사건일 결합", "미리 배움"]),
    scene("이름", "발생·가용·시작점에 이름 붙이기", "6절 · 용어", "한 행", ["event time", "발생 시각"], ["origin", "예측 시작점"], "**origin**은 예측했다고 치는 시각이다", "자료 한 행의 event time과 가용 시각을 origin과 견준다.", ["event time", "origin"]),
    scene("판정", "37일 뒤, 같은 시각은 제외", "7절 · 엄격한 이전", "10/25 행", ["12/1 시작", "제외"], ["12/2 시작", "통과"], "**12/2 시작**에서야 정답 조건을 통과한다", "자료 한 행은 12/1 시작에서는 제외, 12/2 시작에서는 통과다.", ["12/1 시작", "12/2 시작"]),
    scene("gap", "gap은 행 수를 셀 뿐이다", "8절 · 공식 인자", "기록 행", ["gap=37", "행 37개"], ["날짜 검사", "따로 해야"], "**gap=37**은 37일을 뜻하지 않는다", "자료 한 행의 도착일은 gap=37이 아니라 날짜 검사로 확인한다.", ["gap=37", "날짜 검사"]),
    scene("겹침", "거리와 겹침은 다른 검사", "9절 · purge", "정보 구간", ["gap", "고정 간격"], ["purge", "겹친 행 제거"], "**purge**는 실제 겹침을 본다", "자료 한 행의 정보 구간은 gap으로 띄우고 purge로 겹침을 확인한다.", ["gap", "purge"]),
    scene("운영", "재학습 범위도 운영과 같게", "10절 · 정책", "과거 범위", ["expanding", "누적"], ["rolling", "최근 90일"], "**rolling** 운영이면 재현도 rolling이다", "자료 한 행이 남는지는 expanding인지 rolling인지에 달렸다.", ["expanding", "rolling"]),
  ],
};
