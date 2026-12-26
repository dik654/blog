import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 5부 16장 ‘전문가 여럿’ 흐름. 부 층 16장 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로는 "1권 이론 › 넓히기 › 전문가 여럿"이다.
 * 장면 i ↔ 본문 절: 16.1 mixture-of-experts (맨 앞 도입과 맨 뒤 마무리 장면은 target null).
 * 숫자는 모두 해당 글에 있는 값이다: expert 넷 중 Top-2 선택(E₁ 0.50, E₃ 0.34, 다시 정규화해 0.60·0.40), 토큰 128개·k=2·expert 8개의 capacity 40과 overflow 6.
 * 주인공 ‘토큰 하나’는 3부 FFN 자리에서 이어받는 분홍 원 점이고, 이 글에서는 router가 고른 expert 둘을 지나 가중합으로 돌아온다.
 * 무대 틀: 토큰 하나 C0·R0 → 전문가 여럿 C1·R0 → 가중합 C1·R1 → 비용 장부 C0·R1, 시계 방향 한 길. 글 칸은 ‘전문가 여럿’ 하나이고
 * 장면은 도입 1 + 글 1 + 마무리 1 = 3개(장 그림 최소 3개; 마무리 장면은 target null)다.
 */
const ZOOM = { path: ["1권 이론", "넓히기", "전문가 여럿"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const SLOTS = [
  { id: "token", label: "토큰 하나", x: C[0], y: R[0] },
  { id: "moe", label: "전문가 여럿", x: C[1], y: R[0] },
  { id: "mix", label: "가중합", x: C[1], y: R[1] },
  { id: "ledger", label: "비용 장부", x: C[0], y: R[1] },
] as const;
const ROLES = ["FFN 앞", "일부 FFN만 계산", "고른 출력을 합침", "용량과 계산을 따로"];

/** active번째 칸을 켠다(0이면 도입). 앞 칸은 base, 뒤 칸은 muted이고 선은 켜진 칸까지만 이어진다. */
function scene(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    const tone: Tone = i === active ? "accent" : i < active ? "base" : "muted";
    return { ...slot, role: roles[i] ?? ROLES[i], tone };
  });
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const MIXTURE_OF_EXPERTS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-moe",
  tag: "16장 전문가 여럿",
  question: "모든 토큰이 큰 FFN 하나를 지나는 대신, 토큰마다 필요한 FFN 몇 개만 어떻게 고를까?",
  scenes: [
    {
      label: "토큰 하나",
      title: "토큰 하나가 FFN 자리에서 길을 고른다",
      subtitle: "장의 흐름: 계산을 늘리지 않고 용량 늘리기",
      diagram: scene(0),
      takeaway: "**토큰 하나**가 FFN 자리에서 길을 고른다",
      narration: "트랜스포머의 FFN은 모든 토큰이 같은 길로 지난다. FFN을 키우면 모든 토큰의 계산도 함께 커진다. 이 장은 FFN을 여러 전문가로 나누고 토큰마다 일부만 계산하는 방식을 다룬다.",
      mentions: ["토큰 하나", "전문가"],
    },
    {
      label: "전문가 여럿",
      title: "전문가 넷 중 둘만 골라 0.60과 0.40으로 합친다",
      subtitle: "16.1절 · 길 고르기, 부하 맞추기, 비용 나누어 세기",
      diagram: scene(1, { 0: "전문가 넷 중 둘", 1: "E₁ 0.60 · E₃ 0.40" }),
      takeaway: "**전문가**는 고른 둘만 계산해 가중합으로 돌려준다",
      narration: "작은 router가 전문가 넷에 점수를 매기면 E₁이 0.50, E₃이 0.34로 앞서고 이 둘만 계산한다. 합이 1이 되게 다시 나누면 0.60과 0.40이다. 한 전문가에 토큰이 몰려 buffer 상한 40을 넘으면 6개가 넘치므로 부하도 함께 맞춘다.",
      mentions: ["전문가", "0.60", "0.40"],
    },
    {
      label: "비용 장부",
      title: "저장하는 용량과 토큰마다 계산하는 양은 따로 센다",
      subtitle: "16.1절 끝 · 총 parameter와 활성 parameter",
      diagram: scene(3, { 0: "전문가 넷 중 둘", 1: "E₁ 0.60 · E₃ 0.40", 2: "0.60과 0.40", 3: "총 용량, 활성" }),
      takeaway: "**비용 장부**는 총 용량과 활성 계산을 갈라 센다",
      narration: "고른 둘의 출력을 가중합으로 돌려주면 한 토큰의 계산은 끝난다. 그 값을 모든 전문가를 저장하는 총 parameter와 고른 전문가만 지나는 활성 parameter로 나누어 세면 메모리와 계산이 같은 수가 아님을 읽을 수 있다.",
      mentions: ["비용 장부", "가중합"],
    },
  ].map(withBranches("mixture-of-experts")),
};
