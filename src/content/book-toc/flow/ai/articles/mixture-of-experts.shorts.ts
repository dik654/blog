// 장면 1 overview, 장면 2 routing, 장면 3 load-balancing, 장면 4 system-cost, 장면 5 evolution
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/mixture-of-experts(1권 5부 16장 16.1절). 장 층(flow-moe)의 "전문가 여럿" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "토큰 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있다. 장면마다 그 토큰이 지나는 길(상자 사슬)이 바뀐다.
 * 첫 장면은 장 층의 해당 장면 상태(토큰 하나 → 전문가 여럿)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: expert 넷, logit 1.6·0.4·1.2·−2.0과 softmax 0.50·0.15·0.34·0.01, 선택 E₁·E₃과 다시 정규화한 0.60·0.40,
 * 토큰 8개·Top-2의 assignment 16개와 균등 목표 4, 최대 load 7(1.75배), m=128·k=2·n=8의 균등 32·buffer 40·load 46·overflow 6,
 * shared 10B·expert당 2B·n=16·k=2의 dense 12B·총 42B·활성 14B(3.5배와 2배), payload 약 64 MiB, 2017·2020·2021·2024·2026 계보.
 * 질문 하나: 토큰마다 필요한 전문가 몇 개만 어떻게 고르고 감당하나?
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "전문가 여럿"], origin: { x: 66, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[1], y: R[2] },
] as const;

/** 밀집 FFN과 MoE를 비교하고, 토큰 수를 바꾸는 부하 예시는 따로 그린다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "compare" | "batches" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.flatMap((_, i) => {
    if (layout === "batches" && i === 3) return [];
    return [{ from: i === 0 || layout === "compare" ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }];
  });
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => layout === "compare" || to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-moe",
  tag: "전문가 여럿",
  question: "전문가 몇 개를 어떻게 고를까?",
  scenes: [
    scene(
      "개요",
      "큰 FFN 하나 대신 전문가 여럿 중 일부만 계산한다",
      "1절 · Dense와 Sparse",
      "FFN 앞의 x",
      [["큰 FFN", "항상 모두 계산", "muted"], ["전문가 여럿", "일부만 계산"]],
      "**전문가 여럿**으로 나누면 계산 증가를 제한한다",
      "Dense Transformer에서는 토큰 하나마다 같은 큰 FFN을 통과하므로 FFN 폭을 두 배로 늘리면 모든 토큰의 계산량도 함께 늘어난다. MoE는 FFN branch를 전문가 여럿으로 나누고 작은 선택 장치가 토큰마다 일부만 고르게 해서 저장할 parameter는 늘리면서 토큰별 계산 증가는 제한한다.",
      ["토큰 하나", "큰 FFN", "전문가 여럿"],
      "compare",
    ),
    scene(
      "routing",
      "router 점수 넷에서 Top-2가 길을 정하고 0.60·0.40으로 합친다",
      "2절 · logit, Top-k, dispatch",
      "점수 4개를 받음",
      [["router", "logit 넷"], ["Top-2", "E₁과 E₃"], ["buffer", "expert별로 모음"], ["가중합", "0.60·0.40"]],
      "계산 경로를 정하는 것은 softmax가 아니라 **Top-2**다",
      "router가 토큰 하나에 logit 1.6, 0.4, 1.2, −2.0을 매기고 softmax로 확률을 구하면 각각 약 0.50, 0.15, 0.34, 0.01이다. Top-2가 E₁과 E₃만 고르고 이 둘을 다시 정규화하면 0.60과 0.40이다. 같은 expert로 가는 토큰은 buffer에 모아 한 번에 계산한 뒤 원래 자리로 되돌려 가중합으로 더한다.",
      ["토큰 하나", "router", "Top-2", "buffer", "가중합"],
    ),
    scene(
      "load",
      "전문가 한 곳에 46건이 몰리면 상한 40건을 6건 초과한다",
      "3절 · 균등 목표, capacity, overflow",
      "Top-2를 고름",
      [["assignment", "8개면 16개"], ["균등 목표", "expert당 4"], ["최대 load", "7, 1.75배", "warn"], ["buffer 40", "128개·k=2·n=8"], ["overflow", "46−40=6", "warn"]],
      "점수가 큰 expert만 고르면 **load**가 쏠린다",
      "토큰 8개가 Top-2를 고르면 assignment는 16개이고 expert 넷의 균등 목표는 4개다. 실제 최대 load가 7이면 기준의 1.75배라 가장 느린 expert가 step을 늦춘다. 이번에는 토큰 128개와 전문가 8개로 바꾼다. k=2에 capacity factor 1.25이면 buffer 40이고, load 46인 expert에서는 overflow 6개가 생긴다.",
      ["assignment", "균등 목표", "최대 load", "buffer 40", "overflow"],
      "batches",
    ),
    scene(
      "비용",
      "저장하는 총 용량과 토큰이 지나는 활성 경로는 따로 센다",
      "4절 · 네 장부",
      "고른 둘만 지남",
      [["메모리 장부", "10B+32B=42B"], ["계산 장부", "10B+4B=14B"], ["통신 장부", "왕복 약 64 MiB"], ["router 장부", "expert 수만큼"]],
      "활성 parameter 한 숫자로는 **네 장부**를 못 센다",
      "shared 10B에 expert당 2B, n=16이면 expert를 모두 저장하는 메모리 장부는 42B이고, 토큰 하나가 k=2로 지나는 계산 장부는 14B다. dense 12B와 견주면 parameter는 3.5배지만 토큰별 expert 계산은 2배다. 여기에 통신 장부가 약 64 MiB의 payload 하한을 더하고 router 장부는 expert 수와 함께 늘어난다.",
      ["토큰 하나", "메모리 장부", "계산 장부", "통신 장부", "router 장부"],
    ),
    scene(
      "진화",
      "최근 설계는 expert를 더 늘리기보다 예산을 다시 나눈다",
      "5절 · Top-1에서 LatentMoE까지",
      "공통 길과 고른 길",
      [["Switch", "Top-1로 단순화"], ["세분 expert", "조합을 늘림"], ["공통 expert", "항상 계산"], ["LatentMoE", "폭을 줄임"]],
      "새 모델이 낫다는 순위표가 아니라 **예산 배분**이다",
      "2021년 Switch는 토큰을 Top-1 expert로 보내 경로를 단순화했다. 2024년 DeepSeekMoE는 routed expert를 세분 expert로 쪼개 조합을 늘리고 모든 토큰이 지나는 공통 expert를 따로 두었다. 2026년 LatentMoE는 expert 내부 폭까지 줄였다. 이들은 quality, 통신, 안정성 사이의 예산을 다르게 나눈 설계다.",
      ["토큰 하나", "Switch", "세분 expert", "공통 expert", "LatentMoE"],
    ),
  ],
};
