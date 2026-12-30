// 장면 1 problem, 장면 2 cost, 장면 3 efficiency, 장면 4 capacity, 장면 5 tier-mix, 장면 6 scaling
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/inference-cost-and-capacity-planning(2권 44.3). 장 층(chapter:operate-serving)의 "비용·용량" 칸(C0·R1)을 확대한 그림이다.
 * 무대 틀: 주인공 "요청 하나"(분홍 원)는 C0·R0에 있고, 첫 장면은 그 칸의 질문("몇 장 필요한가")에서 출발한다.
 * 상자는 오른쪽 위 → 오른쪽 둘째 줄 → 왼쪽 둘째 줄 → 셋째·넷째 줄 길을 따라 하나씩 늘어난다. 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영", "비용·용량"], origin: { x: 66, y: 89 } } as const;

const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[0], y: R[2] },
  { id: "e", x: C[0], y: R[3] },
  { id: "f", x: C[1], y: R[3] },
] as const;

const BOXES = [
  ["첨두 수요", "6,000토큰/s"],
  ["토큰 원가", "백만에 $0.56"],
  ["서버 효율", "500과 600"],
  ["GPU 9장", "6,000÷700"],
  ["등급별 합", "2,477장"],
  ["약정+추가", "월 $7,344"],
] as const;

/** n번째 장면: 앞의 상자를 그대로 두고 하나를 더한다. "비용·용량"은 장 그림에서 확대해 들어온 칸이다. */
function at(n: number, reqRole: string) {
  const nodes: ShortNode[] = [{ id: "req", label: "요청 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }, { id: "cell", label: "비용·용량", role: "몇 장 필요한가", x: C[0], y: R[1], tone: "muted" }];
  BOXES.slice(0, n).forEach(([label, role], i) => nodes.push({ ...SLOTS[i], label, role, tone: i === n - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, n).map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return { nodes, edges: [{ from: "req", to: "cell", dir: "none" as const, dashed: true }, ...edges], pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-infer-cost",
  tag: "44.3 비용·용량",
  question: "GPU 몇 장, 얼마?",
  scenes: [
    {
      label: "수요",
      title: "요청 하나의 300토큰이 첨두 수요가 된다",
      subtitle: "1절 · 9장까지의 계산",
      diagram: at(1, "300토큰"),
      takeaway: "**첨두 수요**는 초당 20건 × 300토큰이다",
      narration: "비용·용량 칸의 질문은 몇 장이 필요한가다. 지연 목표 안에서 GPU 한 장이 초당 1,000토큰을 낸다고 하자. 요청 하나가 300토큰이고 가장 바쁠 때 초당 20건이면 첨두 수요는 초당 6,000토큰이다. 모두 설명용 가정이다.",
      mentions: ["요청 하나", "첨두 수요", "300토큰", "비용·용량"],
    },
    {
      label: "원가",
      title: "GPU의 시간당 요금을 한 시간 동안 처리한 토큰 수로 나눈다",
      subtitle: "2절 · 토큰당 비용",
      diagram: at(2, "300토큰"),
      takeaway: "**토큰 원가**는 백만 토큰에 $0.56이다",
      narration: "요청 하나에 300토큰이 든다고 하자. 시간당 2달러인 GPU가 초당 1,000토큰을 처리하면 한 시간에 360만 토큰을 처리한다. 토큰 원가는 백만 토큰당 약 0.56달러다.",
      mentions: ["요청 하나", "토큰 원가"],
    },
    {
      label: "효율",
      title: "초당 처리량을 시간당 요금으로 나눠 두 서버를 비교한다",
      subtitle: "3절 · 처리량과 소유 비용",
      diagram: at(3, "300토큰"),
      takeaway: "같은 방식으로 구한 **서버 효율**은 첫째가 500, 둘째가 600이다",
      narration: "요청 하나의 길이와 지연 목표를 같게 두고 서버 효율을 비교한다. 첫째는 초당 1,000토큰에 시간당 2달러이므로 1,000÷2=500이다. 둘째는 초당 1,800토큰에 시간당 3달러이므로 1,800÷3=600이다. 전력 기준으로도 비교할 수 있다.",
      mentions: ["요청 하나", "서버 효율"],
    },
    {
      label: "장수",
      title: "한 장당 처리량의 70%만 쓰기로 하면 GPU는 9장이 필요하다",
      subtitle: "4절 · 여유 용량",
      diagram: at(4, "초당 20건"),
      takeaway: "초당 6,000토큰을 처리하려면 이 가정에서 **GPU 9장**이 필요하다",
      narration: "요청 하나는 300토큰이고 초당 20건이 들어오므로 초당 6,000토큰을 처리해야 한다. 한 장의 처리량을 초당 1,000토큰의 70%인 700토큰으로 잡으면 6,000÷700≈8.57이다. 올림하면 GPU 9장이다.",
      mentions: ["요청 하나", "GPU 9장", "초당 20건"],
    },
    {
      label: "등급",
      title: "큰 모델에 간 요청이 GPU를 더 먹는다",
      subtitle: "5절 · 모델 등급",
      diagram: at(5, "어느 등급?"),
      takeaway: "**등급별 합** 2,477장 가운데 92.4%가 405B다",
      narration: "8B, 70B, 405B가 초당 100,000토큰씩 받는 다른 설명용 예에서는 요청 하나가 어느 등급으로 가느냐가 GPU를 좌우한다. 등급별 합은 2,477장이다.",
      mentions: ["요청 하나", "등급별 합"],
    },
    {
      label: "확보",
      title: "늘 쓰는 몫은 약정하고 낮에만 더 빌린다",
      subtitle: "6절 · 확보와 확장",
      diagram: at(6, "낮에 도착"),
      takeaway: "**약정+추가**는 한 달 $7,344다",
      narration: "이번에는 요청이 낮에 몰린다고 하자. 기본 GPU가 다 찼을 때 요청 하나가 더 오면 낮에만 빌린 GPU에 보낸다. 기본 6장의 월 약정료는 5,184달러다. 하루 6시간씩 30일 동안 6장을 더 쓰면 2,160달러가 든다. 약정+추가 비용은 7,344달러다(가정).",
      mentions: ["요청 하나", "약정+추가"],
    },
  ],
};
