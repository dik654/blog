// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 problem, 장면 6 names, 장면 7 distance, 장면 8 concentration, 장면 9 jl-lemma, 장면 10 probability, 장면 11 source, 장면 12 intrinsic-dimension, 장면 13 latent-representation, 장면 14 applications
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-high-dimensional-geometry. 장면 i ↔ 본문 절(위 주석, 순서 그대로).
 * 장 흐름 4장의 벡터·내적 칸(C1·R0, 222·25)에서 갈라지는 곁가지다. 주인공은 네 칸짜리 점이다.
 */
const ZOOM = { path: ["1권 이론", "벡터와 행렬", "고차원 기하"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = []) {
  const nodes: ShortNode[] = [{ id: "req", label: "네 칸", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
    // 다른 장면의 상자 이름이 설명 문장에 낱말로만 나온 것(값을 말할 뿐 새 상자가 아니다).
    ...(textOnly.length ? { textOnly } : {}),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-high-dim",
  tag: "고차원 기하",
  question: "벡터의 칸이 많으면 서로 다른 정보도 많을까?",
  scenes: [
    scene(
      "개요",
      "네 칸이 늘 같으면 하나만 남길 수 있다",
      "1절 · 벡터·내적 칸의 곁가지",
      "(1,1,1,1)",
      [["네 칸", "같은 값"], ["한 칸", "배율 2"], ["거리", "보존"]],
      "같은 값 네 개를 **한 칸**에 담을 때는 두 배로 써야 **거리**가 같다",
      "4장 흐름의 벡터·내적 칸에서 갈라진 곁가지다. 네 칸이 같은 점은 한 칸으로 줄이되 배율 2를 곱해야 거리를 지킨다.",
      ["한 칸", "거리"],
    ),
    scene(
      "상자",
      "모든 점에 같은 규칙을 적용한다",
      "2절 · 입력과 출력",
      "점 목록",
      [["같은 규칙", "모든 점"], ["한 칸 출력", "순서 유지"], ["거리", "비교"], ["복원", "따로 확인"]],
      "**거리** 보존과 **복원**은 다른 요구다",
      "같은 규칙으로 한 칸을 만들고 거리를 비교한다. 복원은 따로 확인한다.",
      ["거리", "복원"],
      ["순서"],
    ),
    scene(
      "사례",
      "네 점의 거리 2, 4, 6이 그대로 남는다",
      "3절 · 합을 2로",
      "네 점",
      [["합 ÷ 2", "0,2,4,6"], ["여섯 쌍", "각 거리 유지"], ["복원", "÷2 복사"]],
      "**여섯 쌍** 모두 차원을 줄이기 전과 후의 거리가 같다",
      "각 점에서 네 값을 더해 2로 나누면 0, 2, 4, 6이 나온다. 여섯 쌍의 거리는 각각 2, 4, 6 중 하나로 줄이기 전과 같다. 복원할 때는 새 값을 2로 나눠 네 칸에 똑같이 쓴다.",
      ["여섯 쌍", "복원"],
    ),
    scene(
      "그림",
      "무엇을 남기느냐에 따라 거리가 달라진다",
      "4절 · 세 방법",
      "네 점",
      [["합 ÷ 2", "유지"], ["첫 칸만", "절반"], ["칸 차", "0 겹침"]],
      "**첫 칸만**은 절반, **칸 차**는 겹친다",
      "합 ÷ 2는 거리를 유지하지만 첫 칸만은 절반이고 칸 차는 모두 겹친다.",
      ["첫 칸만", "칸 차"],
      ["거리"],
    ),
    scene(
      "문제",
      "작은 결과에 맞는 요구를 구분한다",
      "5절 · 검색과 복원",
      "(1,1,1,2)",
      [["검색", "비교 유지"], ["복원", "규칙 필요"], ["약속 밖", "1.25로 평평"]],
      "**약속 밖** 입력은 다시 검사한다",
      "검색은 비교를, 복원은 규칙을 요구한다. 약속 밖의 (1,1,1,2)는 1.25로 평평해진다.",
      ["복원", "약속 밖"],
    ),
    scene(
      "이름",
      "D, n, k와 내재 차원을 구분한다",
      "6절 · 기호",
      "D=4",
      [["D", "주변 차원"], ["n", "점의 수"], ["k", "줄인 좌표"], ["내재 1", "직선"]],
      "**k**와 **내재 1**은 서로 다른 말이다",
      "D=4, n=4, k=1이고 내재 1은 직선의 성질이다.",
      ["k", "내재 1"],
      ["n=4"],
    ),
    scene(
      "거리",
      "계산한 거리는 2|t−s|다",
      "7절 · 유클리드",
      "p(t)",
      [["차이", "네 칸 t−s"], ["제곱근", "2|t−s|"], ["출력", "|2t−2s|"]],
      "**출력** 거리와 **제곱근** 거리가 같다",
      "네 칸의 차이를 제곱해 더한 제곱근은 2|t−s|이고 출력 |2t−2s|와 같다.",
      ["제곱근", "출력"],
      ["거리"],
    ),
    {
      label: "집중",
      title: "독립인 좌표가 많아지면 제곱거리의 상대 표준편차가 작아진다",
      subtitle: "8절 · 두 점의 좌표를 각각 독립적으로 뽑는다. 0과 1은 반반이다",
      diagram: {
        nodes: [
          { id: "req", label: "네 칸", role: "D=4", x: C[0], y: R[0], tone: "accent" },
          { id: "s1", label: "천 칸", role: "D=1000", x: C[1], y: R[0] },
          { id: "s3", label: "제곱거리 평균", role: "2", x: C[0], y: R[1] },
          { id: "s2", label: "제곱거리 평균", role: "500", x: C[1], y: R[1] },
          { id: "s4", label: "상대 표준편차", role: "50%", x: C[0], y: R[2], tone: "store" },
          { id: "s5", label: "상대 표준편차", role: "약 3.162%", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "req", to: "s3" }, { from: "s1", to: "s2" }, { from: "s3", to: "s4" }, { from: "s2", to: "s5" }],
        pulses: [{ from: "s3", to: "s4", kind: "payload" }, { from: "s2", to: "s5", kind: "payload" }],
        zoom: ZOOM, highlight: ["s4", "s5"],
      },
      takeaway: "**상대 표준편차**는 1/√D다. 한 좌표를 그대로 복사한 경우에는 이 식을 쓸 수 없다",
      narration: "독립인 좌표 D개에서 두 점의 제곱거리 평균은 D/2다. 네 칸이면 2, 천 칸이면 500이다. 표준편차를 이 평균으로 나눈 상대 표준편차는 50%에서 약 3.162%로 줄어든다. 한 값을 여러 칸에 복사하면 각 칸이 독립적이지 않다.",
      mentions: ["네 칸", "천 칸", "제곱거리 평균", "상대 표준편차"],
    },
    scene(
      "JL",
      "점 n개의 거리를 지키는 충분한 k",
      "9절 · ε와 n",
      "ε=0.2",
      [["조건", "(1±ε)"], ["n=4", "k=320"], ["실제 D", "4"]],
      "**n=4**의 충분 크기 320은 **실제 D** 4보다 크다",
      "(1±ε) 안을 보장하는 충분 크기는 n=4에서 320이라 실제 D 4보다 크다.",
      ["n=4", "실제 D"],
    ),
    scene(
      "확률",
      "실패 확률의 상한으로 성공 확률의 하한을 구한다",
      "10절 · 합집합",
      "6쌍",
      [["쌍별 상한", "2/n²"], ["합", "1−1/n"], ["성공 하한", "1/n"]],
      "**성공 하한**은 1/n이지 1−1/n이 아니다",
      "쌍별 상한 2/n²을 합쳐 전체 실패 1−1/n 이하, 성공 하한 1/n이다.",
      ["합", "성공 하한"],
    ),
    scene(
      "코드",
      "scikit-learn은 319를 고른다",
      "11절 · 정수 처리",
      "n=4",
      [["자동 크기", "319"], ["올림", "320"], ["예외", "319>4"]],
      "**자동 크기** 319는 **올림** 320과 다르다",
      "원문은 자동 크기 319를 버림으로 고르고 올림 320과 다르며 319>4로 예외를 낸다.",
      ["올림", "예외"],
    ),
    scene(
      "내재",
      "직선은 1, 원도 1이지만 rank는 2",
      "12절 · ImageNet",
      "원",
      [["내재", "국소 방향"], ["rank", "펼친 방향"], ["추정치", "26–43"]],
      "**내재**와 **rank**는 다를 수 있다",
      "원은 내재 1인데 rank 2다. ImageNet의 추정치 26–43은 조건이 붙은 값이다.",
      ["rank", "추정치"],
      ["내재 1", "조건"],
    ),
    scene(
      "잠재",
      "병목이 좁으면 방향 하나를 잃는다",
      "13절 · 저계수",
      "폭 r",
      [["병목", "rank≤r"], ["두 방향", "폭 2 필요"], ["저장", "r(m+n)<mn"]],
      "**두 방향**이면 **병목** 폭이 2는 돼야 한다",
      "병목 rank는 r 이하라 두 방향에는 폭 2가 필요하다. 저장 이득은 r(m+n)<mn일 때다.",
      ["두 방향", "저장"],
    ),
    scene(
      "검증",
      "과제별 지표와 조건을 함께 적는다",
      "14절 · 확인",
      "네 칸",
      [["검색", "이웃 순서"], ["복원", "안 쓴 입력"], ["기록", "ε·확률"]],
      "**기록**과 **복원** 평가를 함께 한다",
      "검색 이웃 순서, 안 쓴 입력의 복원 오차를 보고 ε와 확률을 기록한다.",
      ["복원", "기록"],
    ),
  ],
};
