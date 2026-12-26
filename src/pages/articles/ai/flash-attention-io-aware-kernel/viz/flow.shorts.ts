import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 네 개(black-box, names, source, limits). 숫자는 모두 본문 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const scores = N("s", "점수 네 개", "1, 3, 2, 5", 0, 0);
const values = N("v", "값 네 개", "2, 4, 6, 8", 1, 1);
const weight = N("w", "가중치", "점수를 양수로", 0, 1);
const wsum = N("u", "가중합", "값을 곱해 합", 1, 2);
const lsum = N("l", "지수합", "가중치의 합", 0, 2);
const out = N("o", "출력", "7.376113", 1, 3, "accent");

export const IO_CONTRACT: ShortExplainerSpec = {
  id: "flash-io",
  tag: "입력과 출력",
  question: "무엇을 받아 무엇을 낼까?",
  scenes: [
    {
      label: "입력",
      title: "점수와 가져올 값을 위치마다 하나씩 받는다",
      subtitle: "네 위치 사례",
      diagram: { nodes: [scores, values], highlight: ["s", "v"] },
      takeaway: "입력은 **점수 네 개**와 **값 네 개**다",
      narration: "네 위치마다 점수 하나와 가져올 값 하나를 받는다. 네 위치를 모두 참고하고 가져온 값을 임의로 버리지 않는다.",
      mentions: ["점수 네 개", "값 네 개"],
    },
    {
      label: "가중치",
      title: "점수를 양수인 가중치로 바꾼다",
      subtitle: "점수가 높을수록 큰 몫",
      diagram: { nodes: [scores, values, weight], edges: [{ from: "s", to: "w" }], highlight: ["w"] },
      takeaway: "**가중치**는 점수를 양수로 바꾼 값이다",
      narration: "점수를 양수인 가중치로 바꾼다. 아직 볼 수 없는 미래 위치를 허용하거나 일부 연결을 생략하면 입력의 의미부터 달라진다.",
      mentions: ["가중치"],
    },
    {
      label: "두 합",
      title: "값에 곱한 합과 가중치의 합을 만든다",
      subtitle: "분자와 분모",
      diagram: { nodes: [scores, values, weight, wsum, lsum], edges: [{ from: "s", to: "w" }, { from: "v", to: "u" }, { from: "w", to: "u" }, { from: "w", to: "l" }], highlight: ["u", "l"] },
      takeaway: "**가중합**과 **지수합** 두 수가 분자와 분모다",
      narration: "가중치에 값을 곱해 더한 것이 가중합이고, 가중치만 더한 것이 지수합이다.",
      mentions: ["가중합", "지수합"],
    },
    {
      label: "출력",
      title: "나누면 숫자 하나가 나온다",
      subtitle: "섞인 값",
      diagram: { nodes: [scores, values, weight, wsum, lsum, out], edges: [{ from: "s", to: "w" }, { from: "v", to: "u" }, { from: "w", to: "u" }, { from: "w", to: "l" }, { from: "u", to: "o" }, { from: "l", to: "o" }], highlight: ["o"] },
      takeaway: "**출력** 7.376113은 구현을 바꿔도 같아야 한다",
      narration: "가중합을 지수합으로 나눈 출력은 여러 값이 섞인 숫자 하나다. 실제 모델은 같은 일을 여러 위치와 값의 여러 성분에 반복한다. 반올림 오차는 이 수학적 약속과 따로 검사한다.",
      mentions: ["출력"],
    },
  ],
};

const qk = N("qk", "Q · K", "query · key", 0, 0);
const s = N("s", "점수 S", "1, 3, 2, 5", 1, 1);
const p = N("p", "확률 P", "softmax", 1, 2);
const v = N("v", "value V", "2, 4, 6, 8", 0, 2);
const o = N("o", "출력 O", "P × V", 1, 3);
const hbm = N("hbm", "HBM에 저장", "materialization", 0, 1, "warn");
const tile = N("t", "tile 처리", "online softmax", 0, 3, "accent");
const e1 = { from: "qk", to: "s" };
const e2 = { from: "s", to: "p" };
const e3 = { from: "p", to: "o" };
const e4 = { from: "v", to: "o" };

export const NAME_MAP: ShortExplainerSpec = {
  id: "flash-names",
  tag: "이름 붙이기",
  question: "각 역할의 이름은?",
  scenes: [
    {
      label: "점수",
      title: "관심 위치와 비교 대상을 곱해 점수를 만든다",
      subtitle: "query와 key",
      diagram: { nodes: [qk, s], edges: [e1], highlight: ["qk", "s"] },
      takeaway: "**Q · K**의 곱이 **점수 S**가 된다",
      narration: "관심 위치가 query, 비교 대상이 key다. Q · K를 곱해 √d로 나누는 조정까지 끝낸 것이 점수 S다.",
      mentions: ["Q · K", "점수 S"],
    },
    {
      label: "확률",
      title: "점수를 합이 1인 확률로 바꾼다",
      subtitle: "softmax",
      diagram: { nodes: [qk, s, p], edges: [e1, e2], highlight: ["p"] },
      takeaway: "**softmax**가 점수를 **확률 P**로 바꾼다",
      narration: "점수에 지수를 취해 합으로 나눈 것이 확률 P이고 이 변환을 softmax라 부른다.",
      mentions: ["softmax", "확률 P"],
    },
    {
      label: "섞기",
      title: "확률로 값을 섞어 출력을 낸다",
      subtitle: "value",
      diagram: { nodes: [qk, s, p, v, o], edges: [e1, e2, e3, e4], highlight: ["v", "o"] },
      takeaway: "**value V**를 곱해 더하면 **출력 O**다",
      narration: "가중치에 곱할 값이 value V다. 출력 O는 확률 P와 V의 곱이다.",
      mentions: ["value V", "출력 O", "확률 P"],
    },
    {
      label: "저장",
      title: "S와 P를 큰 저장 공간에 남기면 왕복이 생긴다",
      subtitle: "materialization",
      diagram: { nodes: [qk, s, p, v, o, hbm], edges: [e1, e2, e3, e4, { from: "p", to: "hbm", dashed: true }], highlight: ["hbm"] },
      takeaway: "중간 배열을 남기는 것이 **materialization**이다",
      narration: "점수 S와 확률 P를 HBM에 저장해 두고 다음 계산에서 다시 읽는 방식을 materialization이라 부른다.",
      mentions: ["HBM에 저장", "materialization", "점수 S", "확률 P"],
    },
    {
      label: "조각",
      title: "조각씩 처리하며 기준과 두 합을 이어 간다",
      subtitle: "tile과 online softmax",
      diagram: { nodes: [qk, s, p, v, o, hbm, tile], edges: [e1, e2, e3, e4, { from: "p", to: "hbm", dashed: true }], highlight: ["t"] },
      takeaway: "**online softmax**는 기준과 두 합만 남긴다",
      narration: "가까운 작업 공간에 들어오는 만큼 읽는 것이 tile 처리다. online softmax는 기준 m, 지수합 ℓ, 가중합 u를 남기고 마지막에 O=u/ℓ를 계산한다.",
      mentions: ["tile 처리", "online softmax"],
    },
  ],
};

const old = N("old", "옛 부분합", "lane마다", 0, 0);
const scale = N("rs", "row_scale", "e⁻²", 1, 1, "accent");
const piece = N("pc", "조각 2", "e⁻³와 1", 1, 2);
const lane = N("ln", "새 부분합", "lane마다 따로", 0, 2);
const fin = N("fin", "finalize", "합 1.203438", 0, 3);
const num = N("ro", "rescale_O", "분자도 e⁻²배", 1, 3);
const a1 = { from: "rs", to: "old" };
const a2 = { from: "old", to: "ln" };
const a3 = { from: "pc", to: "ln" };
const a4 = { from: "ln", to: "fin" };

export const CODE_PATH: ShortExplainerSpec = {
  id: "flash-code",
  tag: "공식 코드",
  question: "e⁻²는 어디에 곱할까?",
  scenes: [
    {
      label: "배율",
      title: "기준 차이로 만든 row_scale을 옛 합에 곱한다",
      subtitle: "Softmax.online_softmax",
      diagram: { nodes: [old, scale], edges: [a1], pulses: [{ from: "rs", to: "old", kind: "payload" }], highlight: ["rs"] },
      takeaway: "**row_scale** e⁻²가 **옛 부분합**에 곱해진다",
      narration: "row_max_prev와 row_max_cur의 차이에 scale_log2를 곱해 exp2를 호출한 값이 row_scale이다. 네 점수 사례에서는 e⁻²이고 옛 부분합에 곱한다.",
      mentions: ["row_scale", "옛 부분합"],
    },
    {
      label: "더하기",
      title: "줄인 부분합에 둘째 조각을 lane마다 더한다",
      subtitle: "lane별 부분합",
      diagram: { nodes: [old, scale, lane, piece], edges: [a1, a2, a3], highlight: ["ln", "pc"] },
      takeaway: "**새 부분합**은 아직 행 전체 합이 아니다",
      narration: "한 행을 네 lane이 나눠 맡으므로 조각 2를 더한 새 부분합도 lane마다 따로 남는다. row_sum 하나를 행 전체의 ℓ로 읽으면 안 된다.",
      mentions: ["새 부분합", "조각 2"],
    },
    {
      label: "합치기",
      title: "finalize가 네 lane의 값을 합친다",
      subtitle: "width=4 합산",
      diagram: { nodes: [old, scale, lane, piece, fin], edges: [a1, a2, a3, a4], highlight: ["fin"] },
      takeaway: "**finalize**에서야 지수합 1.203438이 나온다",
      narration: "finalize가 width=4로 네 lane의 값을 더해야 행 전체 지수합 1.203438이 된다. 이번 조건의 반환값은 그 역수다.",
      mentions: ["finalize"],
    },
    {
      label: "분자",
      title: "분자는 rescale_O가 같은 배율로 줄인다",
      subtitle: "출력 누적값",
      diagram: { nodes: [old, scale, lane, piece, fin, num], edges: [a1, a2, a3, a4], highlight: ["ro"] },
      takeaway: "**rescale_O**도 같은 e⁻²를 곱해야 한다",
      narration: "rescale_O에 e⁻²를 넘기면 첫 가중합 4.270671이 약 0.577972가 된다. 새 값의 가중합을 더하는 행렬 연산은 이 보조 함수 바깥에서 하므로 softmax.py만으로 전체 커널이 끝났다고 읽지 않는다.",
      mentions: ["rescale_O"],
    },
  ],
};

const cond = N("c", "같은 조건", "shape·dtype", 0, 0);
const impl = N("i", "바꾼 구현", "backend", 1, 1);
const eq = N("eq", "출력 동치", "실수 산술", 0, 2);
const err = N("er", "수치 오차", "따로 검사", 1, 2);
const time = N("t", "실제 시간", "GPU에서 잼", 0, 3, "accent");
const b1 = { from: "c", to: "eq" };
const b2 = { from: "i", to: "er" };
const b3 = { from: "eq", to: "t" };

export const CHECK_LIMITS: ShortExplainerSpec = {
  id: "flash-limits",
  tag: "측정 조건",
  question: "빨라졌다고 말하려면?",
  scenes: [
    {
      label: "조건",
      title: "구현을 바꾸기 전에 비교 조건을 고정한다",
      subtitle: "batch부터 backend까지",
      diagram: { nodes: [cond, impl], highlight: ["c"] },
      takeaway: "**같은 조건**에서만 두 구현을 견준다",
      narration: "batch, head, sequence, head dim, causal mask, dtype, dropout, forward/backward, backend 버전을 같은 조건으로 둔다. warmup·동기화·반복 측정도 같아야 한다.",
      mentions: ["같은 조건", "backend"],
    },
    {
      label: "동치",
      title: "먼저 같은 답인지와 오차를 나눠 본다",
      subtitle: "수학과 부동소수점",
      diagram: { nodes: [cond, impl, eq, err], edges: [b1, b2], highlight: ["eq", "er"] },
      takeaway: "**출력 동치**와 **수치 오차**는 다른 검사다",
      narration: "같은 mask와 정확한 실수 계산이면 모든 점수에 100을 더해도 출력은 그대로다. 그런 출력 동치와 별개로 실제 형식의 수치 오차를 검사한다.",
      mentions: ["출력 동치", "수치 오차"],
    },
    {
      label: "시간",
      title: "시간은 GPU에서 따로 잰다",
      subtitle: "CPU 검산과 다른 일",
      diagram: { nodes: [cond, impl, eq, err, time], edges: [b1, b2, b3], highlight: ["t"] },
      takeaway: "**실제 시간**은 CPU 검산으로 알 수 없다",
      narration: "네 점수의 CPU 계산 검산은 GPU 성능 재현이 아니다. 실제 시간은 지원 shape를 확인하고 실제 counter와 비교해 잰다.",
      mentions: ["실제 시간"],
    },
  ],
};
