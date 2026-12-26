// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-baseline, 장면 5 why-coverage, 장면 6 baseline-terms, 장면 7 coverage, 장면 8 baseline-source, 장면 9 boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/competition-baseline. 장 층의 '첫 결과물' 칸을 확대한다. 구체물은 학습 자료의 한 행(ID 1~5)이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "첫 결과물"], origin: { x: 66, y: 99 } } as const;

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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cbaseline",
  tag: "첫 결과물",
  question: "빠짐없이 예측했나?",
  scenes: [
    scene("기준", "비교 기준은 빠짐없는 첫 실행이다", "1절 · 같은 실행", "다섯 행 중 하나", [["첫 기준선", "같은 실행"]], "**첫 기준선**은 빠짐없어야 한다", "자료 한 행도 빠지지 않은 첫 기준선이 있어야 새 점수를 견줄 수 있다.", ["첫 기준선"], ZOOM),
    scene("잇기", "입력에서 제출까지 한 줄로", "2절 · 연결", "버전·행 ID", [["첫 기준선", "같은 실행"], ["입력에서 제출", "분할과 예측"]], "**입력에서 제출**까지 잇는다", "입력에서 제출까지 버전, 분할, 예측, 검사를 차례로 잇는다.", ["입력에서 제출"], ZOOM),
    scene("사례", "예측은 다섯 개인데 3번이 빠졌다", "3절 · [1,1,0,2,1]", "3번 행", [["첫 기준선", "같은 실행"], ["입력에서 제출", "분할과 예측"], ["행 횟수 검사", "0회와 2회"]], "**행 횟수 검사**가 3번 누락을 찾는다", "[1,2,4]와 [4,5]는 다섯 개지만 행 횟수 검사 결과는 [1,1,0,2,1]이다.", ["행 횟수 검사"], ZOOM),
    scene("기록", "행 이름과 학습 행을 함께 남긴다", "4절 · 보관", "ID와 묶음", [["첫 기준선", "같은 실행"], ["입력에서 제출", "분할과 예측"], ["행 횟수 검사", "0회와 2회"], ["학습 행 기록", "평가 행 제외"]], "**학습 행 기록**이 있어야 본 자료를 가린다", "예측마다 row ID, 평가 묶음, 학습 행 기록을 남겨야 안 본 자료의 평가인지 안다.", ["학습 행 기록"], ZOOM),
    scene("두 검사", "횟수 검사와 누수 검사는 다르다", "5절 · 한계", "같은 환자 행", [["첫 기준선", "같은 실행"], ["입력에서 제출", "분할과 예측"], ["행 횟수 검사", "0회와 2회"], ["학습 행 기록", "평가 행 제외"], ["누수 검사", "횟수와 별개"]], "**누수 검사**를 따로 한다", "횟수가 맞아도 같은 환자나 미래 정보는 누수 검사가 잡는다.", ["누수 검사"], ZOOM),
    scene("이름", "baseline, OOF, coverage", "6절 · 이름", "평가 예측", [["첫 기준선", "같은 실행"], ["입력에서 제출", "분할과 예측"], ["행 횟수 검사", "0회와 2회"], ["학습 행 기록", "평가 행 제외"], ["누수 검사", "횟수와 별개"], ["OOF와 coverage", "받은 횟수"]], "**OOF와 coverage**로 부른다", "학습에 안 넣은 행을 예측한 값이 OOF이고, 행마다 평가 예측을 받은 횟수는 coverage라서, OOF와 coverage라는 두 이름으로 부른다.", ["OOF와 coverage"], ZOOM),
    scene("고침", "분할을 고치면 모두 한 번이다", "7절 · Brier 0.068", "모두 한 번", [["앞의 여섯", "위에서 정함"], ["coverage 1", "[1,1,1,1,1]"]], "**coverage 1**이 된 뒤 점수를 낸다", "[1,2,3]과 [4,5]로 고치면 coverage 1이 되고 행 평균 Brier는 0.068이다.", ["coverage 1"], ZOOM),
    scene("공식", "cross_val_predict의 조건에 맞춘다", "8절 · 공식 API", "0부터 인덱스", [["앞의 여섯", "위에서 정함"], ["coverage 1", "[1,1,1,1,1]"], ["공식 API", "한 번씩 평가"]], "**공식 API**도 한 번씩 평가를 요구한다", "공식 API 설명은 표본마다 test set 하나에 속하고 대응 모델의 예측을 받아야 한다는 것이다.", ["공식 API"], ZOOM),
    scene("제출", "순서와 환경까지 같은 run에", "9절 · [t2,t1]", "제출 행", [["앞의 여섯", "위에서 정함"], ["coverage 1", "[1,1,1,1,1]"], ["공식 API", "한 번씩 평가"], ["제출 연결", "순서와 환경"]], "**제출 연결**이 끝이다", "[t2,t1] 순서를 지키고 환경, checksum을 같은 run에 잇는 제출 연결로 마친다.", ["제출 연결"], ZOOM),
  ],
};
