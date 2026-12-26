import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: problem·streams·boundary 절의 h2 바로 아래에 둔다.
 * mixing 절은 ReadMixWriteViz가, stability 절은 HyperConnectionsResidualStreamsViz(norm 비교)가 절 전체를 보여 주므로 새로 만들지 않고 h2 아래로 올렸다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: Post-LN BLEU 8.45와 약 34, stream 하나 16MiB(2,048위치×4,096×2바이트)와 n=4의 64MiB,
 * Am·Ar·B 크기 n×1·n×n·1×n, 1001-layer, 학습 비용 6.7%, post multiplier 2에서 1.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const PROBLEM_HEAD_SHORT: ShortExplainerSpec = { id: "hc-head-problem", ...head("통로 하나", "통로가 하나뿐이면 무엇이 문제일까?", [
  ["잔차 통로", "층마다 하나"],
  ["Post-LN", "gradient 큼", "warn"],
  ["Pre-LN", "깊을수록 작음"],
  ["BLEU", "8.45 대 34"],
  ["stream n개", "통로를 늘림"],
], [
  [3, "정규화", "Post-LN은 gradient가 깊이와 무관하게 크고 Pre-LN은 작아진다", "1절 · 통로 하나와 normalization 위치", "**Pre-LN**은 깊을수록 gradient가 오히려 작아진다", "표준 residual connection에서 층의 출력은 stream 하나에 더해지고, 토큰 벡터가 층을 지나는 잔차 통로도 그 하나뿐이다. Xiong 등은 Post-LN의 마지막 층 gradient가 깊이와 무관하게 크게 남는 반면 Pre-LN은 깊을수록 작아진다는 것을 증명했다."],
  [4, "번역 실험", "같은 구조가 BLEU 8.45와 약 34로 갈린다", "1절 · IWSLT14 번역 실험", "warm-up 없이는 **BLEU** 8.45에 그친다", "IWSLT14 번역 실험에서 warm-up 없이 학습한 Post-LN Transformer는 BLEU 8.45에 그쳤고, warm-up을 쓴 모델은 34 근처까지 올라갔다. 신호가 하나뿐인 잔차 통로에 어떻게 실리느냐가 학습의 성패를 가른다."],
  [5, "n개로", "통로의 개수 자체를 늘리는 것은 다른 축이다", "1절 · hyper-connection", "**stream n개**로 통로 개수 자체를 늘린다", "Pre-LN은 stream을 하나로 둔 채 normalization 위치만 옮겼다. Hyper-connection은 residual stream의 개수를 n개로 늘려 층마다 필요한 부분만 읽고 다시 나눠 쓰게 하므로, 건드리는 축이 다르다."],
]) };

export const STREAMS_HEAD_SHORT: ShortExplainerSpec = { id: "hc-head-streams", ...head("stream n개", "통로를 n개로 늘리면 무엇이 얼마나 늘까?", [
  ["토큰 벡터", "h, 값 4,096개"],
  ["n개 복제", "H는 n×d"],
  ["stream 하나", "16MiB"],
  ["n=4 합계", "64MiB", "warn"],
  ["Am·Ar·B", "원소 몇십 개"],
], [
  [3, "복제", "토큰 벡터 h를 n번 복제하면 stream 하나가 16MiB다", "2절 · hyper hidden matrix", "**stream 하나**는 2,048위치 × 4,096개 × 2바이트 = 16MiB다", "layer 입력 h를 n번 복제해 쌓은 n×d 행렬이 hyper hidden matrix H이고 n=1이면 표준 residual connection과 같다. batch 1에서 sequence 2,048위치마다 hidden 값 4,096개를 BF16 2바이트로 두면 stream 하나가 16MiB다."],
  [4, "n=4", "n=4이면 층마다 64MiB가 든다", "2절 · 표준 residual의 네 배", "**n=4 합계**는 표준 residual의 네 배인 64MiB다", "n=4이면 stream 네 개가 층마다 64MiB를 차지해 표준 residual의 네 배를 메모리에 들고 있어야 한다. 늘어난 stream은 공짜가 아니다."],
  [5, "연산", "mixing 행렬의 연산은 작다", "2절 · Am, Ar, B의 크기", "비용은 **메모리**에 있고 **Am·Ar·B**의 연산은 작다", "Am, Ar, B는 각각 n×1, n×n, 1×n 크기라 n=4에서도 원소가 몇십 개 수준이다. 저자들은 이 추가 연산이 층 전체의 FLOPs에 비하면 무시할 만하다고 보고한다."],
]) };

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = { id: "hc-head-boundary", ...head("한계", "제약을 걸면 무엇이 보장되고 무엇이 남을까?", [
  ["항등 통로", "1001층 전달"],
  ["norm 유지", "충분조건"],
  ["표현 쏠림", "따로 확인", "warn"],
  ["추가 비용", "학습 6.7%"],
  ["Motif 3", "post 2→1"],
], [
  [3, "보장", "shortcut이 항등일 때만 신호가 전달되고 제약은 norm만 지킨다", "5절 · ResNet의 원칙과 제약의 범위", "**norm 유지**는 보장되지만 **표현 쏠림**은 따로 확인한다", "He 등은 shortcut을 순수 identity로 유지할 때만 1001-layer 규모에서도 신호가 깨끗이 전달된다는 것을 보였다. Doubly-stochastic 제약은 norm이 커지거나 작아지지 않는다는 것만 보장하고, 여러 층의 곱이 정보를 고르게 섞어 stream 사이 표현이 비슷해지는지는 별도로 확인해야 한다."],
  [4, "비용", "n배 메모리와 6.7%의 학습 비용이 남는다", "5절 · 추가 비용", "**추가 비용**은 n배의 활성값 메모리와 학습 6.7%다", "n배의 활성값 메모리는 그대로 남고, Sinkhorn 반복 20회가 층마다 추가되어 저자 보고 기준 6.7%의 학습 비용이 더 든다. Dynamic HC(DHC)를 쓰면 입력 의존 행렬을 계산하는 비용이 더 붙는다."],
  [5, "변형", "Motif 3는 원 mHC에 annealing을 더한 변형이다", "5절 · 원 제안의 범위", "**Motif 3**의 modified mHC는 post multiplier를 2에서 1로 낮춘다", "Motif 3의 modified mHC는 이 mechanism 위에 post multiplier를 학습 중 2에서 1로 낮추는 annealing을 더한 것이고, 원 mHC가 제안한 것은 doubly-stochastic 제약까지다."],
]) };
