// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 stack,
// 장면 7 states, 8 numbers, 9 source-supply, 10 limits, 11 handoff
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: devices/mos-capacitor-and-inversion.
 * 주인공은 전극 아래의 작은 면(10 nm · 100 µm²) 하나이고, 왼쪽 칸의 세 층과 오른쪽 칸의 계산을 절 순서대로 더한다.
 * 숫자(10 nm, 100 µm², 1.0 V, 0.5 V, 0.345 pF, −0.173 pC, 108만, 5 nm)는 본문 값이며 치수·전압·문턱은 가정이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const GATE = (role: string, tone: Tone = "base") => N("gate", "위 전극", role, 0, 0, tone);
const OX = (role: string, tone: Tone = "base") => N("ox", "절연층", role, 0, 1, tone);
const SI = (role: string, tone: Tone = "base") => N("si", "실리콘 표면", role, 0, 2, tone);
const SRC = (role: string, tone: Tone = "store") => N("src", "공급 영역", role, 0, 3, tone);
const DV = (role: string, tone: Tone = "base") => N("dv", "여분 전압", role, 1, 0, tone);
const CAP = (role: string, tone: Tone = "base") => N("cap", "절연층 용량", role, 1, 1, tone);
const Q = (role: string, tone: Tone = "base") => N("q", "표면 전하", role, 1, 2, tone);
const CHK = (role: string, tone: Tone = "warn") => N("chk", "다시 확인", role, 1, 3, tone);
const NEXT = (role: string, tone: Tone = "accent") => N("next", "두 단자", role, 1, 3, tone);

const GO: ShortEdge = { from: "gate", to: "ox", dashed: true };
const OS: ShortEdge = { from: "ox", to: "si", dashed: true };
const FEED: ShortEdge = { from: "src", to: "si" };
const GD: ShortEdge = { from: "gate", to: "dv" };
const DC: ShortEdge = { from: "dv", to: "cap" };
const CQ: ShortEdge = { from: "cap", to: "q" };
const QS: ShortEdge = { from: "q", to: "si" };
const QC: ShortEdge = { from: "q", to: "chk" };
const QN: ShortEdge = { from: "q", to: "next" };
const BASE = [GO, OS];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-mos",
  tag: "전극과 표면",
  question: "닿지 않고 어떻게 바꿀까?",
  scenes: [
    {
      label: "차단",
      title: "직류는 막고 전기장은 닿는다",
      subtitle: "1절 · 길과 제어",
      diagram: { nodes: [GATE("직류는 막힘"), OX("얇은 층"), SI("전하 변화", "accent")], edges: BASE, highlight: ["si"] },
      takeaway: "**위 전극**은 닿지 않고도 **실리콘 표면**을 바꾼다",
      narration: "위 전극과 실리콘 표면 사이의 절연층은 직류를 막는데도, 전압을 바꾸면 아래에 전하 변화가 생긴다.",
      mentions: ["위 전극", "실리콘 표면", "절연층", "전하 변화"],
    },
    {
      label: "입출력",
      title: "전압이 입력, 표면 전하가 결과",
      subtitle: "2절 · 읽는 것",
      diagram: { nodes: [GATE("입력 전압", "accent"), OX("직류 차단"), SI("p형"), Q("읽을 결과", "accent")], edges: [...BASE, QS], highlight: ["gate", "q"] },
      takeaway: "**입력 전압**을 주고 **표면 전하**를 읽는다",
      narration: "입력 전압을 정하면 읽을 결과는 표면 전하다. 전하를 공급받기 전에 너무 빨리 읽은 값까지 보장하지는 않는다.",
      mentions: ["입력 전압", "읽을 결과", "표면 전하"],
    },
    {
      label: "사례",
      title: "10 nm, 100 µm², 1.0 V를 고른다",
      subtitle: "3절 · 모두 가정",
      diagram: {
        nodes: [GATE("1.0 V"), OX("10 nm"), SI("100 µm²"), DV("1.0−0.5 V", "accent"), Q("−0.173 pC")],
        edges: [...BASE, GD, QS],
        highlight: ["dv"],
      },
      takeaway: "기준 0.5 V를 넘은 **여분 전압**은 0.5 V다",
      narration: "10 nm 절연층, 100 µm² 면에 1.0 V를 걸고 기준을 0.5 V로 두면 여분 전압은 1.0−0.5 V이고 표면 전하는 약 −0.173 pC다.",
      mentions: ["10 nm", "100 µm²", "여분 전압", "1.0−0.5 V", "−0.173 pC"],
    },
    {
      label: "경로",
      title: "전자는 실리콘 쪽 경로로 온다",
      subtitle: "4절 · 세 층과 공급",
      diagram: {
        nodes: [GATE("1.0 V"), OX("10 nm"), SI("정공 감소"), SRC("실리콘 쪽", "accent"), DV("0.5 V"), Q("전자가 늚")],
        edges: [...BASE, FEED, GD, QS],
        pulses: [{ from: "src", to: "si", kind: "payload" }],
        highlight: ["src"],
      },
      takeaway: "전자는 **절연층**이 아니라 **공급 영역**에서 온다",
      narration: "전압을 높이면 정공 감소가 먼저 오고, 전자는 절연층을 건너지 않고 실리콘 쪽 공급 영역에서 들어와 전자가 늚으로 이어진다.",
      mentions: ["절연층", "공급 영역", "실리콘 쪽", "정공 감소", "전자가 늚"],
    },
    {
      label: "조건",
      title: "두께만으로 전자 수는 안 정해진다",
      subtitle: "5절 · 빠진 조건",
      diagram: {
        nodes: [GATE("다시 충전"), OX("10 nm"), SI("p형"), SRC("실리콘 쪽"), DV("문턱 0.5 V", "accent"), CAP("치수가 정함", "accent"), Q("전압 일부만")],
        edges: [...BASE, FEED, GD, DC, CQ, QS],
        highlight: ["cap", "dv"],
      },
      takeaway: "**절연층 용량**과 **문턱 0.5 V**가 따로 필요하다",
      narration: "절연층 용량은 치수가 정함이지만, 전압 일부만 추가 전자에 쓰이고 문턱 0.5 V는 따로 가정한다.",
      mentions: ["절연층 용량", "치수가 정함", "전압 일부만", "문턱 0.5 V"],
    },
    {
      label: "MOS",
      title: "금속, 산화막, 반도체에 이름을 붙인다",
      subtitle: "6절 · 구조의 이름",
      diagram: {
        nodes: [GATE("금속(M)", "accent"), OX("산화막(O)", "accent"), SI("반도체(S)", "accent"), SRC("실리콘 쪽"), DV("문턱 0.5 V"), CAP("MOS 축전기", "accent"), Q("반대 전하")],
        edges: [...BASE, FEED, GD, DC, CQ, QS],
        highlight: ["gate", "ox", "si"],
      },
      takeaway: "세 층이 마주 모으는 **MOS 축전기**다",
      narration: "금속(M), 산화막(O), 반도체(S)를 쌓은 MOS 축전기는 양쪽에 반대 전하를 모으고, 바꾸는 순간에는 입력 전류가 흐른다.",
      mentions: ["금속(M)", "산화막(O)", "반도체(S)", "MOS 축전기", "반대 전하"],
    },
    {
      label: "상태",
      title: "축적에서 공핍을 지나 반전으로",
      subtitle: "7절 · 전압 따라가기",
      diagram: {
        nodes: [GATE("−1 → +1 V", "accent"), OX("전기장 전달"), SI("축적·공핍·반전", "accent"), SRC("실리콘 쪽"), DV("문턱 0.5 V"), CAP("평탄띠 0 V"), Q("전자가 모임")],
        edges: [...BASE, FEED, GD, DC, CQ, QS],
        highlight: ["si"],
      },
      takeaway: "전압을 올리면 **축적·공핍·반전**이 차례로 온다",
      narration: "전압이 −1 → +1 V로 가면 축적·공핍·반전 순으로 바뀐다. 평탄띠 0 V와 문턱 0.5 V는 가정이다.",
      mentions: ["−1 → +1 V", "축적·공핍·반전", "평탄띠 0 V", "문턱 0.5 V"],
    },
    {
      label: "계산",
      title: "0.345 pF × 0.5 V를 전자 수로",
      subtitle: "8절 · 손계산",
      diagram: {
        nodes: [GATE("1.0 V"), OX("10 nm"), SI("전자 108만", "accent"), SRC("실리콘 쪽"), DV("0.5 V"), CAP("0.345 pF", "accent"), Q("−0.173 pC", "accent")],
        edges: [...BASE, FEED, GD, DC, CQ, QS],
        pulses: [{ from: "cap", to: "q", kind: "payload" }],
        highlight: ["cap", "q"],
      },
      takeaway: "**0.345 pF**에서 **−0.173 pC**, 전자 약 108만 개",
      narration: "절연층 용량 0.345 pF에 여분 전압 0.5 V를 곱한 −0.173 pC를 전자 하나의 전하량으로 나누면 전자 108만 개다.",
      mentions: ["절연층 용량", "0.345 pF", "여분 전압", "0.5 V", "−0.173 pC", "108만"],
    },
    {
      label: "공급",
      title: "충분히 기다려야 그 수가 된다",
      subtitle: "9절 · 원문의 조건",
      diagram: {
        nodes: [GATE("1.0 V"), OX("10 nm"), SI("전자 108만"), SRC("바탕과 0 V", "accent"), DV("0.5 V"), CAP("0.345 pF"), Q("기다린 뒤", "accent")],
        edges: [...BASE, FEED, GD, DC, CQ, QS],
        pulses: [{ from: "src", to: "si", kind: "payload" }, { from: "src", to: "si", kind: "payload", delay: 0.5 }],
        highlight: ["src"],
      },
      takeaway: "**공급 영역**에서 다 모여야 정적 계산이 맞는다",
      narration: "공급 영역은 바탕과 0 V로 묶었다고 가정한다. 기다린 뒤의 값이 108만 개이고, 너무 빨리 읽으면 그렇게 말할 수 없다.",
      mentions: ["공급 영역", "바탕과 0 V", "기다린 뒤", "108만"],
    },
    {
      label: "한계",
      title: "5 nm면 두 배, 그러나 함께 바뀐다",
      subtitle: "10절 · 다시 확인",
      diagram: {
        nodes: [GATE("다시 충전"), OX("5 nm로", "warn"), SI("계면 전하"), SRC("바탕과 0 V"), DV("0.5 V"), CAP("0.691 pF", "accent"), Q("두 배"), CHK("누설·시간")],
        edges: [...BASE, FEED, GD, DC, CQ, QS, QC],
        highlight: ["chk", "ox"],
      },
      takeaway: "**5 nm**의 두 배는 조건부, **누설·시간**을 다시 본다",
      narration: "문턱을 고정하면 5 nm의 용량은 0.691 pF로 두 배다. 실제로는 문턱, 누설·시간, 계면 전하까지 다시 확인해야 한다.",
      mentions: ["5 nm", "0.691 pF", "두 배", "누설·시간", "계면 전하", "다시 확인"],
    },
    {
      label: "다음",
      title: "표면에 두 단자를 붙이면 전류가 된다",
      subtitle: "11절 · 다음 결과",
      diagram: {
        nodes: [GATE("전압으로 제어"), OX("10 nm"), SI("전자층", "accent"), SRC("전자 공급"), DV("0.5 V"), CAP("0.345 pF"), Q("표면 전자"), NEXT("전류 변화")],
        edges: [...BASE, FEED, GD, DC, CQ, QS, QN],
        pulses: [{ from: "q", to: "next", kind: "payload" }],
        highlight: ["next"],
      },
      takeaway: "**전자층**이 **두 단자**를 잇는 것이 다음 이야기다",
      narration: "전압으로 제어한 전자층이 두 단자를 이어 주면 표면 전하의 변화가 회로의 전류 변화가 된다.",
      mentions: ["전압으로 제어", "전자층", "두 단자", "전류 변화"],
    },
  ],
};
