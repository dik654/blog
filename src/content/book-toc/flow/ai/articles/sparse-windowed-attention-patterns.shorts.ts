// 장면 1 problem, 장면 2 window, 장면 3 sparse-global, 장면 4 hybrid, 장면 5 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/sparse-windowed-attention-patterns(1권 5부 15장 15.2절). 장 층(chapter:long-context)의 "창·희소" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로; 첫 장면만 상자 2개를 더한다): 위 주석의 목록과 같다. paper-* 인용 블록은 절이 아니다.
 * 무대 틀: 주인공 "토큰 기록"(분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 기록은 그대로 둔 채 볼 쌍만 고른다.
 * 장면마다 상자 하나가 같은 길(C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C0·R3)에 더해진다. 첫 장면은 장 층의 해당 장면 상태(토큰 기록, 창·희소 칸이 켜짐)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: 10×10 causal mask에서 전부 55칸, 창 27칸, 창+전역 34칸, 창 4096·길이 32,768에서 계산 8분의 1,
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

const STEPS: readonly Spec[] = [
  ["전체 마스크", "55칸 전부"],
  ["제곱 비용", "KV도 n에 비례"],
  ["최근 창", "27칸만"],
  ["전역 토큰", "34칸, 지름길"],
  ["층 나누기", "local·global"],
  ["학습된 선택", "block 고름"],
];

/** 토큰 기록(req)에서 시작해 s1→…→s5로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  use: number,
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 기록", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  STEPS.slice(0, use - 1).forEach(([l, role], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: i === use - 2 ? "accent" : "base" });
  });
  const edges = STEPS.slice(0, use - 1).map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[use - 2].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: use > 2 ? SLOTS[use - 3].id : "req", to: last, kind: "payload" as const }],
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
      3,
      "문제",
      "10×10 마스크를 전부 보면 55칸이고 토큰이 늘면 제곱으로 는다",
      "1절 · 계산하지 않을 쌍을 정하기",
      "10×10 토큰",
      "**전체 마스크**는 n의 제곱만큼 계산하고 기록도 n에 비례해 는다",
      "토큰 기록 10개의 causal mask는 전부 보면 55칸이다. query마다 과거 key를 모두 보므로 attention 계산에 제곱 비용이 들고 KV cache도 n에 비례해 커진다. 그래서 계산하지 않아도 될 쌍을 미리 정해 두려 한다.",
      ["토큰 기록", "전체 마스크", "제곱 비용", "55칸"],
    ),
    scene(
      4,
      "창",
      "최근 창만 보면 27칸이고 층을 쌓으면 W×k까지 닿는다",
      "2절 · 최근 w개만 보기",
      "n=32,768",
      "**최근 창**은 w개 key만 보고 층을 쌓아 범위를 넓힌다",
      "같은 10×10 마스크에서 최근 3개만 보면 27칸이다. 한 층은 창 밖을 못 보지만 층을 쌓으면 수신 범위가 W×k로 늘어난다. 창 4096에 길이 32,768이면 계산은 8분의 1이고, 8 layer를 지나야 32K 전체를 겨우 덮는다.",
      ["토큰 기록", "최근 창", "27칸"],
    ),
    scene(
      5,
      "전역",
      "전역 토큰 하나를 더하면 34칸이고 먼 거리가 한 층에 이어진다",
      "3절 · 창이 못 닿는 곳의 지름길",
      "창 밖 먼 곳",
      "**전역 토큰**이 창 밖 먼 거리에 한 층짜리 지름길을 놓는다",
      "창에 전역 토큰 하나를 더하면 34칸이 된다. 그 토큰은 전체와 한 layer 만에 정보를 주고받으니 창만으로는 8 layer가 걸리던 거리를 잇는 셈이다. 전역 토큰이 g=2개여도 비용은 (w+g)/w≈1.0005로 거의 그대로다.",
      ["토큰 기록", "전역 토큰", "34칸"],
    ),
    scene(
      6,
      "hybrid",
      "층 단위로 나누면 30층 중 global 5층만 길이에 비례해 남는다",
      "4절 · local 층과 global 층",
      "30층",
      "**층 나누기**의 비율이 KV 총량을 정한다",
      "token이 아니라 층을 local과 global로 나눈다. 30층 중 5층이 global(n=32,768), 25층이 local(w=1024)인 5:1 구성은 KV 총량이 all-global의 약 19.3%이다. 원거리 정보는 global 층을 지날 때만 한 번에 전달되며, 이 값은 글의 산수 예라서 Gemma 3의 보고치 15% 미만과는 별개다.",
      ["토큰 기록", "층 나누기", "local·global"],
    ),
    scene(
      7,
      "경계",
      "고정 패턴은 설계자가 정하고 NSA는 query마다 block을 고른다",
      "5절 · 고정 패턴 대 학습된 선택",
      "고정 패턴 밖",
      "**학습된 선택**은 볼 block을 query마다 content로 정한다",
      "앞의 세 패턴은 어느 쌍을 볼지가 학습 전에 정해져 입력과 무관하다. Native Sparse Attention은 길이 32 token 압축 block, 크기 64 block 16개 선택, 최근 512 token 창의 세 branch를 함께 돌려 볼 block을 query마다 고른다. 대신 선택 자체가 추가 연산과 kernel 복잡도를 요구한다.",
      ["토큰 기록", "학습된 선택", "block 고름"],
    ),
  ],
};
