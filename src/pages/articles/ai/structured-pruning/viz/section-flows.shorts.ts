import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리의 작은 흐름 그림. 숫자는 그 절 본문에 있는 값만 쓴다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[1] },
  { x: C[1], y: R[1] },
  { x: C[1], y: R[2] },
  { x: C[0], y: R[2] },
  { x: C[0], y: R[3] },
  { x: C[1], y: R[3] },
] as const;

/** 첫 상자에서 시작해 장면마다 상자 하나를 잇는다. */
function chain(start: Box, boxes: readonly Box[], count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: start[0], role: start[1], x: C[0], y: R[0], tone: "base" }];
  boxes.slice(0, count).forEach(([label, role], i) => nodes.push({ id: `s${i + 1}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = boxes.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  return { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [`s${count}`] };
}

const LEVER_FLOW_BOXES: readonly Box[] = [["quantization", "bit를 줄임"], ["distillation", "새로 가르침"], ["pruning", "지움"], ["구조 단위", "이 글"]];
export const LEVER_FLOW: ShortExplainerSpec = {
  id: "pr-lever",
  tag: "세 갈래",
  question: "어떻게 줄이나?",
  scenes: [
    {
      label: "정밀도",
      title: "수를 낮은 bit로 적는다",
      subtitle: "개수와 shape는 그대로",
      diagram: chain(["model", "작게 만들기"], LEVER_FLOW_BOXES, 1),
      takeaway: "**quantization**은 parameter 개수를 바꾸지 않는다",
      narration: "model을 작게 만드는 첫 길 quantization은 weight와 activation의 수를 낮은 bit로 적는다.",
      mentions: ["quantization", "model"],
    },
    {
      label: "증류",
      title: "작은 모델이 teacher를 배운다",
      subtitle: "별도 model을 학습",
      diagram: chain(["model", "작게 만들기"], LEVER_FLOW_BOXES, 2),
      takeaway: "**distillation**은 기존 weight를 지우지 않는다",
      narration: "distillation은 더 작은 student가 teacher의 출력을 다시 학습하는 길이다.",
      mentions: ["distillation"],
    },
    {
      label: "지우기",
      title: "기존 parameter를 없앤다",
      subtitle: "개별 또는 연결 단위",
      diagram: chain(["model", "작게 만들기"], LEVER_FLOW_BOXES, 3),
      takeaway: "**pruning**은 parameter와 연결 자체를 지운다",
      narration: "pruning은 기존 parameter를 지운다. 개별 weight를 고르면 unstructured다.",
      mentions: ["pruning"],
    },
    {
      label: "이 글",
      title: "연결된 차원을 통째로 지운다",
      subtitle: "channel·head·layer·expert",
      diagram: chain(["model", "작게 만들기"], LEVER_FLOW_BOXES, 4),
      takeaway: "**구조 단위**로 지우는 쪽이 이 글이다",
      narration: "channel이나 head처럼 구조 단위를 통째로 지우면 structured pruning이다.",
      mentions: ["구조 단위"],
    },
  ],
};

const NM_FLOW_BOXES: readonly Box[] = [["1100 | 1010", "2개·2개"], ["적격", "2:4 만족"], ["1110 | 1000", "3개·1개"], ["부적격", "density .5"]];
export const NM_FLOW: ShortExplainerSpec = {
  id: "pr-nm",
  tag: "2:4 판정",
  question: "절반이면 2:4일까?",
  scenes: [
    {
      label: "묶음",
      title: "네 자리마다 따로 센다",
      subtitle: "reduction axis",
      diagram: chain(["mask 여덟 자리", "네 자리씩"], NM_FLOW_BOXES, 1),
      takeaway: "**1100 | 1010**은 묶음마다 2개를 남긴다",
      narration: "mask 여덟 자리를 네 자리씩 끊어 1100 | 1010의 1을 묶음마다 센다.",
      mentions: ["1100 | 1010", "mask"],
    },
    {
      label: "통과",
      title: "모든 묶음이 2개면 적격이다",
      subtitle: "2:4",
      diagram: chain(["mask 여덟 자리", "네 자리씩"], NM_FLOW_BOXES, 2),
      takeaway: "두 묶음이 모두 2개라 **적격**이다",
      narration: "두 묶음이 각각 두 개를 남기므로 2:4에 적격이다.",
      mentions: ["적격"],
    },
    {
      label: "반례",
      title: "합은 같아도 나뉨이 다르다",
      subtitle: "전체 4개",
      diagram: chain(["mask 여덟 자리", "네 자리씩"], NM_FLOW_BOXES, 3),
      takeaway: "**1110 | 1000**은 3개와 1개다",
      narration: "1110 | 1000은 남긴 수가 모두 4개지만 첫 묶음이 3개, 둘째가 1개다.",
      mentions: ["1110 | 1000"],
    },
    {
      label: "탈락",
      title: "전체 비율로는 판정할 수 없다",
      subtitle: "모든 group의 AND",
      diagram: chain(["mask 여덟 자리", "네 자리씩"], NM_FLOW_BOXES, 4),
      takeaway: "전체 절반이어도 **부적격**이다",
      narration: "한 묶음이라도 2개가 아니면 전체 density가 .5여도 부적격이다.",
      mentions: ["부적격"],
    },
  ],
};

const GRAIN_FLOW_BOXES: readonly Box[] = [["head", "BERT 40%"], ["layer", "13B에서 10개"], ["expert", "8개 중 2개"], ["쓰임 재기", "token 비율"]];
export const GRAIN_FLOW: ShortExplainerSpec = {
  id: "pr-grain",
  tag: "지우는 크기",
  question: "무엇을 통째로?",
  scenes: [
    {
      label: "head",
      title: "attention head 하나 몫을 지운다",
      subtitle: "논문이 보고한 조건",
      diagram: chain(["transformer", "덩어리 지우기"], GRAIN_FLOW_BOXES, 1),
      takeaway: "**head**는 BERT에서 40%까지 지워도 저하가 크지 않았다",
      narration: "transformer에서 head를 지운 실험은 WMT en-de 20%, BERT 40%까지 성능 저하가 크지 않았다고 보고한다.",
      mentions: ["head", "transformer"],
    },
    {
      label: "layer",
      title: "residual block을 통째로 건너뛴다",
      subtitle: "LLaMA2-13B",
      diagram: chain(["transformer", "덩어리 지우기"], GRAIN_FLOW_BOXES, 2),
      takeaway: "**layer** 25%를 지워 MMLU 55.0이 52.2가 됐다",
      narration: "LLaMA2-13B에서 layer 10개, 전체의 25%를 지우자 MMLU는 55.0에서 52.2가 됐다.",
      mentions: ["layer"],
    },
    {
      label: "expert",
      title: "MoE의 FFN 하나를 지운다",
      subtitle: "Mixtral 8x7B",
      diagram: chain(["transformer", "덩어리 지우기"], GRAIN_FLOW_BOXES, 3),
      takeaway: "**expert** 2개를 지우면 2.9점이 떨어졌다",
      narration: "Mixtral 8x7B에서 expert 8개 중 2개를 지우면 평균 점수가 2.9점, 4개면 7.1점 떨어졌다.",
      mentions: ["expert"],
    },
    {
      label: "중요도",
      title: "지우기 전에 얼마나 쓰이는지 잰다",
      subtitle: "router가 고른 비율",
      diagram: chain(["transformer", "덩어리 지우기"], GRAIN_FLOW_BOXES, 4),
      takeaway: "**쓰임 재기**가 후보 순서를 정한다",
      narration: "expert는 서로 대칭이 아니라서 router가 보낸 token 비율 같은 쓰임 재기를 먼저 한다.",
      mentions: ["쓰임 재기", "expert"],
    },
  ],
};

const KERNEL_FLOW_BOXES: readonly Box[] = [["불규칙 0", "dense GEMM"], ["작은 shape", "계산이 줆"], ["2:4 pattern", "전용 core 2배"]];
export const KERNEL_FLOW: ShortExplainerSpec = {
  id: "pr-kernel",
  tag: "실행 조건",
  question: "0을 건너뛰나?",
  scenes: [
    {
      label: "불규칙",
      title: "위치가 제각각이면 건너뛰지 않는다",
      subtitle: "unstructured",
      diagram: chain(["지운 weight", "0이 많음"], KERNEL_FLOW_BOXES, 1),
      takeaway: "**불규칙 0**은 dense GEMM이 그대로 곱한다",
      narration: "지운 weight가 90%여도 불규칙 0이면 표준 dense GEMM kernel은 원래 크기대로 곱한다.",
      mentions: ["불규칙 0", "지운 weight"],
    },
    {
      label: "shape",
      title: "행렬 자체가 작아진다",
      subtitle: "structured",
      diagram: chain(["지운 weight", "0이 많음"], KERNEL_FLOW_BOXES, 2),
      takeaway: "**작은 shape**는 곱과 합을 줄인다",
      narration: "channel을 지워 만든 작은 shape는 계산할 곱과 합이 준다. latency가 같은 비율로 줄지는 않는다.",
      mentions: ["작은 shape"],
    },
    {
      label: "pattern",
      title: "지원하는 kernel이 골라야 빠르다",
      subtitle: "Ampere Sparse Tensor Core",
      diagram: chain(["지운 weight", "0이 많음"], KERNEL_FLOW_BOXES, 3),
      takeaway: "**2:4 pattern**은 지원 GPU에서 2배를 낸다",
      narration: "Ampere Sparse Tensor Core는 2:4 pattern을 인식해 2배 math throughput을 낸다.",
      mentions: ["2:4 pattern"],
    },
  ],
};
