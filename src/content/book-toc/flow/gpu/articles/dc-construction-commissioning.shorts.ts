// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 levels, 장면 5 cost, 장면 6 longlead, 장면 7 modular, 장면 8 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-construction-commissioning(15장 15.7). 장 층(chapter:datacenter-build)의 "공사 일정" 칸(C0·R3)을 확대한 그림이다.
 * 주인공 "AI 랙 한 대"는 장 그림과 같은 자리(C0·R0)에 있고, 그 랙이 켜지기까지의 공사가 절을 따라 진행된다.
 * 숫자는 모두 글에 있는 값이다. 납기 24개월·건물 20개월·결선과 시운전 기간은 가정이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "공사 일정"], origin: { x: 66, y: 247 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const RACK = (role: string): ShortNode => N("rack", "AI 랙 한 대", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-cx",
  tag: "15장 공사 일정",
  question: "AI 랙은 언제 켜질까?",
  scenes: [
    {
      label: "빈 전기실",
      title: "건물이 끝나도 변압기가 없으면 랙은 켜지지 않는다",
      subtitle: "1절 · 늦게 오는 장비",
      diagram: {
        nodes: [RACK("켜지길 기다림"), N("hall", "건물", "거의 완성", C[1], R[0]), N("tr", "변압기", "공장에서 오는 중", C[1], R[1], "warn")],
        edges: [{ from: "rack", to: "hall" }, { from: "hall", to: "tr", dashed: true }],
        pulses: [{ from: "rack", to: "hall", kind: "request" }],
        zoom: ZOOM,
        highlight: ["tr"],
      },
      takeaway: "**건물**이 끝나도 **변압기**가 없으면 불이 안 켜진다",
      narration: "AI 랙 한 대를 켜려면 건물뿐 아니라 전기를 받는 변압기가 와야 한다. 공사는 늦게 도착할 장비를 언제 주문하느냐를 정하는 일이기도 하다.",
      mentions: ["AI 랙 한 대", "건물", "변압기"],
    },
    {
      label: "다섯 칸",
      title: "인허가, 설계, 발주, 시공, 시운전의 다섯 칸",
      subtitle: "2절 · 겹치는 칸과 못 겹치는 칸",
      diagram: {
        nodes: [RACK("마지막에 켜짐"), N("plan", "인허가·설계", "일부 겹침", C[1], R[0]), N("make", "발주·시공", "겹쳐 진행", C[1], R[1]), N("cx", "시운전", "설비 다 있어야", C[0], R[1], "accent")],
        edges: [{ from: "plan", to: "make" }, { from: "make", to: "cx" }, { from: "cx", to: "rack" }],
        pulses: [{ from: "plan", to: "make", kind: "request" }],
        zoom: ZOOM,
        highlight: ["cx"],
      },
      takeaway: "**시운전**은 설치가 끝나야 시작한다",
      narration: "인허가·설계의 뒷부분과 발주·시공은 겹쳐 돌릴 수 있지만, 시운전은 설비가 연결돼야 시작한다. 그래서 주요 장비는 설계가 끝나기 전에 주문한다.",
      mentions: ["인허가·설계", "발주·시공", "시운전"],
    },
    {
      label: "34개월",
      title: "납기 24개월이면 24개월 공사가 34개월이 된다",
      subtitle: "3절 · 달력은 모두 가정",
      diagram: {
        nodes: [RACK("34개월에 가동"), N("hall", "건물", "20개월", C[1], R[0]), N("tr", "변압기", "28개월째", C[1], R[1], "warn"), N("cx", "결선·시운전", "2+4개월", C[0], R[1], "accent")],
        edges: [{ from: "hall", to: "tr", dashed: true }, { from: "tr", to: "cx" }, { from: "cx", to: "rack" }],
        pulses: [{ from: "tr", to: "cx", kind: "request" }],
        zoom: ZOOM,
        highlight: ["tr", "cx"],
      },
      takeaway: "가장 늦은 **변압기**가 가동일을 정한다",
      narration: "건물은 20개월에 끝나는데 변압기는 28개월째에 온다. 결선·시운전이 뒤따라 AI 랙 한 대는 34개월에야 켜진다.",
      mentions: ["변압기", "결선·시운전", "34개월"],
    },
    {
      label: "다섯 단계",
      title: "시운전은 공장 시험에서 통합 시험까지 간다",
      subtitle: "4절 · 업체 한 곳의 정의",
      diagram: {
        nodes: [RACK("아직 못 올림"), N("l1", "공장 시험", "L1", C[1], R[0]), N("l24", "반입~성능", "L2~L4", C[1], R[1]), N("l5", "통합 시험", "L5 일부러 고장", C[0], R[1], "accent")],
        edges: [{ from: "l1", to: "l24" }, { from: "l24", to: "l5" }, { from: "l5", to: "rack" }],
        pulses: [{ from: "l1", to: "l24", kind: "request" }],
        zoom: ZOOM,
        highlight: ["l5"],
      },
      takeaway: "**통합 시험**이 이중화를 실제로 확인한다",
      narration: "문제를 일찍 찾으려고 공장 시험부터 반입, 설치, 성능 시험을 거친다. 마지막 통합 시험은 정전과 냉각 고장을 일부러 만든다.",
      mentions: ["공장 시험", "통합 시험"],
    },
    {
      label: "건설비",
      title: "MW당 건설비는 센 범위부터 읽는다",
      subtitle: "5절 · 두 보고서",
      diagram: {
        nodes: [RACK("담길 시설"), N("tt", "시설 건설비", "14.5달러/W", C[1], R[0], "accent"), N("jll", "골조·기본", "1,130만/MW", C[1], R[1]), N("tn", "임차인 설비", "최대 2,500만", C[0], R[1], "muted")],
        edges: [{ from: "tt", to: "jll", dir: "none" }, { from: "jll", to: "tn", dir: "none" }],
        marks: [{ x: 144, y: 150, text: "범위가 달라 순위 없음", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["tt", "jll"],
      },
      takeaway: "범위가 다른 값은 **나란히 놓지 않는다**",
      narration: "14.5달러/W는 MW당 1,450만 달러지만 시설 건설비이고, 1,130만 달러는 골조·기본 설비만 센 평균이다. 임차인 설비는 별도 범위다.",
      mentions: ["14.5달러/W", "골조·기본", "임차인 설비"],
    },
    {
      label: "납기",
      title: "부족하다는 수치는 있고 납기 수치는 없다",
      subtitle: "6절 · 알려진 것과 모르는 것",
      diagram: {
        nodes: [RACK("줄기를 따짐"), N("short", "전력용 부족", "30%(추정)", C[1], R[0], "warn"), N("lead", "납기", "늘고 있다", C[1], R[1]), N("assume", "24개월", "이 글의 가정", C[0], R[1], "accent")],
        edges: [{ from: "short", to: "lead", dir: "none" }, { from: "lead", to: "assume" }],
        zoom: ZOOM,
        highlight: ["assume"],
      },
      takeaway: "납기는 **견적서 값**으로 바꿔 써야 한다",
      narration: "2025년 미국의 전력용 부족은 30%로 추정됐지만 납기는 늘고 있다고만 적혔다. 24개월은 가정이라 견적서의 값으로 바꿔야 한다.",
      mentions: ["전력용 부족", "납기", "24개월"],
    },
    {
      label: "모듈",
      title: "공장에서 조립해 오면 현장 일이 줄어든다",
      subtitle: "7절 · 스키드",
      diagram: {
        nodes: [RACK("전기를 기다림"), N("shop", "공장 조립", "시험까지", C[1], R[0], "accent"), N("site", "현장", "놓고 잇기", C[1], R[1]), N("l1", "1단계", "공장에서 끝", C[0], R[1], "store")],
        edges: [{ from: "shop", to: "site" }, { from: "shop", to: "l1", dir: "none" }],
        pulses: [{ from: "shop", to: "site", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["shop"],
      },
      takeaway: "**공장 조립**이 현장 일정을 겹쳐 돌리게 한다",
      narration: "전기실을 공장 조립과 시험까지 끝낸 덩어리로 가져오면 현장에서는 놓고 잇는다. 1단계를 공장에서 끝내지만 업체의 단축률은 확인하지 못했다.",
      mentions: ["공장 조립", "현장", "1단계"],
    },
    {
      label: "인수",
      title: "건물 시운전이 끝나면 IT 인수가 이어진다",
      subtitle: "8절 · 서로 다른 약속",
      diagram: {
        nodes: [RACK("서버가 올라감"), N("b", "건물 5단계", "전기·냉각 고장", C[1], R[0], "accent"), N("it", "IT 인수", "번인·통신", C[1], R[1], "store"), N("rec", "시험 기록", "계약 전 요청", C[0], R[1])],
        edges: [{ from: "b", to: "it" }, { from: "b", to: "rec", dashed: true }, { from: "it", to: "rack", dashed: true }],
        pulses: [{ from: "b", to: "it", kind: "request" }],
        zoom: ZOOM,
        highlight: ["b", "it"],
      },
      takeaway: "**시험 기록**과 부하 단계를 묻는다",
      narration: "건물 5단계가 전기와 냉각의 약속을 확인해도 서버 성능은 IT 인수가 맡는다. 센터에는 시험 기록과 부하 단계를 계약 전에 요청한다.",
      mentions: ["건물 5단계", "IT 인수", "시험 기록"],
    },
  ],
};
