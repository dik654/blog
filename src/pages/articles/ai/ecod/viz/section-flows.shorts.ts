import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/ecod의 절 머리 흐름 그림. 구체물은 1절의 거래 네 건이고, 숫자는 해당 절 본문의 값이다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 구체물에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: readonly [string, string], boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: row[0], role: row[1], x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ECOD_OVERVIEW: ShortExplainerSpec = {
  id: "ecod-overview",
  tag: "1절 탐지 계약",
  question: "이상치를 뭐라 부르나?",
  scenes: [
    scene("순위", "값을 열 안의 순위로 바꾼다", "1절 · ECDF", ["거래 네 건", "금액·시간"], [["ECDF 순위", "끝에 있는가"]], "**ECDF 순위**는 단위가 다른 열을 0과 1 사이에 놓는다", "거래 네 건의 금액과 접속 시간은 단위가 달라도 ECDF 순위로 바꾸면 같은 좌표에 놓인다.", ["거래 네 건", "ECDF 순위"]),
    scene("점수", "label 대신 점수를 낸다", "1절 · 연속 점수", ["거래 네 건", "금액·시간"], [["ECDF 순위", "끝에 있는가"], ["연속 score", "검토 순서"]], "**연속 score**는 먼저 볼 순서이지 fraud 확정이 아니다", "거래 네 건은 연속 score로 줄을 서고, score가 높다고 fraud가 확정되지는 않는다.", ["거래 네 건", "연속 score"]),
    scene("정책", "alert는 따로 정한다", "1절 · 결정 규칙", ["거래 네 건", "금액·시간"], [["ECDF 순위", "끝에 있는가"], ["연속 score", "검토 순서"], ["alert 정책", "문턱·예산"]], "**alert 정책**은 threshold와 review budget이다", "거래 네 건 가운데 몇 건을 조사할지는 alert 정책이 정한다.", ["거래 네 건", "alert 정책"]),
    scene("시간", "시간 순서는 스스로 읽지 않는다", "1절 · 입력 설계", ["거래 네 건", "금액·시간"], [["ECDF 순위", "끝에 있는가"], ["연속 score", "검토 순서"], ["alert 정책", "문턱·예산"], ["시간 feature", "직접 만든다"]], "**시간 feature**를 만들어야 시간 문맥이 생긴다", "거래 네 건에 시간 문맥을 넣으려면 lag나 계절 위치 같은 시간 feature를 직접 만들어야 한다.", ["거래 네 건", "시간 feature"]),
  ],
};

export const ECOD_IMPL: ShortExplainerSpec = {
  id: "ecod-impl",
  tag: "3절 PyOD",
  question: "무엇이 따로 나오나?",
  scenes: [
    scene("fit", "fit이 학습 점수를 만든다", "3절 · fit", ["X_train", "거래액 네 개"], [["연속 score", "순위의 근거"]], "**연속 score**는 decision_scores_에 남는다", "X_train으로 fit하면 training row마다 연속 score가 나온다.", ["X_train", "연속 score"]),
    scene("문턱", "분위수가 경계를 정한다", "3절 · contamination", ["X_train", "거래액 네 개"], [["연속 score", "순위의 근거"], ["threshold", "분위수 1−c"]], "**threshold**는 training score의 1−c 분위수다", "X_train의 score에서 contamination c로 threshold를 정한다.", ["X_train", "threshold"]),
    scene("label", "경계를 넘으면 1", "3절 · 판정", ["X_train", "거래액 네 개"], [["연속 score", "순위의 근거"], ["threshold", "분위수 1−c"], ["label", "넘으면 1"]], "**label**은 score가 경계보다 클 때만 1이다", "X_train의 score가 threshold를 넘은 row만 label 1을 받는다.", ["X_train", "threshold", "label"]),
    scene("새 row", "새 입력은 합쳐서 다시 센다", "3절 · 3.6.4 source", ["X_train", "거래액 네 개"], [["연속 score", "순위의 근거"], ["threshold", "분위수 1−c"], ["label", "넘으면 1"], ["새 batch", "ECDF 다시"]], "**새 batch**는 X_train과 합쳐 ECDF를 다시 계산한다", "X_train에 새 batch를 이어 붙여 ECDF를 다시 세므로 batch 구성에 따라 score가 달라질 수 있다.", ["X_train", "새 batch"]),
    scene("비용", "복잡도 표기만 믿지 않는다", "3절 · 구현 비용", ["X_train", "거래액 네 개"], [["연속 score", "순위의 근거"], ["threshold", "분위수 1−c"], ["label", "넘으면 1"], ["새 batch", "ECDF 다시"], ["O(nd)", "실측도 필요"]], "**O(nd)**는 정렬·복사 비용을 실측해 확인한다", "X_train 크기와 batch에 대해 O(nd) 표기 말고 latency와 peak memory를 실제로 잰다.", ["X_train", "O(nd)"]),
  ],
};

export const ECOD_COMPARE: ShortExplainerSpec = {
  id: "ecod-compare",
  tag: "4절 실패와 평가",
  question: "어디서 틀리나?",
  scenes: [
    scene("맹점", "열마다 평범하면 놓칠 수 있다", "4절 · marginal", ["ECOD", "열마다 순위"], [["조합 이상", "놓칠 수 있다"]], "**조합 이상**은 ECOD가 놓칠 수 있다", "ECOD는 열 하나씩 순위를 세니 조합 이상은 놓칠 수 있다.", ["ECOD", "조합 이상"]),
    scene("대안", "가설이 다른 detector를 견준다", "4절 · 선택", ["ECOD", "열마다 순위"], [["조합 이상", "놓칠 수 있다"], ["다른 detector", "IF·LOF"]], "**다른 detector**는 다른 신호를 본다", "ECOD 옆에 Isolation Forest나 LOF 같은 다른 detector를 놓고 가설별로 비교한다.", ["ECOD", "다른 detector"]),
    scene("평가", "순위와 행동을 따로 잰다", "4절 · 평가", ["ECOD", "열마다 순위"], [["조합 이상", "놓칠 수 있다"], ["다른 detector", "IF·LOF"], ["평가", "순위·행동"]], "**평가**는 ROC-AUC·AP와 precision@k를 나눠 본다", "ECOD 점수의 평가는 순위 지표와 threshold 뒤의 행동 지표를 따로 본다.", ["ECOD", "평가"]),
    scene("drift", "기준 집단이 바뀌면 뜻이 바뀐다", "4절 · 운영", ["ECOD", "열마다 순위"], [["조합 이상", "놓칠 수 있다"], ["다른 detector", "IF·LOF"], ["평가", "순위·행동"], ["drift", "rank가 밀린다"]], "**drift**가 오면 정상 row도 tail로 간다", "ECOD의 ECDF는 reference의 순위라 drift가 생기면 정상 row도 tail로 밀린다.", ["ECOD", "drift"]),
    scene("복구", "무너지면 이전 판으로 돌린다", "4절 · 재학습", ["ECOD", "열마다 순위"], [["조합 이상", "놓칠 수 있다"], ["다른 detector", "IF·LOF"], ["평가", "순위·행동"], ["drift", "rank가 밀린다"], ["rollback", "이전 ECDF"]], "**rollback**은 hard limit를 넘었을 때 한다", "ECOD 재학습 뒤 reviewer precision이나 alert rate 한계가 무너지면 이전 ECDF로 rollback한다.", ["ECOD", "rollback"]),
  ],
};
