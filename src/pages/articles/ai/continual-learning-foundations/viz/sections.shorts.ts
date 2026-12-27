import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: 절 머리 그림 넷. #learning-modes, #stability-plasticity, #strategies, #adaptation. 수치는 본문의 설명용 예다. */

type Box = readonly [id: string, label: string, role: string, col: number, row: number, tone?: string];
type Step = readonly [label: string, title: string, subtitle: string, shown: readonly string[], fresh: readonly string[], takeaway: string, narration: string, mentions: readonly string[]];

/** shown의 상자를 그리고 fresh를 강조한다. 선은 links 가운데 양 끝이 모두 보이는 것만 잇는다. */
function scenes(boxes: readonly Box[], links: readonly (readonly string[])[], steps: readonly Step[], zoom?: ShortZoom) {
  return steps.map(([label, title, subtitle, shown, fresh, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = boxes
      .filter(([id]) => shown.includes(id))
      .map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: (tone ?? (fresh.includes(id) ? "accent" : "base")) as ShortNode["tone"] }));
    const edges = links.filter(([from, to]) => shown.includes(from) && shown.includes(to)).map(([from, to]) => ({ from, to }));
    const pulses = edges.filter((edge) => fresh.includes(edge.to)).slice(0, 1).map((edge) => ({ ...edge, kind: "request" as const }));
    return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: fresh }, takeaway, narration, mentions };
  });
}

export const CL_MODES: ShortExplainerSpec = {
  id: "cl-modes",
  tag: "갱신 방식",
  question: "언제 반영할까?",
  scenes: scenes(
    [
      ["data", "새 데이터", "배포 뒤 들어옴", 0, 0],
      ["off", "offline", "모아서 한 번", 1, 1],
      ["on", "online", "들어오는 즉시", 1, 2],
      ["inc", "incremental", "조각을 이어서", 0, 2],
      ["cl", "continual", "계속 바뀜", 0, 3],
    ],
    [["data", "off"], ["off", "on"], ["on", "inc"], ["inc", "cl"]],
    [
      ["offline", "다 모아서 한 번 학습한다", "수집 뒤 학습", ["data", "off"], ["data", "off"], "**offline**은 다음 학습까지 새 데이터를 못 본다", "새 데이터가 들어와도 offline 방식은 모아 둔 데이터셋으로 한 번 학습하고 배포한다.", ["새 데이터", "offline"]],
      ["online", "들어오는 대로 갱신한다", "샘플·작은 배치", ["data", "off", "on"], ["on"], "**online**은 빠르지만 노이즈에 약하다", "online 방식은 샘플이 들어올 때마다 곧바로 parameter를 고친다.", ["online"]],
      ["조각", "새 조각을 주기적으로 잇는다", "예: 매주 10만 건", ["data", "off", "on", "inc"], ["inc"], "**incremental**은 묶음 단위로 이어 붙인다", "incremental 방식은 지난 모델에 새로 모인 데이터 조각을 이어서 학습한다.", ["incremental"]],
      ["상위", "task가 계속 바뀌는 전체가 continual이다", "빈도가 아니라 변화", ["data", "off", "on", "inc", "cl"], ["cl"], "**continual**은 배포 내내 이어지는 갱신이다", "어느 방식을 쓰든 task와 분포가 계속 바뀌는 반복 전체를 continual이라고 부른다.", ["continual"]],
    ],
  ),
};

export const CL_DILEMMA: ShortExplainerSpec = {
  id: "cl-dilemma",
  tag: "딜레마",
  question: "무엇이 부딪히나?",
  scenes: scenes(
    [
      ["new", "새 데이터", "반영해야 함", 0, 0],
      ["pla", "plasticity", "새것을 배움", 1, 1],
      ["sta", "stability", "옛것을 지킴", 0, 2],
      ["way", "세 갈래 길", "섞기·묶기·나누기", 1, 3],
    ],
    [["new", "pla"], ["pla", "sta"], ["sta", "way"]],
    [
      ["배움", "새것을 잘 반영하는 힘이 있다", "plasticity", ["new", "pla"], ["new", "pla"], "**plasticity**는 새 데이터를 반영하는 힘이다", "새 데이터를 잘 받아들이는 능력을 plasticity라고 한다.", ["새 데이터", "plasticity"]],
      ["지킴", "높일수록 옛 지식이 흔들린다", "stability", ["new", "pla", "sta"], ["sta"], "**stability**는 옛 지식을 지키는 힘이다", "plasticity를 높이면 stability가 떨어지고, 반대로 하면 새 정보 반영이 느려진다.", ["stability", "plasticity"]],
      ["대응", "갱신할 때마다 절충점을 고른다", "없앨 수는 없다", ["new", "pla", "sta", "way"], ["way"], "**세 갈래 길**은 절충점을 다르게 고른다", "이전 데이터를 섞거나 parameter 이동을 묶거나 자리를 따로 나누는 세 갈래 길이 있다.", ["세 갈래 길"]],
    ],
  ),
};

export const CL_STRATEGIES: ShortExplainerSpec = {
  id: "cl-strategies",
  tag: "세 전략",
  question: "어떻게 지킬까?",
  scenes: scenes(
    [
      ["b", "task B 학습", "새로 배움", 0, 2],
      ["rep", "replay", "A 표본을 섞음", 1, 1],
      ["ewc", "EWC", "중요 값을 묶음", 1, 2],
      ["iso", "column 추가", "옛 것은 얼림", 1, 3],
    ],
    [["b", "rep"], ["b", "ewc"], ["b", "iso"]],
    [
      ["섞기", "옛 표본을 남겨 같이 학습한다", "experience replay", ["b", "rep"], ["b", "rep"], "**replay**는 옛 분포를 계속 보여 준다", "task B 학습에 task A 표본을 섞는다. 본문의 예에서 1%만 남겨도 78%다.", ["task B 학습", "replay"]],
      ["묶기", "중요했던 값은 덜 움직이게 한다", "Fisher information", ["b", "rep", "ewc"], ["ewc"], "**EWC**는 데이터 대신 중요도를 남긴다", "EWC는 task A에 중요했던 parameter가 멀어지면 페널티를 준다.", ["EWC"]],
      ["나누기", "task마다 자리를 따로 준다", "Progressive Networks", ["b", "rep", "ewc", "iso"], ["iso"], "**column 추가**는 간섭을 없애고 크기가 는다", "column 추가 방식은 옛 column을 얼리고 새 column만 학습한다. 그만큼 parameter가 늘어난다.", ["column 추가"]],
    ],
  ),
};

export const CL_TTA: ShortExplainerSpec = {
  id: "cl-tta",
  tag: "TTA",
  question: "label 없이 될까?",
  scenes: scenes(
    [
      ["in", "달라진 입력", "label 없음", 0, 0],
      ["stat", "배치 통계", "소수만 조정", 1, 1],
      ["out", "예측 복구", "70% 안팎", 0, 2],
      ["lim", "새 class", "재학습 필요", 1, 3, "warn"],
    ],
    [["in", "stat"], ["stat", "out"]],
    [
      ["조정", "입력만 보고 통계를 고친다", "재학습 없이", ["in", "stat"], ["in", "stat"], "**배치 통계**만 살짝 바꾼다", "달라진 입력이 오면 예측 불확실성을 줄이는 쪽으로 배치 통계 같은 소수 값만 고친다.", ["달라진 입력", "배치 통계"]],
      ["회복", "작은 변화라면 점수가 돌아온다", "가늠용 예시", ["in", "stat", "out"], ["out"], "**예측 복구**는 76→61→70% 안팎이다", "손상 이미지로 76%에서 61%로 떨어졌다가 예측 복구가 70% 안팎까지 되는 예시다.", ["예측 복구"]],
      ["한계", "새 지식은 여전히 학습이 필요하다", "범위의 한계", ["in", "stat", "out", "lim"], ["lim"], "**새 class**는 이 방법으로 못 배운다", "완전히 새 class를 알아보게 하려면 replay 같은 학습 기반 갱신이 필요하다.", ["새 class"]],
    ],
  ),
};
