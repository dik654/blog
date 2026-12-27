// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-groups, 장면 5 why-groups, 장면 6 group-terms, 장면 7 disjoint, 장면 8 evidence, 장면 9 paper-group-split, 장면 10 boundary, 장면 11 prediction-questions
// 글 머리 큰 그림: ai/grouped-validation(4권 1부 3장 곁가지). 장 그림의 "새 대상 분리" 칸에서 갈라진다. 구체물은 자료 한 행(환자 C의 기록)이고 숫자는 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "검증 설계", "새 대상 분리", "그룹 분할"], origin: { x: 222, y: 25 } } as const;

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
  id: "flow-gv-art",
  tag: "3.1 더 읽기",
  question: "무엇을 함께 옮기나?",
  scenes: [
    scene("갈라짐", "처음 보는 사람을 묻는 분할", "1절 · 교차검증에서", "환자의 기록", ["교차검증", "나누는 질문"], ["새 사람", "통째로 뺀다"], "**새 사람**이 목표면 기록을 통째로 뺀다", "자료 한 행의 주인이 새 사람이어야 한다면 교차검증에서 여기로 갈라진다.", ["새 사람", "교차검증"]),
    scene("함께", "대상에 속한 행은 함께 간다", "2절 · 옮기는 법", "대상 표시", ["대상 표시", "누구의 행"], ["통째 이동", "겹침 검사"], "**통째 이동** 뒤에 겹침을 검사한다", "자료 한 행에 대상 표시를 붙이고, 같은 대상의 행을 통째 이동한다.", ["대상 표시", "통째 이동"]),
    scene("작은 예", "C의 세 기록은 평가 쪽에 둔다", "3절 · 2·2·3·1", "C의 기록", ["학습 A·B", "4행"], ["평가 C·D", "4행"], "**평가 C·D**에 C의 세 행이 모두 있다", "자료 한 행인 C의 기록은 학습 A·B가 아니라 평가 C·D 쪽에 둔다(가정).", ["학습 A·B", "평가 C·D"]),
    scene("두 번호", "행 번호와 대상 번호를 따로 둔다", "4절 · 식별자", "두 번호", ["행 식별자", "원래 순서"], ["대상 식별자", "분할 기준"], "**대상 식별자**로 나누고 행 번호로 붙인다", "자료 한 행은 행 식별자로 구별하고 대상 식별자로 함께 움직인다.", ["행 식별자", "대상 식별자"]),
    scene("이유", "외운 특징이 점수를 올린다", "5절 · 왜 빼나", "C의 특징", ["사람 단서", "고유 특징"], ["과대평가", "새 사람 점수"], "**사람 단서**를 배우면 점수가 부푼다", "자료 한 행의 고유 특징이 사람 단서가 되면 과대평가가 생길 수 있다.", ["사람 단서", "과대평가"]),
    scene("이름", "묶는 키의 이름은 group key", "6절 · 용어", "entity C", ["group key", "함께 묶음"], ["평가 단위", "entity"], "**group key**와 평가 단위를 구분한다", "자료 한 행은 row, C는 entity이며 C를 묶는 식별자가 group key다.", ["group key", "entity"]),
    scene("교집합", "교집합이 비었는지 본다", "7절 · 검사", "A,B / C,D", ["두 집합", "대상 번호"], ["공집합", "C를 옮기면 C"], "**공집합**이 아니면 분할을 거부한다", "자료 한 행마다 번호를 모은 두 집합의 교집합은 공집합이어야 한다.", ["두 집합", "공집합"]),
    scene("단위", "행 4개, 사람 2명", "8절 · 무엇을 세나", "평가 4행", ["행 평균", "0.25"], ["대상 평균", "0.50"], "**대상 평균**은 사람마다 같은 무게다", "자료 한 행마다 무게를 주면 행 평균 0.25, 사람마다 주면 대상 평균 0.50이다(가정).", ["행 평균", "대상 평균"]),
    scene("API", "GroupKFold는 그룹을 한 번씩 평가", "9절 · 공식 문서", "groups", ["GroupKFold", "그룹 유지"], ["평가 한 번", "5분할 불가"], "**GroupKFold**는 그룹 4개에 5분할을 못 한다", "자료 한 행의 그룹은 GroupKFold에서 평가 한 번을 받는다.", ["GroupKFold", "평가 한 번"]),
    scene("병원", "환자가 달라도 병원은 같을 수 있다", "10절 · 남는 원인", "A와 C", ["같은 병원", "측정 습관"], ["바깥 경계", "병원 격리"], "새 병원이 목표면 **바깥 경계**가 더 필요하다", "자료 한 행의 환자가 달라도 같은 병원이면 바깥 경계로 격리한다.", ["같은 병원", "바깥 경계"]),
  ],
};
