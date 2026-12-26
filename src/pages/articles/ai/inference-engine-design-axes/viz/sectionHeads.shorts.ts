import type { ShortExplainerSpec, ShortMark, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개: 2·3·5·6·9·10·11절. 1절(받는 수)·4절(저장 단위)·7절(재사용)·8절(겹치기)은 기존 그림이 절 전체를 보이므로 h2 바로 아래에 둔다.
 * 상자 자리는 왼쪽 위 → 오른쪽 위 → 오른쪽 둘째 줄 → 왼쪽 둘째 줄 → 셋째 줄 차례이고, 장면마다 상자를 1~2개 더한다.
 * 값은 모두 본문의 것이다.
 */
const SLOTS = {
  a: { x: C[0], y: R[0] },
  b: { x: C[1], y: R[0] },
  c: { x: C[1], y: R[1] },
  d: { x: C[0], y: R[1] },
  e: { x: C[0], y: R[2] },
  f: { x: C[1], y: R[2] },
} as const;
type Slot = keyof typeof SLOTS;

const node = (slot: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: slot, label, role, tone, ...SLOTS[slot] });
const mark = (y: number, text: string, tone: ShortMark["tone"] = "muted"): ShortMark => ({ x: 144, y, text, tone, anchor: "middle" });

function sc(
  label: string,
  title: string,
  subtitle: string,
  nodes: readonly ShortNode[],
  links: readonly (readonly [Slot, Slot])[],
  highlight: readonly Slot[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  marks: readonly ShortMark[] = [],
): ShortScene {
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "payload" }] : [], marks, highlight },
    takeaway,
    narration,
    mentions,
  };
}

/* 2절 */
const IN = node("a", "요청", "token 열·상한", "accent");
const SCHED = node("b", "scheduler", "고를 요청");
const KVM = node("c", "KV 관리자", "K·V 자리", "store");
const EXEC = node("d", "실행기", "행렬곱");

export const BLACK_BOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-parts",
  tag: "2절 세 부품",
  question: "엔진 안에는 뭐가 있나?",
  scenes: [
    sc("입력", "요청의 token 열과 상한이 들어간다", "바깥에서 본 엔진", [IN, node("e", "다음 token", "step마다 하나")], [["a", "e"]], ["a", "e"],
      "네 엔진 모두 **다음 token**을 step마다 낸다", "요청의 token 열과 출력 상한이 들어가면 다음 token이 step마다 하나씩 나온다.", ["요청", "다음 token"]),
    sc("고르기와 자리", "고를 요청과 K·V 자리를 정한다", "scheduler와 KV 관리자", [IN, SCHED, KVM], [["a", "b"], ["b", "c"]], ["b", "c"],
      "**scheduler**가 고르고 **KV 관리자**가 자리를 잡는다", "scheduler는 이번 step에 계산할 요청을 고른다. KV 관리자는 각 요청의 K·V를 어디에 두고 언제 버릴지 정한다.", ["scheduler", "KV 관리자"]),
    sc("계산", "실행기가 attention을 돌린다", "세 번째 부품", [IN, SCHED, KVM, EXEC], [["a", "b"], ["b", "c"], ["c", "d"]], ["d"],
      "**실행기**가 행렬곱과 attention을 돌린다", "실행기가 행렬곱과 attention을 실제로 계산한다. 어느 엔진이든 요청은 이 세 부품을 지난다.", ["실행기", "요청"]),
    sc("다섯 결정", "결정 다섯 개는 세 부품에 나뉜다", "어디서 갈리는가", [IN, node("b", "scheduler", "예약·겹치기", "accent"), node("c", "KV 관리자", "단위·색인", "accent"), node("d", "실행기", "kernel", "accent")], [["a", "b"], ["b", "c"], ["c", "d"]], ["b", "c", "d"],
      "**예약·겹치기**, **단위·색인**, **kernel**로 나뉜다", "scheduler는 예약·겹치기, KV 관리자는 단위·색인, 실행기는 kernel 선택을 맡는다.", ["scheduler", "KV 관리자", "실행기", "예약·겹치기", "단위·색인", "kernel"]),
  ],
};

/* 3절 */
export const SMALL_CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-case",
  tag: "3절 작은 예",
  question: "어떤 요청을 넣을까?",
  scenes: [
    sc("요청 길이", "실제 출력 300은 아직 모른다", "입력 200, 상한 1,000", [node("a", "입력", "200 token", "accent"), node("b", "출력 상한", "1,000 token")], [["a", "b"]], ["a", "b"],
      "엔진은 **출력 상한**만 알고 300은 모른다", "입력은 200 token이고 출력 상한은 1,000이다. 실제로는 300에서 끝나지만 엔진은 받을 때 알 수 없다.", ["입력", "출력 상한"], [mark(130, "실제 출력 300 (받을 때 모름)")]),
    sc("쌓이는 양", "끝까지 가면 500 token이 쌓인다", "200 + 300", [node("a", "입력", "200 token"), node("b", "출력 상한", "1,000 token"), node("c", "실제 KV", "500 token", "store")], [["a", "b"], ["b", "c"]], ["c"],
      "**실제 KV**는 200 + 300 = 500 token이다", "입력 200에 실제 출력 300을 더하면 KV에는 500 token이 쌓인다. 설명용 가정이다.", ["입력", "실제 KV"]),
    sc("모델", "token 하나의 KV는 128 KiB다", "Llama 3 8B 모양", [node("a", "입력", "200 token"), node("b", "출력 상한", "1,000 token"), node("c", "실제 KV", "500 token", "store"), node("d", "token 하나", "128 KiB", "accent")], [["a", "b"], ["b", "c"], ["c", "d"]], ["d"],
      "층 32개를 합친 **token 하나**가 128 KiB다", "층 32개, KV head 8개, head 크기 128, BF16이면 token 하나의 KV는 128 KiB다.", ["token 하나"]),
    sc("KV 공간", "4,096칸에 같은 요청이 줄을 선다", "512 MiB", [node("a", "입력", "200 token"), node("b", "출력 상한", "1,000 token"), node("c", "실제 KV", "500 token", "store"), node("d", "token 하나", "128 KiB"), node("e", "KV 공간", "4,096 token", "store"), node("f", "대기열", "같은 요청들")], [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"], ["e", "f"]], ["e", "f"],
      "작은 **KV 공간**이라야 손으로 셀 수 있다", "KV 공간은 4,096 token, 512 MiB다. 같은 요청이 대기열에 줄을 서고 한 token씩 자란다고 둔다. 설명용 가정이다.", ["KV 공간", "대기열"]),
  ],
};

/* 5절 */
const RQ = node("a", "요청", "200·상한 1,000", "accent");
export const RESERVATION_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-reserve",
  tag: "5절 출력 예약",
  question: "출력 몫을 얼마나 뗄까?",
  scenes: [
    sc("전부 예약", "끝까지 떼면 3개가 들어간다", "TensorRT-LLM 기본", [RQ, node("b", "끝까지 예약", "1,216칸", "accent")], [["a", "b"]], ["b"],
      "**끝까지 예약**은 4,096칸에 3개를 받는다", "입력과 상한을 더한 1,200 token을 32칸 block 38개, 1,216칸으로 떼면 4,096칸에 3개가 들어간다.", ["끝까지 예약"], [mark(130, "4,096칸 = 32칸 block 128개")]),
    sc("필요한 만큼", "입력만 받으면 19개가 들어간다", "vLLM", [RQ, node("b", "끝까지 예약", "3개"), node("c", "필요할 때", "19개", "accent")], [["a", "b"], ["b", "c"]], ["c"],
      "**필요할 때** 받으면 19개로 시작한다", "vLLM은 입력 200에 필요한 208칸만 받아 19개를 넣는다.", ["필요할 때"]),
    sc("자라면", "500 token이면 8개만 남는다", "선점과 재계산", [RQ, node("b", "끝까지 예약", "3개"), node("c", "필요할 때", "19개 → 8개", "warn"), node("d", "대기열", "11개 다시 계산", "warn")], [["a", "b"], ["b", "c"], ["c", "d"]], ["d"],
      "자리가 모자라면 11개가 **대기열**로 돌아간다", "모두 500 token까지 자라면 필요할 때 받기는 8개만 남는다. 11개는 대기열로 돌아가 나중에 다시 계산한다.", ["필요할 때", "대기열"]),
    sc("그 사이", "비율 추정과 slot 고정", "SGLang과 llama.cpp", [RQ, node("b", "끝까지 예약", "3개"), node("c", "필요할 때", "19개 → 8개"), node("d", "대기열", "11개 다시 계산"), node("e", "비율 추정", "3개 → 4개", "accent"), node("f", "slot 고정", "4개", "accent")], [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"], ["e", "f"]], ["e", "f"],
      "**비율 추정**은 3개에서 4개, **slot 고정**은 4개다", "SGLang의 비율 추정은 첫 판정에 3개, 몇 step 뒤 4개를 받는다. llama.cpp의 slot 고정은 -np 4라 4개다.", ["비율 추정", "slot 고정"]),
  ],
};

/* 6절 */
export const NAMES_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-names",
  tag: "6절 이름",
  question: "같은 결정, 다른 이름?",
  scenes: [
    sc("저장 단위", "묶음은 block, page, cell이다", "첫째 결정", [node("a", "저장 단위", "block·page·cell", "accent")], [], ["a"],
      "**저장 단위**의 이름은 엔진마다 다르다", "묶음을 vLLM과 TensorRT-LLM은 block, SGLang은 page, llama.cpp는 cell이라고 부른다. 저장 단위를 부르는 말이다.", ["저장 단위", "block", "page", "cell"], [mark(120, "vLLM·TRT-LLM: block"), mark(150, "SGLang: page · llama.cpp: cell")]),
    sc("출력 예약", "예약 정책에도 이름이 붙는다", "둘째 결정", [node("a", "저장 단위", "block·page·cell"), node("b", "출력 예약", "recompute 등", "accent")], [["a", "b"]], ["b"],
      "**출력 예약**은 recompute·retract 같은 말로 부른다", "출력 예약에는 GUARANTEED_NO_EVICT, MAX_UTILIZATION, recompute preemption, new_token_ratio, retract라는 이름이 있다.", ["출력 예약", "recompute"], [mark(120, "GUARANTEED_NO_EVICT"), mark(150, "new_token_ratio · retract")]),
    sc("재사용·겹치기", "남은 두 결정의 이름", "prefix와 overlap", [node("a", "저장 단위", "block·page·cell"), node("b", "출력 예약", "recompute 등"), node("c", "재사용", "prefix caching", "accent"), node("d", "겹치기", "overlap", "accent")], [["a", "b"], ["b", "c"], ["c", "d"]], ["c", "d"],
      "**재사용**은 prefix caching, **겹치기**는 overlap이다", "같은 앞부분의 KV를 찾는 재사용은 prefix caching, CPU와 GPU의 겹치기는 overlap scheduling이라 부른다.", ["재사용", "겹치기", "prefix caching", "overlap"]),
    sc("계산 구현", "attention 구현은 backend다", "다섯째 결정", [node("a", "저장 단위", "block·page·cell"), node("b", "출력 예약", "recompute 등"), node("c", "재사용", "prefix caching"), node("d", "겹치기", "overlap"), node("e", "backend", "attention 구현", "accent")], [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"]], ["e"],
      "attention을 실제로 계산하는 구현이 **backend**다", "마지막 결정은 attention을 실제로 계산하는 구현이고 backend라고 부른다.", ["backend"]),
  ],
};

/* 9절 */
export const KERNELS_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-kernels",
  tag: "9절 kernel",
  question: "attention은 누가 짜나?",
  scenes: [
    sc("자체 구현", "TensorRT-LLM은 합친 kernel을 갖는다", "XQA", [node("a", "TensorRT-LLM", "자체 kernel", "accent"), node("b", "XQA", "head 8개가 공유")], [["a", "b"]], ["a", "b"],
      "**TensorRT-LLM**은 생성 단계에 **XQA**를 쓴다", "TensorRT-LLM은 attention 앞 일을 한 kernel로 합치고, 생성 단계에는 KV head 하나를 query head 8개가 읽는 XQA를 쓴다.", ["TensorRT-LLM", "XQA"], [mark(130, "bias·RoPE·KV 쓰기·양자화")]),
    sc("빌려 쓰기", "SM100의 vLLM은 그쪽 kernel을 빌린다", "FlashInfer", [node("a", "TensorRT-LLM", "자체 kernel"), node("b", "XQA", "head 8개가 공유"), node("c", "FlashInfer", "TRTLLM 호출", "store"), node("d", "vLLM", "SM100 우선", "accent")], [["a", "b"], ["b", "c"], ["c", "d"]], ["c", "d"],
      "**vLLM**은 **FlashInfer**를 통해 빌려 쓴다", "Blackwell(SM100)에서 vLLM은 FlashInfer를 먼저 고르고, 그 길로 TRTLLM causal attention을 쓴다. 다른 GPU에서는 FlashAttention이 먼저다.", ["vLLM", "FlashInfer", "TRTLLM"]),
    sc("다른 길", "llama.cpp는 ggml kernel을 직접 갖는다", "작은 기기", [node("a", "TensorRT-LLM", "자체 kernel"), node("b", "XQA", "head 8개가 공유"), node("c", "FlashInfer", "TRTLLM 호출", "store"), node("d", "vLLM", "SM100 우선"), node("e", "llama.cpp", "ggml·GGUF", "accent")], [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"]], ["e"],
      "**llama.cpp**는 양자화 가중치를 그대로 곱한다", "llama.cpp의 ggml은 CPU·CUDA·Metal마다 kernel을 두고 GGUF 블록 양자화 가중치를 그대로 곱한다.", ["llama.cpp", "ggml", "GGUF"]),
  ],
};

/* 10절 */
export const CHOICE_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-choice",
  tag: "10절 고르기",
  question: "내 작업엔 어느 결정?",
  scenes: [
    sc("출력 길이", "일찍 끝나면 예약 정책이 갈린다", "첫 질문", [node("a", "내 작업", "요청의 모양", "accent"), node("b", "출력 길이", "일찍 끝남?")], [["a", "b"]], ["b"],
      "**출력 길이**가 상한보다 짧으면 예약을 본다", "출력 길이가 상한보다 훨씬 짧으면 필요할 때 받기나 비율 추정이 유리하다. 상한에 가까우면 끝까지 예약해도 손해가 적다. 측정이 아닌 동작에서 끌어낸 판단이다(가정).", ["출력 길이"], [mark(130, "필요할 때 받기 · 비율 추정")]),
    sc("공유 앞부분", "앞부분을 공유하면 재사용을 본다", "둘째 질문", [node("a", "내 작업", "요청의 모양"), node("b", "출력 길이", "일찍 끝남?"), node("c", "공유 앞부분", "긴 문서·prompt", "accent")], [["a", "b"], ["b", "c"]], ["c"],
      "**공유 앞부분**이 길면 재사용 단위를 본다", "같은 system prompt나 긴 문서를 여러 요청이 나누면 공유 앞부분의 재사용 단위와 버리는 순서가 중요하다.", ["공유 앞부분"]),
    sc("기기 수", "기기 한 대에 대화 몇 개면 slot과 cell", "셋째 질문", [node("a", "내 작업", "요청의 모양"), node("b", "출력 길이", "일찍 끝남?"), node("c", "공유 앞부분", "긴 문서·prompt"), node("d", "기기 수", "한 대라면", "accent"), node("e", "llama.cpp", "slot·cell", "store")], [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"]], ["d", "e"],
      "**기기 수** 1대에 대화 몇 개면 **llama.cpp** 방식", "기기 수가 한 대이고 대화가 몇 개라면 llama.cpp의 slot·cell이 맞다. 선점이 없어 자리가 모자라면 요청이 실패한다.", ["기기 수", "llama.cpp", "slot·cell"]),
  ],
};

/* 11절 */
export const REVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "iea-review",
  tag: "11절 예상",
  question: "값을 바꾸면 어떻게 되나?",
  scenes: [
    sc("길이", "길이가 497이면 빈칸은 몇일까", "저장 단위", [node("a", "요청", "500 → 497", "accent"), node("b", "빈칸", "몇 칸?")], [["a", "b"]], ["b"],
      "**빈칸**은 저장 단위로 다시 센다", "요청 길이가 497로 바뀌면 빈칸이 몇 칸일지 vLLM과 TensorRT-LLM의 단위로 세어 보자.", ["요청", "빈칸"], [mark(130, "vLLM 16칸 · TRT-LLM 32칸")]),
    sc("상한", "상한이 400이면 몇 개를 받을까", "출력 예약", [node("a", "요청", "500 → 497"), node("b", "빈칸", "몇 칸?"), node("c", "상한 400", "몇 개?", "accent")], [["a", "b"], ["b", "c"]], ["c"],
      "**상한 400**이면 받는 수가 달라진다", "출력 상한을 1,000에서 상한 400으로 낮추면 TensorRT-LLM 기본 정책이 몇 개를 받을지 계산한다.", ["상한 400"]),
    sc("앞부분", "1,024 token이면 몇 token을 다시 쓸까", "재사용", [node("a", "요청", "500 → 497"), node("b", "빈칸", "몇 칸?"), node("c", "상한 400", "몇 개?"), node("d", "prompt 1,024", "재사용 몇 개?", "accent")], [["a", "b"], ["b", "c"], ["c", "d"]], ["d"],
      "**prompt 1,024**는 block 경계에 맞는지 본다", "system prompt 1,024 token이면 vLLM이 몇 token을 다시 쓰는지 16칸 block으로 세어 보자.", ["prompt 1,024"]),
    sc("처리량", "backend가 같다면 무엇이 남을까", "kernel 다음", [node("a", "요청", "500 → 497"), node("b", "빈칸", "몇 칸?"), node("c", "상한 400", "몇 개?"), node("d", "prompt 1,024", "재사용 몇 개?"), node("e", "처리량 차이", "어느 결정?", "warn")], [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"]], ["e"],
      "같은 backend라면 **처리량 차이**는 정책에서 온다", "두 엔진이 같은 FlashInfer backend를 골랐는데 처리량 차이가 난다면, 어느 결정부터 볼지 생각해 보자.", ["처리량 차이"]),
  ],
};
