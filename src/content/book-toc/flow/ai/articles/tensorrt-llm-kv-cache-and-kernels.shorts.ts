// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 picture, 장면 5 why, 장면 6 names,
// 장면 7 trace, 장면 8 reservation-source, 장면 9 pool-layout, 장면 10 reuse, 장면 11 retention,
// 장면 12 attention-op, 장면 13 xqa, 장면 14 shared-kernels
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/tensorrt-llm-kv-cache-and-kernels. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 요청 하나(입력 200·상한 1,000·실제 300, 설명용 가정)다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "TensorRT"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const Q = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const N = (id: string, label: string, role: string, col: 0 | 1, row: 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM },
  takeaway,
  narration,
  mentions,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-trtllm",
  tag: "엔진 곁가지",
  question: "왜 4개와 10개일까?",
  scenes: [
    S("갈라짐", "같은 pool에 4개냐 10개냐", "엔진 비교에서 갈라짐",
      [Q("200·상한 1,000"), N("pool", "KV 자리", "5,120 token", 1, 1, "store")], "req", "pool", ["req"],
      "**요청 하나**를 **KV 자리**에 몇 개 넣을까",
      "요청 하나를 KV 자리 5,120 token에 넣는데 TensorRT-LLM은 4개, vLLM은 10개를 받는다. (가정)", ["요청 하나", "KV 자리"]),
    S("네 결정", "step마다 엔진이 정하는 것", "누구·어디·언제·무엇",
      [Q("대기열"), N("eng", "엔진", "네 가지 결정", 1, 1, "accent")], "req", "eng", ["eng"],
      "**엔진**은 step마다 네 가지를 정한다",
      "요청 하나를 태울지, 어디에 둘지, 언제까지 남길지, 어떻게 계산할지를 엔진이 정한다.", ["요청 하나", "엔진"]),
    S("칸 세기", "한도까지 38, 실제 16 block", "32 token block",
      [Q("실제 300"), N("max", "한도까지", "38 block", 0, 2, "accent"), N("real", "실제 사용", "16 block", 1, 2, "store")], "max", "real", ["max"],
      "**한도까지**는 38 block, **실제 사용**은 16이다",
      "요청 하나는 한도까지면 38 block인데 실제 사용은 16 block이다.", ["요청 하나", "한도까지", "실제 사용"]),
    S("그림", "미리 떼거나 그때 받거나", "빈칸 88, 아니면 내보냄",
      [Q("같은 요청"), N("pre", "미리 예약", "4개", 0, 1, "accent"), N("lazy", "그때 받기", "10개", 1, 1, "accent")], "req", "pre", ["pre", "lazy"],
      "**미리 예약**은 4개, **그때 받기**는 10개다",
      "미리 예약은 88칸을 비워 둔 채 4개를 받고, 그때 받기는 10개를 받는 대신 내보낼 수 있다.", ["미리 예약", "그때 받기"]),
    S("대가", "내보내면 350 token을 다시", "150 만든 뒤",
      [Q("150 생성", "warn"), N("re", "재계산", "350 token", 1, 2, "warn")], "req", "re", ["re"],
      "**재계산**이 내보내기의 대가다",
      "150 token을 만든 요청 하나가 밀려나면 350 token의 KV를 재계산한다.", ["요청 하나", "재계산"]),
    S("이름", "GUARANTEED_NO_EVICT", "vLLM은 선점",
      [Q("수용 정책", "base"), N("g", "끝까지 예약", "기본값", 0, 1, "accent"), N("m", "선점", "vLLM", 1, 1)], "req", "g", ["g"],
      "**끝까지 예약**이 TensorRT-LLM의 기본값이다",
      "끝까지 예약의 이름은 GUARANTEED_NO_EVICT다. vLLM은 그때 받다가 모자라면 선점한다.", ["끝까지 예약", "선점"]),
    S("추적", "다섯째는 38이 없어 대기", "남은 8 block",
      [Q("다섯째", "warn"), N("free", "남은 칸", "8 block", 1, 2, "store")], "req", "free", ["free"],
      "**남은 칸** 8에 38은 못 들어간다",
      "다섯째 요청 하나는 38 block이 필요한데 남은 칸이 8이라 기다린다.", ["요청 하나", "남은 칸"]),
    S("원문", "코드가 6+32=38을 센다", "681cff1",
      [Q("200+1,000", "base"), N("calc", "남은 몫", "6+32=38", 1, 1, "accent")], "req", "calc", ["calc"],
      "코드의 **남은 몫**도 상한까지다",
      "요청 하나의 남은 몫은 프롬프트 6과 생성 32를 더한 38이고 실제 300은 모른다.", ["요청 하나", "남은 몫"]),
    S("배치", "block 하나가 80층을 담는다", "1조각 대 160조각",
      [Q("32 token", "base"), N("t", "block 우선", "10 MiB 1개", 0, 2, "accent"), N("v", "층별 tensor", "160조각", 1, 2)], "req", "t", ["t", "v"],
      "**block 우선**은 한 번, **층별 tensor**는 160번이다",
      "요청 하나의 32 token KV는 block 우선이면 10 MiB 한 덩어리, 층별 tensor면 160조각이다.", ["요청 하나", "block 우선", "층별 tensor"]),
    S("재사용", "앞 52 token이 같으면", "52 대 48",
      [Q("새 요청", "base"), N("copy", "20칸 복사", "52 재사용", 0, 1, "accent"), N("full", "full block", "48 재사용", 1, 1)], "req", "copy", ["copy"],
      "**20칸 복사**로 52 token을 다 쓴다",
      "새 요청 하나의 앞 52 token이 같으면 20칸 복사 쪽은 52, full block 쪽은 48을 재사용한다.", ["요청 하나", "20칸 복사", "full block"]),
    S("남기기", "낮은 우선순위부터 지운다", "하한 이상은 호스트",
      [Q("다 씀", "muted"), N("host", "호스트", "35는 내림", 0, 2, "store"), N("del", "지움", "10은 버림", 1, 2, "warn")], "req", "host", ["host", "del"],
      "**호스트**로 내리거나 **지움**이다",
      "요청 하나가 남긴 block은 우선순위가 하한 이상이면 호스트로 가고 낮으면 지움이다.", ["요청 하나", "호스트", "지움"]),
    S("kernel", "RoPE·KV 쓰기를 한 번에", "attention 앞",
      [Q("층 하나", "base"), N("pre", "전처리 하나", "RoPE·쓰기", 1, 1, "accent"), N("fmha", "attention", "fused MHA", 1, 2)], "req", "pre", ["pre"],
      "**전처리 하나**가 attention 앞의 일을 묶는다",
      "요청 하나의 RoPE와 KV 쓰기를 전처리 하나에 묶고 attention으로 넘긴다.", ["요청 하나", "전처리 하나", "attention"]),
    S("생성", "query 8개가 KV를 한 번에", "XQA",
      [Q("decode", "base"), N("xqa", "XQA", "8행 함께", 1, 1, "accent"), N("kv", "KV head", "250 KiB", 1, 2, "store")], "kv", "xqa", ["xqa"],
      "**XQA**는 **KV head**를 한 번만 요청한다",
      "요청 하나의 decode에서 XQA가 KV head를 한 번 읽어 8행에 곱한다. 16행 중 8행은 빈다.", ["요청 하나", "XQA", "KV head"]),
    S("남는 것", "kernel은 공유, 정책은 남는다", "4와 10의 이유",
      [Q("4개·10개"), N("k", "kernel", "빌려 씀", 0, 2, "muted"), N("p", "메모리 정책", "엔진 몫", 1, 2, "accent")], "p", "req", ["p"],
      "**메모리 정책**이 받는 수를 정한다",
      "kernel은 빌려 쓸 수 있어도 요청 하나를 몇 개 받는지는 메모리 정책이 정한다.", ["kernel", "요청 하나", "메모리 정책"]),
  ],
};
