import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 #backend 절 머리 그림. kernel 이름은 본문이 든 FlashAttention·FlashInfer·Triton만 쓴다.
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const MODEL = N("model", "모델 코드", "attention 호출", 0, 0);
const LAYER = (tone: ShortNode["tone"] = "base") => N("layer", "호환 층", "커널을 고름", 0, 1, tone);
const LIST = (tone: ShortNode["tone"] = "base") => N("list", "후보 커널", "dtype·head", 1, 1, tone);
const PICK = (tone: ShortNode["tone"] = "base") => N("pick", "고른 커널", "우선순위대로", 1, 2, tone);
const SLOW = N("slow", "느린 대체", "로그로 확인", 0, 2, "warn");
const OTHER = N("other", "다른 백엔드", "다시 측정", 1, 0, "accent");
const E1 = { from: "model", to: "layer" };
const E2 = { from: "layer", to: "list" };
const E3 = { from: "list", to: "pick" };

export const BACKEND_LAYER_SHORT: ShortExplainerSpec = {
  id: "runtime-backend",
  tag: "backend 층",
  question: "커널은 누가 고를까?",
  scenes: [
    {
      label: "호출", title: "모델 코드는 attention을 한 번 부를 뿐이다",
      subtitle: "하드웨어 차이는 그 뒤에 둔다",
      diagram: { nodes: [MODEL, LAYER("accent")], edges: [E1], pulses: [{ from: "model", to: "layer", kind: "request" }], highlight: ["layer"] },
      takeaway: "**모델 코드**와 커널 사이에 **호환 층**이 있다",
      narration: "모델 코드는 attention 호출 하나만 알면 된다. 어느 커널을 쓸지는 그 뒤의 호환 층이 정한다.",
      mentions: ["모델 코드", "호환 층"],
    },
    {
      label: "후보", title: "GPU와 dtype, head 크기에 맞는 후보를 추린다",
      subtitle: "FlashAttention·FlashInfer·Triton",
      diagram: { nodes: [MODEL, LAYER(), LIST("accent"), PICK("accent")], edges: [E1, E2, E3], pulses: [{ from: "layer", to: "list", kind: "request" }], highlight: ["list", "pick"] },
      takeaway: "**후보 커널** 가운데 **고른 커널**이 실행된다",
      narration: "기동할 때 이 GPU와 dtype, head 크기에서 쓸 수 있는 후보 커널 목록을 만들고 우선순위대로 고른 커널을 실행한다. 어느 쪽이 빠른지는 GPU 세대와 shape에 따라 갈린다.",
      mentions: ["후보 커널", "고른 커널"],
    },
    {
      label: "대체", title: "대체 경로는 조용히 느려질 수 있다",
      subtitle: "기동 로그의 backend 이름",
      diagram: { nodes: [MODEL, LAYER(), LIST(), PICK(), SLOW], edges: [E1, E2, E3, { from: "pick", to: "slow", dashed: true }], highlight: ["slow"] },
      takeaway: "**느린 대체**로 떨어졌는지 기동 로그에서 확인한다",
      narration: "맞는 커널이 없으면 느린 대체 경로로 조용히 넘어갈 수 있다. 그래서 기동 로그에서 선택된 backend 이름을 먼저 본다.",
      mentions: ["느린 대체", "커널"],
    },
    {
      label: "이전", title: "백엔드를 바꾸면 메모리 계획을 다시 잰다",
      subtitle: "KV pool 위치와 cache 모드가 다르다",
      diagram: { nodes: [MODEL, LAYER(), LIST(), PICK(), SLOW, OTHER], edges: [E1, E2, E3, { from: "pick", to: "slow", dashed: true }, { from: "list", to: "other" }], pulses: [{ from: "list", to: "other", kind: "request" }], highlight: ["other"] },
      takeaway: "**다른 백엔드**의 KV 풀과 warmup 시간은 옮겨 적지 않는다",
      narration: "CPU backend는 KV pool을 host memory에 잡고, GPU backend도 지원하는 cache 모드가 다를 수 있다. 다른 백엔드로 옮기면 KV 풀 크기와 warmup 시간을 다시 잰다.",
      mentions: ["다른 백엔드"],
    },
  ],
};
