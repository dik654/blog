// 장면 1 problem, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 precision, 장면 8 rounding-trace, 장면 9 code-storage, 장면 10 code-rounding, 장면 11 formats, 장면 12 stability, 장면 13 underflow, 장면 14 cancellation, 장면 15 shape, 장면 16 applications, 장면 17 limits, 장면 18 review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-numerical-precision-stability. 장면 i ↔ 본문 절(위 주석, 순서 그대로).
 * 장 흐름 4장의 숫자 묶음 칸(C0·R0, 66·25)에서 갈라지는 곁가지다. 주인공은 저장되는 숫자 1이다.
 */
const ZOOM = { path: ["1권 이론", "벡터와 행렬", "수치 정밀도"], origin: { x: 66, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = []) {
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 1", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
    // 다른 장면의 상자 이름이 설명 문장에 낱말로만 나온 것(값을 말할 뿐 새 상자가 아니다).
    ...(textOnly.length ? { textOnly } : {}),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-precision",
  tag: "수치 정밀도",
  question: "왜 괄호가 답을 바꿀까?",
  scenes: [
    scene(
      "문제",
      "같은 덧셈, 괄호만 달라 결과가 다르다",
      "1절 · 숫자 묶음 칸의 곁가지",
      "작은 양 2개",
      [["한 번씩", "끝이 1"], ["묶어서", "1보다 큼"], ["원인", "저장 자리"]],
      "**원인**은 **묶어서**가 아니라 저장 자리다",
      "4장 흐름의 숫자 묶음 칸에서 갈라진 곁가지다. 1에 작은 양을 한 번씩 더하면 1이지만 묶어서 더하면 남는다.",
      ["묶어서", "원인"],
    ),
    scene(
      "상자",
      "더하기와 자리 고르기의 반복",
      "2절 · 저장 규칙",
      "현재 값",
      [["더하기", "정확한 합"], ["자리 고르기", "반올림"], ["새 값", "저장"]],
      "**자리 고르기** 뒤의 **새 값**이 다음 입력이다",
      "현재 값에 더하고 자리 고르기를 해 새 값을 저장한다.",
      ["자리 고르기", "새 값"],
    ),
    scene(
      "사례",
      "δ=1/2048은 FP16 반 칸이다",
      "3절 · 세 방식",
      "1",
      [["1+δ", "저장 1"], ["δ+δ", "2δ"], ["1+2δ", "남음"]],
      "**δ+δ**를 먼저 만들면 **1+2δ**가 남는다",
      "1+δ를 저장하면 1이고, δ+δ를 먼저 모으면 1+2δ가 남는다.",
      ["δ+δ", "1+2δ"],
    ),
    scene(
      "그림",
      "자리와 저장 전 값을 한 줄에 놓는다",
      "4절 · 반올림 위치",
      "δ",
      [["빈 점", "저장 전"], ["채운 점", "저장 값"], ["가운데", "짝수 쪽"]],
      "**가운데** 값은 **채운 점** 중 짝수로 간다",
      "저장 전 값이 가운데면 짝수 자리의 채운 점으로 간다.",
      ["채운 점", "가운데"],
    ),
    scene(
      "이유",
      "촘촘한 중간 합이 차이를 살린다",
      "5절 · 비용과 순서",
      "1+δ",
      [["FP16 누산", "1+δ→1"], ["FP32 누산", "1+2δ"], ["순서", "합산 묶음"]],
      "**FP32 누산**은 작은 차이를 지킨다",
      "FP16 누산은 1에 머물지만 FP32 누산은 1+2δ를 지킨다. 순서도 결과를 바꾼다.",
      ["FP32 누산", "순서"],
      ["결과"],
    ),
    scene(
      "이름",
      "f=10, p=11인 FP16",
      "6절 · 형식 이름",
      "FP16",
      [["FP16", "소수 10bit"], ["p=11", "숨은 1"], ["BF16", "지수 넓음"]],
      "**FP16**의 정밀도 **p=11**",
      "FP16은 소수 10bit와 숨은 1로 p=11이다. BF16은 별도 형식이다.",
      ["p=11", "BF16"],
      ["형식"],
    ),
    scene(
      "간격",
      "구간이 두 배면 간격도 두 배다",
      "7절 · u와 ε",
      "[1,2)",
      [["1 위", "2δ"], ["2 위", "4δ"], ["상대 오차", "u"]],
      "**2 위** 간격은 **1 위**의 두 배다",
      "1 위 간격은 2δ, 2 위는 4δ다. 상대 오차 모형 u는 정규 범위에서만 쓴다.",
      ["2 위", "상대 오차"],
      ["간격"],
    ),
    scene(
      "경로",
      "두 괄호는 q16을 거치는 곳이 다르다",
      "8절 · 두 배치",
      "δ=1/2048",
      [["(1+δ)+δ", "1"], ["1+(δ+δ)", "1+2δ"], ["FP32 합", "1+2δ"]],
      "**1+(δ+δ)**가 **(1+δ)+δ**와 다르다",
      "(1+δ)+δ는 1, 1+(δ+δ)는 1+2δ다. 중간 합을 FP32에 두면 1+2δ가 남는다.",
      ["1+(δ+δ)", "FP32 합"],
    ),
    scene(
      "저장",
      "CPython의 e 형식이 저장 함수를 부른다",
      "9절 · 실제 코드",
      "double",
      [["e 형식", "pack"], ["2 byte", "q16"], ["read-back", "다음 입력"]],
      "**2 byte**를 저장하고 **read-back**한다",
      "e 형식은 pack 함수로 2 byte를 만들고 다음 덧셈이 read-back한다.",
      ["2 byte", "read-back"],
    ),
    scene(
      "tie",
      "가운데 값은 짝수 bits로 간다",
      "10절 · _PyFloat_Pack2",
      "1+δ",
      [["bits=0", "유지"], ["bits=1", "올림"], ["0x3c02", "1+4δ"]],
      "**bits=1**이면 올려 **0x3c02**가 된다",
      "1+δ는 bits=0 유지, 1+3δ는 bits=1이라 올려 0x3c02다.",
      ["bits=1", "0x3c02"],
    ),
    scene(
      "형식",
      "지수 비트는 수의 범위를, 소수 비트는 같은 구간의 간격을 정한다",
      "11절 · 세 형식",
      "16·32 bit",
      [["FP16", "범위 좁음"], ["BF16", "범위 넓음"], ["간격", "BF16 큼"]],
      "**BF16**은 FP16보다 범위가 넓고 1 근처의 **간격**도 크다",
      "FP16과 BF16은 16bit지만 BF16은 범위가 넓고 1 근처의 간격이 더 크다.",
      ["BF16", "간격"],
    ),
    scene(
      "안정",
      "최댓값을 먼저 빼면 overflow를 피한다",
      "12절 · softmax",
      "1000…1002",
      [["빼기", "m=1002"], ["exp", "[−2,−1,0]"], ["분모", "1 이상"]],
      "**빼기**를 먼저 하면 **분모**가 0이 안 된다",
      "큰 입력에서 m을 빼기로 먼저 처리하면 exp가 안전하고 분모는 1 이상이다.",
      ["exp", "분모"],
    ),
    scene(
      "로그",
      "작은 비중이 0으로 반올림되기 전에 로그값을 구한다",
      "13절 · underflow",
      "[0,−1000]",
      [["비중 0", "log 불가"], ["차로 변형", "−1000"], ["순서", "저장 전"]],
      "**차로 변형**하면 −1000이 남는다",
      "비중을 먼저 저장했다가 0으로 반올림하면 원래의 로그값을 구할 수 없다. 계산 순서를 바꿔 나눗셈의 로그를 차로 변형하면 −1000이 남는다.",
      ["차로 변형", "순서"],
    ),
    scene(
      "분산",
      "큰 제곱을 빼면 분산이 0이 된다",
      "14절 · 상쇄",
      "10000,10002",
      [["평균 제곱", "상쇄"], ["중심화", "−1, 1"], ["분산", "1"]],
      "**중심화**하면 **분산** 1이 남는다",
      "큰 제곱의 차는 0이 되지만 평균을 먼저 빼는 중심화는 분산 1을 지킨다.",
      ["중심화", "분산"],
    ),
    scene(
      "축",
      "(3,1)+(3,)은 9개가 나온다",
      "15절 · broadcasting",
      "shape",
      [["a", "(3,1)"], ["b", "(3,)"], ["결과", "(3,3)"]],
      "**결과**는 (3,3), 원소 9개다",
      "a (3,1)과 b (3,)를 맞추면 결과는 (3,3)이라 9개다.",
      ["b", "결과"],
    ),
    scene(
      "실전",
      "mixed precision은 연산마다 형식을 고른다",
      "16절 · autocast",
      "gradient",
      [["연산별 형식", "장치 의존"], ["스케일링", "범위 이동"], ["버린 값", "복구 못 함"]],
      "**스케일링**은 **버린 값**을 되살리지 않는다",
      "장치에 따라 연산별 형식을 고른다. 스케일링은 버린 값을 복구하지 않는다.",
      ["스케일링", "버린 값"],
    ),
    scene(
      "재현",
      "형식, 순서, 기준값을 적는다",
      "17절 · 확인",
      "실행",
      [["형식", "저장 위치"], ["순서", "병렬 합"], ["기준", "절대·상대"]],
      "**순서**와 **기준**을 함께 적는다",
      "형식과 반올림 위치, 병렬 순서, 기준 값을 적는다.",
      ["순서", "기준"],
    ),
    scene(
      "예측",
      "더하는 순서, 최댓값, 축을 예측",
      "18절 · 세 문제",
      "다음",
      [["4δ", "먼저 합?"], ["최댓값", "분모?"], ["(3,1)+(3,)", "원소?"]],
      "**최댓값**과 **(3,1)+(3,)**을 예측한다",
      "4δ 순서, 최댓값 빼기, (3,1)+(3,)을 먼저 예측한다.",
      ["최댓값", "(3,1)+(3,)"],
      ["순서", "빼기"],
    ),
  ],
};
