import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 절 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. 나머지 절은 NumericPath와 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });

/* #overview */
const ovF = N("f", "+0.5 V", "약 0.251 mA", 0, 0, "accent");
const ovR = N("r", "−0.5 V", "약 −1 pA", 1, 0, "store");
const ovDev = (tone: Tone = "base") => N("dev", "같은 소자", "두 영역 접합", 0, 1, tone);
const ovRes = N("res", "저항이라면", "부호만 반대", 1, 1, "muted");

export const PN_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "el-pn-overview",
  tag: "1절 방향",
  question: "방향이 왜 중요할까?",
  scenes: [
    {
      label: "두 값",
      title: "같은 크기인데 전류는 딴판이다",
      subtitle: "가정한 수치",
      diagram: { nodes: [ovF, ovR, ovDev()], edges: [go("f", "dev")], highlight: ["f", "r"] },
      takeaway: "**같은 소자**인데 **−0.5 V**의 전류는 거의 없다",
      narration: "(가정) 같은 소자에 +0.5 V를 걸면 약 0.251 mA, −0.5 V를 걸면 약 −1 pA가 흐른다.",
      mentions: ["같은 소자", "+0.5 V", "−0.5 V"],
    },
    {
      label: "저항",
      title: "저항이라면 부호만 뒤집혔을 것이다",
      subtitle: "앞 글과 비교",
      diagram: { nodes: [ovF, ovR, ovDev(), ovRes], edges: [go("f", "dev"), go("res", "dev", { dashed: true })], highlight: ["res"] },
      takeaway: "**저항이라면** 크기가 같고 부호만 반대다",
      narration: "저항이라면 두 전류는 크기가 같고 부호만 반대여야 한다. 이 접합은 그렇지 않다.",
      mentions: ["저항이라면"],
    },
    {
      label: "경계",
      title: "답은 두 영역이 만나는 경계에 있다",
      subtitle: "따라갈 순서",
      diagram: {
        nodes: [ovF, ovR, ovDev("accent"), ovRes, N("e", "남은 전하", "경계의 전기장", 0, 2), N("v", "바깥 전압", "장벽을 바꿈", 1, 2, "accent")],
        edges: [go("f", "dev"), go("dev", "e"), go("e", "v")],
        highlight: ["e", "v"],
      },
      takeaway: "경계의 **남은 전하**를 보고 **바깥 전압**을 건다",
      narration: "전하가 퍼진 뒤 경계에 남은 전하가 전기장을 만드는 것을 보고, 바깥 전압이 장벽을 바꾸는 과정을 따라간다.",
      mentions: ["남은 전하", "전기장", "바깥 전압"],
    },
  ],
};

/* #case */
const csT = N("t", "300 K", "모두 가정", 0, 0, "accent");
const csD = N("d", "도핑", "양쪽 10¹⁶", 1, 0);
const csI = N("i", "기준 전류", "1 pA (가정)", 0, 1, "store");

export const PN_CASE_SHORT: ShortExplainerSpec = {
  id: "el-pn-case",
  tag: "3절 사례",
  question: "무엇을 고정하나?",
  scenes: [
    {
      label: "고정",
      title: "온도, 도핑, 기준 전류를 먼저 둔다",
      subtitle: "가정한 조건",
      diagram: { nodes: [csT, csD, csI], highlight: ["t", "d", "i"] },
      takeaway: "**300 K**, **도핑**, **기준 전류**는 바꾸지 않는다",
      narration: "(가정) 온도는 300 K, 도핑은 양쪽 10¹⁶ cm⁻³, 기준 전류는 1 pA로 둔다.",
      mentions: ["300 K", "도핑", "기준 전류"],
    },
    {
      label: "순방향",
      title: "0.1 V를 더하면 약 48배가 된다",
      subtitle: "왼쪽을 높일 때",
      diagram: {
        nodes: [csT, csD, csI, N("a", "+0.5 V", "0.251 mA", 0, 2, "accent"), N("b", "+0.6 V", "12.03 mA", 1, 2, "accent")],
        edges: [go("a", "b")],
        highlight: ["a", "b"],
      },
      takeaway: "**+0.5 V**에서 **+0.6 V**로 가면 약 48배다",
      narration: "왼쪽을 +0.5 V로 높이면 약 0.251 mA, +0.6 V로 높이면 약 12.03 mA다.",
      mentions: ["+0.5 V", "+0.6 V"],
    },
    {
      label: "나머지",
      title: "낮추면 −1 pA, 안 걸면 0이다",
      subtitle: "역방향과 평형",
      diagram: {
        nodes: [csT, csD, csI, N("a", "+0.5 V", "0.251 mA", 0, 2), N("b", "+0.6 V", "12.03 mA", 1, 2), N("c", "−0.5 V", "약 −1 pA", 0, 3, "store"), N("z", "0 V", "순전류 0", 1, 3, "store")],
        edges: [go("a", "b")],
        highlight: ["c", "z"],
      },
      takeaway: "**−0.5 V**는 약 −1 pA, **0 V**는 **순전류 0**이다",
      narration: "왼쪽을 낮춘 −0.5 V에서는 약 −1 pA가 흐르고, 전압이 없는 0 V 열평형에서는 순전류 0이다.",
      mentions: ["−0.5 V", "0 V", "순전류 0"],
    },
  ],
};

/* #diffusion */
const dfP = N("p", "p형", "정공 많음", 0, 0);
const dfN = N("n", "n형", "전자 많음", 1, 0);
const dfMove = N("m", "확산", "서로 건너감", 0, 1);
const dfGap = N("g", "공핍 영역", "이온만 남음", 1, 1);
const dfField = N("e", "전기장", "n → p 방향", 1, 2);

export const PN_DIFFUSION_SHORT: ShortExplainerSpec = {
  id: "el-pn-diffusion",
  tag: "6절 이름",
  question: "이동은 왜 멈출까?",
  scenes: [
    {
      label: "확산",
      title: "농도가 높은 쪽에서 낮은 쪽으로 퍼진다",
      subtitle: "붙인 직후",
      diagram: { nodes: [dfP, dfN, { ...dfMove, tone: "accent" }], edges: [go("p", "m"), go("n", "m")], highlight: ["m"] },
      takeaway: "전자는 p형으로, 정공은 n형으로 가는 **확산**이다",
      narration: "p형과 n형을 붙이면 전자는 p형으로, 정공은 n형으로 퍼진다. 이 움직임이 확산이다.",
      mentions: ["p형", "n형", "확산"],
    },
    {
      label: "빈 경계",
      title: "경계에는 고정 이온만 남는다",
      subtitle: "움직이는 전하가 줄어듦",
      diagram: { nodes: [dfP, dfN, dfMove, { ...dfGap, tone: "accent" }], edges: [go("p", "m"), go("n", "m"), go("m", "g")], highlight: ["g"] },
      takeaway: "이동 전하가 줄어든 자리가 **공핍 영역**이다",
      narration: "확산으로 건너간 전하는 서로 만나 사라지고, 경계에는 고정 이온이 남는다. 이 자리가 공핍 영역이다.",
      mentions: ["확산", "공핍 영역"],
    },
    {
      label: "전기장",
      title: "남은 이온의 전기장이 확산을 막는다",
      subtitle: "열평형",
      diagram: { nodes: [dfP, dfN, dfMove, dfGap, { ...dfField, tone: "accent" }], edges: [go("p", "m"), go("n", "m"), go("m", "g"), go("g", "e")], highlight: ["e"] },
      takeaway: "**전기장**과 **확산**이 맞서 순전류가 0이 된다",
      narration: "공핍 영역의 전기장은 n에서 p를 향해 확산에 맞선다. 두 흐름이 맞으면 바깥 순전류는 0이다.",
      mentions: ["공핍 영역", "전기장", "확산"],
    },
    {
      label: "전위차",
      title: "내장 전위로 전력을 꺼낼 수는 없다",
      subtitle: "닫힌 평형 회로",
      diagram: {
        nodes: [dfP, dfN, dfMove, dfGap, dfField, N("v", "내장 전위", "전위 차이", 0, 2, "accent"), N("s", "에너지 공급", "전압이나 빛", 0, 3, "store")],
        edges: [go("p", "m"), go("n", "m"), go("m", "g"), go("g", "e"), go("e", "v")],
        highlight: ["v", "s"],
      },
      takeaway: "**내장 전위**가 있어도 **에너지 공급** 없이는 전류가 없다",
      narration: "경계의 전위 차이가 내장 전위다. 접촉부까지 포함한 평형 회로에는 순환 전류가 없어, 전압이나 빛 같은 에너지 공급이 필요하다.",
      mentions: ["내장 전위", "에너지 공급"],
    },
  ],
};

/* #calculation */
const caV = N("v", "단자 전압", "0.5 · 0.6 V", 0, 0, "accent");
const caT = N("t", "열전압", "25.85 mV", 1, 0);
const caX = N("x", "지수 입력", "19.34 · 23.21", 0, 1);
const caS = N("s", "포화 전류", "1 pA (가정)", 1, 1, "store");
const caI = N("i", "접합 전류", "0.251·12.03", 0, 2, "accent");

export const PN_CALC_SHORT: ShortExplainerSpec = {
  id: "el-pn-calc",
  tag: "8절 계산",
  question: "전류는 어떻게 셀까?",
  scenes: [
    {
      label: "나누기",
      title: "전압을 열전압으로 나눈다",
      subtitle: "300 K",
      diagram: { nodes: [caV, caT, caX], edges: [go("v", "x"), go("t", "x")], highlight: ["t", "x"] },
      takeaway: "**단자 전압** ÷ **열전압**이 **지수 입력**이다",
      narration: "단자 전압 0.5 V와 0.6 V를 열전압 25.85 mV로 나누면 지수 입력은 약 19.34와 23.21이다.",
      mentions: ["단자 전압", "열전압", "지수 입력"],
    },
    {
      label: "곱하기",
      title: "지수 값에서 1을 빼고 1 pA를 곱한다",
      subtitle: "이상식",
      diagram: { nodes: [caV, caT, caX, caS, caI], edges: [go("v", "x"), go("t", "x"), go("x", "i"), go("s", "i")], highlight: ["s", "i"] },
      takeaway: "**접합 전류**는 0.251 mA와 12.03 mA다",
      narration: "지수 값에서 1을 뺀 뒤 가정한 포화 전류를 곱하면 접합 전류가 약 0.251 mA, 약 12.03 mA로 나온다.",
      mentions: ["포화 전류", "접합 전류"],
    },
    {
      label: "두 성분",
      title: "포화 전류는 두 캐리어 성분의 합이다",
      subtitle: "Shockley 식 (4.22)",
      diagram: {
        nodes: [caV, caT, caX, caS, caI, N("h", "정공 성분", "식 (4.18)", 1, 2), N("n", "전자 성분", "식 (4.19)", 1, 3)],
        edges: [go("v", "x"), go("t", "x"), go("x", "i"), go("s", "i")],
        highlight: ["h", "n"],
      },
      takeaway: "**정공 성분**과 **전자 성분**을 더하고 면적을 곱한다",
      narration: "원문은 정공 성분과 전자 성분을 단위 면적 기준으로 더한다. 전체 전류로 옮길 때는 접합 면적을 곱해 포화 전류로 삼는다.",
      mentions: ["정공 성분", "전자 성분", "포화 전류"],
    },
  ],
};

/* #handoff */
const hoQ1 = N("a", "0 V", "왜 전기장?", 0, 0, "accent");
const hoA1 = N("a2", "다시 볼 곳", "5·6절", 1, 0, "muted");
const hoQ2 = N("b", "0.6 V", "왜 선형 아님?", 0, 1, "accent");
const hoA2 = N("b2", "지수 계산", "8·9절", 1, 1, "muted");
const hoQ3 = N("c", "큰 역전압", "−1 pA 유지?", 0, 2, "warn");
const hoA3 = N("c2", "모형의 범위", "10절", 1, 2, "muted");

export const PN_HANDOFF_SHORT: ShortExplainerSpec = {
  id: "el-pn-handoff",
  tag: "11절 예측",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "평형",
      title: "0 V에서도 전기장이 있는 까닭은?",
      subtitle: "첫째 물음",
      diagram: { nodes: [hoQ1, { ...hoA1, y: R[1] }], edges: [go("a", "a2")], highlight: ["a"] },
      takeaway: "**0 V**의 접합 안을 먼저 떠올려 본다",
      narration: "바깥 전압이 0 V인데도 접합 안에 전기장이 있는 까닭을 먼저 답해 보자.",
      mentions: ["0 V", "전기장"],
    },
    {
      label: "지수",
      title: "0.1 V를 올리면 왜 선형이 아닐까?",
      subtitle: "둘째 물음",
      diagram: { nodes: [hoQ1, hoA1, hoQ2, hoA2], edges: [go("a", "a2"), go("b", "b2")], highlight: ["b"] },
      takeaway: "**0.6 V**의 전류를 지수로 다시 세어 본다",
      narration: "0.5 V에서 0.6 V로 올릴 때 전류가 선형으로 늘지 않는 까닭을 답해 본다.",
      mentions: ["0.6 V"],
    },
    {
      label: "역방향",
      title: "역전압을 계속 올려도 −1 pA일까?",
      subtitle: "셋째 물음",
      diagram: { nodes: [hoQ1, hoA1, hoQ2, hoA2, hoQ3, hoA3], edges: [go("a", "a2"), go("b", "b2"), go("c", "c2")], highlight: ["c"] },
      takeaway: "**큰 역전압**에서는 이상식을 그대로 믿지 않는다",
      narration: "큰 역전압에서도 −1 pA가 유지될지, 항복 조건까지 넣어 판단해 본다.",
      mentions: ["큰 역전압", "−1 pA"],
    },
    {
      label: "다음",
      title: "다음에는 절연층 너머에서 바꾼다",
      subtitle: "표면 제어",
      diagram: {
        nodes: [hoQ1, hoA1, hoQ2, hoA2, hoQ3, hoA3, N("m", "절연층 너머", "전극", 0, 3, "store"), N("s", "표면 전하", "모이는 양", 1, 3, "accent")],
        edges: [go("a", "a2"), go("b", "b2"), go("c", "c2"), go("m", "s")],
        highlight: ["m", "s"],
      },
      takeaway: "**절연층 너머** 전극으로 **표면 전하**를 바꾼다",
      narration: "다음에는 전류를 직접 넣지 않고 절연층 너머의 전극으로 표면 전하를 바꾼다.",
      mentions: ["절연층 너머", "표면 전하"],
    },
  ],
};
