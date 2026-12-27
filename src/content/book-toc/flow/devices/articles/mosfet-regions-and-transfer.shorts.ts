// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 terminals,
// 장면 7 channel, 8 states, 9 current, 10 source-limit, 11 limits, 12 handoff
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: devices/mosfet-regions-and-transfer(3권 2장 "전기장으로 여닫는 통로"의 "통로 전류" 칸).
 * 주인공은 가상 nMOS 하나다. 위 줄은 게이트와 양끝 전압, 둘째 줄은 통로의 입구(소스 쪽)와 출구(드레인 쪽),
 * 셋째 줄 오른쪽은 흐르는 전류다. 숫자는 모두 글에 있는 값(1.5 V, 0.5 V, 0.2·1.0·1.5 V, 0.18·0.48·0.5 mA)이다.
 */
const ZOOM = { path: ["전자공학", "전기장 통로", "통로 전류"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const GATE = (role: string, tone: Tone = "base", label = "게이트") => N("gate", label, role, C[0], R[0], tone);
const VDS = (role: string, tone: Tone = "base") => N("vds", "양끝 전압", role, C[1], R[0], tone);
const IN = (label: string, role: string, tone: Tone = "base") => N("in", label, role, C[0], R[1], tone);
const OUT = (label: string, role: string, tone: Tone = "base") => N("out", label, role, C[1], R[1], tone);
const EXTRA = (label: string, role: string, tone: Tone = "base") => N("extra", label, role, C[0], R[2], tone);
const CUR = (role: string, tone: Tone = "store", label = "전류") => N("cur", label, role, C[1], R[2], tone);
const LOW = (label: string, role: string, tone: Tone = "base") => N("low", label, role, C[0], R[3], tone);
const NEXT = (label: string, role: string, tone: Tone = "base") => N("next", label, role, C[1], R[3], tone);

const CTRL: ShortEdge = { from: "gate", to: "in" };
const FLOW: ShortEdge = { from: "in", to: "out" };
const PUSH: ShortEdge = { from: "vds", to: "out" };
const READ: ShortEdge = { from: "out", to: "cur" };
const PATH: readonly ShortEdge[] = [CTRL, FLOW, PUSH, READ];
const move = (delay = 0) => ({ from: "in", to: "out", kind: "payload" as const, delay });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-mos-flow",
  tag: "통로 전류",
  question: "전류는 왜 더 늘지 않나?",
  scenes: [
    {
      label: "질문",
      title: "전압을 더 올려도 전류 증가가 둔해진다",
      subtitle: "1절 · 질문",
      diagram: {
        nodes: [GATE("1.5 V", "accent"), VDS("올려 본다"), CUR("늘다가 둔화", "warn")],
        edges: [{ from: "vds", to: "cur" }],
        zoom: ZOOM,
        highlight: ["cur"],
      },
      takeaway: "**게이트**는 그대로인데 전류 증가가 작아진다",
      narration: "게이트 전압은 1.5 V로 두고 양끝 전압만 올린다. 처음에는 전류가 늘다가 어느 지점부터 증가가 작아진다.",
      mentions: ["게이트", "양끝 전압", "전류"],
    },
    {
      label: "실험",
      title: "두 전압을 정하고 전류 하나를 읽는다",
      subtitle: "2절 · 바깥에서 본 실험",
      diagram: {
        nodes: [GATE("1.5 V 고정"), VDS("0.2→1.5 V", "accent"), EXTRA("바탕", "0 V"), CUR("0.18→0.5 mA")],
        edges: [{ from: "vds", to: "cur" }],
        zoom: ZOOM,
        highlight: ["vds", "extra"],
      },
      takeaway: "**양끝 전압**을 바꾸면 같은 게이트에서도 흐름이 다르다",
      narration: "온도와 치수는 두고 바탕은 0 V에 묶는다. 게이트 1.5 V에서 양끝 전압을 올리면 전류는 0.18 mA에서 0.5 mA로 간다.",
      mentions: ["바탕", "게이트", "양끝 전압", "전류"],
    },
    {
      label: "사례",
      title: "문턱 0.5 V를 빼면 여유는 1.0 V다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [GATE("1.5 V 고정"), VDS("0.2·1.0·1.5"), IN("여분 전압", "1.0 V", "accent"), CUR("0.18·0.5 mA")],
        edges: [CTRL, { from: "vds", to: "cur" }],
        zoom: ZOOM,
        highlight: ["in"],
      },
      takeaway: "(가정) **여분 전압** 1.0 V가 전자 길을 만드는 여유다",
      narration: "(가정) 게이트 1.5 V에서 문턱 0.5 V를 뺀 여분 전압은 1.0 V다. 양끝 전압 1.0 V와 1.5 V는 전류가 둘 다 0.5 mA다.",
      mentions: ["게이트", "여분 전압", "양끝 전압", "전류"],
    },
    {
      label: "출구",
      title: "출구 쪽은 전압 여유가 0.8 V로 작다",
      subtitle: "4절 · 이름 없는 그림",
      diagram: {
        nodes: [GATE("1.5 V 고정"), VDS("0.2 V"), IN("입구", "여유 1.0 V"), OUT("출구", "여유 0.8 V", "accent"), CUR("0.18 mA")],
        edges: [...PATH],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["out"],
      },
      takeaway: "**출구**로 갈수록 전위가 올라 전자가 덜 모인다",
      narration: "양끝 전압 0.2 V에서 입구 여유는 1.0 V이고 출구 여유는 0.8 V다. 위 전극은 같아도 길의 전위가 다르기 때문이다.",
      mentions: ["입구", "출구", "양끝 전압"],
    },
    {
      label: "두 일",
      title: "모으는 일과 옮기는 일이 함께 있어야 한다",
      subtitle: "5절 · 왜 둘 다인가",
      diagram: {
        nodes: [GATE("전자를 모음", "accent"), VDS("전자를 옮김", "accent"), IN("입구", "전하 많음"), OUT("출구", "전하 적음"), CUR("증가가 둔화")],
        edges: [...PATH],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["gate", "vds"],
      },
      takeaway: "**게이트**와 **양끝 전압**이 둘 다 있어야 전류가 흐른다",
      narration: "게이트만으로는 정적 모델의 순전류가 0이다. 양끝 전압을 올리면 옮기는 힘은 커지지만 출구 전하가 줄어 전류 증가가 둔해진다.",
      mentions: ["게이트", "양끝 전압", "출구", "전류"],
    },
    {
      label: "이름",
      title: "네 역할에 게이트·소스·드레인·바디",
      subtitle: "6절 · 단자 이름",
      diagram: {
        nodes: [GATE("전하 조절"), VDS("0.2 V"), IN("소스", "전자 공급", "accent"), OUT("드레인", "전자 수집", "accent"), EXTRA("바디", "p형 0 V"), CUR("D→S 방향", "store", "드레인 전류")],
        edges: [...PATH],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["in", "out"],
      },
      takeaway: "**전자**는 소스→드레인, 관습 전류는 그 반대다",
      narration: "게이트는 절연층 너머에서 전하를 조절한다. 전자는 소스에서 드레인으로 가고 바디는 소스와 같은 0 V다.",
      mentions: ["게이트", "전자", "소스", "드레인", "바디"],
    },
    {
      label: "채널",
      title: "채널의 전자 층은 드레인 쪽이 얇다",
      subtitle: "7절 · 위치마다 전하",
      diagram: {
        nodes: [GATE("1.5 V"), VDS("0.2 V"), IN("소스 쪽", "여유 1.0 V"), OUT("드레인 쪽", "여유 0.8 V", "accent"), EXTRA("채널", "얇은 전자 층", "accent"), CUR("길 따라 같음")],
        edges: [...PATH, { from: "in", to: "extra" }],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["extra", "out"],
      },
      takeaway: "**채널**은 어디서나 같은 두께의 전자 층이 아니다",
      narration: "드레인 쪽으로 갈수록 채널 전위가 올라 게이트와의 전압이 줄어든다. 그래서 드레인 쪽 전자 층이 더 얇다.",
      mentions: ["채널", "드레인 쪽", "게이트"],
    },
    {
      label: "영역",
      title: "차단, 선형, 포화로 갈라 부른다",
      subtitle: "8절 · 세 영역",
      diagram: {
        nodes: [GATE("0.4 / 1.5 V"), VDS("0.2·1.0·1.5"), IN("소스 쪽", "여유 1.0 V"), OUT("드레인 쪽", "끝이 잘록", "warn"), LOW("차단", "0.4 V→0 mA"), CUR("선형→포화", "accent")],
        edges: [...PATH],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["low", "cur"],
      },
      takeaway: "0.4 V는 **차단**, 끝이 잘록해지면 **포화**다",
      narration: "게이트 0.4 V는 이상 모델에서 차단이다. 길이 끝까지 남으면 선형이고, 드레인 쪽 끝이 잘록해지면 포화다.",
      mentions: ["게이트", "차단", "선형", "포화", "드레인 쪽"],
    },
    {
      label: "적분",
      title: "국소 전하를 더하면 0.18 mA가 나온다",
      subtitle: "9절 · 원문 식",
      diagram: {
        nodes: [GATE("여분 1.0 V"), VDS("0.2 V"), IN("소스 쪽", "0 V"), OUT("드레인 쪽", "0.2 V"), EXTRA("전하 적분", "0.2−0.02", "accent"), CUR("0.18 mA", "accent"), LOW("경계 1.0 V", "0.5 mA")],
        edges: [...PATH, { from: "in", to: "extra" }],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["extra", "cur"],
      },
      takeaway: "**전하 적분**에서 0.18 mA, 경계에서는 0.5 mA",
      narration: "드레인 0.2 V까지 국소 전하를 더하면 전류는 0.18 mA다. 경계 1.0 V를 넣으면 0.5 mA가 된다. 전하 적분은 길이 이어질 때만 유효하다.",
      mentions: ["전하 적분", "0.18 mA", "0.5 mA", "경계 1.0 V", "전류"],
    },
    {
      label: "경고",
      title: "경계에 가까우면 근사가 나빠진다",
      subtitle: "10절 · 원문의 경고",
      diagram: {
        nodes: [GATE("여분 1.0 V"), VDS("0.8 V"), IN("소스 쪽", "0 V"), OUT("드레인 쪽", "전기장 커짐", "warn"), EXTRA("경계 근사", "나빠짐", "warn"), CUR("0.48 mA"), NEXT("0.5 mA", "의 96%")],
        edges: [...PATH, { from: "cur", to: "next" }],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["extra", "out"],
      },
      takeaway: "**0.48 mA**는 0.5 mA의 96%, 경계는 정확한 해가 아니다",
      narration: "0.8 V에서 이미 0.48 mA로 0.5 mA의 96%다. 그러나 경계에 가까워지면 전기장이 커져 경계 근사가 나빠진다.",
      mentions: ["0.48 mA", "0.5 mA", "96%", "경계 근사", "전기장"],
    },
    {
      label: "실제",
      title: "실제 소자는 완전히 평평하지도 0도 아니다",
      subtitle: "11절 · 한계",
      diagram: {
        nodes: [GATE("1.5 V"), VDS("1.5 V"), IN("소스 쪽", "0 V"), OUT("드레인 쪽", "길이 짧아짐", "warn"), EXTRA("길이 변조", "조금 늘어남", "warn"), CUR("이상 0.5 mA"), LOW("문턱 아래", "약한 누설", "warn")],
        edges: [...PATH],
        pulses: [move()],
        zoom: ZOOM,
        highlight: ["extra", "low"],
      },
      takeaway: "**길이 변조**와 누설 때문에 이상값은 출발점이다",
      narration: "드레인 전압을 더 올리면 길이 변조로 전류가 조금 늘고, 문턱 아래에서도 약한 누설이 흐른다. 0.5 mA는 긴 채널의 이상 계산값이다.",
      mentions: ["길이 변조", "문턱 아래", "약한 누설", "전류"],
      textOnly: ["채널"],
    },
    {
      label: "다음",
      title: "이제 뒤집는 에너지와 누설을 센다",
      subtitle: "12절 · 넘기는 것",
      diagram: {
        nodes: [GATE("전극 전하"), VDS("0.2·1.0·1.5"), CUR("양단자 값"), LOW("누설", "꺼져도 남음"), NEXT("에너지 장부", "다음 글", "accent")],
        edges: [{ from: "vds", to: "cur" }, { from: "cur", to: "next" }],
        zoom: ZOOM,
        highlight: ["next"],
      },
      takeaway: "전극 전하와 전류를 합쳐 **에너지 장부**로 간다",
      narration: "앞 글의 전극 전하에 이번 글의 전류를 더하면, 스위치를 뒤집을 때 채울 전하와 꺼져도 남는 누설을 따질 수 있다.",
      mentions: ["전극 전하", "전류", "누설"],
    },
  ],
};
