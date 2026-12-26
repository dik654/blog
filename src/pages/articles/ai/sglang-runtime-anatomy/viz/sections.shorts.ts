import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 본문 대응: black-box, small-case, why, names, request-trace,
 * admission-source, overlap-edges, backends, paper-sglang-v04, boundary.
 * 숫자는 본문의 설명용 가정(4,096칸, 입력 200·상한 1,000)과 본문에 적은 출처 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 장면 하나. links는 [from, to] 쌍이고 첫 쌍에만 움직이는 점을 둔다. */
const S = (
  label: string,
  title: string,
  subtitle: string,
  nodes: ShortNode[],
  links: [string, string][],
  highlight: string[],
  takeaway: string,
  narration: string,
  mentions: string[],
): ShortScene => ({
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

export const SGL_BLACKBOX: ShortExplainerSpec = {
  id: "sgl-blackbox",
  tag: "SGLang 상자",
  question: "매 step 무엇을 정할까?",
  scenes: [
    S("입력", "scheduler가 세 가지를 받는다", "대기열·빈 칸·출력 수",
      [N("in", "대기열", "빈 칸·출력 수", 0, 0, "accent"), N("sch", "scheduler", "매 step 반복", 1, 1)],
      [["in", "sch"]], ["in"],
      "**대기열**과 빈 칸, 출력 수가 들어온다",
      "scheduler는 대기열, 빈 칸 수, 실행 중 요청의 출력 수를 매 step 받는다.", ["대기열", "scheduler", "빈 칸", "출력 수"]),
    S("결정", "세 질문에 답한다", "받기·쓰기·빼기",
      [N("sch", "scheduler", "세 질문", 1, 1, "accent"), N("a", "새로 받기", "몇 개를", 0, 2), N("b", "칸 배정", "어느 칸에", 1, 2), N("in", "빼기", "누구를", 0, 3)],
      [["sch", "a"], ["sch", "b"]], ["sch"],
      "**scheduler**는 받기·칸 배정·빼기를 정한다",
      "scheduler는 새로 받기의 개수와 칸 배정의 자리, 빼기의 대상을 정한다.", ["scheduler", "새로 받기", "칸 배정", "빼기"]),
    S("출력", "batch와 돌려보낼 목록이 나간다", "가중치는 상자 밖",
      [N("sch", "scheduler", "세 질문", 1, 1, "muted"), N("batch", "GPU batch", "이번 step", 0, 2, "accent"), N("back", "대기열로", "뺀 요청", 1, 3, "warn")],
      [["sch", "batch"], ["sch", "back"]], ["batch", "back"],
      "나가는 것은 **GPU batch**와 **대기열로** 보낼 요청이다",
      "결과는 GPU batch와 대기열로 보낼 요청 목록이다. 가중치나 attention 계산법은 이 상자의 질문이 아니다.", ["GPU batch", "대기열로"]),
  ],
};

export const SGL_CASE: ShortExplainerSpec = {
  id: "sgl-case",
  tag: "4,096칸",
  question: "몇 개가 들어갈까?",
  scenes: [
    S("끝까지", "끝까지 예약하면 3개", "1,200칸씩 (가정)",
      [N("req", "요청", "200+1,000", 0, 0, "accent"), N("full", "끝까지 예약", "3개", 1, 1)],
      [["req", "full"]], ["full"],
      "**끝까지 예약**은 3개에서 멈춘다",
      "요청마다 1,200칸을 잡는 끝까지 예약은 3개가 들어간다. 실제로는 1,500칸만 쓴다.", ["요청", "끝까지 예약", "3개"]),
    S("이번만", "이번 칸만 세면 20개", "곧 선점한다",
      [N("req", "요청", "입력 200", 0, 0, "muted"), N("now", "이번 칸만", "20개, +20칸", 0, 2, "accent"), N("full", "끝까지 예약", "3개", 1, 1, "muted")],
      [["req", "now"]], ["now"],
      "**이번 칸만** 세면 20개가 들어오지만 곧 뺀다",
      "이번 칸만 세면 20개가 들어가지만, 다섯 번째 decode에서 요청 하나를 빼야 한다.", ["이번 칸만", "20개"]),
    S("SGLang", "SGLang은 3개에서 4개로", "남은 출력 ×0.7",
      [N("req", "요청", "D 도착", 0, 0), N("ratio", "비율 장부", "3개→4개", 1, 3, "accent"), N("full", "끝까지 예약", "3개", 1, 1, "muted"), N("now", "이번 칸만", "20개, +20칸", 0, 2, "muted")],
      [["req", "ratio"]], ["ratio"],
      "**비율 장부**는 둘째 회에 D를 받아 4개가 된다",
      "비율 장부는 실행 중 요청의 남은 출력에 0.7을 곱한다. 첫 회 3개에서 둘째 회에 D가 들어와 4개가 된다.", ["비율 장부", "4개"]),
  ],
};

export const SGL_WHY: ShortExplainerSpec = {
  id: "sgl-why",
  tag: "추측의 값",
  question: "무엇을 포기하나?",
  scenes: [
    S("모름", "출력 길이는 끝 token에서야 안다", "아는 것은 상한뿐",
      [N("limit", "상한", "1,000", 0, 0, "accent"), N("len", "실제 길이", "모른다", 1, 1, "warn")],
      [["limit", "len"]], ["len"],
      "서버가 아는 것은 **상한**뿐이다",
      "서버는 상한 1,000만 안다. 실제 길이는 끝 token이 나올 때 드러난다.", ["상한", "실제 길이"]),
    S("두 끝", "많이 잡으면 놀고, 적게 잡으면 뺀다", "동시성 대 재계산",
      [N("len", "실제 길이", "모른다", 1, 1, "muted"), N("full", "끝까지 예약", "2,596칸 빔", 0, 2), N("now", "이번 칸만", "다시 계산", 1, 3, "warn")],
      [["len", "full"], ["len", "now"]], ["full", "now"],
      "**끝까지 예약**은 칸이 놀고 **이번 칸만**은 다시 계산한다",
      "끝까지 예약은 2,596칸이 빈 채 다른 요청을 세워 둔다. 이번 칸만 잡으면 빼고 다시 계산해야 한다.", ["끝까지 예약", "이번 칸만", "2,596"]),
    S("가운데", "일부만 세고 틀리면 고친다", "세 도구가 필요하다",
      [N("len", "비율 장부", "일부만 예약", 0, 0, "accent"), N("full", "잘게 나눈 칸", "빈자리 적게", 1, 1), N("now", "두 규칙", "비율·뺄 순서", 0, 2)],
      [["len", "full"], ["len", "now"]], ["len"],
      "**비율 장부**는 잘게 나눈 칸과 두 규칙이 필요하다",
      "비율 장부에는 잘게 나눈 칸과, 비율을 고치고 뺄 요청을 고르는 두 규칙이 있어야 한다.", ["비율 장부", "잘게 나눈 칸", "두 규칙"]),
  ],
};

export const SGL_NAMES: ShortExplainerSpec = {
  id: "sgl-names",
  tag: "원문 이름",
  question: "원문은 뭐라 부르나?",
  scenes: [
    S("저장소", "표는 번호를 적고 pool은 KV를 담는다", "2단 KV pool",
      [N("tab", "req_to_token", "칸 번호 표", 0, 0, "accent"), N("pool", "token_to_kv", "K·V 칸", 1, 1, "store")],
      [["tab", "pool"]], ["tab", "pool"],
      "**req_to_token**이 **token_to_kv**의 칸을 가리킨다",
      "요청의 행에 칸 번호를 적는 표가 req_to_token이고, KV를 담는 저장소가 token_to_kv pool이다.", ["req_to_token", "token_to_kv"]),
    S("장부", "비율과 retract", "미래 몫과 되돌리기",
      [N("ratio", "비율", "new_token_ratio", 0, 0, "accent"), N("ret", "retract", "대기열로", 1, 1, "warn"), N("pool", "token_to_kv", "칸 반환", 1, 2, "muted")],
      [["ret", "pool"]], ["ratio", "ret"],
      "**new_token_ratio**로 줄여 세고 틀리면 **retract**한다",
      "new_token_ratio는 실행 중 요청의 남은 출력에 곱한다. 칸이 없으면 retract가 요청을 빼고 KV를 돌려받는다.", ["new_token_ratio", "retract"]),
    S("반복문", "CPU 일을 GPU 계산에 겹친다", "overlap scheduler",
      [N("ratio", "비율", "new_token_ratio", 0, 0, "muted"), N("cpu", "CPU", "overlap n−1", 0, 2, "accent"), N("gpu", "GPU", "step n", 1, 2, "store")],
      [["cpu", "gpu"]], ["cpu"],
      "**overlap** scheduler는 CPU와 GPU를 겹친다",
      "overlap scheduler는 GPU가 step n을 도는 동안 CPU가 앞 결과를 처리하고 다음 batch를 고른다.", ["overlap", "GPU", "CPU"]),
  ],
};

export const SGL_TRACE: ShortExplainerSpec = {
  id: "sgl-trace",
  tag: "요청 D",
  question: "D는 어떤 길을 가나?",
  scenes: [
    S("심사", "남은 1,398.1칸에 1,201칸", "빈 칸 3,496",
      [N("d", "요청 D", "1,201칸", 0, 0, "accent"), N("left", "남은 몫", "1,398.1칸", 1, 1)],
      [["d", "left"]], ["d"],
      "**요청 D**는 **남은 몫**보다 작아 들어간다",
      "요청 D의 1,201칸은 남은 몫 1,398.1칸보다 작다.", ["요청 D", "남은 몫"]),
    S("배정", "행 하나와 200칸을 받는다", "0~199열에 번호",
      [N("d", "요청 D", "입력 200", 0, 0), N("row", "D행", "번호 200개", 0, 2, "accent"), N("pool", "칸 200개", "32층 K·V", 1, 2, "store")],
      [["d", "row"], ["row", "pool"]], ["row", "pool"],
      "**D행**의 번호가 **칸 200개**를 가리킨다",
      "allocator가 칸 200개를 내주면 번호가 D행에 적히고, prefill이 그 칸에 KV를 쓴다.", ["D행", "칸 200개"]),
    S("반환", "끝 token이면 500칸을 돌려준다", "300번째 출력",
      [N("row", "D행", "500칸", 0, 2, "muted"), N("free", "반환", "radix에 남김", 1, 3, "accent")],
      [["row", "free"]], ["free"],
      "출력 300에서 **D행**과 500칸이 **반환**된다",
      "300번째 출력이 끝 token이면 D행이 끝나고 500칸이 반환된다. radix cache를 켜면 칸은 tree에 남는다.", ["D행", "반환", "radix"]),
  ],
};

export const SGL_ADMIT: ShortExplainerSpec = {
  id: "sgl-admit",
  tag: "수용 장부",
  question: "누구를 어떻게 세나?",
  scenes: [
    S("새 요청", "새 요청은 전체 몫", "200+1,000+1",
      [N("new", "새 요청", "1,201칸", 0, 0, "accent"), N("gate", "심사", "엄격한 부등식", 1, 2)],
      [["new", "gate"]], ["new"],
      "**새 요청**은 비율 없이 1,201칸이다",
      "새 요청은 입력 200, 출력 상한 1,000, page 1칸을 더한 1,201칸으로 심사한다.", ["새 요청", "심사", "1,201"]),
    S("실행 중", "실행 중 요청은 비율을 곱한다", "999×0.7=699.3",
      [N("new", "새 요청", "1,201칸", 0, 0, "muted"), N("run", "실행 중", "699.3칸씩", 0, 1, "accent"), N("gate", "심사", "남은 몫 비교", 1, 2)],
      [["run", "gate"]], ["run"],
      "**실행 중** 요청만 699.3칸으로 줄여 센다",
      "실행 중 요청 셋은 699.3칸씩 2,097.9칸이 심사에서 먼저 빠진다.", ["실행 중", "699.3", "심사"]),
    S("판정", "남은 몫보다 작아야 들어간다", "D 수용, E 대기",
      [N("gate", "심사", "남은 1,398.1", 1, 2), N("d", "D", "1,201 < 남음", 0, 2, "accent"), N("e", "E", "197.1만 남음", 0, 3, "warn")],
      [["gate", "d"], ["gate", "e"]], ["d", "e"],
      "**D**는 들어가고 **E**는 197.1칸에 막힌다",
      "D를 받으면 남은 몫이 197.1칸이 되어 E는 들어가지 못한다.", ["D", "E", "197.1"]),
  ],
};

export const SGL_EDGE: ShortExplainerSpec = {
  id: "sgl-edge",
  tag: "끝 판정",
  question: "끝난 걸 언제 알까?",
  scenes: [
    S("늦음", "결과는 한 step 늦게 읽는다", "step 2는 이미 제출",
      [N("x", "요청 X", "step 1에서 EOS", 0, 0, "accent"), N("s2", "step 2", "X를 포함", 1, 1, "warn")],
      [["x", "s2"]], ["s2"],
      "**요청 X**는 **step 2**에 한 번 더 들어간다",
      "요청 X가 step 1에서 EOS를 뽑아도 step 2는 이미 제출돼 token 하나를 더 계산하고 버린다.", ["요청 X", "step 2"]),
    S("길이", "길이로 끝날 요청은 미리 뺀다", "max_new_tokens",
      [N("x", "요청 X", "EOS", 0, 0, "muted"), N("len", "길이 상한", "미리 셈", 0, 2, "accent"), N("next", "다음 batch", "제외", 1, 2)],
      [["len", "next"]], ["len"],
      "**길이 상한**은 미리 알아 **다음 batch**에서 뺀다",
      "길이 상한에 닿을 요청은 token 값과 상관없이 셀 수 있어 다음 batch에서 뺀다.", ["길이 상한", "다음 batch"]),
    S("끄기", "일부 경우는 결과부터 처리한다", "겹치기 해제",
      [N("x", "겹치기 끄기", "결과 먼저", 0, 2, "accent"), N("len", "연속 prefill", "환경 변수", 1, 1), N("next", "문법+투기", "일부 경우", 1, 3)],
      [["len", "x"], ["next", "x"]], ["x"],
      "**겹치기 끄기**는 두 조건에서만 일어난다",
      "연속 prefill에서 겹치기 끄기는 환경 변수로만 켜지고, 문법+투기 조합의 일부 batch도 결과부터 처리한다.", ["겹치기 끄기", "연속 prefill", "문법+투기"]),
  ],
};

export const SGL_BACKEND: ShortExplainerSpec = {
  id: "sgl-backend",
  tag: "커널과 장부",
  question: "엔진의 성격은?",
  scenes: [
    S("커널", "attention 커널은 고를 수 있다", "--attention-backend",
      [N("eng", "SGLang", "서버 인자", 0, 0), N("ker", "커널", "갈아 끼움", 1, 1, "accent")],
      [["eng", "ker"]], ["ker"],
      "**커널**은 인자로 바꾸는 부품이다",
      "SGLang은 triton, fa3, flashinfer, trtllm_mha 등에서 커널을 고른다. 기본값은 None이다.", ["SGLang", "커널", "trtllm_mha"].slice(0, 2)),
    S("공유", "커널은 엔진끼리 나눠 쓰기도 한다", "trtllm_mha",
      [N("eng", "SGLang", "서버 인자", 0, 0), N("ker", "커널", "TensorRT 계열", 1, 1, "accent"), N("other", "TensorRT-LLM", "같은 계열", 1, 2, "muted")],
      [["other", "ker"]], ["other"],
      "**TensorRT-LLM** 계열 커널도 부를 수 있다",
      "이름에서 보이듯 SGLang은 TensorRT-LLM 계열의 커널도 쓴다.", ["SGLang", "TensorRT-LLM", "커널"]),
    S("장부", "엔진을 가르는 것은 장부와 반복문", "기본값 여섯 개",
      [N("eng", "SGLang", "서버 인자", 0, 0), N("book", "장부·반복문", "엔진의 성격", 0, 2, "accent"), N("ker", "커널", "부품", 1, 1, "muted")],
      [["eng", "book"]], ["book"],
      "**장부·반복문**이 엔진의 성격을 만든다",
      "page 크기, 수용 보수성, 겹치기 같은 인자는 장부·반복문을 바꾼다.", ["장부·반복문"]),
  ],
};

export const SGL_V04: ShortExplainerSpec = {
  id: "sgl-v04",
  tag: "v0.4 발표",
  question: "1.1배는 누구 값?",
  scenes: [
    S("발상", "CPU 일을 GPU 계산에 겹친다", "NanoFlow에서",
      [N("nano", "NanoFlow", "발상의 출처", 0, 0), N("v04", "SGLang v0.4", "2024년 12월", 1, 1, "accent")],
      [["nano", "v04"]], ["v04"],
      "**SGLang v0.4**가 겹치기를 발표했다",
      "SGLang v0.4 글은 NanoFlow의 발상으로 CPU 일을 GPU 계산에 겹쳤다고 밝힌다.", ["SGLang v0.4", "NanoFlow"]),
    S("보고", "1.1배와 1.3배를 보고했다", "저자가 잰 값",
      [N("v04", "SGLang v0.4", "자기보고", 1, 1), N("gain", "1.1배", "이전 버전 대비", 0, 2, "accent"), N("gain2", "1.3배", "다른 엔진 대비", 1, 2)],
      [["v04", "gain"], ["v04", "gain2"]], ["gain", "gain2"],
      "보고값은 **1.1배**와 **1.3배**다",
      "저자 조건에서 이전 버전의 1.1배, 다른 기준 엔진의 1.3배 처리량을 보고했다.", ["1.1배", "1.3배"]),
    S("경계", "지금 버전에서 다시 잰 값이 아니다", "가정 1.2배와 별개",
      [N("v04", "SGLang v0.4", "자기보고", 1, 1, "muted"), N("now", "고정 commit", "구조만 확인", 1, 3, "accent"), N("gain", "1.1배", "재측정 아님", 0, 2, "warn")],
      [["v04", "now"]], ["now"],
      "**고정 commit**에서는 구조만 다시 확인했다",
      "고정 commit에서 확인한 것은 반복문의 구조이고 1.1배는 다시 재지 않았다.", ["고정 commit", "1.1배"]),
  ],
};

export const SGL_BOUNDARY: ShortExplainerSpec = {
  id: "sgl-boundary",
  tag: "장부 고르기",
  question: "어느 장부를 쓸까?",
  scenes: [
    S("상한", "상한까지 가면 끝까지 예약", "되돌림 없음",
      [N("w1", "상한 근처", "되돌림 금지", 0, 0, "accent"), N("full", "끝까지 예약", "비율 1.0", 1, 1), N("cost", "되돌림", "없음", 0, 2, "muted")],
      [["w1", "full"]], ["full"],
      "**상한 근처** 출력은 **끝까지 예약**이 맞다",
      "상한 근처까지 가고 되돌림이 없어야 하면 끝까지 예약이 맞다.", ["상한 근처", "끝까지 예약"]),
    S("짧음", "짧고 재계산을 견디면 이번 칸만", "동시성 최대",
      [N("w1", "상한 근처", "되돌림 금지", 0, 0, "muted"), N("full", "끝까지 예약", "비율 1.0", 1, 0, "muted"), N("w2", "짧은 출력", "재계산 허용", 0, 1, "accent"), N("now", "이번 칸만", "동시성 최대", 1, 1)],
      [["w2", "now"]], ["now"],
      "**짧은 출력**은 **이번 칸만**이 가장 많이 받는다",
      "짧은 출력이고 재계산을 견딜 수 있으면 이번 칸만 잡는 장부가 동시성을 가장 많이 얻는다.", ["짧은 출력", "이번 칸만"]),
    S("들쭉", "들쭉날쭉하면 비율 장부", "재계산 비용도 본다",
      [N("w1", "상한 근처", "되돌림 금지", 0, 0, "muted"), N("w2", "짧은 출력", "재계산 허용", 0, 1, "muted"), N("w3", "들쭉날쭉", "길이 편차", 0, 2, "accent"), N("ratio", "비율 장부", "스스로 조정", 1, 2)],
      [["w3", "ratio"]], ["ratio"],
      "**들쭉날쭉**하면 **비율 장부**가 사이를 찾는다",
      "길이가 들쭉날쭉하면 비율 장부가 맞춰 간다. retract는 계산을 버리므로 첫 token 목표도 함께 본다.", ["들쭉날쭉", "비율 장부"]),
  ],
};
