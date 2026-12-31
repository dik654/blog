// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace, 장면 7 source, 장면 8 operations, 장면 9 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-power-usage-billing(2권 4부 17장 17.2절). 장 층(chapter:datacenter-operations)의 "전기 요금" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 "서버 10대" 방은 시작 자리 C0·R0를 지키고, 둘레의 상자가 절마다 바뀐다.
 * 숫자는 모두 글의 값이다. 서버 평균 8kW, PUE 1.4, 15분 최대 130·160kW, GPU 상한은 가정이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 운영", "전기 요금"], origin: { x: 222, y: 99 } } as const;

type Slot = "a" | "b" | "c" | "d" | "e";
// 주인공은 C0·R0, 나머지는 같은 자리를 지킨다.
const POS = { a: [1, 0], b: [1, 1], c: [0, 1], d: [0, 2], e: [1, 2] } as const;
const N = (slot: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: slot, label, role, tone, x: C[POS[slot][0]], y: R[POS[slot][1]] });
const REQ = (role: string): ShortNode => ({ id: "req", label: "서버 10대", role, x: C[0], y: R[0], tone: "accent" });
const link = (from: string, to: string) => ({ from, to });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-billing",
  tag: "전기 요금",
  question: "무엇에 돈을 낼까?",
  scenes: [
    {
      label: "개요",
      title: "네 시간 시험이 1년 치 청구서에 남았다",
      subtitle: "1절 · 8월 번인(가정)",
      diagram: {
        nodes: [REQ("GPU 방"), N("a", "번인 4시간", "전기 2만 원", "warn"), N("b", "청구서", "월 33만 원", "warn")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "req", to: "a", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "전기는 2만 원어치 더 썼는데 **청구서**에는 매달 33만 원이 더 붙는다",
      narration: "서버 10대가 있는 방에서 번인 4시간 동안 전기를 2만 원어치 더 썼다. 그런데 다음 해 7월분까지 매달 청구서에 33만 원씩 더 붙는다(가정).",
      mentions: ["서버 10대", "번인 4시간", "청구서"],
    },
    {
      label: "두 숫자",
      title: "계량기는 양과 15분 최대를 적는다",
      subtitle: "2절 · 건물 입구",
      diagram: {
        nodes: [REQ("GPU 방"), N("a", "계량기", "건물 입구"), N("b", "두 숫자", "양·15분 최대", "store")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**계량기**가 기록한 값 중에서 요금을 정하는 **두 숫자**를 찾는다",
      narration: "서버 10대의 한 달 요금을 계산하려고 건물 입구 계량기에서 두 숫자를 읽는다. 한 달 동안 쓴 전력량과 15분 평균 전력의 최댓값이다.",
      mentions: ["서버 10대", "계량기", "두 숫자"],
    },
    {
      label: "한 달",
      title: "서버 10대 방의 요금은 약 1,555만 원이다",
      subtitle: "3절 · 112kW(가정)",
      diagram: {
        nodes: [REQ("IT 80kW"), N("a", "한 달 사용", "81,760kWh"), N("b", "월 청구액", "약 1,555만 원", "store")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**월 청구액**은 약 1,555만 원이다",
      narration: "서버 10대의 평균 전력이 합쳐서 80kW이고 PUE가 1.4라면 건물 전체의 평균 전력은 112kW다. 한 달 사용량은 81,760kWh다. 최댓값 130kW에 따른 요금까지 합친 월 청구액은 약 1,555만 원이다(가정).",
      mentions: ["서버 10대", "한 달 사용", "월 청구액"],
    },
    {
      label: "두 갈래",
      title: "연료비는 사용량에, 설비 비용은 최대 수요에 따라 달라진다",
      subtitle: "4절 · 재는 자리",
      diagram: {
        nodes: [REQ("전력 112kW"), N("a", "설비값", "최대치에 매김"), N("b", "재는 자리", "PUE의 분모", "accent"), N("c", "월 청구액", "약 1,555만 원", "store")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "전력을 가장 많이 쓴 때를 기준으로 **설비값**을 거둔다",
      narration: "서버 10대가 전력을 가장 많이 쓴 때를 기준으로 설비값을 거둔다. 효율 지표는 서버의 전력을 재는 자리에 따라 달라진다.",
      mentions: ["서버 10대", "설비값", "재는 자리"],
    },
    {
      label: "이름",
      title: "항목에 표준 이름을 붙인다",
      subtitle: "5절 · 두 요금",
      diagram: {
        nodes: [REQ("130kW(가정)"), N("a", "전력량요금", "kWh×단가"), N("b", "기본요금", "kW×9,810원", "accent"), N("c", "월 청구액", "약 1,555만 원", "store")],
        edges: [link("req", "a"), link("req", "c"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**기본요금**은 130kW에 9,810원을 곱한다",
      narration: "서버 10대를 가동하면서 쓴 전력량에 전력량요금이 붙는다. 기본요금은 15분 평균 전력의 최댓값인 130kW를 기준으로 계산한다(가정).",
      mentions: ["서버 10대", "전력량요금", "기본요금", "130kW"],
    },
    {
      label: "래칫",
      title: "8월 오후의 160kW가 열두 달 남는다",
      subtitle: "6절 · 번인 한 번",
      diagram: {
        nodes: [REQ("번인 160kW"), N("a", "래칫", "12개월 남음", "accent"), N("b", "추가 요금", "약 398만 원", "warn")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**래칫** 때문에 네 시간의 시험이 열두 달 요금에 영향을 준다",
      narration: "서버 10대를 시험하던 중 15분 평균 전력의 최댓값이 8월 평일 오후에 160kW를 기록했다. 래칫 때문에 이 값이 12개월 동안 요금에 반영돼 추가 요금이 약 398만 원에 이른다(가정).",
      mentions: ["서버 10대", "래칫", "추가 요금", "160kW"],
    },
    {
      label: "원문",
      title: "창과 시간대, 배율은 약관과 요금표에 있다",
      subtitle: "7절 · 15분의 정의",
      diagram: {
        nodes: [REQ("피크 160kW"), N("a", "약관", "12개월 창"), N("b", "요금표", "낮 시간대만", "accent")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**요금표**의 단서가 밤의 피크를 뺀다",
      narration: "서버 10대의 피크는 약관의 12개월 창과, 요금표의 중간·최대부하 시간대 단서로 판정한다.",
      mentions: ["서버 10대", "약관", "요금표"],
    },
    {
      label: "출렁임",
      title: "청구서에 안 보이는 출렁임도 있다",
      subtitle: "8절 · 평활과 상한",
      diagram: {
        nodes: [REQ("GPU 80장"), N("a", "출렁임", "0.2~3Hz", "warn"), N("b", "전력 상한", "700→560W")],
        edges: [link("req", "a"), link("req", "b")],
        pulses: [{ from: "req", to: "a", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "짧은 **출렁임**은 설비에 부담을 줘도 15분 평균에는 잘 드러나지 않는다",
      narration: "서버 10대에 있는 GPU 80장이 동시에 전력 사용량을 늘렸다 줄이면 발전기가 그 출렁임을 감당한다. 이 예에서는 요금을 아끼기보다 설비 용량에 맞추려고 전력 상한을 낮춘다(700→560W로 가정).",
      mentions: ["서버 10대", "출렁임", "전력 상한"],
    },
    {
      label: "경계",
      title: "랙을 빌리면 전기요금을 누구에게 낼까?",
      subtitle: "9절 · 코로케이션",
      diagram: {
        nodes: [REQ("대당 8kW 가정"), N("a", "코로케이션", "운영사에 냄", "accent"), N("b", "가정값", "PUE 1.4 등", "warn")],
        edges: [link("req", "a"), link("req", "b")],
        pulses: [{ from: "req", to: "a", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**가정값**과 확인한 값을 나눠 읽는다",
      narration: "서버 10대가 있는 방에서 서버 한 대의 평균 전력 8kW와 PUE 1.4는 가정값이다. 코로케이션으로 랙을 빌리면 운영사에 전기요금을 낸다.",
      mentions: ["서버 10대", "코로케이션", "가정값"],
    },
  ],
};
