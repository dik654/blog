// 장면 1 axes, 장면 2 tensor-parallel, 장면 3 collectives, 장면 4 pipeline-parallel, 장면 5 data-parallel, 장면 6 sequence-context-parallel, 장면 7 decode-impact
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/tensor-and-pipeline-parallel-inference(2권 2부 36장 5.1). 장 층(chapter:split-across-gpus)의 "나누는 축" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(7개, 순서 그대로): 위 주석의 목록과 같다. 장 계약은 .ops-logs/flow_ch36_contract.md의 5.1.
 * 무대 틀: 주인공 "요청 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 같은 길(축 → 보내는 것 → 드는 값)에 축마다 다른 값이 들어간다.
 * 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "나누기"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const node = (id: string, [label, role, tone]: Box, x: number, y: number): ShortNode => ({ id, label, role, x, y, tone: tone ?? "base" });

/** req → axis → comm → cost 순서의 한 길. comm·cost·extra는 있는 장면에만 그린다. */
function diagram(req: string, axis: Box, comm?: Box, cost?: Box, extra?: Box) {
  const nodes: ShortNode[] = [node("req", ["요청 하나", req, "accent"], C[0], R[0]), node("axis", axis, C[1], R[0])];
  if (comm) nodes.push(node("comm", comm, C[1], R[1]));
  if (cost) nodes.push(node("cost", cost, C[0], R[1]));
  if (extra) nodes.push(node("extra", extra, C[0], R[2]));
  const chain = ["req", "axis", ...(comm ? ["comm"] : []), ...(cost ? ["cost"] : []), ...(extra ? ["extra"] : [])];
  const edges = chain.slice(1).map((to, i) => ({ from: chain[i], to }));
  return {
    nodes,
    edges,
    pulses: [{ from: chain[chain.length - 2], to: chain[chain.length - 1], kind: "payload" as const }],
    zoom: ZOOM,
    highlight: [chain[chain.length - 1]],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tensor-pipe",
  tag: "36장 나누는 축",
  question: "모델을 나누면 무엇이 오갈까?",
  scenes: [
    {
      label: "네 축",
      title: "모델을 어느 차원에서 자를지부터 정한다",
      subtitle: "1절 · TP, PP, DP, context",
      diagram: diagram("토큰 2048개", ["나누는 축", "TP·PP·DP·CP", "accent"], ["보낼 것", "축마다 다름", "muted"]),
      takeaway: "**요청 하나**가 지나는 통신은 **나누는 축**이 정한다",
      narration: "70B 모델을 여러 GPU에 올리면 요청 하나가 토큰 2048개를 들고 지나간다. 나누는 축을 TP, PP, DP, context 가운데 무엇으로 고르느냐에 따라 GPU 사이의 보낼 것이 달라진다.",
      mentions: ["요청 하나", "나누는 축", "토큰 2048개", "보낼 것"],
    },
    {
      label: "TP",
      title: "행렬을 열과 행으로 자르면 layer당 두 번 합친다",
      subtitle: "2절 · tensor parallel",
      diagram: diagram("토큰 2048개", ["TP 8", "weight 1/8"], ["all-reduce", "GPU당 59 MB", "store"]),
      takeaway: "**TP 8**의 **all-reduce**는 GPU당 59 MB",
      narration: "TP 8은 GPU마다 weight를 8분의 1만 읽는다. 대신 hidden 8192인 layer에서 토큰 2048개의 부분합을 합치는 all-reduce가 attention 끝과 MLP 끝에 한 번씩 필요하다. 한 번에 GPU당 59 MB가 나간다.",
      mentions: ["TP 8", "all-reduce"],
    },
    {
      label: "비용",
      title: "합치기는 두 연산으로 쪼개지고 시간은 α + n/B",
      subtitle: "3절 · collective의 값",
      diagram: diagram("토큰 2048개", ["TP 8", "weight 1/8"], ["all-reduce", "GPU당 59 MB", "store"], ["두 조각", "reduce·gather"], ["α + n/B", "경계 4.5 MB"]),
      takeaway: "**두 조각**으로 쪼개고 **α + n/B**로 센다",
      narration: "all-reduce는 reduce-scatter와 all-gather 두 조각으로 쪼갤 수 있다. 한 번의 시간은 α + n/B인데 α 5 μs, B 900 GB/s면 경계는 4.5 MB다.",
      mentions: ["all-reduce", "두 조각", "α + n/B"],
    },
    {
      label: "PP",
      title: "layer 구간을 끊으면 경계에서 한 번만 보낸다",
      subtitle: "4절 · pipeline parallel",
      diagram: diagram("토큰 2048개", ["PP 4", "20 layer씩"], ["경계 send", "33.6 MB", "store"], ["bubble", "27% (m=8)", "warn"]),
      takeaway: "**경계 send**는 적지만 **bubble**과 지연이 남는다",
      narration: "PP 4는 stage 경계에서 경계 send 한 번으로 33.6 MB를 넘긴다. 통신은 가장 적지만 microbatch 8개를 흘려도 bubble이 27%이고, decode 한 token은 모든 stage를 직렬로 지난다.",
      mentions: ["PP 4", "경계 send", "bubble"],
    },
    {
      label: "DP",
      title: "모델을 복제하면 forward 중에 보낼 것이 없다",
      subtitle: "5절 · data parallel",
      diagram: diagram("replica 선택", ["DP 2", "모델 복제"], ["통신 없음", "forward 중"], ["메모리", "weight 280 GB", "warn"]),
      takeaway: "**DP 2**는 **통신 없음**, 대신 **메모리**가 두 배",
      narration: "DP 2는 요청 하나를 replica 한쪽에 보낸다. forward 중에는 통신 없음이라 처리량이 거의 replica 수만큼 늘지만, 70B FP16이면 weight 메모리만 280 GB가 된다.",
      mentions: ["DP 2", "통신 없음", "메모리", "요청 하나"],
    },
    {
      label: "context",
      title: "긴 token 열은 block으로 잘라 KV를 돌린다",
      subtitle: "6절 · sequence·context parallel",
      diagram: diagram("긴 prompt", ["context 축", "token block"], ["KV ring", "이웃 GPU로", "store"], ["c ≥ F/B", "전송이 숨음"]),
      takeaway: "**c ≥ F/B**면 **KV ring** 전송이 계산 뒤에 숨는다",
      narration: "긴 prompt의 요청 하나는 context 축에서 token block으로 나뉘고, key·value block이 KV ring을 돈다. block 계산이 전송보다 오래 걸리는 c ≥ F/B면 전송이 숨는다.",
      mentions: ["요청 하나", "context 축", "KV ring", "c ≥ F/B"],
    },
    {
      label: "decode",
      title: "token 하나씩 낼 때는 layer마다 붙는 α가 남는다",
      subtitle: "7절 · TPOT",
      diagram: diagram("token 하나", ["TP 8", "weight 1/8"], ["α 고정 비용", "0.8 ms", "warn"], ["TPOT", "6 ms대"]),
      takeaway: "**TPOT**에는 **α 고정 비용**이 그대로 남는다",
      narration: "decode의 요청 하나는 token 하나를 낼 때마다 80 layer를 지난다. TP 8이면 weight 읽기는 5.2 ms지만 α 고정 비용 0.8 ms가 붙어 TPOT은 6 ms대가 된다.",
      mentions: ["요청 하나", "TP 8", "α 고정 비용", "TPOT"],
    },
  ],
};
