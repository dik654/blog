import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 5개: axes, collectives, pipeline-parallel, data-parallel, sequence-context-parallel.
 * tensor-parallel은 TensorAndPipelineParallelInferenceViz, decode-impact는 DecodeTpotSplitViz가 절 전체의 주장을 보여 h2 바로 아래로 올렸다.
 * 값은 모두 본문에 있는 것이다.
 */
type Item = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
/** [보일 상자 수, 버튼, 제목, 부제, 결론, 설명, 설명이 부르는 상자 이름] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, mentions: readonly string[]];
type Link = readonly [from: string, to: string];

function scenes(items: readonly Item[], links: readonly Link[], beats: readonly Beat[]): ShortScene[] {
  let before = 0;
  return beats.map(([use, label, title, subtitle, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = items.slice(0, use).map(([id, l, role, col, row, tone], i) => ({
      id,
      label: l,
      role,
      x: C[col],
      y: R[row],
      tone: tone ?? (i >= before ? "accent" : "base"),
    }));
    const shown = new Set(nodes.map((n) => n.id));
    const edges = links.filter(([a, b]) => shown.has(a) && shown.has(b)).map(([from, to]) => ({ from, to }));
    const fresh = nodes.slice(before).map((n) => n.id);
    const pulse = edges.filter((e) => fresh.includes(e.to)).at(-1);
    before = use;
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: pulse ? [{ ...pulse, kind: "payload" as const }] : [], highlight: fresh },
      takeaway,
      narration,
      mentions,
    };
  });
}

export const AXES_HEAD_SHORT: ShortExplainerSpec = {
  id: "tpp-head-axes",
  tag: "네 가지 축",
  question: "어디를 자르면 무엇을 보낼까?",
  scenes: scenes(
    [
      ["tp", "TP", "행렬 안쪽", 0, 0],
      ["tps", "부분합 합치기", "layer당 2번", 1, 0],
      ["pp", "PP", "layer 구간", 0, 1],
      ["pps", "activation", "경계에서 1번", 1, 1],
      ["dp", "DP", "모델 복제", 0, 2],
      ["dps", "통신 없음", "forward 중", 1, 2],
      ["cp", "context", "token 열", 0, 3],
      ["cps", "KV ring", "이웃 GPU로", 1, 3],
    ],
    [["tp", "tps"], ["pp", "pps"], ["dp", "dps"], ["cp", "cps"]],
    [
      [4, "TP·PP", "자르는 곳이 다르면 보내는 것도 다르다", "tensor parallel · pipeline parallel", "**TP**는 부분합, **PP**는 activation을 보낸다", "TP는 weight 행렬의 안쪽 차원을 잘라 layer마다 두 번 부분합 합치기를 한다. PP는 layer를 구간으로 끊어 경계를 넘는 activation을 한 번 보낸다.", ["TP", "부분합 합치기", "PP", "activation"]],
      [6, "DP", "모델을 통째로 복제하면 보낼 것이 없다", "셋째 축 · data parallel", "**DP**는 forward 중에 **통신 없음**이다", "DP는 모델 전체를 복제해 요청을 나눠 받는다. 그래서 forward 중에는 통신 없음이 그대로 유지된다.", ["DP", "통신 없음"]],
      [8, "context", "token 열을 나누면 KV를 ring으로 돌린다", "넷째 축 · context parallel", "**context** 축은 **KV ring**으로 조각을 돌린다", "context parallel은 token 열을 block으로 나누고 attention 안에서 KV ring을 따라 이웃 GPU로 key·value를 돌린다.", ["context", "KV ring"]],
    ],
  ),
};

export const COLLECTIVES_HEAD_SHORT: ShortExplainerSpec = {
  id: "tpp-head-coll",
  tag: "세 통신 연산",
  question: "합을 합치는 비용은 얼마일까?",
  scenes: scenes(
    [
      ["rank", "rank 넷", "각자 부분합", 0, 0],
      ["ar", "All-reduce", "합을 모두에게", 1, 1],
      ["rs", "조각만 받기", "rank별 합", 0, 2],
      ["ag", "All-gather", "조각을 모음", 1, 2],
      ["ln", "LayerNorm", "틈에 끼움", 0, 3],
      ["cost", "α + n/B", "경계 4.5 MB", 1, 3],
    ],
    [["rank", "ar"], ["rs", "ag"], ["rs", "ln"]],
    [
      [2, "합치기", "네 rank의 부분합을 모두가 받는다", "all-reduce", "**All-reduce**는 모두에게 같은 합을 준다", "rank 넷이 각자 부분합을 들고 있다. All-reduce는 원소별로 더한 합을 모든 rank에 똑같이 놓는다.", ["rank 넷", "All-reduce"]],
      [4, "둘로", "같은 일을 두 연산으로 쪼갠다", "reduce-scatter + all-gather", "**조각만 받기** 뒤 **All-gather**는 All-reduce와 같다", "조각만 받기(reduce-scatter)는 합을 조각내 자기 몫만 주고, All-gather는 그 조각을 모아 전체를 돌려준다. 이어 실행하면 All-reduce와 같다.", ["조각만 받기", "All-gather"]],
      [5, "틈", "두 연산 사이에 계산을 끼울 수 있다", "sequence parallel의 근거", "쪼갠 틈에 **LayerNorm**을 끼운다", "둘로 쪼갠 사이에는 틈이 생긴다. 여기서 rank마다 자기 조각에만 LayerNorm을 적용하면 통신을 늘리지 않는다.", ["LayerNorm"]],
      [6, "비용", "시간은 고정 latency와 전송 시간의 합", "α 5 μs, B 900 GB/s 예", "**α + n/B**의 경계는 4.5 MB", "collective 한 번의 시간은 α + n/B로 센다. α 5 μs, B 900 GB/s면 두 항이 같아지는 크기는 4.5 MB다.", ["α + n/B"]],
    ],
  ),
};

export const PIPELINE_HEAD_SHORT: ShortExplainerSpec = {
  id: "tpp-head-pp",
  tag: "pipeline",
  question: "적은 통신의 대가는 무엇일까?",
  scenes: scenes(
    [
      ["s0", "stage 0", "20 layer", 0, 0],
      ["s1", "stage 1", "20 layer", 1, 1],
      ["send", "경계 send", "33.6 MB", 0, 2],
      ["bubble", "bubble", "27% (m=8)", 1, 2, "warn"],
      ["dec", "decode", "PP 8, 42 ms", 0, 3, "warn"],
      ["tp", "TP 8", "6 ms 남짓", 1, 3],
    ],
    [["s0", "s1"], ["s1", "send"]],
    [
      [2, "구간", "layer를 구간으로 잘라 GPU에 나눠 준다", "80 layer를 PP 4로", "**stage 0**과 **stage 1**은 순서대로 일한다", "80 layer를 PP 4로 나누면 stage마다 20 layer다. stage 1은 stage 0이 끝나야 시작한다. 그림은 앞의 두 stage만 그렸다.", ["stage 0", "stage 1"]],
      [3, "전송", "경계에서 activation을 한 번만 넘긴다", "token 2048개, FP16", "**경계 send** 한 번에 33.6 MB", "stage 경계에서 다음 GPU로 경계 send를 한 번 한다. token 2048개, hidden 8192, FP16이면 33.6 MB다.", ["경계 send"]],
      [4, "빈 시간", "채우고 비우는 동안 GPU가 논다", "microbatch 8개", "**bubble**은 27%", "batch를 microbatch 8개로 잘라도 pipeline이 차고 비는 시간은 남는다. PP 4에서 이 bubble은 3/11, 곧 27%다.", ["bubble"]],
      [6, "decode", "한 token은 stage를 차례로 다 지난다", "70B FP16, 8 GPU", "**decode**에서는 PP 8이 **TP 8**보다 느리다", "decode에서 PP 8은 5.2 ms stage 여덟 개를 직렬로 지나 약 42 ms가 걸린다. 같은 GPU를 TP 8로 쓰면 6 ms 남짓이다.", ["decode", "TP 8"]],
    ],
  ),
};

export const DATA_HEAD_SHORT: ShortExplainerSpec = {
  id: "tpp-head-dp",
  tag: "data parallel",
  question: "복제하면 얼마나 빨라질까?",
  scenes: scenes(
    [
      ["req", "요청들", "들어오는 요청", 0, 0],
      ["router", "router", "나눠 보냄", 1, 0],
      ["a", "replica 1", "weight 전체", 0, 1],
      ["b", "replica 2", "weight 전체", 1, 1],
      ["mem", "메모리", "weight 280 GB", 0, 2],
      ["tput", "처리량", "약 2 배", 1, 2],
      ["cache", "cache 빗나감", "다른 replica", 0, 3, "warn"],
      ["moe", "MoE", "통신이 다시", 1, 3, "warn"],
    ],
    [["req", "router"]],
    [
      [4, "나눔", "router가 요청을 replica에 나눠 보낸다", "weight는 바뀌지 않는다", "**router**가 **replica 1**과 **replica 2**에 나눈다", "DP는 요청들을 router가 replica 1과 replica 2에 나눠 준다. replica마다 weight 전체를 따로 가지고, forward 중에는 주고받을 것이 없다.", ["요청들", "router", "replica 1", "replica 2"]],
      [6, "값", "처리량은 늘지만 weight도 두 벌", "70B FP16, DP 2", "**처리량**은 약 2 배, **메모리**도 두 배", "70B FP16을 DP 2로 두면 메모리에는 weight만 280 GB가 올라간다. 그 대신 처리량은 약 2 배가 된다.", ["처리량", "메모리"]],
      [8, "예외", "선형에서 벗어나는 자리", "routing과 MoE", "**cache 빗나감**은 routing 문제, **MoE**는 통신 부활", "같은 prompt가 다른 replica로 가면 cache 빗나감이 생긴다. MoE는 expert 층에서 all-to-all을 보내 통신이 다시 생긴다.", ["cache 빗나감", "MoE"]],
    ],
  ),
};

export const CONTEXT_HEAD_SHORT: ShortExplainerSpec = {
  id: "tpp-head-cp",
  tag: "token 축",
  question: "token 축은 어디를 자를까?",
  scenes: scenes(
    [
      ["dup", "중복 계산", "모든 TP rank", 0, 0, "warn"],
      ["part", "token 1/p", "rank마다", 1, 0],
      ["rs", "조각 합 받기", "reduce·scatter", 0, 1],
      ["ag", "all-gather", "다시 모음", 1, 1],
      ["q", "query block", "제자리", 0, 2],
      ["kv", "KV block", "ring 회전", 1, 2],
      ["cond", "c ≥ F/B", "전송이 숨음", 0, 3],
    ],
    [["dup", "part"], ["rs", "ag"], ["q", "kv"]],
    [
      [4, "재배치", "LayerNorm은 token 조각만 들고 계산한다", "sequence parallel", "**중복 계산**을 **token 1/p**로 줄인다", "LayerNorm, dropout, residual add는 모든 TP rank가 중복 계산한다. 조각 합 받기와 all-gather로 바꿔 끼우면 rank마다 token 1/p만 들고, 통신 byte는 늘지 않는다.", ["중복 계산", "token 1/p", "조각 합 받기", "all-gather"]],
      [6, "ring", "attention은 KV block을 돌려 나눈다", "Ring Attention", "**query block**은 두고 **KV block**만 돈다", "attention 자체도 token 축으로 자른다. query block은 제자리에 두고 KV block을 ring을 따라 이웃 GPU로 보낸다.", ["query block", "KV block"]],
      [7, "조건", "계산이 전송보다 길어야 숨는다", "긴 prompt의 prefill", "**c ≥ F/B**여야 전송이 계산 뒤에 숨는다", "block 크기 c가 c ≥ F/B를 만족해야 전송이 숨는다. NVLink 300 GB/s 예시에서는 약 1000 token이면 된다.", ["c ≥ F/B"]],
    ],
  ),
};
