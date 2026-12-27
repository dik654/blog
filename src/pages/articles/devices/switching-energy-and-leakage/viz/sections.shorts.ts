import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 본문 대응: #overview, #case, #why, #two-paths, #source-integral,
 * #activity, #limits, #handoff. 수치는 본문의 가정값과 그 계산만 쓴다.
 */
function n(id: string, label: string, col: 0 | 1, row: 0 | 1 | 2 | 3, role?: string, tone?: ShortNode["tone"]): ShortNode {
  return { id, label, role, tone, x: C[col], y: R[row] };
}

/** 왼쪽 위에서 시작해 아래로 내려가는 네 칸 사슬. 장면마다 앞에서부터 하나씩 늘린다. */
function chain(all: readonly ShortNode[], count: number) {
  const nodes = all.slice(0, count);
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    highlight: [nodes[nodes.length - 1].id],
  };
}

const OVERVIEW = [
  n("flip", "한 왕복", 0, 0, "충전과 방전"),
  n("count", "왕복 횟수", 0, 1, "초당"),
  n("dyn", "전환 전력", 0, 2, "곱한 값"),
  n("idle", "대기 전력", 0, 3, "더하기", "store"),
];

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "el-sw-ov",
  tag: "셈의 순서",
  question: "무엇부터 셀까?",
  scenes: [
    {
      label: "한 왕복",
      title: "출력을 채우고 비운다",
      subtitle: "공급원이 낸 에너지를 좇는다",
      diagram: chain(OVERVIEW, 2),
      takeaway: "**한 왕복**의 에너지부터 따진다",
      narration: "채우고 비우는 한 왕복에서 공급원이 낸 에너지를 먼저 보고, 그다음 왕복 횟수를 센다.",
      mentions: ["한 왕복", "왕복 횟수"],
    },
    {
      label: "횟수",
      title: "실제 왕복 횟수를 곱한다",
      subtitle: "초당 몇 번인가",
      diagram: chain(OVERVIEW, 3),
      takeaway: "**왕복 횟수**를 곱하면 **전환 전력**",
      narration: "한 왕복의 비용에 왕복 횟수를 곱하면 초당 드는 전환 전력이 나온다.",
      mentions: ["한 왕복", "왕복 횟수", "전환 전력"],
    },
    {
      label: "대기",
      title: "가만히 있을 때를 더한다",
      subtitle: "값이 안 바뀌어도 흐른다",
      diagram: chain(OVERVIEW, 4),
      takeaway: "**대기 전력**은 따로 더한다",
      narration: "값이 그대로여도 작은 전류가 흐르므로 대기 전력을 따로 더해야 합이 된다.",
      mentions: ["대기 전력"],
    },
  ],
};

const CASE = [
  n("v", "3.3 V", 0, 0, "공급 가정"),
  n("c", "10 pF", 0, 1, "용량 가정"),
  n("rate", "10만 번/s", 0, 2, "1 MHz의 10%"),
  n("dyn", "10.89 µW", 0, 3, "108.9 pJ씩", "accent"),
  n("sum", "14.19 µW", 1, 3, "+3.3 µW", "store"),
];

export const CASE_SHORT: ShortExplainerSpec = {
  id: "el-sw-case",
  tag: "가정 사례",
  question: "14.19 µW는 어디서?",
  scenes: [
    {
      label: "조건",
      title: "3.3 V와 10 pF를 가정한다",
      subtitle: "출력 하나의 전체 용량",
      diagram: chain(CASE, 2),
      takeaway: "**3.3 V**와 **10 pF**는 모두 가정값",
      narration: "공급 전압 3.3 V와 충전할 용량 10 pF를 가정한다. 앞 글의 0.345 pF와는 다른 부품이다.",
      mentions: ["3.3 V", "10 pF"],
    },
    {
      label: "횟수",
      title: "초당 10만 번 왕복한다",
      subtitle: "열 주기에 한 번",
      diagram: chain(CASE, 3),
      takeaway: "완전한 왕복은 초당 **10만 번**",
      narration: "1 MHz 기준 주기 열 번에 한 번만 올라갔다 내려오므로 완전한 왕복은 초당 10만 번이다.",
      mentions: ["10만 번", "1 MHz"],
    },
    {
      label: "전환",
      title: "한 왕복 108.9 pJ를 곱한다",
      subtitle: "계속 바뀌는 비용",
      diagram: chain(CASE, 4),
      takeaway: "바뀌는 비용은 **10.89 µW**",
      narration: "한 왕복에 108.9 pJ씩 초당 10만 번이면 10.89 µW다.",
      mentions: ["108.9 pJ", "10.89 µW"],
    },
    {
      label: "합",
      title: "대기 1 µA를 더한다",
      subtitle: "3.3 V × 1 µA",
      diagram: chain(CASE, 5),
      takeaway: "합은 **14.19 µW**",
      narration: "대기 전류 1 µA의 3.3 µW를 더하면 14.19 µW가 된다.",
      mentions: ["3.3 µW", "14.19 µW"],
    },
  ],
};

const WHY = [
  n("supply", "공급선", 0, 0, "내내 3.3 V"),
  n("out", "출력", 0, 1, "0→3.3 V", "accent"),
  n("store", "저장", 0, 2, "일부만", "store"),
  n("heat", "열", 0, 3, "나머지", "warn"),
];

export const WHY_SHORT: ShortExplainerSpec = {
  id: "el-sw-why",
  tag: "저장과 공급",
  question: "왜 다 안 남을까?",
  scenes: [
    {
      label: "전압 차",
      title: "공급선은 높고 출력은 오른다",
      subtitle: "두 전압이 다르다",
      diagram: chain(WHY, 2),
      takeaway: "**공급선**은 일정, **출력**은 0에서 오른다",
      narration: "충전하는 동안 공급선은 내내 3.3 V지만 출력은 0 V에서 3.3 V로 올라간다.",
      mentions: ["공급선", "출력"],
    },
    {
      label: "저장",
      title: "일부만 용량에 남는다",
      subtitle: "출력 쪽에 쌓인다",
      diagram: chain(WHY, 3),
      takeaway: "공급 에너지 전부가 **저장**되지는 않는다",
      narration: "출력 전압이 낮을 때 들어간 전하는 작은 에너지만 저장한다.",
      mentions: ["저장", "출력"],
    },
    {
      label: "열",
      title: "나머지는 열이 된다",
      subtitle: "위쪽 경로의 저항에서",
      diagram: chain(WHY, 4),
      takeaway: "**열**까지 세야 한 왕복의 비용이 맞다",
      narration: "나머지는 위쪽 경로에서 열이 되고, 저장분도 방전 때 열이 된다.",
      mentions: ["열", "저장"],
    },
  ],
};

const inv = {
  supply: n("supply", "3.3 V", 0, 0, "공급선"),
  p: n("p", "pMOS", 0, 1, "위쪽 길"),
  out: n("out", "출력", 0, 2, "10 pF", "accent"),
  gnd: n("n", "nMOS", 0, 3, "아래쪽 길"),
};
const invEdges = [
  { from: "supply", to: "p" },
  { from: "p", to: "out" },
  { from: "out", to: "n" },
];
const invNodes = [inv.supply, inv.p, inv.out, inv.gnd];

export const PATHS_SHORT: ShortExplainerSpec = {
  id: "el-sw-paths",
  tag: "인버터",
  question: "어느 길이 열릴까?",
  scenes: [
    {
      label: "구조",
      title: "두 길 사이에 출력을 둔다",
      subtitle: "위는 3.3 V, 아래는 0 V",
      diagram: { nodes: invNodes, edges: invEdges, highlight: ["out"] },
      takeaway: "**pMOS**와 **nMOS** 사이가 **출력**",
      narration: "위쪽 pMOS는 3.3 V 공급선에, 아래쪽 nMOS는 0 V에 닿고 그 사이가 출력이다.",
      mentions: ["pMOS", "nMOS", "출력", "3.3 V"],
    },
    {
      label: "입력 낮음",
      title: "낮은 입력은 위를 연다",
      subtitle: "출력 용량이 충전된다",
      diagram: {
        nodes: [...invNodes, n("in", "입력 낮음", 1, 1, "위가 열림", "accent")],
        edges: [...invEdges, { from: "in", to: "p" }],
        pulses: [{ from: "p", to: "out", kind: "payload" }],
        highlight: ["in"],
      },
      takeaway: "**입력 낮음**이면 **출력**이 채워진다",
      narration: "입력 낮음이면 위쪽 길이 열려 출력 쪽 용량이 충전된다.",
      mentions: ["입력 낮음", "출력"],
    },
    {
      label: "입력 높음",
      title: "높은 입력은 아래를 연다",
      subtitle: "축적된 전하가 빠진다",
      diagram: {
        nodes: [...invNodes, n("in", "입력 높음", 1, 3, "아래가 열림", "accent")],
        edges: [...invEdges, { from: "in", to: "n" }],
        pulses: [{ from: "out", to: "n", kind: "payload" }],
        highlight: ["in"],
      },
      takeaway: "**입력 높음**이면 **출력**이 비워진다",
      narration: "입력 높음이면 위가 닫히고 아래쪽 길이 열려 출력의 전하가 빠진다. 출력은 입력을 뒤집는다.",
      mentions: ["입력 높음", "출력"],
    },
    {
      label: "전하",
      title: "옮기는 전하는 33 pC",
      subtitle: "남는 에너지는 절반",
      diagram: {
        nodes: [...invNodes, n("q", "33 pC", 1, 1, "C×V"), n("e", "54.45 pJ", 1, 2, "½CV² 저장", "store")],
        edges: [...invEdges, { from: "p", to: "q" }, { from: "out", to: "e" }],
        highlight: ["q", "e"],
      },
      takeaway: "**33 pC**가 들어가고 **54.45 pJ**가 남는다",
      narration: "3.3 V로 올리는 전하는 33 pC이고, 그때 용량에 남은 에너지는 54.45 pJ다.",
      mentions: ["33 pC", "54.45 pJ", "3.3 V"],
    },
  ],
};

const INTEGRAL = [
  n("es", "ES=CV²", 0, 0, "108.9 pJ 공급", "accent"),
  n("ec", "EC=½CV²", 0, 1, "54.45 pJ 저장", "store"),
  n("ep", "차이", 0, 2, "위쪽 열", "warn"),
  n("en", "방전", 0, 3, "아래쪽 열", "warn"),
];

export const INTEGRAL_SHORT: ShortExplainerSpec = {
  id: "el-sw-int",
  tag: "원문의 식",
  question: "적분은 무엇을 낼까?",
  scenes: [
    {
      label: "두 적분",
      title: "같은 범위, 다른 전압",
      subtitle: "범위는 0에서 VDD까지",
      diagram: chain(INTEGRAL, 2),
      takeaway: "공급은 **ES=CV²**, 저장은 **EC=½CV²**",
      narration: "일정한 VDD로 적분하면 ES=CV², 값은 108.9 pJ다. 순간 전압 v로 적분하면 EC=½CV², 곧 54.45 pJ다.",
      mentions: ["ES=CV²", "EC=½CV²", "108.9 pJ", "54.45 pJ"],
    },
    {
      label: "차이",
      title: "차이는 위쪽 소자의 열",
      subtitle: "108.9 − 54.45",
      diagram: chain(INTEGRAL, 3),
      takeaway: "**차이** 54.45 pJ가 **위쪽 열**",
      narration: "두 값의 차이 54.45 pJ가 위쪽 열이 된다.",
      mentions: ["차이", "위쪽 열"],
    },
    {
      label: "방전",
      title: "방전 때 공급은 0이다",
      subtitle: "저장분이 아래에서 열이 된다",
      diagram: chain(INTEGRAL, 4),
      takeaway: "**아래쪽 열**까지 더해 CV²가 맞는다",
      narration: "방전 때 저장분이 아래쪽 열이 되어, 두 소자의 열을 더하면 108.9 pJ다.",
      mentions: ["아래쪽 열", "108.9 pJ"],
    },
  ],
};

const ACTIVITY = [
  n("base", "100만/s", 0, 0, "기준 주기"),
  n("rate", "10만 번/s", 0, 1, "α = 0.1", "accent"),
  n("dyn", "10.89 µW", 0, 2, "×108.9 pJ"),
  n("sum", "14.19 µW", 0, 3, "+3.3 µW", "store"),
];

export const ACTIVITY_SHORT: ShortExplainerSpec = {
  id: "el-sw-act",
  tag: "활동률",
  question: "초당 얼마일까?",
  scenes: [
    {
      label: "활동률",
      title: "열 주기에 한 번만 왕복한다",
      subtitle: "α는 완전 왕복의 비율",
      diagram: chain(ACTIVITY, 2),
      takeaway: "**α = 0.1**이면 초당 **10만 번**",
      narration: "기준 주기 100만/s 중 α = 0.1만 완전한 왕복이므로 10만 번이다.",
      mentions: ["100만/s", "α = 0.1", "10만 번"],
    },
    {
      label: "곱하기",
      title: "주기당 에너지를 곱한다",
      subtitle: "평균 동적 전력",
      diagram: chain(ACTIVITY, 3),
      takeaway: "동적 전력은 **10.89 µW**",
      narration: "10만 번에 108.9 pJ를 곱하면 10.89 µW다.",
      mentions: ["108.9 pJ", "10.89 µW", "10만 번"],
    },
    {
      label: "더하기",
      title: "대기 전력을 더한다",
      subtitle: "3.3 V × 1 µA",
      diagram: chain(ACTIVITY, 4),
      takeaway: "활동률이 0이어도 **3.3 µW**는 남는다",
      narration: "누설 몫 3.3 µW를 더하면 14.19 µW이고, 활동률 0에서도 누설 몫은 남는다.",
      mentions: ["3.3 µW", "14.19 µW"],
    },
    {
      label: "5 pF",
      title: "용량을 절반으로 줄이면",
      subtitle: "다른 값은 고정",
      diagram: {
        nodes: [n("c", "5 pF", 0, 0, "용량 절반", "accent"), n("dyn", "5.445 µW", 0, 1, "동적 전력"), n("sum", "8.745 µW", 0, 2, "누설 가정", "store")],
        edges: [{ from: "c", to: "dyn" }, { from: "dyn", to: "sum" }],
        highlight: ["c"],
      },
      takeaway: "동적 전력은 용량에 비례해 **5.445 µW**",
      narration: "5 pF면 동적 전력은 5.445 µW이고, 누설이 같다고 추가로 가정해야 합이 8.745 µW다.",
      mentions: ["5 pF", "5.445 µW", "8.745 µW"],
    },
  ],
};

const LIMITS = [
  n("v", "1.8 V", 0, 0, "전압 낮춤", "accent"),
  n("dyn", "3.24 µW", 0, 1, "동적 항"),
  n("side", "속도·누설", 0, 2, "함께 변함", "warn"),
  n("check", "측정", 0, 3, "새 조건에서", "store"),
];

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "el-sw-lim",
  tag: "식의 한계",
  question: "전압을 낮추면?",
  scenes: [
    {
      label: "제곱",
      title: "동적 전력은 제곱으로 준다",
      subtitle: "다른 값을 고정한 셈",
      diagram: chain(LIMITS, 2),
      takeaway: "**1.8 V**면 동적 항은 **3.24 µW**",
      narration: "수학적으로 다른 값을 고정하고 1.8 V로 낮추면 동적 항은 3.24 µW다.",
      mentions: ["1.8 V", "동적 항", "3.24 µW"],
    },
    {
      label: "함께 변함",
      title: "실제 칩은 다른 것도 바뀐다",
      subtitle: "구동 전류·지연·잡음 여유",
      diagram: chain(LIMITS, 3),
      takeaway: "**속도·누설**이 달라져 합을 바로 모른다",
      narration: "실제 칩에서는 속도·누설과 잡음 여유도 달라지므로 기존 3.3 µW를 그냥 더할 수 없다.",
      mentions: ["속도·누설"],
    },
    {
      label: "확인",
      title: "새 조건에서 확인한다",
      subtitle: "데이터시트나 측정",
      diagram: chain(LIMITS, 4),
      takeaway: "요구 속도와 대기 전류를 **측정**으로 확인한다",
      narration: "전압을 낮춘 새 조건에서 요구 속도를 지키는지, 대기 전류가 얼마인지 측정이나 데이터시트로 확인한다.",
      mentions: ["측정"],
    },
  ],
};

const HANDOFF = [
  n("kept", "54.45 pJ", 0, 0, "충전 뒤 저장", "store"),
  n("q1", "공급 2배?", 0, 1, "7·8절"),
  n("q2", "멈추면?", 0, 2, "9절"),
  n("q3", "낮추면?", 0, 3, "10절"),
];

export const HANDOFF_SHORT: ShortExplainerSpec = {
  id: "el-sw-next",
  tag: "예측",
  question: "스스로 답할 수 있나?",
  scenes: [
    {
      label: "첫 질문",
      title: "왜 108.9 pJ를 낼까",
      subtitle: "남는 것은 54.45 pJ",
      diagram: chain(HANDOFF, 2),
      takeaway: "**공급 2배**의 이유를 되짚는다",
      narration: "충전 뒤 54.45 pJ만 남는데 공급 2배가 되는 까닭을 스스로 답해 본다.",
      mentions: ["공급 2배"],
    },
    {
      label: "둘째",
      title: "출력이 안 바뀌면",
      subtitle: "남는 전력은 무엇인가",
      diagram: chain(HANDOFF, 3),
      takeaway: "**멈추면** 무엇이 남는지 예측한다",
      narration: "출력이 전혀 안 바뀌어 멈추면 가정한 전력이 얼마인지 예측한다.",
      mentions: ["멈추면"],
    },
    {
      label: "셋째",
      title: "전압을 낮춘 뒤에는",
      subtitle: "총 전력을 바로 알까",
      diagram: chain(HANDOFF, 4),
      takeaway: "**낮추면** 왜 바로 계산할 수 없을까",
      narration: "전압을 낮추면 총 전력을 왜 곧바로 계산할 수 없는지 답해 본다.",
      mentions: ["낮추면"],
    },
  ],
};
