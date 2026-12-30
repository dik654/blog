// 장면 1 problem, 장면 2 window, 장면 3 sparse-global, 장면 4 hybrid, 장면 5 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/sparse-windowed-attention-patterns(1권 5부 15장 15.2절). 장 층(chapter:long-context)의 "창·희소" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로; 첫 장면만 상자 2개를 더한다): 위 주석의 목록과 같다. paper-* 인용 블록은 절이 아니다.
 * 무대 틀: 주인공 "토큰 기록"(분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 기록은 그대로 둔 채 볼 쌍만 고른다.
 * 장면마다 상자 하나가 같은 길(C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C0·R3)에 더해진다. 첫 장면은 장 층의 해당 장면 상태(토큰 기록, 창·희소 칸이 켜짐)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: 10×10 causal mask에서 전부 55칸, 창 27칸, 창+전역 34칸, 최근 4,096칸과 32,768칸을 비교하면 해당 질의 한 곳에서 읽는 키 수가 8분의 1,
 * 8 layer에서 W×8=32,768, g=2면 (w+g)/w≈1.0005, 30층 중 global 5층·local 25층(w=1024)에서 KV 총량 약 19.3%(글의 산수 예),
 * NSA 압축 block 32·stride 16, 선택 block 64 16개, 최근 512 token 창.
 * 질문 하나: n×n 연결 가운데 어떤 (query, key) 쌍을 계산하지 않아도 될까?
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "긴 문맥"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[1], y: R[2] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 토큰 10개의 마스크와 층별 저장량은 다른 예다. 저장량만 두 종류의 층을 따로 세서 더한다. */
function scene(
  steps: readonly Spec[],
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  sumLayers = false,
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 기록", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[sumLayers && i > 0 ? 3 - i : i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = sumLayers
    ? [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s1", to: "s2" }, { from: "s3", to: "s2" }]
    : steps.map((_, i) => ({ from: nodes[i].id, to: nodes[i + 1].id }));
  const last = nodes[nodes.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter((edge) => edge.to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sparse-window",
  tag: "창·희소 어텐션",
  question: "어떤 쌍은 계산을 건너뛸까?",
  scenes: [
    scene(
      [["전체 마스크", "10×10칸"], ["읽는 쌍", "55칸"]],
      "문제",
      "토큰 10개의 인과 마스크를 그리면 100칸 중 55칸이 열린다",
      "1절 · 계산하지 않을 쌍을 정하기",
      "토큰 10개",
      "**전체 마스크**에서 각 위치는 자기 자신과 그 앞을 읽는다",
      "토큰 기록이 10개라면 첫 위치는 자기 자리 한 칸을, 마지막 위치는 열 칸을 읽는다. 전체 마스크에서 읽는 쌍은 1부터 10까지 더한 55칸이다. 길이 n에서 계산량은 n의 제곱에 비례하지만 저장할 키와 값의 양은 n에 비례한다.",
      ["토큰 기록", "전체 마스크", "55칸"],
    ),
    scene(
      [["전체 마스크", "55칸"], ["최근 창", "현재 포함 3칸"], ["읽는 쌍", "27칸"]],
      "창",
      "현재 위치를 포함한 최근 세 칸씩만 읽으면 27칸이다",
      "2절 · 10×10 마스크와 긴 문맥의 창을 비교한다",
      "토큰 10개",
      "**최근 창**에서는 처음 두 위치가 각각 한 칸과 두 칸을 읽는다",
      "토큰 기록 10개에서 현재 위치를 포함한 최근 창의 폭을 3으로 두면 1+2+8×3=27칸이다. 큰 예에서는 마지막 위치에서 읽을 키 수를 32,768개에서 4,096개로 줄이면 원래의 8분의 1이다. 한 층에서 과거로 최대 W칸씩 닿는다고 두면 k층의 최대 거리는 W×k다. W=4,096일 때 8층이면 32,768칸에 닿는다.",
      ["토큰 기록", "최근 창", "27칸"],
    ),
    scene(
      [["최근 창", "27칸"], ["전역 토큰", "0번 열 7칸 추가"], ["읽는 쌍", "34칸"]],
      "전역",
      "모든 위치가 0번을 읽으면 일곱 칸이 더 열린다",
      "3절 · 0번 토큰은 미래를 읽지 않는다",
      "토큰 10개",
      "원래 있던 0번을 **전역 토큰**으로 정하면 읽는 쌍은 34개다",
      "최근 창만 써도 0번부터 2번까지는 이미 0번을 읽는다. 나머지 일곱 위치에서 0번을 전역 토큰으로 읽게 하면 27칸이 34칸이 된다. 토큰 기록에 아직 없는 미래는 읽지 않는다. 별도 예에서 일반 위치가 보는 키를 4,096개에서 두 개 더 늘리면 비율은 약 1.0005배다.",
      ["토큰 기록", "전역 토큰", "34칸"],
    ),
    scene(
      [["최근 창 25층", "층마다 1,024칸"], ["전체 5층", "층마다 32,768칸"], ["전체 기록량", "약 19.3%"]],
      "hybrid",
      "30층 중 다섯 층에만 토큰별 기록을 전부 남긴다",
      "4절 · 전체 5층과 최근 창 25층의 기록을 합친다",
      "30층",
      "**전체 기록량**은 30층 모두에서 모든 칸을 보관할 때의 약 19.3%다",
      "이번에는 층마다 보관하는 토큰 기록을 센다. 전체 5층은 층마다 32,768칸을 남기고 최근 창 25층은 층마다 1,024칸만 남긴다. 두 종류의 층을 합한 전체 기록량은 189,440칸이다. 30층 모두 전체를 남긴 983,040칸과 비교하면 약 19.3%다. 이 계산 예는 Gemma 3에서 따로 보고한 15% 미만과 구분해야 한다.",
      ["토큰 기록", "전체 기록량", "19.3%"],
      true,
    ),
    scene(
      [["학습된 선택", "질의별로 고름"], ["선택한 묶음", "16개 × 64토큰"]],
      "경계",
      "어느 묶음을 읽을지 질의마다 고른다",
      "5절 · 고정 패턴 대 학습된 선택",
      "고정 패턴 밖",
      "**학습된 선택**은 입력이 바뀌면 고르는 위치도 달라질 수 있다",
      "규칙으로 정하는 방식은 읽을 위치가 미리 정해져 있다. Native Sparse Attention은 길이 32토큰인 압축 묶음, 질의마다 선택한 묶음 16개(각 64토큰), 최근 512토큰의 창을 함께 쓴다. 학습된 선택을 쓰면 질의마다 다른 묶음을 읽을 수 있지만 선택에도 계산이 들고 커널 구현이 복잡해진다.",
      ["토큰 기록", "학습된 선택", "선택한 묶음"],
    ),
  ],
};
