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
  ["서버 효율", "$당 500·600"],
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
      title: "GPU 시간값을 낸 토큰 수로 나눈다",
      subtitle: "2절 · 토큰당 비용",
      diagram: at(2, "300토큰"),
      takeaway: "**토큰 원가**는 백만 토큰에 $0.56이다",
      narration: "요청 하나가 쓰는 토큰의 값은 GPU 시간값에서 나온다. $2인 GPU가 초당 1,000토큰을 내면 토큰 원가는 백만 토큰에 $0.56이다.",
      mentions: ["요청 하나", "토큰 원가"],
    },
    {
      label: "효율",
      title: "서버는 달러와 전력으로 견준다",
      subtitle: "3절 · 처리량과 소유 비용",
      diagram: at(3, "300토큰"),
      takeaway: "**서버 효율**은 달러당 500과 600처럼 다르다",
      narration: "같은 요청 하나를 처리해도 서버마다 값이 다르다. $2에 1,000토큰인 서버는 500, $3에 1,800토큰인 서버는 600이다. 서버 효율은 전력으로도 잰다.",
      mentions: ["요청 하나", "서버 효율"],
    },
    {
      label: "장수",
      title: "70%까지만 쓰면 GPU는 9장이다",
      subtitle: "4절 · 여유 용량",
      diagram: at(4, "초당 20건"),
      takeaway: "**GPU 9장**이 첨두 6,000토큰을 받는다",
      narration: "요청 하나가 초당 20건 몰려도 지연이 급등하지 않게 장당 700만 쓰기로 한다. 6,000을 700으로 나눠 올리면 GPU 9장이다.",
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
      diagram: at(6, "낮에 몰림"),
      takeaway: "**약정+추가**는 한 달 $7,344다",
      narration: "요청 하나는 낮에 몰린다. 기본 6장은 약정하고 낮 6시간만 6장을 더 빌리면 약정+추가 비용이 한 달 $7,344다. 가격은 가정이다.",
      mentions: ["요청 하나", "약정+추가"],
    },
  ],
};
