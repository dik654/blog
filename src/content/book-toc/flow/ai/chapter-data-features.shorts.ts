import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 1부 1장). 1부 그림의 1장 칸 확대다: zoom.origin이 그 상자 가운데(222, 25)다.
 * 본문 대응: eda-workflow → feature-engineering → data-augmentation → imbalanced-data. 장면은 도입 1(target null) + 글 4.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "입력 만들기"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "받은 표의 한 행", x: C[0], y: R[0] },
  { id: "a1", label: "자료 살피기", role: "가정과 가설", x: C[1], y: R[0] },
  { id: "a2", label: "값 만들기", role: "시점에 맞추기", x: C[1], y: R[1] },
  { id: "a3", label: "허용 변화", role: "정답도 함께", x: C[0], y: R[1] },
  { id: "a4", label: "드문 양성", role: "행동까지 정함", x: C[0], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 배송 기록, 고객, 상품 사진, 양성 비율은 서로 다른 예다. 마지막 칸으로 가는 직선은 사진 칸을 지난다.
  const edges = active > 0 && active < 4 ? [{ from: "row", to: SLOTS[active].id }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const DATA_FEATURES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-data-features",
  tag: "1장 입력 만들기",
  question: "자료를 어떻게 넣나?",
  scenes: ([
    {
      label: "한 행",
      title: "받은 표를 바로 모델에 넣지 않는다",
      subtitle: "네 편이 다루는 것",
      diagram: focus(0),
      takeaway: "**자료 한 행**은 가정을 확인한 뒤 입력이 된다",
      narration: "받은 표의 자료 한 행에서 시작한다. 네 편은 자료 살피기, 값 만들기, 허용할 변화, 드문 정답을 차례로 본다. 글마다 계산용 예시는 다르다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "1.1",
      title: "전체 평균이 숨기는 구석을 먼저 찾는다",
      subtitle: "1.1 · 배송 1,000건 예시",
      diagram: focus(1, { 0: "가정을 확인", 1: "slice 40% 결측" }),
      takeaway: "**자료 살피기**의 결과는 그래프가 아니라 검증할 가설이다",
      narration: "배송 자료에서 센서 값 100건이 비면 전체 결측률은 10%다. 자료 살피기로 나눠 보면 특정 장비 200건 중 80건이 비어 40%가 된다.",
      mentions: ["자료 살피기"],
    },
    {
      label: "1.2",
      title: "예측 순간에 알 수 있는 값만 한 행에 담는다",
      subtitle: "1.2 · 연체 예측 예시",
      diagram: focus(2, { 0: "C-1042의 연체", 2: "거래 12건·등급 B" }),
      takeaway: "**값 만들기**는 기준 시각 뒤의 결과를 뺀다",
      narration: "8월 1일 09:00에 연체를 예측한다면 그때까지 도착한 거래 12건과 신용등급 B는 쓴다. 값 만들기에서 뒤늦게 생긴 처리 결과는 제외한다.",
      mentions: ["값 만들기"],
    },
    {
      label: "1.3",
      title: "사진을 뒤집으면 상자 좌표도 옮긴다",
      subtitle: "1.3 · 640×480 사진 예시",
      diagram: focus(3, { 0: "상품 사진 한 장", 3: "상자도 좌우 반전" }),
      takeaway: "**허용 변화**는 정답의 뜻이 유지되는 범위다",
      narration: "상품 사진을 좌우로 뒤집으면 상품은 같아도 상자의 가로 좌표가 달라진다. 허용 변화는 입력과 정답에 같은 변환을 적용하는 약속이다.",
      mentions: ["허용 변화"],
    },
    {
      label: "1.4",
      title: "95%를 맞혀도 양성은 하나도 못 찾을 수 있다",
      subtitle: "1.4 · 1,000명 중 50명",
      diagram: focus(4, { 0: "1,000명 중 한 명", 4: "재현율 0" }),
      takeaway: "**드문 양성** 앞에서는 정확도만 보면 안 된다",
      narration: "1,000명 가운데 양성이 50명일 때 모두 음성이라고 답하면 정확도는 95%다. 드문 양성을 찾는 비율인 recall은 0에 머문다.",
      mentions: ["드문 양성"],
    },
  ] satisfies ShortScene[]).map(withBranches("data-features")),
};
