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

function scene(label: string, title: string, subtitle: string, request: string | readonly [string, string], steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = [], links?: readonly (readonly [string, string])[]) {
  const [reqLabel, reqRole] = typeof request === "string" ? ["숫자 1", request] : request;
  const nodes: ShortNode[] = [{ id: "req", label: reqLabel, role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = links?.map(([from, to]) => ({ from, to })) ?? steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }],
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
    {
      label: "문제",
      title: "작은 수를 하나씩 더하면 두 번 더해도 1이 남는다",
      subtitle: "1절 · δ=1/2048이고 덧셈마다 FP16으로 저장한다",
      diagram: {
        nodes: [
          { id: "req", label: "숫자 1", role: "FP16에 저장", x: C[0], y: R[0], tone: "accent" },
          { id: "s1", label: "하나씩", role: "(1+δ)+δ", x: C[1], y: R[0] },
          { id: "s3", label: "두 수를 먼저", role: "1+(δ+δ)", x: C[0], y: R[1] },
          { id: "s2", label: "첫 결과도 1", role: "마지막도 1", x: C[1], y: R[1], tone: "warn" },
          { id: "s4", label: "묶어서 저장", role: "1+1/1024", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s1", to: "s2" }, { from: "s3", to: "s4" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }, { from: "s3", to: "s4", kind: "payload" }],
        zoom: ZOOM, highlight: ["s2", "s4"],
      },
      takeaway: "δ를 **하나씩** 더하면 1이 남고, **두 수를 먼저** 더하면 1+1/1024가 남는다",
      narration: "숫자 1에 1/2048을 두 번 더한다. 하나씩 더해 매번 FP16으로 저장하면 1에 조금 더한 값이 두 번 모두 1로 반올림된다. 두 δ를 먼저 더하면 그 합이 1/1024라서 1에 더한 뒤에도 차이가 남는다.",
      mentions: ["숫자 1", "하나씩", "두 수를 먼저", "1/1024"],
    },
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
    {
      label: "tie",
      title: "정확히 가운데인 두 입력이 서로 다른 쪽으로 반올림된다",
      subtitle: "10절 · _PyFloat_Pack2에서 δ=1/2048일 때",
      diagram: {
        nodes: [
          { id: "req", label: "첫 입력", role: "1+δ", x: C[0], y: R[0], tone: "accent" },
          { id: "s1", label: "둘째 입력", role: "1+3δ", x: C[1], y: R[0] },
          { id: "s3", label: "bits=0", role: "짝수라 유지", x: C[0], y: R[1] },
          { id: "s2", label: "bits=1", role: "홀수라 2로 올림", x: C[1], y: R[1] },
          { id: "s4", label: "0x3c00", role: "저장값 1", x: C[0], y: R[2], tone: "store" },
          { id: "s5", label: "0x3c02", role: "저장값 1+4δ", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "req", to: "s3" }, { from: "s1", to: "s2" }, { from: "s3", to: "s4" }, { from: "s2", to: "s5" }],
        pulses: [{ from: "s3", to: "s4", kind: "payload" }, { from: "s2", to: "s5", kind: "payload" }],
        zoom: ZOOM, highlight: ["s4", "s5"],
      },
      takeaway: "첫 입력은 **0x3c00**, 둘째 입력은 **0x3c02**로 저장된다",
      narration: "첫 입력 1+δ에서는 반올림 직전 값이 0.5라 정수 부분 bits=0을 유지한다. 둘째 입력 1+3δ에서는 이 값이 1.5라서 정수 부분 bits=1을 2로 올린다. 둘 다 짝수 쪽을 고른다.",
      mentions: ["첫 입력", "둘째 입력", "bits=0", "bits=1", "0x3c00", "0x3c02"],
    },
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
      "1002를 먼저 빼면 가장 큰 지수 함수 값이 1이 된다",
      "12절 · softmax에서 세 값에 같은 수를 뺀다",
      ["입력 세 값", "1000·1001·1002"],
      [["1002 빼기", "[−2,−1,0]"], ["exp 적용", "exp(0)=1"], ["분모", "1 이상"]],
      "**exp(0)=1**인 항이 하나 있으므로 **분모**는 적어도 1이다",
      "입력 세 값에서 각각 1002를 빼면 −2, −1, 0이 된다. 이렇게 지수 함수에 넣을 수를 0 이하로 맞추면 너무 큰 수를 계산하지 않아도 된다.",
      ["exp", "분모"],
    ),
    scene(
      "로그",
      "작은 비중이 0으로 반올림되기 전에 로그값을 구한다",
      "13절 · 입력을 0과 −1000으로 바꾼다",
      ["입력 두 값", "[0,−1000]"],
      [["둘째 비중", "저장하면 0", "warn"], ["저장 후 로그", "계산할 수 없음", "warn"], ["직접 계산", "로그 비중 −1000"]],
      "나눗셈의 로그를 차로 바꿔 **직접 계산**하면 이 예에서 **−1000**을 얻는다",
      "본문의 계산 환경에서는 둘째 비중을 먼저 저장하면 0이 된다. 0의 로그는 실수로 정해지지 않는다. 처음 두 값에서 로그 비중을 직접 계산하면 −1000에서 log(1+exp(−1000))을 뺀다. 이때 빼는 값이 0으로 계산되어 −1000이 남는다.",
      ["둘째 비중", "직접 계산", "−1000"],
      [],
      [["req", "s1"], ["s1", "s2"], ["req", "s3"]],
    ),
    scene(
      "분산",
      "이 두 값의 분산은 1인데 FP32 계산에서는 0이 나올 수 있다",
      "14절 · 평균 10001을 먼저 빼면 차이가 −1과 1이다",
      ["입력 두 값", "10000,10002"],
      [["제곱부터 계산", "큰 두 값의 차 0", "warn"], ["분산", "1"], ["중심화", "−1, 1"]],
      "**중심화**한 다음 두 차이를 제곱해 평균을 내면 **분산** 1을 얻는다",
      "이 예에서는 제곱의 평균과 평균의 제곱을 구하는 단계마다 FP32로 저장한다. 두 값이 모두 100020000으로 저장되어 차이가 0이 된다. 먼저 10001을 빼는 중심화를 하면 −1과 1이 남아 분산은 1이다.",
      ["중심화", "분산"],
      [],
      [["req", "s1"], ["req", "s3"], ["s3", "s2"]],
    ),
    scene(
      "축",
      "(3,1)+(3,)은 9개가 나온다",
      "15절 · broadcasting",
      ["배열 모양", "두 배열의 덧셈"],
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
