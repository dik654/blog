import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림(overview·names·limits). 다른 절은 기존 그림이 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const PLEDGE = N("pledge", "고정환율", "계산이 쉬움", C[0], R[0], "store");
const OUT = N("out", "국외 지급", "유입보다 큼", C[1], R[0], "warn");
const RES = N("res", "준비자산", "줄어듦", C[1], R[1], "warn");
const HOME = N("home", "국내 값", "대신 움직임", C[1], R[2], "accent");
const CALC = N("calc", "계약 계산", "쉬워짐", C[0], R[1]);

export const GOLD_OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-gold-over",
  tag: "조정 문제",
  question: "환율을 고정하면?",
  scenes: [
    {
      label: "장점",
      title: "환율을 고정하면 계약 계산이 쉬워진다",
      subtitle: "평시",
      diagram: { nodes: [PLEDGE, CALC], edges: [{ from: "pledge", to: "calc" }], highlight: ["pledge", "calc"] },
      takeaway: "**고정환율**은 수출입 계약의 계산을 쉽게 한다",
      narration: "환율을 고정하면 수출입 계약 계산이 쉬워진다.",
      mentions: ["고정환율"],
    },
    {
      label: "부족",
      title: "지급이 유입보다 크면 준비자산이 준다",
      subtitle: "부족할 때",
      diagram: { nodes: [PLEDGE, CALC, OUT, RES], edges: [{ from: "pledge", to: "calc" }, { from: "out", to: "res" }], pulses: [{ from: "out", to: "res", kind: "payload" }], highlight: ["out", "res"] },
      takeaway: "**국외 지급**이 유입보다 크면 **준비자산**이 줄어든다",
      narration: "국외로 지급할 돈이 들어오는 돈보다 많아지면 약속을 지킬 준비자산이 줄어든다.",
      mentions: ["국외 지급", "준비자산"],
    },
    {
      label: "조정",
      title: "환율을 못 바꾸면 다른 것이 움직인다",
      subtitle: "남는 조정",
      diagram: { nodes: [PLEDGE, CALC, OUT, RES, HOME], edges: [{ from: "pledge", to: "calc" }, { from: "out", to: "res" }, { from: "res", to: "home" }], pulses: [{ from: "res", to: "home", kind: "request" }], highlight: ["home"] },
      takeaway: "**국내 값**이 환율 대신 움직여야 한다",
      narration: "환율을 못 바꾸는 동안에는 임금·물가·금리·수입·고용 같은 국내 값 가운데 다른 것이 움직여야 한다.",
      mentions: ["국내 값"],
    },
  ],
};

const GOLD_N = N("gold", "금본위제", "금 1 : 통화 5", C[0], R[0], "store");
const RATE = N("rate", "교환 약속", "5 : 1", C[0], R[1]);
const DEVAL = N("deval", "평가절하", "5 → 6.25", C[1], R[1], "warn");
const CTRL = N("ctrl", "자본통제", "이전을 제한", C[0], R[2], "accent");
const BW = N("bw", "브레턴우즈", "달러 고정", C[1], R[2], "accent");

export const GOLD_NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-gold-names",
  tag: "네 이름",
  question: "네 이름은 뭐가 다를까?",
  scenes: [
    {
      label: "금본위",
      title: "통화 가치를 금의 양에 연결한다",
      subtitle: "금본위제",
      diagram: { nodes: [GOLD_N, RATE], edges: [{ from: "gold", to: "rate" }], highlight: ["gold", "rate"] },
      takeaway: "**금본위제**는 정한 비율의 교환을 약속한다",
      narration: "금본위제는 통화 가치를 일정한 금의 양에 연결한다. 예로 통화 5를 금 1로 바꾼다.",
      mentions: ["금본위제"],
    },
    {
      label: "평가절하",
      title: "공식 가치를 낮추는 결정이다",
      subtitle: "평가절하",
      diagram: { nodes: [GOLD_N, RATE, DEVAL], edges: [{ from: "gold", to: "rate" }, { from: "rate", to: "deval" }], highlight: ["deval"] },
      takeaway: "**평가절하**는 시장에서 값이 떨어지는 일과 다르다",
      narration: "평가절하는 금 1에 통화 5가 아니라 6.25를 주도록 공식 비율을 바꾸는 결정이다.",
      mentions: ["평가절하"],
    },
    {
      label: "통제",
      title: "국경을 넘는 자산 이동을 제한한다",
      subtitle: "자본통제",
      diagram: { nodes: [GOLD_N, RATE, DEVAL, CTRL], edges: [{ from: "gold", to: "rate" }, { from: "rate", to: "deval" }, { from: "rate", to: "ctrl" }], highlight: ["ctrl"] },
      takeaway: "**자본통제**는 상품 무역 제한과 같지 않다",
      narration: "자본통제는 금융자산의 구입·이전·환전을 제한하는 규칙이다. 금으로 바꿔 국외로 보내는 속도를 늦춘다.",
      mentions: ["자본통제"],
    },
    {
      label: "전후 체제",
      title: "달러를 거쳐 금에 잇는 조정 가능한 고정",
      subtitle: "브레턴우즈",
      diagram: { nodes: [GOLD_N, RATE, DEVAL, CTRL, BW], edges: [{ from: "gold", to: "rate" }, { from: "rate", to: "deval" }, { from: "rate", to: "ctrl" }, { from: "deval", to: "bw", dir: "none", dashed: true }], highlight: ["bw"] },
      takeaway: "**브레턴우즈**의 합의·가동·전환 시점은 구분해야 한다",
      narration: "브레턴우즈 체제는 달러를 금에, 다른 통화를 달러에 조정 가능한 고정 비율로 묶었다.",
      mentions: ["브레턴우즈"],
    },
  ],
};

const CORE = N("core", "유럽·북미", "주요 제도", C[0], R[0], "store");
const PAIR = N("pair", "두 제도", "금·달러", C[0], R[1]);
const COLONY = N("colony", "식민지", "선택권 차이", C[1], R[0], "warn");
const RAW = N("raw", "원자재국", "가격 충격", C[1], R[1], "warn");
const CAUSE = N("cause", "여러 원인", "은행·부채 등", C[0], R[2], "accent");
const RULE = N("rule", "통화 체제", "규칙의 하나", C[1], R[2], "base");

export const GOLD_LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-gold-limits",
  tag: "읽는 범위",
  question: "어디까지 말할까?",
  scenes: [
    {
      label: "중심",
      title: "주요 국가의 제도만으로 세계는 아니다",
      subtitle: "범위",
      diagram: { nodes: [CORE, PAIR], edges: [{ from: "pair", to: "core" }], highlight: ["core", "pair"] },
      takeaway: "**유럽·북미**의 제도는 세계의 일부다",
      narration: "금본위제와 브레턴우즈는 주요 유럽·북미 국가의 제도만으로 세계 전체를 설명할 수 없다.",
      mentions: ["유럽·북미"],
    },
    {
      label: "다른 조건",
      title: "식민지와 원자재국은 조건이 달랐다",
      subtitle: "다른 경험",
      diagram: { nodes: [CORE, PAIR, COLONY, RAW], edges: [{ from: "pair", to: "core" }], highlight: ["colony", "raw"] },
      takeaway: "**식민지**와 **원자재국**은 선택권과 충격이 달랐다",
      narration: "식민지와 원자재국은 통화 선택권, 가격 충격, 제국 통화권과 부채 구조가 달랐다.",
      mentions: ["식민지", "원자재국"],
    },
    {
      label: "원인",
      title: "대공황의 원인은 하나가 아니다",
      subtitle: "단정하지 않기",
      diagram: { nodes: [CORE, PAIR, COLONY, RAW, CAUSE, RULE], edges: [{ from: "pair", to: "core" }, { from: "cause", to: "rule", dir: "none" }], highlight: ["cause", "rule"] },
      takeaway: "**통화 체제**는 **여러 원인** 가운데 작동한 규칙이다",
      narration: "은행 위기, 전쟁 부채, 정책, 무역 제한, 정치 연합이라는 여러 원인이 함께 움직였다. 통화 체제는 충격을 전달하거나 막는 규칙 가운데 하나다.",
      mentions: ["통화 체제", "여러 원인"],
    },
  ],
};
