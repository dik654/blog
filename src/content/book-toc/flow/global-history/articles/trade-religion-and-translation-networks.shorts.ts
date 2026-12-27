// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/trade-religion-and-translation-networks.
 * 장 그림(2장 길과 지식)의 "항구의 거래" 칸(C1·R1)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 향신료 묶음 수는 글의 설명용 가정이다.
 */
const ZOOM = { path: ["2권 세계사", "길과 지식", "향신료가 세 항구를 거치며 절반이 남는다"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: number, row: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REC = (role: string) => N("record", "기록 한 줄", role, 0, 0, "accent");
const draw = (nodes: ShortNode[], edges: NonNullable<ShortDiagram["edges"]>, highlight: string[], pulse?: [string, string, "request" | "payload"]): ShortDiagram => ({
  nodes,
  edges,
  highlight,
  zoom: ZOOM,
  ...(pulse ? { pulses: [{ from: pulse[0], to: pulse[1], kind: pulse[2] }] } : {}),
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-trade-art",
  tag: "항구의 거래",
  question: "물건과 생각은 함께 갔나?",
  scenes: [
    {
      label: "연결",
      title: "600~1500년의 길은 이어져 있었다",
      subtitle: "육상·해상·사막 길",
      diagram: draw([REC("600~1500년"), N("spice", "향신료·비단", "길을 갈아탐", 1, 0), N("idea", "신앙·지식", "사람과 책", 1, 1, "store")], [{ from: "record", to: "spice" }, { from: "spice", to: "idea", dir: "none" }], ["spice", "idea"], ["record", "spice", "request"]),
      takeaway: "**향신료·비단**도 **신앙·지식**도 움직였다",
      narration: "600~1500년 사이 향신료·비단 같은 상품은 육상·해상·사막 길을 갈아탔고, 신앙·지식은 사람과 책을 따라 이동했다.",
      mentions: ["향신료·비단", "신앙·지식"],
    },
    {
      label: "조건",
      title: "네 조건이 길을 움직인다",
      subtitle: "하나가 빠지면 느려진다",
      diagram: draw([REC("네 조건"), N("spice", "실은 짐", "항구에서 항구로", 1, 0), N("wind", "바람·항구", "달과 창고", 0, 1), N("people", "상인·번역", "신용과 옮김", 1, 1)], [{ from: "record", to: "spice" }, { from: "wind", to: "spice" }, { from: "people", to: "spice" }], ["wind", "people"], ["wind", "spice", "payload"]),
      takeaway: "**바람·항구**와 **상인·번역**이 함께 받친다",
      narration: "바람·항구는 떠날 달과 창고를 정하고, 상인·번역 쪽은 신용을 잇고 지식을 옮긴다.",
      mentions: ["바람·항구", "상인·번역"],
    },
    {
      label: "100묶음",
      title: "세 항구를 거치며 절반이 남는다",
      subtitle: "(가정) 구간별 장부",
      diagram: draw([REC("100 → 50 (가정)"), N("spice", "동남아 항구", "100묶음", 1, 0), N("india", "인도 항구", "80묶음", 1, 1), N("west", "서아시아 항구", "50묶음", 1, 2, "accent")], [{ from: "record", to: "spice" }, { from: "spice", to: "india", label: "−20" }, { from: "india", to: "west", label: "−30" }], ["india", "west"], ["spice", "india", "payload"]),
      takeaway: "**서아시아 항구**까지 간 몫은 50묶음",
      narration: "(가정) 동남아 항구의 100묶음에서 20이 빠져 인도 항구에 80이 가고, 30이 팔려 서아시아 항구에는 50묶음이 닿는다.",
      mentions: ["동남아 항구", "인도 항구", "서아시아 항구"],
    },
    {
      label: "두 길",
      title: "배와 생각은 같은 속도가 아니다",
      subtitle: "겹치지만 같지 않다",
      diagram: draw([REC("두 갈래"), N("spice", "배의 항로", "상인이 머묾", 1, 0), N("faith", "신앙과 법", "혼인·교육·동맹", 1, 1, "store"), N("book", "천문표·의학서", "번역하며 자람", 0, 1, "store")], [{ from: "record", to: "spice" }, { from: "spice", to: "faith", dashed: true }, { from: "record", to: "book", dashed: true }], ["faith", "book"]),
      takeaway: "**배의 항로**를 탔다고 다 받아들이지는 않는다",
      narration: "배의 항로를 따라 상인이 머물러도 신앙과 법은 특정 도시와 계층부터 바뀔 수 있다. 천문표·의학서는 번역되며 다른 전통으로 자란다.",
      mentions: ["배의 항로", "신앙과 법", "천문표·의학서"],
    },
    {
      label: "신뢰",
      title: "먼 법정 대신 보증이 선다",
      subtitle: "돕기도 밀어내기도",
      diagram: draw([REC("먼 곳의 계약"), N("spice", "먼 항구", "고향 법정이 멂", 1, 0), N("trust", "평판과 보증", "동향·친족·신앙", 1, 1, "store"), N("out", "배제·몰수", "바깥 사람·갈등", 0, 1, "warn")], [{ from: "record", to: "spice" }, { from: "trust", to: "spice" }, { from: "trust", to: "out", dashed: true, dir: "none" }], ["trust", "out"], ["trust", "spice", "request"]),
      takeaway: "**평판과 보증**에는 **배제·몰수**의 그늘도 있었다",
      narration: "먼 항구에서는 고향 법정이 바로 손을 못 쓴다. 평판과 보증이 거래를 받쳤지만 바깥 사람의 배제나 재산 몰수도 있었다. 이를 배제·몰수로 묶어 적는다.",
      mentions: ["먼 항구", "평판과 보증", "배제·몰수"],
    },
    {
      label: "이름",
      title: "세 장치에 이름을 붙인다",
      subtitle: "바람·사람·지식",
      diagram: draw([REC("세 이름"), N("wind", "계절풍 항해", "바람의 주기", 1, 0), N("people", "상인 디아스포라", "타지에 정착", 1, 1), N("school", "번역 기관", "개념을 옮김", 1, 2)], [{ from: "record", to: "wind" }, { from: "wind", to: "people", dir: "none" }, { from: "people", to: "school", dir: "none" }], ["wind", "people", "school"]),
      takeaway: "**계절풍 항해**만으로 연결망이 서지는 않았다",
      narration: "계절풍 항해, 상인 디아스포라, 번역 기관이 서로를 메웠다. 영향은 지역마다 달랐다.",
      mentions: ["계절풍 항해", "상인 디아스포라", "번역 기관"],
    },
    {
      label: "속도",
      title: "짐은 줄고 책은 늘 수 있다",
      subtitle: "단위가 서로 다르다",
      diagram: draw([REC("다른 단위"), N("spice", "향신료 묶음", "100 → 80 → 50", 1, 0), N("guide", "항해 안내서", "1권 → 10권 가능", 1, 1, "store"), N("stop", "번역이 없으면", "다른 말엔 못 씀", 0, 1, "warn")], [{ from: "record", to: "spice" }, { from: "record", to: "guide", dashed: true }, { from: "guide", to: "stop" }], ["guide", "stop"], ["guide", "stop", "payload"]),
      takeaway: "**항해 안내서**는 늘어도 **번역이 없으면** 멈춘다",
      narration: "향신료 묶음은 항구를 지나며 준다. 항해 안내서는 필사본 열 권이 될 수 있지만 번역이 없으면 다른 언어권 선원은 쓰지 못한다.",
      mentions: ["향신료 묶음", "항해 안내서", "번역이 없으면"],
    },
    {
      label: "길 묶음",
      title: "실크로드는 여러 길의 묶음이다",
      subtitle: "UNESCO의 설명",
      diagram: draw([REC("후대의 이름"), N("land", "육상 여러 길", "동유럽~동아시아", 1, 0), N("sea", "해상로", "중국~아프리카", 1, 1), N("block", "한 구간 막힘", "다른 길이 커짐", 0, 1, "warn")], [{ from: "record", to: "land" }, { from: "land", to: "sea", dir: "none" }, { from: "block", to: "sea", dashed: true }], ["land", "sea", "block"]),
      takeaway: "**한 구간 막힘**이 곧 전체의 끝은 아니다",
      narration: "육상 여러 길과 해상로가 묶여 있어, 한 구간 막힘이 생기면 다른 길이 커질 수 있었다.",
      mentions: ["육상 여러 길", "해상로", "한 구간 막힘"],
    },
    {
      label: "필사본",
      title: "여행기에는 들은 말도 섞인다",
      subtitle: "1350년 무렵 필사본",
      diagram: draw([REC("필사본의 문장"), N("seen", "여행 보고", "실용 정보도", 1, 0), N("heard", "전언·전설", "함께 섞임", 1, 1, "warn"), N("check", "다른 사료", "고고학과 대조", 0, 1, "store")], [{ from: "record", to: "seen" }, { from: "seen", to: "heard", dir: "none" }, { from: "check", to: "record" }], ["heard", "check"], ["check", "record", "request"]),
      takeaway: "**전언·전설**은 **다른 사료**에 대 본다",
      narration: "『마르코 폴로의 여행』 필사본에는 여행 보고와 전언·전설이 섞여 있다. 다른 사료와 고고학 자료로 대조해야 한다.",
      mentions: ["여행 보고", "전언·전설", "다른 사료"],
    },
    {
      label: "한계",
      title: "같은 길이 충격도 옮겼다",
      subtitle: "선물로만 읽지 않는다",
      diagram: draw([REC("남길 질문"), N("harm", "전염병·노예", "정복·약탈도", 1, 0, "warn"), N("remake", "재구성 지점", "번역자·지역 학자", 1, 1, "store"), N("line", "한 줄 전달설", "중간을 지움", 0, 1, "muted")], [{ from: "record", to: "harm" }, { from: "record", to: "line", dashed: true }, { from: "line", to: "remake", dir: "none", dashed: true }], ["harm", "remake"]),
      takeaway: "**전염병·노예** 거래도 같은 길을 탔다",
      narration: "교류망은 전염병·노예 거래와 정복군도 옮겼다. 한 줄 전달설 대신 중간의 재구성 지점을 봐야 한다.",
      mentions: ["전염병·노예", "한 줄 전달설", "재구성 지점"],
    },
  ],
};
