// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-contract, 장면 5 why-complete, 장면 6 evaluation-terms, 장면 7 target, 장면 8 source-availability, 장면 9 metric, 장면 10 roles, 장면 11 boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/competition-workflow. 장 층의 '평가 약속' 칸을 확대한다. 구체물은 방문 한 번을 담은 한 행이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "평가 약속"], origin: { x: 222, y: 99 } } as const;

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
  id: "flow-contest-rules",
  tag: "평가 약속",
  question: "무엇을 언제 맞히나?",
  scenes: [
    scene("대상", "무엇을 언제 맞힐지부터 정한다", "1절 · 같은 시험", "방문 한 번", [["맞힐 대상", "다음 하루"]], "**맞힐 대상**이 다르면 다른 시험이다", "자료 한 행인 방문에서 다음 하루의 사건이 맞힐 대상이다. 점수 이름이 같아도 대상이 다르면 다른 시험이다.", ["맞힐 대상"], ZOOM),
    scene("연결", "입력과 미래 결과를 한 행에 잇는다", "2절 · 한 행", "cutoff가 붙음", [["맞힐 대상", "다음 하루"], ["입력과 정답", "한 행에 연결"]], "**입력과 정답**을 같은 행에 붙인다", "기준 시각까지의 입력과 이후 기간의 정답, 곧 입력과 정답을 한 행에 잇는다.", ["입력과 정답"], ZOOM),
    scene("사례", "늦게 온 값은 10:00 예측에 못 쓴다", "3절 · 10:00과 10:05", "10:00 예측", [["맞힐 대상", "다음 하루"], ["입력과 정답", "한 행에 연결"], ["늦은 값 제외", "10:05 도착"]], "**늦은 값 제외**가 당시 입력을 지킨다", "4월 16일 10:00 예측에서 10:05에 도착한 값은 늦은 값 제외 대상이고 09:55에 온 값은 후보다.", ["늦은 값 제외"], ZOOM),
    scene("보관", "ID와 시각과 규칙을 함께 남긴다", "4절 · 식별자", "사람+방문", [["맞힐 대상", "다음 하루"], ["입력과 정답", "한 행에 연결"], ["늦은 값 제외", "10:05 도착"], ["행 식별자", "측정·도착 시각"]], "**행 식별자**가 정답 연결을 지킨다", "사람과 방문을 함께 쓴 행 식별자에 측정·도착 시각을 붙여 둔다.", ["행 식별자"], ZOOM),
    scene("미확정", "못 본 것과 없었던 것은 다르다", "5절 · 08:00 관찰", "08:00까지만", [["맞힐 대상", "다음 하루"], ["입력과 정답", "한 행에 연결"], ["늦은 값 제외", "10:05 도착"], ["행 식별자", "측정·도착 시각"], ["미확정 정답", "2시간 남음"]], "**미확정 정답**을 음성으로 바꾸지 않는다", "08:00까지만 보면 2시간이 남아 있으므로 미확정 정답이며 음성이 아니다.", ["미확정 정답"], ZOOM),
    scene("이름", "행, cutoff, horizon에 이름을 붙인다", "6절 · 이름", "방문 하나", [["맞힐 대상", "다음 하루"], ["입력과 정답", "한 행에 연결"], ["늦은 값 제외", "10:05 도착"], ["행 식별자", "측정·도착 시각"], ["미확정 정답", "2시간 남음"], ["세 가지 이름", "row·cutoff"]], "**세 가지 이름**으로 계약을 쓴다", "prediction row, prediction cutoff, target horizon이라는 세 가지 이름으로 대상을 고정한다.", ["세 가지 이름"], ZOOM),
    scene("끝점", "(시작, 끝] 구간이 정답을 정한다", "7절 · 09:00 사건", "09:00 사건", [["앞의 여섯", "위에서 정함"], ["구간 규칙", "y=1"]], "**구간 규칙**에 따라 09:00 사건은 1이다", "구간 규칙은 4월 16일 10:00은 빼고 17일 10:00은 넣어 09:00 사건이면 y=1이다.", ["구간 규칙"], ZOOM),
    scene("누수", "그때 쓸 수 없던 값은 누수다", "8절 · 공식 정의", "X는 못 씀", [["앞의 여섯", "위에서 정함"], ["구간 규칙", "y=1"], ["누수 정의", "전처리 포함"]], "**누수 정의**는 늦게 온 입력에도 선다", "scikit-learn의 누수 정의를 적용하면 10:05에 도착한 값을 과거 입력에 넣는 것이 누수다.", ["누수 정의"], ZOOM),
    scene("평균", "방문 평균과 사람 평균은 다르다", "9절 · 0.75와 0.5", "방문 점수", [["앞의 여섯", "위에서 정함"], ["구간 규칙", "y=1"], ["누수 정의", "전처리 포함"], ["평균 단위", "방문인가 사람인가"]], "**평균 단위**를 버전과 함께 고정한다", "방문마다 평균 내는 것과 사람별로 평균 내는 것은 다르므로 평균 단위를 적어 둔다.", ["평균 단위"], ZOOM),
    scene("역할", "local, public, private를 나눈다", "10절 · 점수의 역할", "평가 행", [["앞의 여섯", "위에서 정함"], ["구간 규칙", "y=1"], ["누수 정의", "전처리 포함"], ["평균 단위", "방문인가 사람인가"], ["점수의 역할", "선택과 최종 보고"]], "**점수의 역할**을 섞지 않는다", "local은 후보 선택, public은 피드백, private는 마지막 보고라는 점수의 역할을 나눈다.", ["점수의 역할"], ZOOM),
    scene("한계", "동시 도착과 늦은 정답까지 남긴다", "11절 · 배포", "남는 틈", [["앞의 여섯", "위에서 정함"], ["구간 규칙", "y=1"], ["누수 정의", "전처리 포함"], ["평균 단위", "방문인가 사람인가"], ["점수의 역할", "선택과 최종 보고"], ["남는 한계", "새 환경 검증"]], "**남는 한계**는 배포에서 확인한다", "10:00 정각 도착, 늦은 보고, 다른 나라와 기간 같은 남는 한계는 따로 정하고 검증한다.", ["남는 한계"], ZOOM),
  ],
};
