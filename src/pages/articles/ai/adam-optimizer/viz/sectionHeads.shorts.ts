import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [string, string, ShortNode["tone"]?];
type Pair = readonly [Box, Box];
const box = (id: string, col: number, row: number, [label, role, tone]: Box): ShortNode =>
  ({ id, label, role, tone, x: C[col], y: R[row] });

// 위 두 칸이 공통 입력이다. 두 경로의 같은 시점을 가로로 읽고 다음 값을 아래로 따라간다.
function compare(top: Pair, rows: [Pair, Pair?, Pair?]): ShortDiagram {
  const nodes = [box("theta", 0, 0, top[0]), box("input", 1, 0, top[1])];
  const edges = [{ from: "theta", to: "input" }];
  let highlight: string[] = [];
  rows.forEach((row, i) => {
    if (!row) return;
    highlight = row.map((item, col) => {
      const id = `c${col}r${i + 1}`;
      nodes.push(box(id, col, i + 1, item));
      edges.push({ from: i === 0 ? "input" : `c${col}r${i}`, to: id });
      return id;
    });
  });
  return { nodes, edges, highlight, pulses: edges.slice(-2).map(edge => ({ ...edge, kind: "request" })) };
}

// 하나로 이어지는 계산은 왼쪽 위에서 시작해 각 줄의 두 칸을 차례대로 지난다.
function path(...items: Box[]): ShortDiagram {
  const nodes = items.map((item, i) => box(`p${i}`, [0, 1, 1, 0][i % 4], Math.floor(i / 2), item));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return { nodes, edges, highlight: nodes.slice(-2).map(n => n.id), pulses: edges.slice(-2).map((edge, i) => ({ ...edge, kind: "request", delay: i * 0.4 })) };
}

const start: Box = ["매개변수 θ", "3", "accent"];
const afterFirst: Box = ["매개변수 θ", "≈ 2.9", "accent"];
const gradients: Box = ["기울기", "2 → −2"];
const first: Box = ["기울기", "2"];
const second: Box = ["기울기", "−2"];
const records: Pair = [["방향 기록", "0.2", "store"], ["제곱 기록", "0.004", "store"]];
const changes: Pair = [["방향 기록", "−0.02", "store"], ["제곱 기록", "0.007996", "store"]];

const moves: Pair = [["현재 기울기만", "3 − 0.2"], ["Adam", "약 0.1 뺌"]];
const positions: Pair = [["첫 이동 뒤", "2.8", "store"], ["첫 이동 뒤", "약 2.9", "store"]];
export const OVERVIEW: ShortExplainerSpec = {
  id: "adam-turn", tag: "두 이동 비교", question: "거꾸로 가면 출발점까지 돌아올까?",
  scenes: [
    {
      label: "출발", title: "3에서 얼마나 빼야 할까?", subtitle: "첫 기울기는 2다 (가정)",
      diagram: compare([start, first], [moves]),
      takeaway: "**현재 기울기만** 쓰면 0.2, **Adam**은 약 0.1을 뺀다.",
      narration: "매개변수 θ가 3이고 기울기가 2라고 하자(가정). 지금 기울기의 0.1배를 빼는 규칙과 과거의 값도 기억하는 Adam이 같은 자리에서 출발한다.",
      mentions: ["매개변수 θ", "기울기", "Adam"],
    },
    {
      label: "왼쪽으로", title: "둘 다 줄었지만 도착한 곳이 다르다", subtitle: "처음 이동한 거리",
      diagram: compare([start, first], [moves, positions]),
      takeaway: "**첫 이동 뒤** 두 값은 2.8과 약 2.9다.",
      narration: "3에서 0.2를 빼면 2.8이 된다. Adam은 약 0.1만 빼므로 첫 이동 뒤에 값이 약 2.9다. 두 값 모두 출발점보다 작다.",
      mentions: ["첫 이동 뒤", "Adam", "2.8"],
    },
    {
      label: "오른쪽으로", title: "−2를 받아도 한쪽만 3으로 돌아온다", subtitle: "두 번째 이동한 거리",
      diagram: compare([start, gradients], [moves, positions, [["0.2를 더함", "3"], ["약 +0.005263", "약 2.905263", "accent"]]]),
      takeaway: "**Adam**으로 고친 값은 약 2.905263에 그친다.",
      narration: "기울기가 −2로 바뀌면 왼쪽은 0.2를 더하므로 3으로 돌아온다. Adam은 약 0.005263만 더한다. 앞의 2가 두 번째 계산에도 남아 있기 때문이다.",
      mentions: ["기울기", "Adam", "2.905263"],
    },
  ],
};

const raw: Pair = [["부호를 남김", "2 × 0.1"], ["제곱함", "4 × 0.001"]];
const adjusted: Pair = [["0.2 ÷ 0.1", "2"], ["0.004 ÷ 0.001", "4"]];
export const BLACK_BOX: ShortExplainerSpec = {
  id: "adam-two-ways", tag: "첫 계산", question: "기울기가 2일 때 왜 약 0.1만 이동할까?",
  scenes: [
    {
      label: "두 갈래", title: "한쪽에는 2를, 다른 쪽에는 4를 쓴다", subtitle: "두 기록은 모두 0에서 시작한다 (가정)",
      diagram: compare([start, first], [raw, records]),
      takeaway: "**방향 기록**에는 0.2, **제곱 기록**에는 0.004가 남는다.",
      narration: "첫 기울기 2를 그대로 쓰면 부호가 남고, 제곱하면 4가 된다. 방향 기록에는 2의 0.1배를, 제곱 기록에는 4의 0.001배를 더한다.",
      mentions: ["기울기", "방향 기록", "제곱 기록"],
    },
    {
      label: "첫 보정", title: "처음 곱한 비율로 나누면 원래 값이 나온다", subtitle: "빈 기록에서 시작한 영향",
      diagram: compare([start, first], [raw, records, adjusted]),
      takeaway: "**0.2 ÷ 0.1**은 2이고 **0.004 ÷ 0.001**은 4다.",
      narration: "방향 기록에는 첫 기울기의 0.1만큼만 들어 있다. 제곱 기록에 들어간 비중은 0.001이다. 두 기록을 각각의 비중으로 나누면 2와 4를 되찾는다.",
      mentions: ["방향 기록", "제곱 기록", "0.1", "0.001"],
    },
    {
      label: "나눗셈", title: "2를 4의 제곱근으로 나눈다", subtitle: "분모에 작은 양수를 더한다",
      diagram: compare([start, first], [records, adjusted, [["분자", "2"], ["분모", "√4 + 10⁻⁸"]]]),
      takeaway: "분자를 분모로 나누면 **약 1**이므로 θ에서 약 0.1을 뺀다.",
      narration: "분자는 2다. 분모에는 4의 제곱근 2에 작은 양수를 더한 값을 쓴다. 나눈 결과가 1에 가까우므로 0.1을 곱해 매개변수 θ에서 빼면 약 2.9가 남는다.",
      mentions: ["분자", "분모", "매개변수 θ"],
    },
  ],
};

const kept: Box = ["두 기록", "0.2와 0.004", "store"];
const count: Box = ["갱신 횟수", "1", "store"];
export const PARTS: ShortExplainerSpec = {
  id: "adam-save", tag: "학습 재개", question: "2.9만 남겼다면 무엇을 잃게 될까?",
  scenes: [
    {
      label: "숫자만", title: "θ만 읽어서는 앞선 기울기를 알 수 없다", subtitle: "한 번 갱신한 뒤 중단한 경우 (가정)",
      diagram: path(afterFirst, second, ["이전 기록", "알 수 없음", "warn"]),
      takeaway: "**이전 기록**이 다르면 같은 기울기 −2를 넣어도 결과가 달라진다.",
      narration: "매개변수 θ가 약 2.9일 때 기울기 −2를 받았다(가정). 이전 기록을 잃었다면 어느 값에 −2를 섞어야 할지 알 수 없다.",
      mentions: ["매개변수 θ", "기울기", "이전 기록"],
    },
    {
      label: "기록도 함께", title: "해당 좌표의 기록과 횟수를 되찾는다", subtitle: "방향과 제곱을 한 쌍으로 저장한다",
      diagram: path(afterFirst, kept, count, second),
      takeaway: "**두 기록**과 **갱신 횟수**를 원래 θ에 맞춰 불러온다.",
      narration: "두 기록의 값은 각각 0.2와 0.004다. 지금까지 실제로 바꾼 횟수도 1로 남긴다. 이 갱신 횟수로 처음에 채운 0이 얼마나 남았는지 계산한다.",
      mentions: ["두 기록", "갱신 횟수", "0.004"],
    },
    {
      label: "계속 계산", title: "첫 기록에서 두 번째 기록으로", subtitle: "다른 좌표의 값은 섞지 않는다",
      diagram: path(afterFirst, kept, count, second, ["두 번째 기록", "−0.02, 0.007996", "store"], ["다음 θ", "≈ 2.905263", "accent"]),
      takeaway: "같은 좌표의 **두 기록**을 고쳐야 다음 θ를 재현할 수 있다.",
      narration: "이 좌표에 기울기 −2를 넣으면 두 번째 기록은 −0.02와 0.007996이다. 다른 좌표에서 기울기가 커졌다고 이 두 기록까지 함께 키우지는 않는다.",
      mentions: ["기울기", "두 번째 기록", "두 기록"],
    },
  ],
};

const scales: Pair = [["제곱 평균", "4"], ["제곱 평균", "400"]];
const roots: Pair = [["제곱근", "2"], ["제곱근", "20"]];
const fixed: Pair = [afterFirst, ["같은 방향 값", "2"]];
export const WHY: ShortExplainerSpec = {
  id: "adam-roots", tag: "크기 비교", question: "제곱 평균이 4일 때와 400일 때 무엇이 달라질까?",
  scenes: [
    {
      label: "같은 분자", title: "보정한 방향 값 2는 그대로 둔다", subtitle: "제곱 평균만 다른 경우 (가정)",
      diagram: compare(fixed, [scales]),
      takeaway: "두 경우의 **제곱 평균**을 기울기와 같은 단위로 바꿔야 한다.",
      narration: "같은 방향 값 2에 서로 다른 제곱 평균 4와 400을 짝지어 보자(가정). 제곱한 수는 단위까지 제곱했으므로 방향 값과 바로 비교하기 어렵다.",
      mentions: ["같은 방향 값", "제곱 평균", "400"],
    },
    {
      label: "단위 맞추기", title: "4와 400의 제곱근은 2와 20이다", subtitle: "기울기의 단위로 돌아온다",
      diagram: compare(fixed, [scales, roots]),
      takeaway: "**제곱근**을 구하면 분자와 분모의 단위가 같아진다.",
      narration: "제곱 평균 4의 제곱근은 2다. 400의 제곱근은 20이므로 오른쪽에서는 같은 수를 더 큰 값으로 나눈다.",
      mentions: ["제곱 평균", "제곱근", "20"],
    },
    {
      label: "비율", title: "같은 2를 나눈 결과가 열 배 차이 난다", subtitle: "분모에 더하는 작은 양수는 생략한 근삿값",
      diagram: compare(fixed, [scales, roots, [["2 ÷ 2", "약 1", "accent"], ["2 ÷ 20", "약 0.1", "accent"]]]),
      takeaway: "**같은 방향 값**을 쓸 때만 분모의 차이로 이동량을 비교할 수 있다.",
      narration: "방향 값이 2로 같다면 비율은 약 1과 약 0.1이다. 기울기를 모두 두 배로 키우면 제곱 평균뿐 아니라 방향 값도 바뀌므로 분모만 보고 판단할 수 없다.",
      mentions: ["같은 방향 값", "제곱 평균", "약 0.1"],
    },
  ],
};

const oldTerms: Pair = [["이전 m의 몫", "0.9 × 0.2"], ["이전 v의 몫", "0.999 × 0.004"]];
const newTerms: Pair = [["기울기 반영", "0.18 − 0.2"], ["제곱 반영", ".003996 + .004"]];
export const MOMENTS: ShortExplainerSpec = {
  id: "adam-terms", tag: "두 평균", question: "두 번째로 m과 v를 고칠 때 첫 기울기는 얼마나 남아 있을까?",
  scenes: [
    {
      label: "첫 기울기", title: "첫 기울기 2를 서로 다른 비율로 반영한다", subtitle: "m과 v는 모두 0에서 시작한다 (가정)",
      diagram: compare([start, first], [[["새 m의 몫", "0.1 × 2"], ["새 v의 몫", "0.001 × 4"]], records]),
      takeaway: "**방향 기록** m은 0.2, **제곱 기록** v는 0.004다.",
      narration: "기울기가 2이므로 방향 기록에는 2의 0.1배를 더한다. 제곱 기록에는 2를 제곱한 4의 0.001배를 더한다.",
      mentions: ["기울기", "방향 기록", "제곱 기록"],
    },
    {
      label: "과거의 몫", title: "다음 계산에 0.18과 0.003996이 남는다", subtitle: "−2를 반영하기 직전",
      diagram: compare([afterFirst, second], [oldTerms, [["남은 방향", "0.18"], ["남은 제곱", "0.003996"]]]),
      takeaway: "**이전 m의 몫**과 **이전 v의 몫**을 계산하는 비율은 서로 다르다.",
      narration: "이전 m의 몫은 0.2에 0.9를 곱한 0.18이다. 이전 v의 몫은 0.004에 0.999를 곱한 0.003996이다. 같은 시점의 기울기라도 두 평균에 남는 비중이 다르다.",
      mentions: ["이전 m의 몫", "이전 v의 몫", "0.003996"],
    },
    {
      label: "둘째 기울기", title: "−2는 음수지만 제곱하면 양수다", subtitle: "평균을 빼지 않고 바로 제곱한다",
      diagram: compare([afterFirst, second], [oldTerms, newTerms, changes]),
      takeaway: "**제곱 기록** v는 0.007996이다. 분산과는 계산법이 다르다.",
      narration: "기울기 −2를 반영하면 방향 기록에는 −0.02가 남는다. 제곱 기록에 더하는 값은 양수 0.004라서 합이 0.007996이 된다. 제곱하기 전에 평균을 빼는 연산은 없다.",
      mentions: ["기울기", "방향 기록", "제곱 기록"],
    },
  ],
};

const one: Pair = [afterFirst, ["갱신 횟수", "t = 1"]];
const divisors: Pair = [["방향 비중", "1 − 0.9²"], ["제곱 비중", "1 − 0.999²"]];
export const CORRECTION: ShortExplainerSpec = {
  id: "adam-count", tag: "편향 보정", question: "자료 두 묶음을 모아 한 번 갱신했다면 지수는 얼마일까?",
  scenes: [
    {
      label: "한 번 갱신", title: "실제로 한 번 바꿨다면 지수는 1이다", subtitle: "첫 기울기 2의 보정 (가정)",
      diagram: compare(one, [records, adjusted]),
      takeaway: "첫 **갱신 횟수**로 구한 비중 0.1과 0.001을 각각 쓴다.",
      narration: "자료를 두 묶음 모았더라도 한 번에 반영했다면 갱신 횟수는 1이다. 첫 기울기가 2라면 방향 기록 0.2를 0.1로 나누고 제곱 기록 0.004를 0.001로 나눈다.",
      mentions: ["갱신 횟수", "방향 기록", "제곱 기록"],
    },
    {
      label: "건너뜀", title: "기울기가 없어 갱신을 건너뛰면?", subtitle: "기록을 바꾸지 않는 구현의 예",
      diagram: compare(one, [records, [["방향 비중", "0.1 그대로"], ["제곱 비중", "0.001 그대로"]]]),
      takeaway: "갱신을 건너뛰었는데 **갱신 횟수**만 2로 올리면 보정값이 어긋난다.",
      narration: "기울기가 없거나 수치가 표현 범위를 넘어 갱신을 건너뛸 때는 코드에서 언제 갱신 횟수가 늘어나는지 본다. 두 기록을 그대로 두었다면 방향 비중과 제곱 비중도 그대로다.",
      mentions: ["갱신 횟수", "방향 비중", "제곱 비중"],
    },
    {
      label: "두 번 갱신", title: "−2를 반영하고 나서야 지수가 2가 된다", subtitle: "두 기울기가 차지한 비중의 합",
      diagram: compare([afterFirst, ["갱신 횟수", "t = 2"]], [changes, divisors, [["÷ 0.19", "약 −0.105263"], ["÷ 0.001999", "4"]]]),
      takeaway: "**갱신 횟수**가 같아도 두 기록을 나누는 수는 다르다.",
      narration: "기울기 −2를 반영해 갱신 횟수가 2가 됐다. 방향 기록을 0.19로 나누면 약 −0.105263이다. 제곱 기록은 0.001999로 나누면 4가 된다.",
      mentions: ["갱신 횟수", "방향 기록", "제곱 기록"],
    },
  ],
};

const buffers: Pair = [["exp_avg", "방향 m"], ["exp_avg_sq", "제곱 v"]];
const calls: Pair = [["447행 lerp_", "기울기 쪽 10%"], ["464행", "제곱을 더함"]];
export const SOURCE: ShortExplainerSpec = {
  id: "adam-source", tag: "PyTorch v2.8.0", question: "기울기 2와 −2를 넣으면 두 변수에 어떤 수가 남을까?",
  scenes: [
    {
      label: "두 변수", title: "PyTorch는 m과 v를 어디에 쓸까?", subtitle: "실수 매개변수 하나, 가중치 감쇠 0 (가정)",
      diagram: compare([start, first], [buffers, [["기존 m", "0"], ["기존 v", "0"]]]),
      takeaway: "m은 **exp_avg**, v는 **exp_avg_sq**에 저장한다.",
      narration: "첫 기울기 2를 반영하기 전에 exp_avg와 exp_avg_sq는 모두 0이다. exp_avg_sq의 sq는 기울기를 제곱했다는 뜻이다.",
      mentions: ["기울기", "exp_avg", "exp_avg_sq"],
    },
    {
      label: "첫 호출", title: "두 변수에 0.2와 0.004가 남는다", subtitle: "두 줄이 같은 기울기 2를 읽는다",
      diagram: compare([start, first], [buffers, calls, records]),
      takeaway: "**lerp_**는 기울기 쪽으로 10%만 옮겨 방향 기록을 0.2로 바꾼다.",
      narration: "447행 lerp_는 0에서 2까지 거리의 10%만큼 움직인다. 464행에서는 기울기를 제곱한 4의 0.001배를 더해 제곱 기록이 0.004가 된다.",
      mentions: ["lerp_", "기울기", "방향 기록", "제곱 기록"],
    },
    {
      label: "둘째 호출", title: "−2가 들어오면 두 값은 어디로 갈까?", subtitle: "같은 줄에 남아 있는 첫 기록을 쓴다",
      diagram: compare([afterFirst, second], [buffers, [["447행 lerp_", "0.2 − 0.22"], ["addcmul_", ".003996 + .004"]], changes]),
      takeaway: "**exp_avg**는 음수가 되고 **exp_avg_sq**는 더 커진다.",
      narration: "lerp_는 exp_avg를 −2 쪽으로 0.22만큼 옮긴다. exp_avg_sq에는 먼저 0.999를 곱하고 addcmul_로 0.004를 더한다. 결과는 −0.02와 0.007996이다.",
      mentions: ["lerp_", "exp_avg", "exp_avg_sq", "addcmul_"],
    },
  ],
};

const resume: Pair = [["계속 학습", "m, v, t 유지"], ["학습 재개", "m, v, t 복원"]];
const parity: Pair = [["다음 θ", "≈ 2.905263"], ["다음 θ", "≈ 2.905263"]];
export const BOUNDARY: ShortExplainerSpec = {
  id: "adam-resume", tag: "학습 재개", question: "저장한 상태에서 같은 값을 얻으면 무엇을 확인한 셈일까?",
  scenes: [
    {
      label: "같은 출발", title: "처음 갱신한 직후에 학습을 잠깐 멈춘다", subtitle: "두 실행에 같은 기울기 −2를 넣는다 (가정)",
      diagram: compare([afterFirst, second], [resume, [["첫 기록", "0.2와 0.004"], ["복원한 값", "0.2와 0.004"]]]),
      takeaway: "**학습 재개**에 필요한 두 기록과 횟수를 원래 θ에 연결한다.",
      narration: "한쪽에서는 계속 학습하고 다른 쪽에서는 저장한 상태를 불러온다. 학습 재개 직후 두 기록과 갱신 횟수가 같은지 확인하고 기울기 −2를 반영한다.",
      mentions: ["계속 학습", "학습 재개", "기울기"],
    },
    {
      label: "값 대조", title: "매개변수와 두 기록을 모두 비교한다", subtitle: "어긋나면 마지막으로 일치한 곳으로 돌아간다",
      diagram: compare([afterFirst, second], [resume, parity, [["m과 v", "−0.02, 0.007996", "store"], ["m과 v", "−0.02, 0.007996", "store"]]]),
      takeaway: "**다음 θ**뿐 아니라 **m과 v**도 양쪽에서 같아야 한다.",
      narration: "다음 θ가 약 2.905263으로 일치하더라도 m과 v가 다르면 이후 이동이 달라질 수 있다. 달라진 채로 학습을 이어 가지 않고 마지막으로 일치했던 상태를 다시 불러온다.",
      mentions: ["다음 θ", "m과 v", "2.905263"],
    },
    {
      label: "수렴 판단", title: "한 번의 일치로 수렴까지 알 수는 없다", subtitle: "드문 큰 신호와 잦은 반대 신호",
      diagram: compare([afterFirst, second], [resume, parity, [["재개한 계산", "일치 확인", "store"], ["전체 수렴", "판단 보류", "warn"]]]),
      takeaway: "**재개한 계산**이 같아도 전체 수렴이나 다른 방법보다 나은 성능은 보장하지 않는다.",
      narration: "재개한 계산은 같지만 전체 수렴은 다른 질문이다. 드물게 큰 기울기가 들어오고 작은 반대 신호가 이어지면 누적 이동이 장기 평균과 어긋나는 반례가 있다.",
      mentions: ["재개한 계산", "전체 수렴", "기울기"],
    },
  ],
};
