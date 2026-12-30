import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 13장). 부 그림의 13장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 4편이다.
 * 본문 대응: llm-gateway-and-model-routing → llm-application-caching → llm-monitoring-observability-and-drift → rate-limiting-and-reliability-patterns.
 * 주인공 ‘요청 하나’는 분홍 원 점이고 이 장에서는 호출 하나의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "LLM 제품", "호출 운영"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "환불 되나?", x: C[0], y: R[0] },
  { id: "a1", label: "게이트웨이", role: "모델 골라 보냄", x: C[1], y: R[0] },
  { id: "a2", label: "응답 캐시", role: "같은 답 재사용", x: C[1], y: R[1] },
  { id: "a3", label: "운영 관측", role: "구간별 시간", x: C[0], y: R[1] },
  { id: "a4", label: "과부하 방어", role: "재시도와 거절", x: C[0], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 캐시 적중으로 생성이 생략된 요청과 생성에 900ms가 걸린 요청을 잇지 않는다.
  const edges = active === 1 || active === 2 ? [{ from: "req", to: SLOTS[active].id }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const LLM_APP_OPERATIONS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-llm-ops",
  tag: "13장 호출 운영",
  question: "호출은 어떻게 버티나?",
  scenes: ([
    {
      label: "호출",
      title: "제품이 열리자 모델 호출이 몰린다",
      subtitle: "분배에서 방어까지",
      diagram: focus(0),
      takeaway: "**요청 하나**마다 어디로 보낼지 정해야 한다",
      narration: "환불을 묻는 요청 하나가 도착한다. 모델이 여럿이고 호출이 몰리면 어디로 보낼지, 다시 계산할지, 왜 느린지, 받아도 되는지를 정해야 한다.",
      mentions: ["요청 하나", "환불"],
    },
    {
      label: "13.1",
      title: "확신이 낮으면 올리고 실패하면 돌린다",
      subtitle: "13.1 · 선택, cascade, fallback",
      diagram: focus(1),
      takeaway: "**게이트웨이**는 품질과 실패에 따로 반응한다",
      narration: "싼 모델의 확신도가 0.42라 기준 0.70에 못 미친다. 게이트웨이는 상위 모델로 올리고, 거기서 시간이 초과되면 다른 공급자에게 보낸다.",
      mentions: ["게이트웨이"],
    },
    {
      label: "13.2",
      title: "뜻이 같은 질문에는 저장한 답을 다시 쓴다",
      subtitle: "13.2 · key, 기준, 만료",
      diagram: focus(2, { 0: "언제까지 환불?", 2: "모델 호출 생략" }),
      takeaway: "**응답 캐시**는 아낀 만큼 오답도 살핀다",
      narration: "저장해 둔 환불 기간 질문과 새 질문의 유사도는 0.97로 기준 0.95를 넘는다. 응답 캐시는 검색과 모델 호출을 건너뛰지만, 기준을 낮추거나 오래 두면 틀린 답이 나간다.",
      mentions: ["응답 캐시", "환불"],
    },
    {
      label: "13.3",
      title: "요청 하나의 시간을 구간으로 나눠 본다",
      subtitle: "13.3 · trace와 drift",
      diagram: focus(3, { 0: "총 1,680ms", 3: "마지막 생성 900ms" }),
      takeaway: "**운영 관측**은 느린 구간부터 가리킨다",
      narration: "이번에는 모델이 새로 답한 요청을 본다. 전체 1,680ms 중 마지막 생성에 900ms가 걸렸다. 운영 관측은 구간마다 시간을 남기고, 입력과 품질이 시간이 지나며 달라지는지도 본다.",
      mentions: ["운영 관측"],
    },
    {
      label: "13.4",
      title: "실패의 모양마다 다른 장치를 겹친다",
      subtitle: "13.4 · 재시도, 차단, 한도",
      diagram: focus(4, { 0: "몰리는 호출" }),
      takeaway: "**과부하 방어**는 받을 수 있는 만큼만 받는다",
      narration: "잠깐의 실패에는 간격을 늘려 다시 보내고 계속되면 끊는다. 과부하 방어는 token 한도로 문 앞에서 거르며, 일부를 거절해 나머지를 지킨다.",
      mentions: ["과부하 방어"],
    },
  ] satisfies ShortScene[]).map(withBranches("llm-app-operations")),
};
