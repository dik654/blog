// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace, 장면 7 source, 장면 8 operations, 장면 9 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-power-intake-path(2권 4부 17장 17.1절). 장 층(chapter:datacenter-operations)의 "전기 경로" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "랙 하나"(A·B 두 줄로 전기를 받는 랙)는 시작 자리 C0·R0를 지키고, 둘레의 상자가 절마다 바뀐다.
 * 숫자는 모두 글의 값이다. 랙 전류(36A)와 30A 줄, 배터리 5분·15분은 가정, 3초·8초는 한 운영자의 기준이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 운영", "전기 경로"], origin: { x: 222, y: 25 } } as const;

type Slot = "a" | "b" | "c" | "d" | "e";
// 주인공은 C0·R0, 나머지는 같은 자리를 지킨다.
const POS = { a: [1, 0], b: [1, 1], c: [0, 1], d: [0, 2], e: [1, 2] } as const;
const N = (slot: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: slot, label, role, tone, x: C[POS[slot][0]], y: R[POS[slot][1]] });
const REQ = (role: string): ShortNode => ({ id: "req", label: "랙 하나", role, x: C[0], y: R[0], tone: "accent" });
const link = (from: string, to: string) => ({ from, to });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-intake",
  tag: "전기 인입 경로",
  question: "무엇이 함께 죽을까?",
  scenes: [
    {
      label: "개요",
      title: "전원을 둘로 나눴는데 함께 꺼졌다",
      subtitle: "1절 · 2022년 판교 화재",
      diagram: {
        nodes: [REQ("A·B 두 줄"), N("a", "배터리 2대", "같은 방", "warn"), N("b", "서버", "함께 꺼짐", "warn")],
        edges: [link("a", "b"), link("b", "req")],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**배터리 2대**가 같은 방에 있어 함께 멈췄다",
      narration: "랙 하나가 A·B 두 줄로 전기를 받아도, 2022년 판교 화재처럼 배터리 2대가 같은 공간에 있으면 함께 멈추고 서버가 꺼진다.",
      mentions: ["랙 하나", "배터리 2대", "서버"],
    },
    {
      label: "여섯 칸",
      title: "바깥 변전소에서 서버까지 여섯 칸이다",
      subtitle: "2절 · 끊기는 틈",
      diagram: {
        nodes: [REQ("서버 전원 둘"), N("a", "여섯 칸", "변전소→서버"), N("b", "배터리 장치", "틈을 메움", "accent")],
        edges: [link("a", "b"), link("b", "req")],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**여섯 칸** 사이의 틈은 **배터리 장치**가 메운다",
      narration: "랙 하나에 오는 전기는 변전소, 바깥 회선, 전압을 낮추는 곳, 배터리 장치, 콘센트 줄, 서버 전원의 여섯 칸을 지난다. 서버는 100분의 2초만 끊겨도 꺼진다.",
      mentions: ["랙 하나", "여섯 칸", "배터리 장치"],
    },
    {
      label: "40%",
      title: "한쪽이 끊기면 남은 줄이 전부 든다",
      subtitle: "3절 · 랙 36A(가정)",
      diagram: {
        nodes: [REQ("평소 18A씩"), N("a", "A줄", "36A·120%", "warn"), N("b", "한 줄 한도", "30A 중 12A", "store")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "req", to: "a", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "한 줄은 **30A 중 12A**까지만 싣는다",
      narration: "랙 하나가 30A 줄 둘에 18A씩 실으면 B를 내릴 때 A줄에 36A, 120%가 걸린다. 그래서 한 줄 한도는 30A 중 12A, 곧 40%다(가정).",
      mentions: ["랙 하나", "A줄", "한 줄 한도", "30A 중 12A"],
    },
    {
      label: "함께 죽는 곳",
      title: "둘을 두어도 같은 원인이면 함께 꺼진다",
      subtitle: "4절 · 다른 변전소",
      diagram: {
        nodes: [REQ("12A씩"), N("a", "같은 원인", "함께 꺼짐", "warn"), N("b", "다른 변전소", "따로 끊김", "accent"), N("c", "한 줄 한도", "30A 중 12A", "store")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**같은 원인**을 나눠 갖지 않아야 남는 쪽이 있다",
      narration: "랙 하나의 두 줄이 같은 변전소, 같은 방, 같은 콘센트 줄처럼 같은 원인을 나눠 가지면 함께 꺼진다. 다른 변전소처럼 출발점을 나눠야 한다.",
      mentions: ["랙 하나", "같은 원인", "다른 변전소"],
    },
    {
      label: "이름",
      title: "칸마다 표준 이름을 붙인다",
      subtitle: "5절 · ALTS와 UPS",
      diagram: {
        nodes: [REQ("랙 PDU"), N("a", "ALTS", "0.167초 전환"), N("b", "UPS", "배터리 장치", "accent"), N("c", "한 줄 한도", "30A 중 12A", "store")],
        edges: [link("a", "b"), link("b", "req")],
        pulses: [{ from: "b", to: "req", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**ALTS**가 넘기는 0.167초를 **UPS**가 메운다",
      narration: "랙 하나 앞의 콘센트 줄은 랙 PDU이고, 회선을 넘기는 ALTS의 0.167초 틈은 무정전 전원 장치 UPS가 배터리로 메운다.",
      mentions: ["랙 하나", "ALTS", "UPS", "0.167초"],
    },
    {
      label: "정전",
      title: "B를 정비하는 중에 두 회선이 끊긴다",
      subtitle: "6절 · 3초 판정·8초 전환",
      diagram: {
        nodes: [REQ("A 24A만"), N("a", "UPS", "0초부터", "accent"), N("b", "발전기", "8초에 이어받음"), N("c", "배터리 시간", "15분이면 버팀", "store")],
        edges: [link("a", "req"), link("b", "req"), link("a", "c")],
        pulses: [{ from: "b", to: "req", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["b", "c"],
      },
      takeaway: "첫 기동이 실패하면 **배터리 시간**이 승부다",
      narration: "랙 하나를 A쪽 UPS가 0초부터 받고, 공개된 한 센터 기준으로 발전기가 8초에 이어받는다. 첫 기동이 실패해 10~15분 수리가 필요하면 5분 배터리 시간은 모자라고 15분이면 버틴다(가정).",
      mentions: ["랙 하나", "UPS", "발전기", "배터리 시간"],
    },
    {
      label: "원문",
      title: "어디까지가 법이고 어디부터 운영자일까",
      subtitle: "7절 · 약관과 기준",
      diagram: {
        nodes: [REQ("A·B 두 줄"), N("a", "약관·기준", "전압·자동 전환"), N("b", "운영자", "40%·8초", "accent")],
        edges: [link("a", "req"), link("b", "req")],
        pulses: [{ from: "a", to: "req", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**약관·기준** 중 국내 소방 기준엔 초가 없다",
      narration: "랙 하나에 오는 전압과 회선, 비상전원의 자동 전환은 약관·기준이 정한다. 장비가 견딜 몇 초와 40%는 운영자가 정한다.",
      mentions: ["랙 하나", "약관·기준", "운영자"],
    },
    {
      label: "시험",
      title: "시험은 실제 실패 경로를 건드려야 한다",
      subtitle: "8절 · 실부하와 감시",
      diagram: {
        nodes: [REQ("A·B 합계 36A"), N("a", "실부하 시험", "실제 경로", "accent"), N("b", "합계 감시", "36A 대 30A", "store")],
        edges: [link("a", "req"), link("req", "b")],
        pulses: [{ from: "req", to: "b", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**합계 감시**가 정비해도 되는지를 말해 준다",
      narration: "랙 하나의 두 줄 합계가 36A면 한쪽 60%만 봐서는 안 되고 30A와 견주는 합계 감시가 필요하다. 비상 전원은 무부하가 아니라 실부하 시험으로 확인한다.",
      mentions: ["랙 하나", "합계 감시", "실부하 시험"],
    },
    {
      label: "끄기",
      title: "끄는 범위와 남는 에너지까지 적는다",
      subtitle: "9절 · 차단 범위",
      diagram: {
        nodes: [REQ("끄는 쪽"), N("a", "차단 범위", "구역별 지도", "accent"), N("b", "남는 에너지", "배터리 등", "warn")],
        edges: [link("req", "a"), link("a", "b")],
        pulses: [{ from: "req", to: "a", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**차단 범위** 뒤에도 **남는 에너지**가 있다",
      narration: "랙 하나를 끊어도 배터리나 반대편 회선처럼 남는 에너지가 있다. 그래서 차단 범위를 지도로 미리 적어 두고 랙 단위로 확인한다.",
      mentions: ["랙 하나", "차단 범위", "남는 에너지"],
    },
  ],
};
