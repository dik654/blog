import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]) => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" as const }], highlight });

export const SWA_OVERVIEW_HEAD: ShortExplainerSpec = {
  id: "swa-overview",
  tag: "1절 창 밖 기록",
  question: "버려도 되는 것은?",
  scenes: [
    {
      label: "창 밖",
      title: "창 밖 token은 다시 읽히지 않는다",
      subtitle: "대화가 길수록 커진다",
      diagram: D([N("layer", "창 층", "최근만 읽음", 0, 0), N("out", "창 밖 KV", "다시 안 읽음", 1, 1, "accent")], "layer", "out", ["out"]),
      takeaway: "**창 밖 KV**는 다시 읽히지 않는다",
      narration: "창 층은 최근 몇백 token만 본다. 그보다 앞선 창 밖 KV는 다시 읽을 일이 없어 다른 요청에 돌려줄 수 있다.",
      mentions: ["창 층", "창 밖 KV"],
    },
    {
      label: "반환",
      title: "완전히 나간 block은 돌려주거나 덮는다",
      subtitle: "vLLM·TensorRT-LLM",
      diagram: D([N("layer", "창 층", "최근만 읽음", 0, 0), N("out", "창 밖 KV", "다시 안 읽음", 1, 1), N("pool", "돌려줌", "block 반환", 0, 2, "accent")], "out", "pool", ["pool"]),
      takeaway: "**돌려줌**은 block이 통째로 창 밖일 때다",
      narration: "창 밖으로 완전히 나간 block은 돌려줌 대상이다. 고리 버퍼로 덮어써도 된다.",
      mentions: ["돌려줌", "창 밖"],
    },
    {
      label: "예외",
      title: "창 없이 학습한 모델은 처음 token을 남긴다",
      subtitle: "attention sink",
      diagram: D([N("layer", "창 층", "최근만 읽음", 0, 0), N("out", "창 밖 KV", "다시 안 읽음", 1, 1), N("pool", "돌려줌", "block 반환", 0, 2), N("sink", "처음 token", "남겨야 함", 1, 3, "accent")], "pool", "sink", ["sink"]),
      takeaway: "**처음 token**을 버리면 품질이 무너진다",
      narration: "창 없이 학습한 모델은 처음 token에 attention 무게를 모아 둔다. StreamingLLM은 처음 token 4개와 최근 창만 남긴다.",
      mentions: ["처음 token"],
    },
  ],
};

export const SWA_BLACKBOX_HEAD: ShortExplainerSpec = {
  id: "swa-blackbox",
  tag: "2절 입력과 출력",
  question: "관리자는 무엇을 낼까?",
  scenes: [
    {
      label: "입력",
      title: "관리자는 n과 W를 받는다",
      subtitle: "다음 token의 창",
      diagram: D([N("n", "계산 수 n", "창 크기 W", 0, 0), N("mgr", "KV 관리자", "n−W+1 앞", 1, 1, "accent")], "n", "mgr", ["mgr"]),
      takeaway: "**KV 관리자**는 n과 W로 판단한다",
      narration: "다음 token은 자기 자신과 앞의 W−1개만 본다. KV 관리자는 계산 수 n과 창 크기 W로 더 읽지 않을 token을 안다.",
      mentions: ["KV 관리자", "계산 수 n"],
    },
    {
      label: "쥠",
      title: "창 안 token이 든 block은 쥔다",
      subtitle: "block 단위 할당",
      diagram: D([N("n", "계산 수 n", "창 크기 W", 0, 0), N("mgr", "KV 관리자", "n−W+1 앞", 1, 1), N("keep", "쥘 block", "아직 읽음", 0, 2, "accent")], "mgr", "keep", ["keep"]),
      takeaway: "**쥘 block**에는 창 안 token이 하나라도 있다",
      narration: "KV 관리자는 창 안 token이 하나라도 든 block을 쥘 block으로 남긴다. KV가 block 단위라서다.",
      mentions: ["KV 관리자", "쥘 block"],
    },
    {
      label: "반환",
      title: "나머지는 pool로 돌려준다",
      subtitle: "두 목록이 출력",
      diagram: D([N("n", "계산 수 n", "창 크기 W", 0, 0), N("mgr", "KV 관리자", "n−W+1 앞", 1, 1), N("keep", "쥘 block", "아직 읽음", 0, 2), N("free", "돌려줄 block", "pool로", 1, 3, "accent")], "keep", "free", ["free"]),
      takeaway: "**돌려줄 block**은 통째로 창 밖인 것이다",
      narration: "출력은 쥘 block 목록과 pool에 돌려줄 block 목록이다. 돌려줄 block은 통째로 창 밖이어야 한다.",
      mentions: ["돌려줄 block", "쥘 block"],
    },
  ],
};

export const SWA_WHYSINK_HEAD: ShortExplainerSpec = {
  id: "swa-why-sink",
  tag: "5절 sink 이유",
  question: "남는 무게는 어디로?",
  scenes: [
    {
      label: "합 1",
      title: "볼 것이 없어도 무게는 0이 안 된다",
      subtitle: "softmax의 성질",
      diagram: D([N("soft", "softmax", "합이 늘 1", 0, 0), N("first", "처음 token", "무게가 모임", 1, 1, "accent")], "soft", "first", ["first"]),
      takeaway: "**softmax**의 합은 늘 1이다",
      narration: "softmax 가중치는 합이 1이라, 기댈 token이 없어도 어딘가에 무게를 둔다. 논문은 그 자리가 처음 token이라고 설명한다.",
      mentions: ["softmax", "처음 token"],
    },
    {
      label: "삭제",
      title: "처음 token을 지운 창은 perplexity가 치솟는다",
      subtitle: "Llama-2-13B, 저자 측정",
      diagram: D([N("soft", "softmax", "합이 늘 1", 0, 0), N("first", "처음 token", "무게가 모임", 1, 1), N("gone", "처음 삭제", "PPL 5158.07", 0, 2, "accent")], "first", "gone", ["gone"]),
      takeaway: "**처음 삭제**에서 PPL이 5158.07이다",
      narration: "최근 1,024 token만 남겨 처음 token을 지우면 perplexity가 5158.07이었다. 처음 삭제가 분포를 흔든다.",
      mentions: ["처음 token", "처음 삭제"],
    },
    {
      label: "복원",
      title: "처음 4개를 더하면 5.40이다",
      subtitle: "의미보다 위치",
      diagram: D([N("soft", "softmax", "합이 늘 1", 0, 0), N("first", "처음 token", "무게가 모임", 1, 1), N("gone", "처음 삭제", "PPL 5158.07", 0, 2), N("kept", "4+1020", "PPL 5.40", 1, 3, "accent")], "gone", "kept", ["kept"]),
      takeaway: "**4+1020**이 5.40으로 돌아온다",
      narration: "처음 4 token을 더해 4+1020으로 두면 5.40이다. 줄바꿈 4개로 바꿔도 5.60이라, 처음 삭제에서 중요했던 것은 의미가 아니라 위치라고 해석한다.",
      mentions: ["4+1020", "처음 삭제"],
    },
  ],
};

export const SWA_NAMES_HEAD: ShortExplainerSpec = {
  id: "swa-names",
  tag: "6절 분모 항",
  question: "sink는 분모 항?",
  scenes: [
    {
      label: "항",
      title: "분모에 sink 항 e^b를 더한다",
      subtitle: "b=2면 7.39",
      diagram: D([N("tok", "네 token", "점수 0", 0, 0), N("denom", "분모 e^b", "b=2", 1, 1, "accent")], "tok", "denom", ["denom"]),
      takeaway: "**분모 e^b**가 네 token의 몫을 줄인다",
      narration: "점수 0인 네 token은 각각 0.25를 받는다. 분모 e^b에 7.39를 더하면 분모가 11.39가 된다.",
      mentions: ["분모 e^b", "네 token"],
    },
    {
      label: "몫",
      title: "각 token은 약 0.088만 받는다",
      subtitle: "1 ÷ 11.39",
      diagram: D([N("tok", "네 token", "점수 0", 0, 0), N("denom", "분모 e^b", "b=2", 1, 1), N("share", "각 0.088", "합 0.35", 0, 2, "accent")], "denom", "share", ["share"]),
      takeaway: "네 token의 합은 **각 0.088**씩 0.35다",
      narration: "분모 e^b 때문에 각 token은 1÷11.39, 곧 각 0.088이다. 합은 0.35다.",
      mentions: ["각 0.088", "분모 e^b"],
    },
    {
      label: "남음",
      title: "남는 0.65는 value를 섞지 않는다",
      subtitle: "gpt-oss의 학습한 bias",
      diagram: D([N("tok", "네 token", "점수 0", 0, 0), N("denom", "분모 e^b", "b=2", 1, 1), N("share", "각 0.088", "합 0.35", 0, 2), N("void", "남는 0.65", "value 없음", 1, 3, "accent")], "share", "void", ["void"]),
      takeaway: "**남는 0.65**는 value 없는 자리로 간다",
      narration: "남는 0.65는 아무 value도 섞지 않는다. 각 0.088의 합 0.35를 뺀 몫이며 gpt-oss는 이 항을 head마다 학습한다.",
      mentions: ["남는 0.65", "각 0.088"],
    },
  ],
};

export const SWA_TRACE_HEAD: ShortExplainerSpec = {
  id: "swa-trace",
  tag: "7절 block 경계",
  question: "언제 하나를 돌려줄까?",
  scenes: [
    {
      label: "경계",
      title: "32,767에서 2,040개가 이미 null",
      subtitle: "32,640 ÷ 16",
      diagram: D([N("a", "32,767", "건너뜀 32,640", 0, 0), N("b", "32,768", "건너뜀 32,641", 1, 1, "accent")], "a", "b", ["b"]),
      takeaway: "**32,767**까지 2,040 block을 돌려줬다",
      narration: "건너뛸 token 32,767−128+1=32,640은 16으로 딱 나뉜다. 다음 32,768에서는 32,641이다.",
      mentions: ["32,767", "32,768"],
    },
    {
      label: "대기",
      title: "1 token이 넘으면 돌려줄 block이 없다",
      subtitle: "다음 block의 첫 칸",
      diagram: D([N("a", "32,767", "건너뜀 32,640", 0, 0), N("b", "32,768", "건너뜀 32,641", 1, 1), N("c", "+15 token", "32,656", 0, 2, "accent")], "b", "c", ["c"]),
      takeaway: "**32,768**에서는 아직 돌려줄 것이 없다",
      narration: "32,768에서 늘어난 1 token은 다음 block의 첫 칸이다. 15개가 더 지나야, 곧 +15 token에서 다음 block이 빈다.",
      mentions: ["32,768", "+15 token"],
    },
    {
      label: "반환",
      title: "16 token마다 block 하나를 돌려준다",
      subtitle: "주기는 block 크기",
      diagram: D([N("a", "32,767", "건너뜀 32,640", 0, 0), N("b", "32,768", "건너뜀 32,641", 1, 1), N("c", "+15 token", "32,656", 0, 2), N("d", "2,041번째", "반환", 1, 3, "accent")], "c", "d", ["d"]),
      takeaway: "**2,041번째** block은 32,656에서 빈다",
      narration: "+15 token을 더 계산해 건너뛸 token이 32,656이 되면 2,041번째 block을 돌려준다.",
      mentions: ["2,041번째", "+15 token"],
    },
  ],
};

export const SWA_VLLM_HEAD: ShortExplainerSpec = {
  id: "swa-vllm",
  tag: "8절 vLLM 소스",
  question: "vLLM은 어떻게 뗄까?",
  scenes: [
    {
      label: "식",
      title: "건너뛸 token 수를 센다",
      subtitle: "1057–1083행",
      diagram: D([N("skip", "건너뛸 수", "max(0,n−W+1)", 0, 0), N("rm", "null block", "뒤에서부터", 1, 1, "accent")], "skip", "rm", ["rm"]),
      takeaway: "**건너뛸 수**를 block 크기로 나눈다",
      narration: "get_num_skipped_tokens는 건너뛸 수를 max(0,n−W+1)로 센다. 그 수로 앞 block을 null block으로 바꾼다.",
      mentions: ["건너뛸 수", "null block"],
    },
    {
      label: "null",
      title: "뒤에서부터 null block으로 바꾼다",
      subtitle: "595–659행",
      diagram: D([N("skip", "건너뛸 수", "max(0,n−W+1)", 0, 0), N("rm", "null block", "뒤에서부터", 1, 1), N("pre", "공통 prefix", "창 층은 0", 0, 2, "accent")], "rm", "pre", ["pre"]),
      takeaway: "**null block**을 만나면 멈춘다",
      narration: "null block 치환은 뒤에서부터 하고 이미 null이면 멈춘다. 그래서 창 층의 공통 prefix 수는 0이 된다.",
      mentions: ["null block", "공통 prefix"],
    },
    {
      label: "공유",
      title: "창 층은 prefix를 참조 수로 못 센다",
      subtitle: "1085–1092행",
      diagram: D([N("skip", "건너뛸 수", "max(0,n−W+1)", 0, 0), N("rm", "null block", "뒤에서부터", 1, 1), N("pre", "공통 prefix", "창 층은 0", 0, 2), N("cas", "cascade", "쓰지 않음", 1, 3, "accent")], "pre", "cas", ["cas"]),
      takeaway: "**cascade**는 창 층에 쓰지 않는다",
      narration: "앞쪽이 null이라 창 층의 공통 prefix는 늘 0이다. 그래서 계산을 한 번으로 줄이는 cascade를 쓰지 않는다.",
      mentions: ["공통 prefix", "cascade"],
    },
  ],
};

export const SWA_TRT_HEAD: ShortExplainerSpec = {
  id: "swa-trt",
  tag: "9절 TensorRT-LLM",
  question: "TRT의 기준은?",
  scenes: [
    {
      label: "기준",
      title: "쥔 token이 160이 되면 뗀다",
      subtitle: "2274–2290행",
      diagram: D([N("th", "W+block", "128+32=160", 0, 0), N("det", "앞 block 분리", "placeholder", 1, 1, "accent")], "th", "det", ["det"]),
      takeaway: "**W+block**에 닿아야 앞 block 분리가 일어난다",
      narration: "W=128, block 32면 W+block=160이다. 쥔 token이 그 이상이면 앞 block 분리를 반복해 128~159를 오간다.",
      mentions: ["W+block", "앞 block 분리"],
    },
    {
      label: "대기",
      title: "뗀 block은 바로 지우지 않는다",
      subtitle: "3677–3737행",
      diagram: D([N("th", "W+block", "128+32=160", 0, 0), N("det", "앞 block 분리", "placeholder", 1, 1), N("q", "eviction queue", "우선순위 유지", 0, 2, "accent")], "det", "q", ["q"]),
      takeaway: "**eviction queue**에서 재사용을 기다린다",
      narration: "앞 block 분리 뒤 참조가 0인 block은 eviction queue로 간다. 다른 요청이 재사용할 수 있다.",
      mentions: ["앞 block 분리", "eviction queue"],
    },
    {
      label: "sink",
      title: "sink를 남기는 경로는 없다",
      subtitle: "주석과 llm_args.py",
      diagram: D([N("th", "W+block", "128+32=160", 0, 0), N("det", "앞 block 분리", "placeholder", 1, 1), N("q", "eviction queue", "우선순위 유지", 0, 2), N("nos", "sink 경로", "없음", 1, 3, "accent")], "q", "nos", ["nos"]),
      takeaway: "**sink 경로**는 지원하지 않는다",
      narration: "주석은 streamLLM 미지원이라 적고 PyTorch backend는 sink_token_length를 무시한다. eviction queue로 가는 창 밖 block은 늘 0번째다.",
      mentions: ["sink 경로", "eviction queue"],
    },
  ],
};

export const SWA_STREAMING_HEAD: ShortExplainerSpec = {
  id: "swa-streaming",
  tag: "10절 StreamingLLM",
  question: "위치는 어떻게 매길까?",
  scenes: [
    {
      label: "두 부분",
      title: "sink와 rolling cache로 나눈다",
      subtitle: "8칸 예",
      diagram: D([N("sink", "sink 4개", "0~3 고정", 0, 0), N("roll", "rolling cache", "최근 token", 1, 1, "accent")], "sink", "roll", ["roll"]),
      takeaway: "**sink 4개**는 남고 rolling cache만 돈다",
      narration: "StreamingLLM cache는 처음 sink 4개와 최근 token의 rolling cache 둘이다.",
      mentions: ["sink 4개", "rolling cache"],
    },
    {
      label: "위치",
      title: "위치는 cache 안 순서로 매긴다",
      subtitle: "0,1,2,3,6,7,8,9",
      diagram: D([N("sink", "sink 4개", "0~3 고정", 0, 0), N("roll", "rolling cache", "최근 token", 1, 1), N("pos", "cache 안 위치", "0~7", 0, 2, "accent")], "roll", "pos", ["pos"]),
      takeaway: "**cache 안 위치** 0~7을 다시 붙인다",
      narration: "rolling cache가 [6,7,8,9]여도 cache 안 위치 0~7을 붙인다. 원래 문장 위치를 쓰지 않는다.",
      mentions: ["rolling cache", "cache 안 위치"],
    },
    {
      label: "회전",
      title: "key를 회전 전 값으로 저장해야 한다",
      subtitle: "일반 서빙과 다름",
      diagram: D([N("sink", "sink 4개", "0~3 고정", 0, 0), N("roll", "rolling cache", "최근 token", 1, 1), N("pos", "cache 안 위치", "0~7", 0, 2), N("rope", "회전 전 key", "매번 회전", 1, 3, "accent")], "pos", "rope", ["rope"]),
      takeaway: "**회전 전 key**를 decode마다 다시 회전한다",
      narration: "cache 안 위치를 쓰려면 회전 전 key를 저장해야 한다. 일반 서빙 경로는 원래 위치로 회전한 key를 넣는다.",
      mentions: ["cache 안 위치", "회전 전 key"],
    },
  ],
};

export const SWA_VARIANTS_HEAD: ShortExplainerSpec = {
  id: "swa-variants",
  tag: "11절 세 sink",
  question: "같은 이름, 무엇이 다를까?",
  scenes: [
    {
      label: "실물",
      title: "실제 token의 KV를 남기는 sink",
      subtitle: "StreamingLLM",
      diagram: D([N("real", "실제 KV", "처음 4 token", 0, 0), N("fixed", "고정 K·V", "table 앞", 1, 1, "accent")], "real", "fixed", ["fixed"]),
      takeaway: "**실제 KV** sink는 TRT PyTorch가 지원 안 한다",
      narration: "첫째는 실제 KV를 남기고, 둘째는 모델이 준 고정 K·V를 block table 앞에 끼운다.",
      mentions: ["실제 KV", "고정 K·V"],
    },
    {
      label: "분모",
      title: "학습한 값만 쓰는 sink",
      subtitle: "gpt-oss",
      diagram: D([N("real", "실제 KV", "처음 4 token", 0, 0), N("fixed", "고정 K·V", "table 앞", 1, 1), N("bias", "학습 bias", "KV 없음", 0, 2, "accent")], "fixed", "bias", ["bias"]),
      takeaway: "**학습 bias**는 남길 KV가 없다",
      narration: "고정 K·V와 달리 gpt-oss의 학습 bias는 head마다 분모에 더하는 값이라 창 층은 block을 그냥 돌려준다.",
      mentions: ["고정 K·V", "학습 bias"],
    },
    {
      label: "R-SWA",
      title: "prompt와 창 사이만 돌려주는 관리자",
      subtitle: "block 7~26, 20개",
      diagram: D([N("real", "실제 KV", "처음 4 token", 0, 0), N("fixed", "고정 K·V", "table 앞", 1, 1), N("bias", "학습 bias", "KV 없음", 0, 2), N("mid", "R-SWA", "가운데 반환", 1, 3, "accent")], "bias", "mid", ["mid"]),
      takeaway: "**R-SWA**는 prompt 전체를 남긴다",
      narration: "R-SWA는 학습 bias sink와는 별개의 모양이다. prompt 앞부분과 창을 남기고 가운데 block만 돌려준다.",
      mentions: ["R-SWA", "학습 bias"],
    },
  ],
};

export const SWA_BOUNDARY_HEAD: ShortExplainerSpec = {
  id: "swa-boundary",
  tag: "12절 한계",
  question: "무엇이 남지 않나?",
  scenes: [
    {
      label: "기억",
      title: "sink는 분포만 안정시킨다",
      subtitle: "논문의 범위 문장",
      diagram: D([N("sink", "sink", "분포 안정", 0, 0), N("lost", "밀려난 내용", "사라짐", 1, 1, "accent")], "sink", "lost", ["lost"]),
      takeaway: "**밀려난 내용**은 sink로도 되살아나지 않는다",
      narration: "sink는 attention 분포를 안정시킬 뿐이다. rolling cache에서 밀려난 내용은 사라진다.",
      mentions: ["sink", "밀려난 내용"],
    },
    {
      label: "조건",
      title: "창으로 학습했는지에 따라 다르다",
      subtitle: "gpt-oss·Gemma 3",
      diagram: D([N("sink", "sink", "분포 안정", 0, 0), N("lost", "밀려난 내용", "사라짐", 1, 1), N("train", "학습 조건", "창 유무", 0, 2, "accent")], "lost", "train", ["train"]),
      takeaway: "**학습 조건**이 같아야 안전한 반환이다",
      narration: "밀려난 내용과 별개로 창으로 학습한 모델의 반환은 학습 조건 그대로다. 창 없이 학습한 모델은 보정이 필요하다.",
      mentions: ["밀려난 내용", "학습 조건"],
    },
    {
      label: "조합",
      title: "양자화와 prefix 공유도 따로 본다",
      subtitle: "vLLM 문서",
      diagram: D([N("sink", "sink", "분포 안정", 0, 0), N("lost", "밀려난 내용", "사라짐", 1, 1), N("train", "학습 조건", "창 유무", 0, 2), N("other", "다른 최적화", "따로 확인", 1, 3, "accent")], "train", "other", ["other"]),
      takeaway: "**다른 최적화**는 창 층에서 따로 확인한다",
      narration: "학습 조건을 지켜도 양자화, cascade attention, prefix 공유 같은 다른 최적화는 따로 확인한다.",
      mentions: ["학습 조건", "다른 최적화"],
    },
  ],
};
