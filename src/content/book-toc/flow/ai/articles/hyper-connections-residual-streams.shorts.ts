// 장면 1 problem, 장면 2 streams, 장면 3 mixing, 장면 4 stability, 장면 5 boundary
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/hyper-connections-residual-streams(1권 3부 10장 10.3절). 장 층(chapter:block-parts)의 "잔차 통로" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다. 글 바깥 div id인 overview와 인용 블록(paper-*)은 절이 아니라서 장면이 아니다.
 * 무대 틀: 주인공 "토큰 벡터"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에서 시작하고, 혼합 장면에서는 층을 지나는 길과 기존 통로를 섞는 길이 합산 지점에서 만난다.
 * 숫자는 모두 글에 있는 값이다: Post-LN BLEU 8.45, stream 하나 16MiB(2,048위치×4,096×2바이트)와 n=4의 64MiB,
 * toy(가정) H=[2,4]·Am 0.5, 0.5·읽은 값 3·층 출력 1·B=[1, 0.5]·섞은 값 [2.2, 3.8]·합 [3.2, 4.3],
 * 제약 없는 행렬과 행·열 합 1인 행렬을 32번 곱한 norm 758.75와 1.0000, Sinkhorn 반복 20회, 추가 학습 비용 6.7%.
 * 질문 하나: 층 사이 통로를 늘리면 깊이가 커져도 신호 크기를 어떻게 지킬까?
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "블록의 부품"], origin: { x: 66, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 마지막 상자에 들어오는 화살표를 따라 값의 출처를 표시한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "mix" | "norms" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 벡터", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges: ShortEdge[] = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  if (layout === "mix") {
    nodes[3] = { ...nodes[3], x: C[1], y: R[2] };
    nodes.push({ id: "mix", label: "섞기 Ar", role: "[2.2, 3.8]", x: C[0], y: R[1], tone: "base" });
    edges.push({ from: "req", to: "mix" }, { from: "mix", to: "s4" });
  } else if (layout === "norms") {
    nodes[0].label = "혼합 행렬";
    nodes[2].x = C[0];
    nodes[3].x = C[1];
    nodes[4].x = C[1];
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s2" },
      { from: "s2", to: "s3" }, { from: "s3", to: "s4" },
    ];
  }
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-hyper-conn",
  tag: "잔차 통로",
  question: "통로를 늘려도 신호 크기를 지킬까?",
  scenes: [
    scene(
      "문제",
      "통로가 하나뿐이면 신호를 어떻게 싣느냐가 학습 성패를 가른다",
      "1절 · 단일 residual stream",
      "층의 출력 h",
      [["통로 하나", "층마다 하나뿐"], ["Post-LN", "BLEU 8.45", "warn"], ["Pre-LN", "깊을수록 작음"]],
      "**통로 하나**에 신호를 싣는 방식이 학습 성패를 가른다",
      "토큰 벡터가 층을 지날 때 신호가 실리는 residual stream은 통로 하나뿐이다. Post-LN은 마지막 층 gradient가 깊이와 무관하게 크고 warm-up 없이 학습하면 BLEU 8.45에 그쳤으며, Pre-LN은 깊을수록 gradient가 작아진다. Hyper-connection은 통로의 개수를 늘리는 다른 축을 건드린다.",
      ["토큰 벡터", "통로 하나", "Post-LN", "Pre-LN"],
    ),
    scene(
      "복제",
      "토큰 벡터를 n개로 복제하면 n=4에서 16MiB가 64MiB가 된다",
      "2절 · hyper hidden matrix",
      "h를 n번 복제",
      [["n개 stream", "H는 n×d"], ["stream 하나", "16MiB"], ["n=4 합계", "64MiB", "warn"]],
      "연산도 조금 늘지만 큰 부담은 **메모리**다",
      "토큰 벡터 h를 n번 복제하면 n개 stream이 쌓인 행렬 H가 되고, n=1이고 Am, Ar, B가 모두 1이면 표준 residual과 같다. 2,048위치에 4,096개 값을 2바이트로 두면 stream 하나가 16MiB이고 n=4 합계는 층마다 64MiB다. Am·Ar·B는 원소가 몇십 개뿐이라 비용은 메모리에 쌓인다.",
      ["토큰 벡터", "n개 stream", "stream 하나", "n=4 합계"],
    ),
    scene(
      "읽고 쓰기",
      "읽고 층을 지나 쓰는 길 옆에서 stream끼리 따로 섞인다",
      "3절 · Am, B, Ar",
      "H=[2,4] (가정)",
      [["읽기 Am", "[2,4]에서 3"], ["층 T", "y=1 (가정)"], ["쓰기 B", "[1, 0.5]"], ["두 길의 합", "[3.2, 4.3]"]],
      "층 T를 거치지 않고 stream끼리 섞는 길은 **Ar** 하나뿐이다",
      "toy(가정)에서 토큰 벡터가 두 stream H=[2,4]로 놓여 있다. 읽기 Am은 가중치 0.5, 0.5로 3을 만들어 층 T에 넣고, 층 출력 1을 쓰기 B가 [1, 0.5]로 나눠 쓴다. 여기에 층 T를 거치지 않고 기존 값을 섞은 [2.2, 3.8]을 더한다. 두 길의 합 [3.2, 4.3]이 다음 층의 입력이다.",
      ["토큰 벡터", "읽기 Am", "층 T", "쓰기 B", "Ar", "두 길의 합"],
      "mix",
    ),
    scene(
      "안정성",
      "두 행렬을 각각 32번 곱한 뒤 프로베니우스 노름을 비교한다",
      "4절 · 제약 없는 mixing과 Sinkhorn",
      "32층 통과",
      [["제약 없는 Ar", "norm 758.75", "warn"], ["Sinkhorn", "exp 뒤 20회"], ["행·열 합 1", "각 원소 ≥ 0"], ["제약 있는 Ar", "norm 1.0000"]],
      "이 예에서 32층 뒤 **제약 없는 Ar**은 758.75, **제약 있는 Ar**은 1.0000이다",
      "통로가 두 개인 예에서 두 혼합 행렬을 각각 32번 곱했다. 곱한 행렬의 원소를 제곱해 더한 뒤 제곱근을 구한 값이 프로베니우스 노름이다. mHC는 exp로 원소를 양수로 만든 뒤 Sinkhorn 반복 20회로 각 행과 열의 합을 1에 가깝게 맞춘다.",
      ["혼합 행렬", "제약 없는 Ar", "Sinkhorn", "제약 있는 Ar"],
      "norms",
    ),
    scene(
      "한계",
      "신호가 커지지 않아도 표현과 비용은 따로 따져야 한다",
      "5절 · 충분조건의 한계",
      "제약 뒤의 신호",
      [["혼합 제약", "신호 증폭 방지"], ["표현 쏠림", "따로 확인", "warn"], ["추가 비용", "학습 6.7%"]],
      "**혼합 제약**을 걸어도 통로 사이의 차이는 줄어들 수 있다",
      "원소가 0 이상이고 각 행과 열의 합이 1이면 이 행렬의 스펙트럼 노름은 1을 넘지 않는다. 여러 층의 곱은 정보를 고르게 섞는 쪽으로도 움직일 수 있어 표현 쏠림을 따로 확인해야 하고, n배의 활성값 메모리와 저자 보고 기준 학습 6.7%의 추가 비용도 남는다.",
      ["토큰 벡터", "혼합 제약", "표현 쏠림", "추가 비용"],
    ),
  ],
};
