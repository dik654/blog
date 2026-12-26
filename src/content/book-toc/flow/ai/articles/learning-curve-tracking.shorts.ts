// 장면 1 overview, 2 black-box, 3 small-case, 4 inside-observation, 5 why-axes, 6 curve-terms, 7 progress-coordinate, 8 comparison-boundary, 9 standard-wandb-tracking, 10 logging-receipt, 11 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/learning-curve-tracking(4권 1부 7.1). 장 흐름의 "곡선 비교" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 ‘자료 한 행’(분홍 원)은 C0·R0에 있고, 절마다 그 행이 겪는 일이 다음 모양으로 바뀐다. 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["자료에서 모델", "등록·재현", "곡선 비교"], origin: { x: 222, y: 25 } } as const;

type Tone = ShortNode["tone"];
type Box = readonly [label: string, role: string, tone?: Tone];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

/** 자료 한 행에서 a→b→c→d로 이어지는 같은 길. */
function scene(label: string, title: string, subtitle: string, rowRole: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: rowRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([l, role, tone], i) => nodes.push({ ...SLOTS[i], label: l, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-curve",
  tag: "7.1 곡선 비교",
  question: "같은 점은 같은 양인가?",
  scenes: [
    scene("100번째 점", "같은 번호의 점이 같은 양은 아니다", "1절 · 두 곡선", "학습에 쓰임", [["100번째 점", "A와 B"], ["기록 횟수", "다를 수 있음"], ["처리 토큰", "다를 수 있음"]], "**100번째 점**끼리 **처리 토큰**은 다를 수 있다", "자료 한 행을 여러 번 학습한 두 실행의 100번째 점을 놓는다. 기록 횟수와 처리 토큰이 달라서 높이만 견줄 수 없다.", ["자료 한 행", "100번째 점", "기록 횟수", "처리 토큰"]),
    scene("네 걸음", "좌표를 붙이고 가까운 점을 짝짓는다", "2절 · 입력과 보고", "좌표와 함께", [["좌표 기록", "갱신·양·시간"], ["평가 정의", "값에 붙임"], ["목표 근처", "관측 선택"], ["차이 보고", "위치까지"]], "**좌표 기록**에서 **차이 보고**까지 네 걸음이다", "좌표 기록을 따로 하고 평가 정의를 붙인다. 목표 근처의 관측을 고른 뒤 차이 보고에 실제 위치를 남긴다.", ["좌표 기록", "평가 정의", "목표 근처", "차이 보고"]),
    scene("두 실행", "1,000회와 250회가 필요하다", "3절 · 100만 토큰", "토큰으로 셈", [["A", "102만·0.42"], ["B", "98만·0.39"], ["A 갱신", "1,000회"], ["B 갱신", "250회"]], "**A**와 **B**는 2만씩 떨어져 있다", "A는 1,000토큰씩, B는 4,000토큰씩 처리해 A 갱신 1,000회, B 갱신 250회가 100만 토큰이다. A는 102만에서 0.42, B는 98만에서 0.39를 남겼다.", ["A", "B", "A 갱신", "B 갱신"]),
    scene("점의 정체", "점 하나에도 실행의 정체를 붙인다", "4절 · 관측 한 개", "평가 자료", [["모델 식별자", "상태"], ["진행 좌표", "갱신·토큰"], ["평가 버전", "행·평균"], ["시간 범위", "무엇을 셌나"]], "**평가 버전**과 **시간 범위**까지 점에 붙인다", "점마다 모델 식별자와 진행 좌표, 평가 버전과 평균 방식을 적고, 시간 범위에 무엇을 넣었는지 적는다.", ["모델 식별자", "진행 좌표", "평가 버전", "시간 범위"]),
    scene("같은 눈금", "번호나 진행률이 같아도 양은 다르다", "5절 · 250회의 함정", "같은 250회", [["A 250회", "25만"], ["B 250회", "100만"], ["진행률 0.5", "예산마다 다름", "warn"], ["토큰 축", "차이가 보임"]], "**A 250회**와 **B 250회**는 4배 차이다", "갱신 250회에서 A 250회는 25만, B 250회는 100만 토큰이다. 진행률 0.5도 예산이 200만이면 100만, 2,000만이면 1,000만이다. 토큰 축이 그 차이를 드러낸다.", ["A 250회", "B 250회", "진행률 0.5", "토큰 축"]),
    scene("이름", "값, 갱신, 처리량을 따로 부른다", "6절 · 네 용어", "행을 셈", [["metric value", "평가값"], ["update", "가중치 갱신"], ["processed", "쓴 양"], ["step", "기록 호출?", "warn"]], "**step**은 갱신 수가 아닐 수 있다", "평가값은 metric value, 가중치 갱신 횟수는 update, 써 버린 양은 processed다. 기록 도구의 step은 기록 호출 횟수일 수 있다.", ["metric value", "update", "processed", "step"]),
    scene("세 좌표", "갱신, 양, 시간을 한 점에 묶는다", "7절 · 두 관측", "좌표에 놓임", [["A 좌표", "1020·102만·120s"], ["B 좌표", "245·98만·150s"], ["진행률", "0.51·0.49"], ["손실 차", "0.03"]], "**A 좌표**와 **B 좌표**를 남겨야 0.03을 읽는다", "A 좌표는 1,020회·102만·120초, B 좌표는 245회·98만·150초다. 진행률은 0.51과 0.49, 손실 차는 0.03이다.", ["A 좌표", "B 좌표", "진행률", "손실 차"]),
    scene("허용폭", "가장 가까워도 허용폭은 따진다", "8절 · ±3만", "허용폭 안", [["A 후보", "90만·102만"], ["B 후보", "98만·110만"], ["선택", "102만·98만"], ["10만 밖", "비교 보류", "warn"]], "**선택**한 두 점은 모두 3만 안이다", "A 후보는 90만과 102만, B 후보는 98만과 110만이다. 선택은 102만과 98만이고, 10만 밖 점뿐이면 비교 보류한다.", ["A 후보", "B 후보", "선택", "10만 밖"]),
    scene("가로축", "step_metric이 가로축을 정한다", "9절 · W&B 0.19.11", "토큰 좌표", [["step_metric", "축 이름 지정"], ["토큰 값", "1.02M·0.98M"], ["갱신 값", "1020·245"], ["자동 계산", "해 주지 않음", "warn"]], "**step_metric**은 토큰을 세어 주지 않는다", "step_metric에 토큰 이름을 주고 토큰 값 1.02M과 0.98M을 기록한다. 갱신 값 1020·245를 넣은 것과 다르며 자동 계산은 없다.", ["step_metric", "토큰 값", "갱신 값", "자동 계산"]),
    scene("근거", "좌표를 직접 적고 근거를 함께 남긴다", "10절 · step_sync", "손실이 붙음", [["step_sync", "마지막 값 재사용", "warn"], ["직접 저장", "좌표와 손실"], ["근거", "자료·장치·seed"], ["인과", "증명 안 됨", "warn"]], "**직접 저장**해야 좌표가 이번 평가의 것이 된다", "step_sync는 마지막 값을 넣을 수 있어 직접 저장을 택한다. 근거를 이어 두어도 인과 효과가 증명되지는 않는다.", ["step_sync", "직접 저장", "근거", "인과"]),
    scene("분기", "복구한 실행은 새 경로로 남긴다", "11절 · 체크포인트", "다시 처리됨", [["시도 1", "관측 남김"], ["체크포인트", "과거 상태"], ["시도 2", "새 분기"], ["소비량", "되돌지 않음", "warn"]], "**시도 2**를 잇고 **시도 1**을 지우지 않는다", "시도 1이 멈추고 체크포인트에서 시도 2를 시작하면 새 분기다. 소비량은 되돌지 않으니 따로 남긴다.", ["시도 1", "체크포인트", "시도 2", "소비량"]),
  ],
};
