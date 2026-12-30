// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 kv-unit, 장면 5 reservation, 장면 6 names, 장면 7 reuse, 장면 8 overlap, 장면 9 kernels, 장면 10 choice, 장면 11 review
import type { ShortExplainerSpec, ShortMark, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/inference-engine-design-axes(49.1). 장 층(chapter:engines-and-models)의 "엔진 비교" 칸(C1·R0)을 확대한 그림이다.
 * 무대 틀: 주인공 "요청 하나"(분홍 원)는 C0·R0에 있고, 절을 지나며 요청이 만나는 것(KV 공간, 부품, 저장 단위, 예약, 재사용, 겹침, kernel)이 오른쪽과 아래에 놓인다.
 * 숫자는 모두 글의 값(4,096칸·200/1,000/300 등은 설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "다른 엔진", "엔진 비교"], origin: { x: 222, y: 25 } } as const;

const SLOTS = [
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const mark = (y: number, text: string): ShortMark => ({ x: 144, y, text, tone: "accent", anchor: "middle" });

function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  marks: readonly ShortMark[] = [],
  layout: "steps" | "comparison" = "steps",
): ShortScene {
  const nodes: ShortNode[] = [{ id: "req", label: "요청 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([l, role, tone], i) => nodes.push({ id: `n${i}`, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: tone ?? "base" }));
  const edges = boxes.map((_, i) => ({ from: layout === "comparison" || i === 0 ? "req" : `n${i - 1}`, to: `n${i}` }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: (layout === "comparison" ? edges : [last]).map((edge) => ({ ...edge, kind: "request" })), marks, zoom: ZOOM, highlight: layout === "comparison" ? edges.map((edge) => edge.to) : [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-engine-axes",
  tag: "49.1 엔진 비교",
  question: "같은 저장 공간에 처음 들어가는 요청 수가 엔진마다 왜 다를까?",
  scenes: [
    scene("받는 수", "같은 4,096칸에 받는 수가 다르다", "1절 · 3개에서 19개", "200·상한 1,000",
      [["KV 공간", "4,096칸", "store"]],
      "**요청 하나**에 미리 잡아 두는 공간이 다르다",
      "KV 공간 4,096칸에 같은 길이의 요청이 여럿 들어온다(가정). 요청 하나당 입력은 200토큰이고 최대 1,000토큰까지 출력한다. 처음에는 vLLM이 19개, TensorRT-LLM과 SGLang이 각각 3개, llama.cpp가 4개를 받는다.",
      ["요청 하나", "KV 공간", "vLLM", "TensorRT-LLM", "SGLang", "llama.cpp"],
      [mark(100, "vLLM 19 · llama.cpp 4"), mark(130, "TensorRT-LLM·SGLang 3")]),
    scene("세 부품", "요청은 세 부품을 차례로 지난다", "2절 · 고르기, 저장, 계산", "token 열",
      [["scheduler", "고를 요청"], ["KV 관리자", "K·V 자리", "store"], ["실행기", "attention"]],
      "**scheduler**, **KV 관리자**, **실행기**를 지난다",
      "요청 하나는 scheduler에게 뽑히고, KV 관리자가 K·V 자리를 잡고, 실행기가 attention을 돌린다. 네 엔진의 바깥 약속은 같다.",
      ["요청 하나", "scheduler", "KV 관리자", "실행기"]),
    scene("작은 예", "실제로는 300에서 끝나는 요청", "3절 · 손으로 셀 크기", "입력 200",
      [["출력 상한", "1,000 token"], ["실제 KV", "500 token", "store"], ["KV 공간", "4,096칸"]],
      "**실제 KV**는 500 token인데 엔진은 미리 모른다",
      "요청 하나의 입력은 200, 출력 상한은 1,000이고 실제 출력은 300이다. 실제 KV는 500 token이고 KV 공간은 4,096칸이다. 설명용 가정이다.",
      ["요청 하나", "출력 상한", "실제 KV", "KV 공간"]),
    scene("저장 단위", "500 token이 몇 칸을 잡는가", "4절 · 빈칸은 한 단위 이하", "500 token",
      [["16칸 단위", "32 block"], ["32칸 단위", "16 block"]],
      "**16칸 단위**와 **32칸 단위** 모두 12칸이 빈다",
      "요청 하나의 500 token은 16칸 단위로 32 block, 32칸 단위로 16 block이다. 둘 다 512칸이라 빈칸은 12칸이다.",
      ["요청 하나", "16칸 단위", "32칸 단위"],
      [mark(170, "둘 다 512칸 · 빈칸 12")], "comparison"),
    scene("출력 예약", "출력 몫을 얼마나 떼느냐가 갈린다", "5절 · 받는 수가 갈리는 곳", "상한 1,000",
      [["끝까지 예약", "3개"], ["필요할 때", "19 → 8개", "warn"]],
      "**끝까지 예약**은 3개, **필요할 때**는 19개로 시작한다",
      "요청 하나에 최대 길이만큼 미리 공간을 예약하면 3개가 들어간다. 필요할 때마다 공간을 더 내주면 처음에는 19개가 들어가지만 요청당 500토큰을 저장할 때는 8개만 들어간다.",
      ["요청 하나", "끝까지 예약", "필요할 때"],
      [mark(170, "SGLang 3 → 4 · slot 4")], "comparison"),
    scene("이름", "같은 결정에 다른 이름이 붙는다", "6절 · block, page, cell", "같은 길",
      [["저장 단위", "block·page·cell"], ["출력 예약", "최대 길이·비율"], ["공간 부족", "재계산·되돌리기"]],
      "**출력 예약** 방식과 **공간 부족**에 대처하는 방법을 구분한다",
      "엔진에 따라 요청 하나의 저장 단위를 block, page, cell로 부른다. 출력 예약 방식에는 최대 길이만큼 자리를 잡는 방법과 남은 출력에 비율을 적용하는 방법이 있다. 자리가 모자라면 vLLM은 요청의 KV를 비웠다가 다시 계산하고(recompute), SGLang은 요청을 되돌린다(retract).",
      ["요청 하나", "저장 단위", "출력 예약", "공간 부족", "recompute", "retract", "vLLM", "SGLang"], [mark(170, "vLLM · recompute"), mark(200, "SGLang · retract")]),
    scene("재사용", "앞 1,000 token, 얼마나 다시 쓸까", "7절 · 찾는 단위", "앞 1,000 공유",
      [["vLLM", "992 재사용"], ["SGLang", "1,000 재사용"]],
      "**vLLM**은 992, **SGLang**은 1,000을 다시 쓴다",
      "요청 하나의 앞 1,000 token이 같으면 vLLM은 992, SGLang은 1,000을 다시 쓴다. TensorRT-LLM도 1,000이고 llama.cpp는 같은 slot일 때 1,000이다.",
      ["요청 하나", "vLLM", "SGLang", "TensorRT-LLM", "llama.cpp", "slot"],
      [mark(170, "TensorRT-LLM도 1,000"), mark(200, "llama.cpp 같은 slot 1,000")], "comparison"),
    scene("겹치기", "CPU 준비를 GPU 계산 뒤에 숨긴다", "8절 · 한 step 늦게", "끝 token",
      [["CPU", "다음 batch"], ["GPU", "이번 계산"]],
      "세 엔진의 **CPU**는 **GPU** 결과를 한 step 늦게 읽는다",
      "요청 하나의 끝 token을 CPU가 한 step 늦게 알아챈다. 그 사이 GPU는 token 하나를 더 계산하는 경로가 있다.",
      ["요청 하나", "CPU", "GPU"]),
    scene("kernel", "attention 구현은 빌려 쓰기도 한다", "9절 · 다섯째 결정", "attention",
      [["vLLM", "FlashInfer"], ["llama.cpp", "ggml 자체"]],
      "**vLLM**은 빌려 쓰고 **llama.cpp**는 직접 갖는다",
      "요청 하나의 attention을 vLLM은 바깥 구현에서 골라 SM100에서는 FlashInfer를 먼저 쓴다. llama.cpp는 ggml 자체 kernel을 갖는다.",
      ["요청 하나", "vLLM", "FlashInfer", "llama.cpp", "ggml"], [], "comparison"),
    scene("고르기", "작업 모양이 볼 결정을 정한다", "10절 · 세 질문", "내 작업",
      [["출력 길이", "일찍 끝남?"], ["공유 앞부분", "긴가?"], ["기기 수", "한 대?"]],
      "**출력 길이**, **공유 앞부분**, **기기 수**를 묻는다",
      "내 작업의 요청 하나를 놓고 출력 길이, 공유 앞부분, 기기 수를 차례로 묻는다. 이 기준은 측정이 아니라 정책 동작에서 이끈 가정이다.",
      ["요청 하나", "출력 길이", "공유 앞부분", "기기 수"]),
    scene("예상", "값을 바꿔 다음 결과를 예상한다", "11절 · 네 물음", "값을 바꿈",
      [["길이 497", "빈칸은?"], ["출력 상한 400", "몇 개?"], ["1,024토큰", "재사용?"], ["같은 구현", "처리량 차이?"]],
      "세 가지 값을 따로 바꿔 보고 **같은 구현**도 비교한다",
      "요청 하나의 길이 497, 출력 상한 400, 공통 앞부분 1,024토큰을 각각 다른 예로 놓고 빈칸과 요청 수, 재사용량을 구한다. 두 엔진이 같은 구현인 FlashInfer를 쓰는데도 처리량이 다를 때 무엇부터 확인할지도 생각해 본다.",
      ["요청 하나", "길이 497", "상한 400", "1,024토큰", "같은 구현"]),
  ],
};
