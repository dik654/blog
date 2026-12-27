// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-pair, 장면 5 why-one-change, 장면 6 experiment-terms, 장면 7 paired-delta, 장면 8 paired-source, 장면 9 boundary, 장면 10 prediction-questions
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/paired-experiment-design. 2장 곁가지(더 읽기). 구체물은 다섯 평가 묶음의 점수표이고, 점수와 지연 값은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "짝 비교"], origin: { x: 66, y: 99 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 한 대상에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "점수표", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-paired-art",
  tag: "2장 더 읽기",
  question: "한 변경이 좋아졌나?",
  scenes: [
    scene("같은 조건", "점수가 올랐는데 자료도 쉬워졌다면", "1절 · 나란히 비교", "새 방법", [["같은 평가 비교", "이전과 새 결과"]], "**같은 평가 비교**가 첫 조건이다", "점수표의 이전 결과와 새 결과는 같은 평가 비교, 곧 같은 자료 위에서 나란히 놓아야 한다.", ["같은 평가 비교"], ZOOM),
    scene("가설", "오류의 가설과 변경 하나를 먼저 정한다", "2절 · 실행 전", "다섯 묶음", [["같은 평가 비교", "이전과 새 결과"], ["가설과 변경", "축 하나만"]], "**가설과 변경** 하나를 묶는다", "점수표를 만들기 전에 반복되는 오류를 좁히고 가설과 변경 하나를 정한다.", ["가설과 변경"], ZOOM),
    scene("평균", "다섯 차이의 평균은 0.0034다", "3절 · 0.017÷5", "차이 다섯", [["같은 평가 비교", "이전과 새 결과"], ["가설과 변경", "축 하나만"], ["차이 평균", "0.0034"]], "**차이 평균**은 0.0034다", "점수표의 묶음마다 새 값에서 기존 값을 빼고 5로 나누면 차이 평균 0.0034가 나온다.", ["차이 평균"], ZOOM),
    scene("짝", "두 점수는 같은 평가 행을 가리킨다", "4절 · 비교표", "fold ID", [["같은 평가 비교", "이전과 새 결과"], ["가설과 변경", "축 하나만"], ["차이 평균", "0.0034"], ["행 맞추기", "ID와 방향"]], "**행 맞추기** 없이는 짝이 아니다", "점수표의 각 줄은 fold ID와 데이터 ID, 지표 방향을 갖춘 행 맞추기를 거친다.", ["행 맞추기"], ZOOM),
    scene("한 축", "두 가지를 같이 바꾸면 원인이 섞인다", "5절 · 통과 기준", "지연도 기록", [["같은 평가 비교", "이전과 새 결과"], ["가설과 변경", "축 하나만"], ["차이 평균", "0.0034"], ["행 맞추기", "ID와 방향"], ["사전 기준", "지연 10% 이하"]], "**사전 기준**은 실행 전에 고정한다", "점수표를 보기 전에 평균 양수, C 집단 비악화, 지연 10% 이하라는 사전 기준을 적어 둔다.", ["사전 기준"], ZOOM),
    scene("이름", "같은 자료의 차이에 이름을 붙인다", "6절 · paired difference", "뺀 값", [["같은 평가 비교", "이전과 새 결과"], ["가설과 변경", "축 하나만"], ["차이 평균", "0.0034"], ["행 맞추기", "ID와 방향"], ["사전 기준", "지연 10% 이하"], ["paired 차이", "이름 붙이기"]], "**paired 차이**라고 부른다", "점수표의 같은 묶음에서 뺀 값이 paired 차이다. 실패 구간과 가설도 이름을 얻는다.", ["paired 차이"], ZOOM),
    scene("판정", "평균은 올랐지만 지연이 18% 늘었다", "7절 · 100→118ms", "평균과 비용", [["앞의 여섯", "위에서 정함"], ["채택 판정", "18%라 거절"]], "**채택 판정**은 비용까지 본다", "점수표의 평균이 올라도 지연 100→118ms는 상한을 넘어 채택 판정은 거절이다.", ["채택 판정"], ZOOM),
    scene("원문", "공식 예제의 뺄셈에 다섯 값을 넣는다", "8절 · scikit-learn", "두 배열", [["앞의 여섯", "위에서 정함"], ["채택 판정", "18%라 거절"], ["공식 예제", "배열을 뺌"]], "**공식 예제**도 순서를 맞춰 뺀다", "점수표의 두 배열을 공식 예제처럼 빼면 다섯 차이가 그대로 나온다.", ["공식 예제"], ZOOM),
    scene("한계", "짝지어도 교란이 다 없어지지는 않는다", "9절 · 남는 문제", "반복 시도", [["앞의 여섯", "위에서 정함"], ["채택 판정", "18%라 거절"], ["공식 예제", "배열을 뺌"], ["남는 편향", "선택 효과"]], "**남는 편향**을 따로 본다", "점수표로 여러 가설을 계속 시도했다면 겹친 학습 자료와 선택 효과 같은 남는 편향이 있다.", ["남는 편향"], ZOOM),
  ],
};
