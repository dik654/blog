import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 본문 대응: overview, black-box, small-case, why, names, trace,
 * reservation-source, shared-kernels.
 * 숫자는 본문의 설명용 가정(pool 5,120 token, 입력 200·상한 1,000·실제 300)과 본문에 적은 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 장면 하나. links는 [from, to] 쌍이고 첫 쌍에만 움직이는 점을 둔다. */
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], links: [string, string][], highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: {
    nodes,
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.slice(0, 1).map(([from, to]) => ({ from, to, kind: "payload" as const })),
    highlight,
  },
  takeaway,
  narration,
  mentions,
});

export const TRT_OVERVIEW: ShortExplainerSpec = {
  id: "trt-overview",
  tag: "4개와 10개",
  question: "왜 수가 다를까?",
  scenes: [
    S("같은 조건", "자리와 요청이 똑같다", "5,120 token",
      [N("pool", "KV 자리", "5,120 token", 0, 0, "store"), N("req", "같은 요청", "200·1,000", 1, 1, "accent")],
      [["req", "pool"]], ["req"],
      "**KV 자리**와 **같은 요청**은 두 엔진이 같다",
      "KV 자리는 5,120 token이고 같은 요청은 프롬프트 200, 출력 한도 1,000이다. (가정)", ["KV 자리", "같은 요청"]),
    S("두 답", "4개냐 10개냐", "떼는 때가 다르다",
      [N("req", "같은 요청", "실제 300", 1, 0, "muted"), N("trt", "TensorRT-LLM", "4개", 0, 2, "accent"), N("v", "vLLM", "10개", 1, 2, "accent")],
      [["req", "trt"], ["req", "v"]], ["trt", "v"],
      "**TensorRT-LLM**은 4개, **vLLM**은 10개다",
      "TensorRT-LLM 기본 설정은 4개를 받고, vLLM은 끝난 시점 기준으로 10개를 담는다.", ["TensorRT-LLM", "vLLM"]),
    S("네 차이", "예약·배치·남기기·kernel", "글이 따라갈 것",
      [N("trt", "TensorRT-LLM", "4개", 0, 2, "muted"), N("v", "vLLM", "10개", 1, 2, "muted"), N("a", "예약·배치", "block 다루기", 0, 3, "accent"), N("c", "남기기·실행", "지우기·호출", 1, 3, "accent")],
      [["trt", "a"], ["v", "c"]], ["a", "c"],
      "**예약·배치**와 **남기기·실행**이 갈린다",
      "차이는 예약 시점과 block 배치, 다 쓴 block 남기기, attention kernel의 네 곳이다.", ["예약·배치", "남기기·실행"]),
  ],
};

export const TRT_BLACKBOX: ShortExplainerSpec = {
  id: "trt-blackbox",
  tag: "step의 결정",
  question: "매 step 무엇을?",
  scenes: [
    S("상자", "요청이 들어와 token이 나간다", "두 엔진 공통",
      [N("in", "요청", "대기·생성", 0, 0, "accent"), N("eng", "엔진", "한 step", 1, 1), N("out", "token", "요청마다 1개", 0, 2, "store")],
      [["in", "eng"], ["eng", "out"]], ["eng"],
      "**엔진**은 step마다 token을 하나씩 낸다",
      "요청이 들어오면 엔진은 step마다 GPU에서 모델을 한 번 돌려 token을 낸다.", ["요청", "엔진", "token"]),
    S("네 결정", "누구, 어디, 언제까지, 무엇으로", "step마다",
      [N("in", "요청", "대기·생성", 0, 0, "muted"), N("eng", "엔진", "한 step", 1, 1), N("who", "누구·어디", "태우기·자리", 0, 2, "accent"), N("keep", "언제·무엇", "남김·kernel", 1, 2, "accent")],
      [["eng", "who"], ["eng", "keep"]], ["who", "keep"],
      "**누구·어디**와 **언제·무엇**을 정한다",
      "누구를 태워 어디에 둘지는 scheduler와 메모리 관리자가, 언제까지 남기고 무엇으로 계산할지는 메모리 관리자와 kernel이 맡는다.", ["누구·어디", "언제·무엇"]),
    S("비교", "값이 아니라 자리와 순서", "출력 값은 같아야 한다",
      [N("v", "출력 값", "같아야 함", 0, 1, "muted"), N("p", "자리·순서", "비교 대상", 1, 2, "accent")],
      [["v", "p"]], ["p"],
      "비교할 것은 **자리·순서**다",
      "같은 모델과 sampling이면 출력 값은 같아야 하므로 자리·순서와 실행 방식을 본다.", ["출력 값", "자리·순서"]),
  ],
};

export const TRT_CASE: ShortExplainerSpec = {
  id: "trt-case",
  tag: "칸 세기",
  question: "몇 block일까?",
  scenes: [
    S("자르기", "같은 byte, 다른 칸 크기", "160 대 320",
      [N("pool", "pool", "5,120 token", 0, 0, "store"), N("t", "32칸 block", "160개", 0, 2, "accent"), N("v", "16칸 block", "320개", 1, 2)],
      [["pool", "t"], ["pool", "v"]], ["t", "v"],
      "**32칸 block**은 160개, **16칸 block**은 320개다",
      "pool은 같고 TensorRT-LLM은 32칸 block, vLLM은 16칸 block으로 자른다. (가정)", ["pool", "32칸 block", "16칸 block"]),
    S("예약량", "한도까지면 38 block", "실제로는 16",
      [N("max", "한도까지", "38 block", 0, 1, "accent"), N("real", "실제 500", "16 block", 1, 2, "store")],
      [["max", "real"]], ["max"],
      "**한도까지** 38, **실제 500**은 16 block이다",
      "한도까지면 1,200 token이라 38 block, 실제 500 token에서 멈추면 16 block이다.", ["한도까지", "실제 500"]),
    S("vLLM", "끝난 시점 32 block, 10개", "프롬프트는 13",
      [N("real", "실제 500", "16 block", 1, 2, "muted"), N("e", "vLLM 요청", "32 block", 0, 1), N("n", "동시 요청", "10개", 0, 3, "accent")],
      [["e", "n"]], ["n"],
      "320 block에 **동시 요청** 10개가 들어간다",
      "프롬프트 13 block에서 끝난 시점 32 block이 된 vLLM 요청은 320 block이면 동시 요청 10개다.", ["vLLM 요청", "동시 요청"]),
  ],
};

export const TRT_WHY: ShortExplainerSpec = {
  id: "trt-why",
  tag: "재계산",
  question: "내보내면 무엇이?",
  scenes: [
    S("생성 중", "150 token까지 만든 요청", "KV가 쌓였다",
      [N("r", "요청", "200+150", 0, 0, "accent"), N("kv", "KV", "350 token", 1, 1, "store")],
      [["r", "kv"]], ["kv"],
      "**KV**가 350 token 쌓였다",
      "요청은 프롬프트 200에 생성 150을 더해 KV 350 token을 쌓았다.", ["KV", "요청"]),
    S("내보냄", "칸을 돌려주면 KV가 사라진다", "자리가 모자랄 때",
      [N("kv", "KV", "사라짐", 1, 1, "warn"), N("free", "빈 칸", "다른 요청", 0, 2, "accent")],
      [["kv", "free"]], ["kv"],
      "**KV**는 사라지고 **빈 칸**이 생긴다",
      "자리가 모자라 내보내면 KV는 사라지고 빈 칸은 다른 요청이 쓴다.", ["KV", "빈 칸"]),
    S("재계산", "350 token을 다시 만든다", "그동안 출력 없음",
      [N("r", "요청", "다시 대기", 0, 0, "muted"), N("re", "재계산", "350 token", 1, 2, "warn")],
      [["r", "re"]], ["re"],
      "**재계산**하는 동안 token이 안 나온다",
      "돌아온 요청은 350 token을 재계산한다. 재사용 장치에 앞부분이 남으면 줄 수 있다.", ["재계산", "요청"]),
  ],
};

export const TRT_NAMES: ShortExplainerSpec = {
  id: "trt-names",
  tag: "원문 이름",
  question: "뭐라고 부를까?",
  scenes: [
    S("수용", "끝까지 예약이냐 한 step이냐", "capacity scheduler",
      [N("g", "끝까지 예약", "GUARANTEED", 0, 1, "accent"), N("m", "한 step 몫", "MAX_UTIL", 1, 1), N("cs", "수용 판단", "scheduler", 1, 0, "muted")],
      [["cs", "g"], ["cs", "m"]], ["g", "m"],
      "**끝까지 예약**이 TensorRT-LLM의 기본값이다",
      "끝까지 예약은 GUARANTEED_NO_EVICT, 한 step 몫은 MAX_UTILIZATION이고 수용 판단은 capacity scheduler가 한다.", ["끝까지 예약", "한 step 몫", "수용 판단"]),
    S("내보내기", "pause와 선점", "같은 방향",
      [N("g", "끝까지 예약", "vLLM엔 없음", 0, 1, "muted"), N("m", "pause", "TensorRT-LLM", 0, 2), N("p", "선점", "vLLM", 1, 2)],
      [["m", "p"]], ["m", "p"],
      "**pause**와 **선점**은 같은 방향이다",
      "MAX_UTILIZATION의 pause와 vLLM의 선점은 방향이 같고, vLLM에는 끝까지 예약 모드가 없다.", ["pause", "선점"]),
    S("block", "block 크기 이름과 순서 규칙", "32와 16",
      [N("t", "block 크기", "32·16", 0, 1, "store"), N("ifb", "context 먼저", "IFB 규칙", 1, 2, "accent")],
      [["t", "ifb"]], ["ifb"],
      "IFB는 **context 먼저** 놓는다",
      "block 크기 기본값은 32 token과 16 token이다. TensorRT-LLM의 입력은 context 먼저 놓는다.", ["block 크기", "context 먼저"]),
  ],
};

export const TRT_TRACE: ShortExplainerSpec = {
  id: "trt-trace",
  tag: "다섯째 요청",
  question: "왜 기다릴까?",
  scenes: [
    S("기존 먼저", "실행 중인 4개의 몫을 뗀다", "38 × 4",
      [N("run", "실행 4개", "38씩", 0, 0, "accent"), N("free", "남은 칸", "8 block", 1, 1, "store")],
      [["run", "free"]], ["free"],
      "**실행 4개**를 떼면 **남은 칸**은 8이다",
      "실행 4개의 몫 152 block을 먼저 떼면 남은 칸은 8 block이다.", ["실행 4개", "남은 칸"]),
    S("새 요청", "38이 필요한데 8뿐", "break",
      [N("free", "남은 칸", "8 block", 1, 1, "store"), N("r5", "다섯째", "38 필요", 0, 2, "warn")],
      [["r5", "free"]], ["r5"],
      "**다섯째**에서 반복이 멈춘다",
      "다섯째는 38 block이 필요해 남은 칸 8로는 부족하고, 여섯째는 이번 step에 보지 않는다.", ["다섯째", "남은 칸"]),
    S("반환", "하나가 끝나면 38이 풀린다", "빈 칸 46",
      [N("done", "끝난 요청", "38 반환", 0, 0, "muted"), N("free", "남은 칸", "46 block", 1, 1, "accent"), N("r5", "다섯째", "입장", 0, 2)],
      [["done", "free"], ["free", "r5"]], ["free", "r5"],
      "**남은 칸** 46이면 **다섯째**가 들어온다",
      "300 token에서 끝난 요청은 16만 썼지만 걸린 38이 모두 풀려 남은 칸이 46이 된다.", ["끝난 요청", "남은 칸", "다섯째"]),
  ],
};

export const TRT_SOURCE: ShortExplainerSpec = {
  id: "trt-source",
  tag: "원문 확인",
  question: "코드는 어떻게 셀까?",
  scenes: [
    S("남은 몫", "프롬프트 6 + 생성 32", "kvCacheManager",
      [N("p", "프롬프트", "6 block", 0, 0), N("g", "생성 몫", "32 block", 1, 0), N("sum", "남은 몫", "38", 1, 2, "accent")],
      [["p", "sum"], ["g", "sum"]], ["sum"],
      "**남은 몫**은 6+32=38이다",
      "프롬프트 6 block과 생성 몫 32 block을 더해 남은 몫 38이 나온다.", ["프롬프트", "생성 몫", "남은 몫"]),
    S("수용", "모자라면 break", "capacityScheduler",
      [N("sum", "남은 몫", "38", 1, 2, "muted"), N("chk", "수용 검사", "445행", 0, 1, "accent")],
      [["sum", "chk"]], ["chk"],
      "**수용 검사**가 실패하면 반복이 끝난다",
      "실행 중 요청의 남은 몫을 먼저 빼고, 새 요청의 수용 검사가 실패하면 break한다.", ["수용 검사", "남은 몫"]),
    S("다른 길", "이번 step 몫만 받는다", "vLLM·MAX_UTIL",
      [N("v", "한 step 몫", "allocate", 0, 1), N("x", "모자람", "마지막 요청", 1, 2, "warn")],
      [["v", "x"]], ["x"],
      "**모자람**은 가장 늦은 요청을 내보낸다",
      "한 step 몫만 받는 쪽은 모자람이 생기면 가장 늦게 들어온 요청을 내보낸다.", ["한 step 몫", "모자람"]),
  ],
};

export const TRT_SHARED: ShortExplainerSpec = {
  id: "trt-shared",
  tag: "남는 차이",
  question: "무엇이 남을까?",
  scenes: [
    S("공유", "kernel은 엔진 사이를 오간다", "XQA·trtllm_mha",
      [N("k", "GPU kernel", "함께 씀", 0, 0, "accent"), N("v", "vLLM·SGLang", "배치 읽기", 1, 1)],
      [["k", "v"]], ["k"],
      "**GPU kernel**은 여러 엔진에서 돌 수 있다",
      "XQA는 vLLM·SGLang 식 배치를 읽고, SGLang은 trtllm_mha를 고를 수 있다.", ["GPU kernel", "vLLM·SGLang"]),
    S("정책", "남는 것은 kernel 앞의 결정", "예약·배치·제거",
      [N("k", "GPU kernel", "함께 씀", 0, 0, "muted"), N("p", "메모리 정책", "4와 10", 1, 2, "accent")],
      [["k", "p"]], ["p"],
      "4와 10은 **메모리 정책**에서 나온다",
      "같은 GPU kernel을 써도 요청 수 4와 10은 메모리 정책이 만든다.", ["GPU kernel", "메모리 정책"]),
    S("선택", "출력 길이와 복사 빈도", "고르는 기준",
      [N("p", "메모리 정책", "4와 10", 1, 2, "muted"), N("a", "한도 ≈ 실제", "끝까지 예약", 0, 1), N("b", "한도 ≫ 실제", "한 step", 0, 3)],
      [["p", "a"], ["p", "b"]], ["a", "b"],
      "**한도 ≈ 실제**면 끝까지 예약이 맞다",
      "한도 ≈ 실제면 끝까지 예약, 한도 ≫ 실제면 한 step, 잦은 offload면 block 우선 배치를 본다.", ["한도 ≈ 실제", "한도 ≫ 실제"]),
  ],
};
