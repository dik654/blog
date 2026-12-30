// 장면 1 overview, 장면 2 early-fusion, 장면 3 late-fusion, 장면 4 attention-fusion
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/multiview-fusion. 9장 곁가지(더 읽기)로 "데이터 경계" 칸에서 갈라진다.
 * 주인공은 검수대의 상품 한 건(shoe-017)이고, 토큰 수와 쌍 수는 본문의 설명용 예다.
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "데이터 경계", "여러 관측"], origin: { x: 222, y: 22 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const item = (tone: ShortNode["tone"] = "base") => N("item", "상품 한 건", "shoe-017", C[0], R[0], tone);
const set = (tone: ShortNode["tone"] = "base") => N("set", "관측 묶음", "측면 없음", C[1], R[1], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-multiview",
  tag: "9장 더 읽기",
  question: "어디에서 합칠까?",
  scenes: [
    {
      label: "묶음",
      title: "흩어진 파일이 상품 한 건으로 묶인다",
      subtitle: "1절 · 관측 묶음",
      diagram: { nodes: [item("accent"), set("accent")], edges: [{ from: "item", to: "set" }], pulses: [{ from: "item", to: "set", kind: "payload" }], zoom: ZOOM, highlight: ["set"] },
      takeaway: "**상품 한 건**은 **관측 묶음** 단위로 판정한다",
      narration: "상품 한 건은 shoe-017이다. 정면·밑창·위쪽 파일과 응답 없는 측면까지 관측 묶음 하나가 된다.",
      mentions: ["상품 한 건", "관측 묶음"],
    },
    {
      label: "입구",
      title: "좌표가 맞는 센서는 입력에서 합친다",
      subtitle: "2절 · 입력 단계",
      diagram: { nodes: [item(), set(), N("early", "6채널 입력", "RGB·깊이·표시 2", C[0], R[2], "accent")], edges: [{ from: "item", to: "set" }, { from: "set", to: "early" }], pulses: [{ from: "set", to: "early", kind: "payload" }], zoom: ZOOM, highlight: ["early"] },
      takeaway: "**6채널 입력**은 정렬한 뒤에야 만든다",
      narration: "깊이를 RGB 격자에 옮기고 유효성 표시 둘을 더하면 정면 관측은 6채널 입력이 된다.",
      mentions: ["6채널 입력"],
    },
    {
      label: "표현",
      title: "빠진 측면은 가중치 분모에서 뺀다",
      subtitle: "3절 · 표현 단계",
      diagram: { nodes: [item(), set(), N("early", "6채널 입력", "RGB·깊이·표시 2", C[0], R[2]), N("late", "가중합", "측면 α=0", C[1], R[2], "accent")], edges: [{ from: "item", to: "set" }, { from: "set", to: "early" }, { from: "set", to: "late" }], pulses: [{ from: "set", to: "late", kind: "payload" }], zoom: ZOOM, highlight: ["late"] },
      takeaway: "**가중합**은 남은 세 관측만 나눠 갖는다",
      narration: "각도가 다른 사진은 표현을 만든 뒤 가중합으로 합친다. 측면은 점수가 5여도 가중치가 0이다.",
      mentions: ["가중합"],
    },
    {
      label: "토큰",
      title: "위치 관계를 남기면 쌍이 제곱으로 는다",
      subtitle: "4절 · 토큰 단계",
      diagram: { nodes: [item(), set(), N("early", "6채널 입력", "RGB·깊이·표시 2", C[0], R[2]), N("late", "가중합", "측면 α=0", C[1], R[2]), N("pair", "토큰 쌍", "345,744개", C[1], R[3], "accent")], edges: [{ from: "item", to: "set" }, { from: "set", to: "early" }, { from: "set", to: "late" }, { from: "late", to: "pair" }], pulses: [{ from: "late", to: "pair", kind: "request" }], zoom: ZOOM, highlight: ["pair"] },
      takeaway: "**토큰 쌍**의 비용과 누락 검사를 함께 본다",
      narration: "세 관측의 토큰 588개를 서로 비추면 토큰 쌍이 345,744개다. 관측을 하나씩 가려 loss 변화도 잰다.",
      mentions: ["토큰 쌍"],
    },
  ],
};
