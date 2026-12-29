// MOS 축전기 글의 절 머리 그림. 숫자는 본문에 있는 값만 쓴다(치수·전압·문턱은 가정).
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const GATE = (role: string, tone: Tone = "base") => N("gate", "위 전극", role, 0, 0, tone);
const OX = (role: string, tone: Tone = "base") => N("ox", "절연층", role, 0, 1, tone);
const SI = (role: string, tone: Tone = "base") => N("si", "실리콘 표면", role, 0, 2, tone);
const field = [
  { from: "gate", to: "ox", dashed: true },
  { from: "ox", to: "si", dashed: true },
];

export const OVERVIEW_HEAD: ShortExplainerSpec = {
  id: "el-mos-over",
  tag: "길과 제어",
  question: "닿지 않고 바꿀 수 있을까?",
  scenes: [
    {
      label: "세 층",
      title: "전극과 실리콘 사이에 절연층이 있다",
      subtitle: "층의 순서",
      diagram: { nodes: [GATE("전압을 건다"), OX("얇게 깐다", "accent"), SI("p형")] },
      takeaway: "**위 전극**과 **실리콘 표면**은 맞닿지 않는다",
      narration: "실리콘 위에 얇은 절연층을 두고 그 위에 위 전극을 올리면 실리콘 표면과 위 전극은 닿지 않는다.",
      mentions: ["위 전극", "절연층", "실리콘 표면"],
    },
    {
      label: "직류",
      title: "직류는 절연층에서 막힌다",
      subtitle: "건너가지 못하는 것",
      diagram: { nodes: [GATE("전압을 건다"), OX("직류 차단", "warn"), SI("p형")] },
      takeaway: "**절연층**이 직류의 길을 끊는다",
      narration: "전극에서 실리콘으로는 직류가 곧장 흐르지 않는데, 절연층이 직류 차단을 맡기 때문이다.",
      mentions: ["절연층", "직류 차단"],
    },
    {
      label: "전기장",
      title: "전기장은 표면까지 닿는다",
      subtitle: "그런데도 달라지는 것",
      diagram: { nodes: [GATE("전압을 바꾼다", "accent"), OX("직류 차단"), SI("전하 변화", "accent")], edges: field },
      takeaway: "**전압을 바꾼다**면 표면의 **전하 변화**가 따라온다",
      narration: "위 전극의 전압을 바꾼다고 해 보면, 전기장이 절연층 너머로 닿아 실리콘 표면에 전하 변화가 생긴다.",
      mentions: ["전압을 바꾼다", "실리콘 표면", "전하 변화"],
    },
  ],
};

const AREA = (role: string, tone: Tone = "base") => N("gate", "위 전극", role, 0, 0, tone);
const DIFF = (role: string, tone: Tone = "base") => N("diff", "여분 전압", role, 1, 0, tone);
const CHARGE = (role: string, tone: Tone = "base") => N("q", "표면 전하", role, 1, 2, tone);
const COUNT = (role: string, tone: Tone = "base") => N("count", "전자 수", role, 1, 3, tone);

export const CASE_HEAD: ShortExplainerSpec = {
  id: "el-mos-case",
  tag: "작은 사례",
  question: "어떤 크기로 계산할까?",
  scenes: [
    {
      label: "치수",
      title: "100 µm² 전극 아래 10 nm 절연층",
      subtitle: "모두 가정",
      diagram: { nodes: [AREA("100 µm²", "accent"), OX("10 nm", "accent"), SI("p형·0 V")] },
      takeaway: "면적 **100 µm²**, 두께 **10 nm**로 둔다(가정)",
      narration: "위 전극의 면적은 100 µm², 절연층 두께는 10 nm, 아래는 p형 실리콘이며 바탕은 0 V로 놓는다.",
      mentions: ["위 전극", "100 µm²", "10 nm", "절연층"],
    },
    {
      label: "전압",
      title: "1.0 V 가운데 0.5 V가 남는다",
      subtitle: "기준 0.5 V(가정)",
      diagram: { nodes: [AREA("1.0 V"), OX("10 nm"), SI("p형·0 V"), DIFF("1.0−0.5 V", "accent")], edges: [{ from: "gate", to: "diff" }] },
      takeaway: "기준을 넘은 **여분 전압**은 0.5 V다",
      narration: "위 전극에 1.0 V를 걸고 전자가 충분히 모이는 기준을 0.5 V로 두면 여분 전압은 1.0−0.5 V, 곧 0.5 V다.",
      mentions: ["위 전극", "1.0 V", "여분 전압", "1.0−0.5 V"],
    },
    {
      label: "결과",
      title: "약 −0.173 pC, 전자 약 108만 개",
      subtitle: "간단한 표면 전하 모델",
      diagram: {
        nodes: [AREA("1.0 V"), OX("10 nm"), SI("p형·0 V"), DIFF("0.5 V"), CHARGE("−0.173 pC", "accent"), COUNT("약 108만 개", "accent")],
        edges: [{ from: "gate", to: "diff" }, { from: "diff", to: "q" }, { from: "q", to: "count" }],
      },
      takeaway: "**표면 전하** 약 **−0.173 pC**, 전자 약 108만 개",
      narration: "여분 전압 0.5 V에서 간단한 모델이 주는 표면 전하는 약 −0.173 pC이고 전자 수로는 약 108만 개다.",
      mentions: ["여분 전압", "표면 전하", "−0.173 pC", "전자 수", "108만"],
    },
  ],
};

const CAP = (role: string, tone: Tone = "base") => N("cap", "모으는 비례값", role, 1, 1, tone);

export const WHY_HEAD: ShortExplainerSpec = {
  id: "el-mos-why",
  tag: "빠진 조건",
  question: "두께만 알면 될까?",
  scenes: [
    {
      label: "치수",
      title: "얇고 넓으면 더 많이 모인다",
      subtitle: "치수가 정하는 것",
      diagram: { nodes: [GATE("넓을수록", "accent"), OX("얇을수록", "accent"), CAP("커진다", "accent")], edges: [{ from: "ox", to: "cap" }] },
      takeaway: "**모으는 비례값**은 치수에서 나온다",
      narration: "절연층이 얇을수록 같은 전압 차이로 더 많은 전하가 모이고, 위 전극의 면적을 넓혀도 총 전하가 는다. 이 모으는 비례값을 먼저 구한다.",
      mentions: ["절연층", "모으는 비례값", "위 전극"],
    },
    {
      label: "전압",
      title: "전압이 모두 전자에 쓰이지는 않는다",
      subtitle: "다른 곳에 쓰이는 몫",
      diagram: {
        nodes: [GATE("전극 전압"), OX("10 nm"), CAP("치수에서"), DIFF("일부만", "warn")],
        edges: [{ from: "ox", to: "cap" }, { from: "gate", to: "diff" }],
      },
      takeaway: "**전극 전압** 중 **일부만** 추가 전자를 모은다",
      narration: "재료의 차이와 정공을 밀어내는 과정도 전압에 영향을 주어, 전극 전압 가운데 일부만 여분 전압이 된다.",
      mentions: ["전극 전압", "일부만", "여분 전압"],
    },
    {
      label: "기준",
      title: "기준 0.5 V는 따로 둔 가정이다",
      subtitle: "두께에서 나오지 않는다",
      diagram: {
        nodes: [GATE("전극 전압"), OX("10 nm"), CAP("치수에서"), DIFF("0.5 V 가정", "accent")],
        edges: [{ from: "ox", to: "cap" }, { from: "gate", to: "diff" }],
      },
      takeaway: "**10 nm**만으로 문턱이 저절로 나오지 않는다",
      narration: "뒤의 기준은 0.5 V 가정으로 따로 두었다. 10 nm라는 두께만 보고 그 문턱이 나온 것은 아니다.",
      mentions: ["0.5 V 가정", "10 nm"],
    },
    {
      label: "충전",
      title: "바꿀 때는 다시 채워야 한다",
      subtitle: "남는 비용",
      diagram: {
        nodes: [GATE("다시 충전", "warn"), OX("10 nm"), CAP("치수에서"), DIFF("0.5 V 가정")],
        edges: [{ from: "ox", to: "cap" }, { from: "gate", to: "diff" }],
      },
      takeaway: "직류가 작아도 **다시 충전**하는 비용은 남는다",
      narration: "전극 전압을 바꾸려면 위 전극의 전하를 다시 충전해야 한다. 안정된 뒤 직류가 작아도 바꿀 때의 전류와 에너지는 0이 아니다.",
      mentions: ["위 전극", "다시 충전"],
    },
  ],
};

export const STACK_HEAD: ShortExplainerSpec = {
  id: "el-mos-stack",
  tag: "이름 붙이기",
  question: "MOS는 무엇의 이름인가?",
  scenes: [
    {
      label: "세 층",
      title: "금속, 산화막, 반도체를 쌓는다",
      subtitle: "MOS의 세 글자",
      diagram: { nodes: [GATE("금속(M)", "accent"), OX("산화막(O)", "accent"), SI("반도체(S)", "accent")] },
      takeaway: "**금속(M)**, **산화막(O)**, **반도체(S)**가 MOS다",
      narration: "위에서 아래로 금속(M) 전극, 산화막(O) 절연층, p형 반도체(S) 실리콘을 놓은 구조다.",
      mentions: ["금속(M)", "산화막(O)", "반도체(S)"],
    },
    {
      label: "전기장",
      title: "양쪽에 반대 부호 전하가 모인다",
      subtitle: "축전기",
      diagram: { nodes: [GATE("한쪽 전하", "accent"), OX("전기장 전달"), SI("반대 전하", "accent")], edges: field },
      takeaway: "두 쪽에 전하를 따로 모으는 **축전기**다",
      narration: "위 전극의 한쪽 전하와 실리콘 표면의 반대 전하 사이에 전기장이 생기고, 절연층은 전기장 전달만 한다.",
      mentions: ["위 전극", "한쪽 전하", "실리콘 표면", "반대 전하", "전기장 전달"],
      textOnly: ["축전기"],
    },
    {
      label: "과도",
      title: "전압을 바꾸는 순간 잠깐 흐른다",
      subtitle: "놓치기 쉬운 비용",
      diagram: { nodes: [GATE("입력 전류", "warn"), OX("전기장 전달"), SI("전하량 변화")], edges: field },
      takeaway: "바꾸는 순간의 **입력 전류**는 0이 아니다",
      narration: "전압을 바꾸면 두 쪽의 전하량 변화가 생기므로 그동안 입력 전류가 잠깐 흐른다.",
      mentions: ["전하량 변화", "입력 전류"],
    },
    {
      label: "특허",
      title: "1960년 특허의 산화막 위 전극",
      subtitle: "US 3,102,230",
      diagram: {
        nodes: [GATE("별도 전압원"), OX("약 1000 Å"), SI("다접합 회로"), N("note", "본문의 10 nm", "별도 가정", 1, 1, "muted")],
        edges: field,
      },
      takeaway: "특허의 회로와 **본문의 10 nm** 모델은 다르다",
      narration: "Kahng의 특허는 별도 전압원이 산화막 너머 전기장을 바꾸는 다접합 회로다. 예시 산화막은 약 1000 Å이고 본문의 10 nm는 별도 가정이다.",
      mentions: ["별도 전압원", "약 1000 Å", "본문의 10 nm", "별도 가정"],
    },
  ],
};

const EPS = N("eps", "산화막 유전율", "진공의 3.9배", 0, 0);
const PER = (role: string, tone: Tone = "base") => N("per", "면적당 용량", role, 0, 1, tone);
const WHOLE = (role: string, tone: Tone = "base") => N("cap", "전체 용량", role, 0, 2, tone);
const Q = (role: string, tone: Tone = "base") => N("q", "추가 전하", role, 0, 3, tone);
const E = (role: string, tone: Tone = "base") => N("count", "전자 수", role, 1, 3, tone);

export const NUMBERS_HEAD: ShortExplainerSpec = {
  id: "el-mos-num",
  tag: "손계산",
  question: "전자는 몇 개일까?",
  scenes: [
    {
      label: "면적당",
      title: "유전율을 두께로 나눈다",
      subtitle: "3.9×8.854×10⁻¹² ÷ 10⁻⁸",
      diagram: { nodes: [PER("3.453 mF/m²", "accent"), EPS], edges: [{ from: "eps", to: "per" }] },
      takeaway: "**면적당 용량**은 약 3.453×10⁻³ F/m²다",
      narration: "진공 유전율에 3.9를 곱하고 두께 10⁻⁸ m로 나누면 면적당 용량 3.453 mF/m²가 나온다.",
      mentions: ["면적당 용량", "3.453 mF/m²"],
    },
    {
      label: "면적",
      title: "100 µm²를 곱해 전체 용량으로",
      subtitle: "× 10⁻¹⁰ m²",
      diagram: { nodes: [PER("3.453 mF/m²"), EPS, WHOLE("0.3453 pF", "accent")], edges: [{ from: "eps", to: "per" }, { from: "per", to: "cap", label: "×면적" }] },
      takeaway: "**전체 용량**은 약 **0.3453 pF**다",
      narration: "100 µm², 곧 10⁻¹⁰ m²를 곱하면 전체 용량은 약 0.3453 pF가 된다.",
      mentions: ["전체 용량", "0.3453 pF"],
    },
    {
      label: "전압",
      title: "여분 전압 0.5 V를 곱한다",
      subtitle: "문턱을 넘은 몫",
      diagram: {
        nodes: [PER("3.453 mF/m²"), EPS, WHOLE("0.3453 pF"), Q("−0.173 pC", "accent")],
        edges: [{ from: "eps", to: "per" }, { from: "per", to: "cap", label: "×면적" }, { from: "cap", to: "q", label: "×0.5 V" }],
      },
      takeaway: "**추가 전하**는 약 **−0.173 pC**, 음수는 전자다",
      narration: "전체 용량에 0.5 V를 곱한 추가 전하는 약 −0.173 pC이고, 음수 부호는 모인 것이 전자라는 뜻이다.",
      mentions: ["전체 용량", "0.5 V", "추가 전하", "−0.173 pC"],
    },
    {
      label: "개수",
      title: "전자 하나의 전하량으로 나눈다",
      subtitle: "÷ 1.602×10⁻¹⁹ C",
      diagram: {
        nodes: [PER("3.453 mF/m²"), EPS, WHOLE("0.3453 pF"), Q("−0.173 pC"), E("약 108만 개", "accent")],
        edges: [
          { from: "eps", to: "per" },
          { from: "per", to: "cap", label: "×면적" },
          { from: "cap", to: "q", label: "×0.5 V" },
          { from: "q", to: "count" },
        ],
      },
      takeaway: "**전자 수**는 약 108만 개다",
      narration: "추가 전하의 크기를 전자 하나의 전하량 1.602×10⁻¹⁹ C로 나누면 전자 수는 약 108만 개다.",
      mentions: ["추가 전하", "전자 수", "108만"],
    },
  ],
};

const SURF = (role: string, tone: Tone = "base") => N("surf", "표면 전자층", role, 0, 1, tone);
const G2 = (role: string, tone: Tone = "base") => N("gate", "전극 전압", role, 0, 0, tone);

export const NEXT_HEAD: ShortExplainerSpec = {
  id: "el-mos-next",
  tag: "다음 질문",
  question: "다음에는 무엇을 붙일까?",
  scenes: [
    {
      label: "지금",
      title: "지금까지는 표면만 보았다",
      subtitle: "전극 아래",
      diagram: { nodes: [G2("전기장 제어"), SURF("여기까지", "accent")], edges: [{ from: "gate", to: "surf", dashed: true }] },
      takeaway: "**전극 전압**이 **표면 전자층**을 만들었다",
      narration: "전극 전압의 전기장 제어로 절연층 아래에 표면 전자층이 생기는 것까지 보았다.",
      mentions: ["전극 전압", "전기장 제어", "표면 전자층"],
    },
    {
      label: "단자",
      title: "양쪽에 두 단자를 붙인다",
      subtitle: "다음 글",
      diagram: {
        nodes: [G2("전기장 제어"), SURF("두 곳 연결", "accent"), N("in", "들어오는 쪽", "단자", 0, 2, "accent"), N("out", "나가는 쪽", "단자", 1, 2, "accent")],
        edges: [{ from: "gate", to: "surf", dashed: true }, { from: "in", to: "surf" }, { from: "in", to: "out" }],
      },
      takeaway: "전자층이 두 단자를 이으면 표면 전하가 **전류**를 바꾼다",
      narration: "표면 양쪽에 전자가 들어오는 쪽과 나가는 쪽 단자를 붙이면, 표면 전자층이 두 곳 연결을 맡아 표면 전하의 변화가 전류 변화가 된다.",
      mentions: ["들어오는 쪽", "나가는 쪽", "단자", "표면 전자층", "두 곳 연결"],
      textOnly: ["전류"],
    },
    {
      label: "비교",
      title: "접합과 다른 길로 조절한다",
      subtitle: "앞 글과 비교",
      diagram: {
        nodes: [G2("절연층 너머"), SURF("MOS의 길", "accent"), N("pn", "p–n 접합", "장벽 조절", 1, 0)],
        edges: [{ from: "gate", to: "surf", dashed: true }],
      },
      takeaway: "같은 목표, **p–n 접합**과 다른 경로",
      narration: "p–n 접합은 맞닿은 두 영역의 장벽 조절을 썼고, 여기서는 절연층 너머의 전극 전압으로 표면을 조절한다.",
      mentions: ["p–n 접합", "장벽 조절", "절연층 너머", "전극 전압"],
    },
  ],
};
