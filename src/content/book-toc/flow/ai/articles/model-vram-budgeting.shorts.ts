// 장면 1 overview, 장면 2 weight-residency, 장면 3 quantization-vram-tradeoff, 장면 4 runtime-state, 장면 5 vram-budgeting-components,
// 장면 6 multi-gpu-vram-strategies, 장면 7 moe-serving-boundary, 장면 8 moe-vram-serving-tradeoff, 장면 9 admission-logs
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/model-vram-budgeting(2권 1부 1장 1.4). 장 층(chapter:run-measure-size)의 "VRAM 계산" 칸(C0·R2)을 확대한 그림이다.
 * 무대 틀: 요청 하나(분홍 점)는 C0·R0, GPU는 C1·R0, "VRAM 계산"(지금까지의 바닥값)은 C0·R2에 있고, 그 절이 다루는 두 가지를 아래에 놓는다.
 * 숫자는 모두 글의 값이다. MoE 장면의 80B·Kimi 값은 Qwen 27B와 다른 모델의 사례다.
 */
const ZOOM = { path: ["2권 추론", "띄우고 재기", "VRAM 계산"], origin: { x: 66, y: 173 } } as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** a는 C1·R2(바닥값 옆), b는 C0·R3(바닥값 아래)에 둔다. */
function at(request: string, floor: string, card: readonly [label: string, role: string], boxes: readonly Box[] = []) {
  const nodes: ShortNode[] = [
    { id: "req", label: "요청 하나", role: request, x: C[0], y: R[0], tone: "accent" },
    { id: "card", label: card[0], role: card[1], x: C[1], y: R[0], tone: "store" },
    { id: "vram", label: "VRAM 계산", role: floor, x: C[0], y: R[2], tone: "accent" },
    ...boxes.map(([id, label, role, tone], i): ShortNode => ({ id, label, role, x: i === 0 ? C[1] : C[0], y: i === 0 ? R[2] : R[3], tone: tone ?? "base" })),
  ];
  const edges = [
    { from: "req", to: "vram" },
    ...boxes.map((box) => ({ from: box[0], to: "vram" })),
    { from: "vram", to: "card", dashed: true },
  ];
  return {
    nodes,
    edges,
    pulses: [{ ...edges[boxes.length ? boxes.length : 0], kind: "payload" as const }],
    zoom: ZOOM,
    highlight: boxes.length ? boxes.map((box) => box[0]) : ["vram", "card"],
  };
}

const CARD = ["48GiB 카드", "GPU 한 장"] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-vram",
  tag: "1.4 VRAM",
  question: "48GiB에 들어갈까?",
  scenes: [
    {
      label: "첫 계산",
      title: "원소가 27B라면 BF16 가중치만 약 54GB다",
      subtitle: "1절 · 적재 판정의 출발",
      diagram: at("길이가 는다", "바닥 54GB", CARD),
      takeaway: "**바닥 54GB**는 **48GiB 카드**를 벌써 넘는다",
      narration: "27B 모델을 모두 BF16으로 저장하면 가중치만 약 54GB다. 실제 원소 수 27.781B로 세면 55.56GB, 곧 51.75 GiB다. 요청이 길어지며 남기는 기록과 실행 공간을 아직 넣지 않았는데도 바닥값 54GB만으로 48GiB 카드를 넘는다.",
      mentions: ["바닥 54GB", "48GiB 카드"],
    },
    {
      label: "dtype",
      title: "같은 원소도 저장 형식에 따라 필요한 메모리가 달라진다",
      subtitle: "2절 · 실제 원소 27.781B를 BF16으로 저장하면 55.56GB, 약 51.75GiB다",
      diagram: at("아직 없음", "28.75 GiB", CARD, [["bf", "BF16 원본", "51.75 GiB", "warn"], ["mix", "혼합 FP8", "28.75 GiB", "accent"]]),
      takeaway: "**혼합 FP8**은 28.75 GiB라 카드에 들어간다",
      narration: "원소 27.781B를 모두 2 byte로 저장한 BF16 원본은 51.75 GiB다. 대부분을 1 byte로 바꾼 혼합 FP8은 28.75 GiB라 요청 하나를 받기 전 카드에 올라간다.",
      mentions: ["BF16 원본", "혼합 FP8", "요청 하나"],
    },
    {
      label: "양자화",
      title: "block마다 붙는 scale까지 평균 bit로 센다",
      subtitle: "3절 · Q8과 NVFP4",
      diagram: at("아직 없음", "두 형식 비교", CARD, [["q8", "Q8 8.5bit", "27.49 GiB"], ["nv", "NVFP4", "14.55 GiB", "accent"]]),
      takeaway: "**NVFP4**는 평균 4.5bit라 14.55 GiB다",
      narration: "Q8 8.5bit를 27.781B에 적용하면 27.49 GiB, 4.5bit인 NVFP4는 14.55 GiB다. 다만 hardware 지원 범위가 서로 다르고, 아직 요청 하나도 받기 전 값이다.",
      mentions: ["Q8 8.5bit", "NVFP4", "요청 하나"],
    },
    {
      label: "요청 상태",
      title: "요청이 들어오면 KV와 고정 state가 얹힌다",
      subtitle: "4절 · 혼합 FP8 가중치 28.75 GiB 기준",
      diagram: at("262K까지", "44.89 GiB", ["48GiB 카드", "혼합 FP8"], [["kv", "KV 262K", "16 GiB", "accent"], ["st", "고정 state", "144 MiB"]]),
      takeaway: "262K에서 바닥은 **44.89 GiB**까지 오른다",
      narration: "혼합 FP8 가중치 28.75 GiB를 올린 뒤 요청 하나를 받는다. KV 262K에 16 GiB, 고정 state에 144 MiB를 써서 작업 공간을 빼고도 44.89 GiB가 필요하다.",
      mentions: ["KV 262K", "고정 state", "요청 하나"],
    },
    {
      label: "세 결정",
      title: "길이와 동시 수를 그대로 넣으면 KV가 넘친다",
      subtitle: "5절 · 바닥을 채우는 결정",
      diagram: at("262K까지", "4건의 KV 비교", CARD, [["full", "KV 4개", "64 GiB", "warn"], ["fp8", "FP8 KV", "16→8 GiB", "accent"]]),
      takeaway: "**KV 4개** 64 GiB는 카드를 넘고 **FP8 KV**는 절반이다",
      narration: "262K 요청 하나에 KV 16 GiB가 필요하므로 KV 4개만 64 GiB다. FP8 KV를 쓰면 하나당 8 GiB가 된다.",
      mentions: ["KV 4개", "FP8 KV", "요청 하나"],
    },
    {
      label: "나누기",
      title: "한 장에 안 들어가면 나누거나 내린다",
      subtitle: "6절 · 2-way와 offload",
      diagram: at("BF16 그대로", "51.75 GiB", CARD, [["tp", "TP 2", "장당 25.9", "accent"], ["off", "host로", "7.75 GiB"]]),
      takeaway: "**TP 2**는 장당 25.9, **host로** 내리면 7.75 GiB다",
      narration: "BF16 51.75 GiB를 두 장에 나누는 TP 2는 장당 25.9 GiB다. 44 GiB만 쓰는 한 장이라면 7.75 GiB를 host로 내린다. 요청 하나를 처리할 때 통신이나 PCIe 전송이 붙는다.",
      mentions: ["TP 2", "host로", "요청 하나"],
    },
    {
      label: "MoE",
      title: "MoE는 올려 둘 몫과 계산할 몫이 다르다",
      subtitle: "7절 · total과 active",
      diagram: at("token 하나", "몫 두 가지", ["48GiB 카드", "올려 둘 곳"], [["tot", "전체 80B", "올려 둔다", "store"], ["act", "활성 3B", "token 계산", "accent"]]),
      takeaway: "**전체 80B**는 올려 두고 **활성 3B**만 계산한다",
      narration: "다른 모델 예로 80B total·3B active MoE를 보자. 전체 80B는 어디에 올릴지를 정하고, 요청 하나의 token 하나는 활성 3B 경로만 지난다. KV는 별개다.",
      mentions: ["전체 80B", "활성 3B", "요청 하나"],
    },
    {
      label: "batch",
      title: "서로 다른 expert를 고르면 읽는 양이 늘어난다",
      subtitle: "8절 · Kimi K2.5의 계산",
      diagram: at("64개로 늘면", "읽는 양", ["GPU 8장", "TP 8"], [["one", "batch 1", "8 / 384"], ["big", "batch 64", "284 / 384", "warn"]]),
      takeaway: "이 가정에서 **batch 64**면 expert의 약 74%를 읽을 것으로 예상한다",
      narration: "Kimi K2.5의 한 층에서 요청 하나당 384개 중 8개를 고른다. 각 요청이 균등하고 독립적으로 고른다고 가정하면 batch 1에서 8개, batch 64에서 평균 약 284개를 읽는다.",
      mentions: ["batch 1", "batch 64", "요청 하나"],
    },
    {
      label: "기록",
      title: "남는 여유와 peak 기록으로 적재를 판정한다",
      subtitle: "9절 · 다음 글로",
      diagram: at("받을지 판정", "44.89 GiB", ["48GiB 카드", "혼합 FP8"], [["left", "남은 칸", "3.11 GiB", "accent"], ["peak", "peak 기록", "warmup 뒤"]]),
      takeaway: "**남은 칸** 3.11 GiB에 작업 공간도 들어가야 한다",
      narration: "다시 혼합 FP8 예에서 48 GiB 중 44.89 GiB를 쓰면 남은 칸은 3.11 GiB다. 작업 공간까지 들어가는지는 예열 후의 최대 사용량인 peak 기록으로 확인한다. 다음 글에서는 요청 하나에 필요한 공간을 기준으로 동시 요청 수를 따진다.",
      mentions: ["남은 칸", "peak 기록", "요청 하나"],
    },
  ],
};
