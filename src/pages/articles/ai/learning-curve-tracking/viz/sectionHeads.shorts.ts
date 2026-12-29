import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/learning-curve-tracking의 절 머리 흐름 그림. 구체물은 100만 토큰에 맞춘 두 실행 A·B다.
 * 절 본문 앞에서 그 절의 흐름을 먼저 보인다. 숫자는 모두 해당 절 본문의 값(대부분 설명용 가정)이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, from: string, tone?: ShortNode["tone"]];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  /** 앞에서부터 그림에 놓는 상자 수 */
  show: number;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  /** 이 장면에서 바뀌는 상자의 역할 말 */
  roles?: Readonly<Record<string, string>>;
}

/** 상자를 장면마다 앞에서부터 더해 가며 from → 자기 선을 잇는다. 마지막으로 더한 상자가 켜진다. */
function flow(tag: string, question: string, boxes: readonly Box[], steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map(({ show, roles, ...text }) => {
      const shown = boxes.slice(0, show);
      const nodes = shown.map(([key, label, role, col, row, , tone], i): ShortNode => ({ id: key, label, role: roles?.[key] ?? role, x: C[col], y: R[row], tone: tone ?? (i === shown.length - 1 ? "accent" : "base") }));
      const edges = shown.filter((box) => box[5] !== "").map((box) => ({ from: box[5], to: box[0] }));
      const last = edges[edges.length - 1];
      return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [shown[shown.length - 1][0]] } };
    }),
  };
}

export const LC_OVERVIEW: ShortExplainerSpec = {
  id: "curve-overview",
  ...flow(
  "1절 두 곡선",
  "점 높이만 볼까?",
  [
    ["pt", "100번째 점", "A와 B", 0, 0, ""],
    ["cnt", "기록 횟수", "갱신 수", 0, 1, "pt"],
    ["unit", "처리 토큰", "실제 자료 양", 1, 1, "cnt"],
    ["tgt", "100만 토큰", "맞출 목표", 1, 2, "unit"],
  ],
  [
    { label: "점", title: "두 실행의 100번째 점을 놓는다", subtitle: "손실을 비교하려 한다", show: 2, takeaway: "**100번째 점**은 학습량이 같다는 뜻이 아니다", narration: "100번째 점끼리라도 기록 횟수는 다를 수 있다.", mentions: ["100번째 점", "기록 횟수"] },
    { label: "양", title: "처리한 자료 양도 다를 수 있다", subtitle: "갱신과 자료", show: 3, takeaway: "**처리 토큰**이 다르면 높이를 못 견준다", narration: "기록 횟수와 처리 토큰은 저마다 다를 수 있다.", mentions: ["기록 횟수", "처리 토큰"] },
    { label: "목표", title: "두 실행을 100만 토큰 근처에 맞춘다", subtitle: "위치 차이도 남긴다", show: 4, takeaway: "**100만 토큰** 근처를 견준다", narration: "실제 관측 위치와 목표의 차이까지 남기고 100만 토큰 근처에서 견준다.", mentions: ["100만 토큰"] },
  ],
  ),
};

export const LC_CONTRACT: ShortExplainerSpec = {
  id: "curve-contract",
  ...flow(
  "2절 입출력",
  "무엇을 짝짓나?",
  [
    ["coord", "진행 좌표", "갱신·양·시간", 0, 0, ""],
    ["def", "평가 정의", "계산법", 0, 1, "coord"],
    ["near", "목표 근처", "관측 고르기", 1, 1, "def"],
    ["check", "상태 확인", "자료·모델", 1, 2, "near"],
  ],
  [
    { label: "좌표", title: "진행 좌표 세 개를 따로 센다", subtitle: "값을 붙이기 전", show: 2, takeaway: "**진행 좌표**에 **평가 정의**를 붙인다", narration: "모델 갱신 수, 처리량, 시간을 진행 좌표로 적고 평가 정의를 붙인다.", mentions: ["진행 좌표", "평가 정의"] },
    { label: "고르기", title: "목표량 근처의 관측을 고른다", subtitle: "같은 목표량", show: 3, takeaway: "**목표 근처**의 관측을 짝짓는다", narration: "정한 목표량에 가까운, 곧 목표 근처의 관측을 고른다.", mentions: ["목표 근처"] },
    { label: "확인", title: "평가 자료와 모델 상태를 확인한다", subtitle: "보고 전", show: 4, takeaway: "**상태 확인**까지 하고 보고한다", narration: "마지막에 평가 자료와 모델이 맞는지 상태 확인을 하고 위치 차이를 보고한다.", mentions: ["상태 확인"] },
  ],
  ),
};

export const LC_CASE: ShortExplainerSpec = {
  id: "curve-case",
  ...flow(
  "3절 100만 토큰",
  "몇 번 갱신하나?",
  [
    ["a", "A", "1,000토큰/회", 0, 0, ""],
    ["b", "B", "4,000토큰/회", 0, 1, "a"],
    ["obs", "관측 둘", "102만·98만", 1, 1, "b"],
    ["tol", "허용 3만", "둘 다 2만 차", 1, 2, "obs"],
  ],
  [
    { label: "갱신 수", title: "100만 토큰까지 횟수가 다르다", subtitle: "1,000회와 250회", show: 2, takeaway: "**A**는 1,000회, **B**는 250회다", narration: "A는 갱신마다 1,000토큰, B는 4,000토큰이라 100만에 1,000회와 250회다.", mentions: ["A", "B"] },
    { label: "기록", title: "정확히 100만의 기록은 없다", subtitle: "102만과 98만", show: 3, takeaway: "**관측 둘**의 위치가 다르다", narration: "관측 둘은 102만의 0.42와 98만의 0.39다.", mentions: ["관측 둘"] },
    { label: "허용", title: "3만 안이면 비교 후보다", subtitle: "둘 다 2만 차", show: 4, takeaway: "**허용 3만** 안이지만 같은 위치는 아니다", narration: "허용 3만을 미리 정했다. 관측 둘은 목표에서 2만씩 떨어져 비교 후보가 된다.", mentions: ["허용 3만", "관측 둘"] },
  ],
  ),
};

export const LC_OBSERVE: ShortExplainerSpec = {
  id: "curve-observe",
  ...flow(
  "4절 점의 정체",
  "점에 뭘 붙이나?",
  [
    ["state", "모델 상태", "식별자", 0, 0, ""],
    ["coord", "진행 좌표", "갱신·토큰·시간", 0, 1, "state"],
    ["eval", "평가 버전", "행·평균 방식", 1, 1, "coord"],
    ["time", "시간 범위", "무엇을 셌나", 1, 2, "eval"],
  ],
  [
    { label: "상태", title: "점마다 상태와 좌표를 적는다", subtitle: "관측의 정체", show: 2, takeaway: "**모델 상태**와 **진행 좌표**를 함께 적는다", narration: "각 점에 모델 상태의 식별자와 진행 좌표를 적는다.", mentions: ["모델 상태", "진행 좌표"] },
    { label: "평가", title: "평가 자료와 계산법을 잇는다", subtitle: "loss라는 이름만으론 부족", show: 3, takeaway: "**평가 버전**이 같아야 같은 loss다", narration: "평가 버전과 포함한 행, 손실 평균 방식을 잇는다.", mentions: ["평가 버전"] },
    { label: "시간", title: "시간에 무엇을 셌는지 적는다", subtitle: "누적 갱신 구별", show: 4, takeaway: "**시간 범위**를 적어야 속도를 읽는다", narration: "시간 범위에 평가와 저장·복구가 들었는지 적는다. 작은 묶음 누적이면 호출 수와 갱신 수가 다르다.", mentions: ["시간 범위"] },
  ],
  ),
};

export const LC_COORD: ShortExplainerSpec = {
  id: "curve-coord",
  ...flow(
  "7절 세 좌표",
  "무엇을 함께 적나?",
  [
    ["u", "갱신 수", "u_k", 0, 0, ""],
    ["n", "처리량", "n_k", 0, 1, "u"],
    ["t", "흐른 시간", "t_k", 1, 1, "n"],
    ["m", "값·정의", "m_k·d_m", 1, 2, "t"],
  ],
  [
    { label: "갱신", title: "갱신 수와 처리량은 다른 좌표다", subtitle: "학습 사건과 자원", show: 2, takeaway: "**갱신 수**와 **처리량**을 나눠 적는다", narration: "갱신 수는 학습 사건이고 처리량은 자원량이다.", mentions: ["갱신 수", "처리량"] },
    { label: "시간", title: "흐른 시간은 system 속도다", subtitle: "wall-clock", show: 3, takeaway: "**흐른 시간**은 따로 남긴다", narration: "흐른 시간은 고정한 시작점부터 잰다.", mentions: ["흐른 시간"] },
    { label: "묶음", title: "값과 정의를 좌표에 결합한다", subtitle: "관측 r_k", show: 4, takeaway: "**값·정의**가 좌표와 한 묶음이다", narration: "값·정의를 세 좌표와 결합해 A의 1,020회·102만·120초·0.42처럼 남긴다.", mentions: ["값·정의"] },
  ],
  ),
};

export const LC_WANDB: ShortExplainerSpec = {
  id: "curve-wandb",
  ...flow(
  "9절 SDK",
  "축은 누가 정하나?",
  [
    ["call", "define_metric", "호출", 0, 0, ""],
    ["step", "step_metric", "다른 metric 이름", 0, 1, "call"],
    ["tok", "토큰 좌표", "1,020,000", 1, 1, "step"],
    ["unit", "단위 확인", "수집 코드", 1, 2, "tok"],
  ],
  [
    { label: "호출", title: "define_metric이 축 이름을 받는다", subtitle: "W&B 0.19.11", show: 2, takeaway: "**step_metric**은 이름을 받을 뿐이다", narration: "define_metric 호출은 다른 metric의 이름을 step_metric으로 받는다.", mentions: ["define_metric", "step_metric"] },
    { label: "값", title: "A의 1,020,000을 함께 기록한다", subtitle: "같은 관측", show: 3, takeaway: "**토큰 좌표**에 loss가 놓인다", narration: "processed_tokens를 지정하고 같은 관측에 값을 적으면 loss가 토큰 좌표에 놓인다.", mentions: ["토큰 좌표"] },
    { label: "단위", title: "수집 코드가 센 값이 맞아야 한다", subtitle: "자동 계산 아님", show: 4, takeaway: "**단위 확인**은 사람 몫이다", narration: "이 필드는 토큰을 세어 주지 않으니 수집 코드의 값과 단위 확인이 필요하다.", mentions: ["단위 확인"] },
  ],
  ),
};

export const LC_RECEIPT: ShortExplainerSpec = {
  id: "curve-receipt",
  ...flow(
  "10절 근거",
  "그래프가 원장인가?",
  [
    ["sync", "step_sync", "마지막 값 재사용", 0, 0, ""],
    ["save", "직접 저장", "좌표와 손실", 0, 1, "sync"],
    ["why", "실행 근거", "자료·정책·장치", 1, 1, "save"],
    ["limit", "인과 미증명", "seed·학습률 차이", 1, 2, "why", "warn"],
  ],
  [
    { label: "위험", title: "step_sync는 이전 값을 넣을 수 있다", subtitle: "새 호출에 좌표가 없을 때", show: 2, takeaway: "**step_sync**에 맡기지 않는다", narration: "step_sync는 마지막 값을 넣을 수 있어서 직접 저장한다.", mentions: ["step_sync", "직접 저장"] },
    { label: "근거", title: "점마다 만든 조건을 이어 둔다", subtitle: "상태·자료·장치", show: 3, takeaway: "**실행 근거**를 곡선에 연결한다", narration: "모델 상태, 평가 자료, 배치 정책, 장치 기록을 실행 근거로 잇는다.", mentions: ["실행 근거"] },
    { label: "한계", title: "축을 맞춰도 인과는 별개다", subtitle: "0.39가 낮아도", show: 4, takeaway: "**인과 미증명**은 남는다", narration: "학습률·자료 순서·seed가 달랐다면 토큰 축만으로는 인과 미증명이다.", mentions: ["인과 미증명"] },
  ],
  ),
};
