import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: ../../hybrid-attention-serving/Capacity.tsx(#capacity, #capacity-sliding, #capacity-logs)와 ../../llm-serving-capacity.tsx 머리 계산 장부.
 * 숫자는 모두 (가정): 남은 KV 예산 80 GiB, max_model_len 65,536, BF16, Gemma 4 31B 880 KiB/token, Muse Glimmer 30B 52 KiB/token.
 * 절 머리: overview(CAPACITY_BUDGET_SHORT), #log-judge(LOG_JUDGE_SHORT), #capacity(CAPACITY_FLOW_SHORT).
 * 절 안 세 묶음: KV 용량 식(CAPACITY_FORMULA_SHORT), cache group 할당 비교(CACHE_GROUP_SHORT), 로그 두 줄 읽기(LOG_TWO_LINES_SHORT).
 */

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const CAPACITY_FORMULA_SHORT: ShortExplainerSpec = {
  id: "llm-cap-formula",
  tag: "KV 용량 식 (가정)",
  question: "80 GiB는 몇 배일까?",
  scenes: [
    {
      label: "재료",
      title: "세 재료를 먼저 놓는다",
      subtitle: "Gemma 4 31B, 모든 층 full",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[0], R[0], "store"), N("tok", "token 하나", "880 KiB", C[1], R[0]), N("req", "요청 하나", "65,536 token", C[1], R[1])],
        highlight: ["budget", "tok", "req"],
      },
      takeaway: "**KV 예산**, **token 하나**, **요청 하나**가 재료다",
      narration: "남은 KV 예산 80 GiB, token 하나의 KV 880 KiB, 요청 하나의 최대 길이 65,536 token이 재료다. 모두 가정한 값이다.",
      mentions: ["KV 예산", "token 하나", "요청 하나"],
    },
    {
      label: "나눗셈",
      title: "예산을 token byte로 나누면 token 칸이 된다",
      subtitle: "83,886,080 KiB ÷ 880 KiB",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "880 KiB", C[1], R[0], "muted"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 95,325", C[0], R[1], "accent")],
        edges: [{ from: "budget", to: "slots" }],
        pulses: [{ from: "budget", to: "slots", kind: "payload" }],
        highlight: ["slots"],
      },
      takeaway: "나눈 몫이 **token 칸** 약 95,325개다",
      narration: "80 GiB를 KiB로 바꾼 83,886,080을 880으로 나누면 token 칸이 약 95,325개 나온다.",
      mentions: ["token 칸"],
    },
    {
      label: "배수",
      title: "요청 길이로 다시 나눈다",
      subtitle: "95,325 ÷ 65,536",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "880 KiB", C[1], R[0], "muted"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 95,325", C[0], R[1], "muted"), N("mult", "배수", "1.45×", C[0], R[2], "accent")],
        edges: [{ from: "slots", to: "mult" }],
        pulses: [{ from: "slots", to: "mult", kind: "payload" }],
        highlight: ["mult"],
      },
      takeaway: "최대 길이 요청 하나를 기준으로 **배수**는 1.45다",
      narration: "한 요청이 최대 길이를 쓴다고 보고 95,325를 65,536으로 나누면 배수는 1.45다.",
      mentions: ["배수"],
    },
    {
      label: "바꾸기",
      title: "나누는 수만 52 KiB로 바꾼다",
      subtitle: "Muse Glimmer 30B, 같은 80 GiB",
      diagram: {
        nodes: [N("budget", "KV 예산", "같은 80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "52 KiB", C[1], R[0], "accent"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 1,613,193", C[0], R[1], "accent")],
        edges: [{ from: "budget", to: "slots" }],
        pulses: [{ from: "budget", to: "slots", kind: "payload" }],
        highlight: ["tok", "slots"],
      },
      takeaway: "**token 하나**가 작아지면 **token 칸**이 크게 늘어난다",
      narration: "예산은 그대로 두고 token 하나를 52 KiB로 바꾸면 token 칸이 약 1,613,193개가 된다. 880을 52로 바꾼 만큼 약 17배 늘어난 것이다.",
      mentions: ["token 하나", "token 칸"],
    },
    {
      label: "24배",
      title: "같은 길이로 나누면 24.61배",
      subtitle: "1,613,193 ÷ 65,536",
      diagram: {
        nodes: [N("budget", "KV 예산", "같은 80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "52 KiB", C[1], R[0], "muted"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 1,613,193", C[0], R[1], "muted"), N("mult", "배수", "24.61×", C[0], R[2], "accent"), N("old", "Gemma", "full은 1.45×", C[1], R[2], "muted")],
        edges: [{ from: "slots", to: "mult" }, { from: "old", to: "mult", dir: "none", dashed: true }],
        pulses: [{ from: "slots", to: "mult", kind: "payload" }],
        highlight: ["mult", "old"],
      },
      takeaway: "같은 예산의 **배수**가 **Gemma**의 1.45에서 24.61로 움직인다",
      narration: "1,613,193을 65,536으로 나누면 배수는 24.61이다. 같은 80 GiB가 token 하나의 byte에 따라 Gemma의 1.45에서 24.61까지 달라진다.",
      mentions: ["배수", "Gemma"],
    },
  ],
};

export const CACHE_GROUP_SHORT: ShortExplainerSpec = {
  id: "llm-cap-group",
  tag: "cache group 할당 (가정)",
  question: "왜 배수가 달라질까?",
  scenes: [
    {
      label: "두 층",
      title: "Gemma의 층은 두 종류다",
      subtitle: "요청 하나는 65,536 token",
      diagram: {
        nodes: [N("req", "요청 하나", "65,536 token", C[0], R[0]), N("local", "local 50층", "window 1,024", C[0], R[1]), N("global", "global 10층", "전체 65,536", C[1], R[1])],
        edges: [{ from: "req", to: "local" }],
        highlight: ["local", "global"],
      },
      takeaway: "**local 50층**은 최근 1,024만 읽고 **global 10층**은 전체를 읽는다",
      narration: "sliding window를 쓰는 local 50층은 최근 1,024 token만 읽고, global 10층은 65,536 token 전체를 읽는다.",
      mentions: ["local 50층", "global 10층"],
    },
    {
      label: "full",
      title: "모든 층을 full로 잡으면 55 GiB",
      subtitle: "local도 65,536 token 몫을 예약",
      diagram: {
        nodes: [N("local", "local 50층", "65,536 예약", C[0], R[0], "warn"), N("global", "global 10층", "전체 65,536", C[1], R[0]), N("alloc", "full 할당", "880 KiB × 65,536", C[0], R[1], "accent"), N("gb", "요청당 byte", "55 GiB", C[1], R[1], "accent")],
        edges: [{ from: "local", to: "alloc" }, { from: "global", to: "gb" }, { from: "alloc", to: "gb" }],
        pulses: [{ from: "alloc", to: "gb", kind: "payload" }],
        highlight: ["alloc", "gb"],
      },
      takeaway: "**full 할당**은 요청당 55 GiB를 잡는다",
      narration: "엔진이 local 층도 full처럼 할당하면 요청당 byte가 880 KiB에 65,536 token을 곱한 55 GiB가 된다.",
      mentions: ["full 할당", "요청당 byte"],
    },
    {
      label: "1.45배",
      title: "80 GiB를 55 GiB로 나누면 1.45배",
      subtitle: "앞의 token 칸 계산과 같은 값",
      diagram: {
        nodes: [N("alloc", "full 할당", "880 KiB × 65,536", C[0], R[0], "muted"), N("gb", "요청당 byte", "55 GiB", C[1], R[0], "muted"), N("full", "full 배수", "1.45×", C[1], R[1], "accent")],
        edges: [{ from: "gb", to: "full", label: "80 GiB ÷" }],
        pulses: [{ from: "gb", to: "full", kind: "payload" }],
        highlight: ["full"],
      },
      takeaway: "**full 배수**는 1.45다",
      narration: "예산 80 GiB를 요청당 byte 55 GiB로 나누면 1.45배로, token 칸으로 센 값과 같다.",
      mentions: ["full 배수", "요청당 byte"],
    },
    {
      label: "회수",
      title: "window 밖 block을 회수하면 5.78 GiB",
      subtitle: "50 × 16,384 × 1,024 + 10 × 8,192 × 65,536",
      diagram: {
        nodes: [N("local", "local 50층", "1,024만 유지", C[0], R[0], "accent"), N("global", "global 10층", "전체 65,536", C[1], R[0]), N("alloc", "block 회수", "local은 window만", C[0], R[1], "accent"), N("gb", "요청당 byte", "5.78 GiB", C[1], R[1], "accent")],
        edges: [{ from: "local", to: "alloc" }, { from: "global", to: "gb" }, { from: "alloc", to: "gb" }],
        pulses: [{ from: "alloc", to: "gb", kind: "payload" }],
        highlight: ["alloc", "gb"],
      },
      takeaway: "**block 회수**가 요청당 byte를 5.78 GiB로 줄인다",
      narration: "local 층이 window 1,024 token의 block만 남기면 요청당 byte는 5.78 GiB로 줄고, global 10층이 대부분을 차지한다.",
      mentions: ["block 회수", "요청당 byte"],
    },
    {
      label: "13.84배",
      title: "같은 80 GiB가 13.84배가 된다",
      subtitle: "80 ÷ 5.78",
      diagram: {
        nodes: [N("gb", "요청당 byte", "5.78 GiB", C[0], R[0], "muted"), N("full", "full 배수", "1.45×", C[1], R[1], "muted"), N("reclaim", "회수 배수", "13.84×", C[0], R[1], "accent")],
        edges: [{ from: "gb", to: "reclaim", label: "80 GiB ÷" }, { from: "full", to: "reclaim", dir: "none", dashed: true }],
        pulses: [{ from: "gb", to: "reclaim", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "13.84 ÷ 1.45 ≈ 9.5배", tone: "accent", anchor: "middle" }],
        highlight: ["reclaim"],
      },
      takeaway: "**회수 배수**가 full 배수보다 9.5배 크다",
      narration: "80 GiB를 5.78 GiB로 나누면 13.84배다. 같은 byte인데 할당 방식 하나로 1.45배와 13.84배, 곧 9.5배 차이가 난다.",
      mentions: ["회수 배수", "full 배수"],
    },
    {
      label: "확인",
      title: "어느 쪽인지는 startup log가 알려 준다",
      subtitle: "config가 아니라 엔진이 정한다",
      diagram: {
        nodes: [N("reclaim", "회수 배수", "13.84×", C[0], R[0], "muted"), N("full", "full 배수", "1.45×", C[1], R[0], "muted"), N("log", "startup log", "cache group 수", C[0], R[1], "accent"), N("warn", "hybrid 경고", "끄면 full 할당", C[1], R[1], "warn")],
        edges: [{ from: "log", to: "reclaim", dir: "none" }, { from: "warn", to: "full", dir: "none" }, { from: "log", to: "warn", dir: "none", label: "읽기" }],
        highlight: ["log", "warn"],
      },
      takeaway: "**startup log**의 cache group 수와 **hybrid 경고**로 가린다",
      narration: "엔진이 어떤 cache group을 만들었는지는 startup log의 group 수와 hybrid 경고에서 읽는다. 경고가 있으면 full 할당일 수 있다.",
      mentions: ["startup log", "hybrid 경고"],
    },
  ],
};

export const LOG_TWO_LINES_SHORT: ShortExplainerSpec = {
  id: "llm-cap-log",
  tag: "startup log 두 줄 (가정)",
  question: "로그 두 줄은 같은 단위?",
  scenes: [
    {
      label: "두 줄",
      title: "서버가 두 줄을 찍는다",
      subtitle: "token 수 N과 배수 X",
      diagram: {
        nodes: [N("len", "max_model_len", "65,536", C[1], R[0], "muted"), N("n", "cache size", "N token", C[0], R[1]), N("x", "concurrency", "X.XX×", C[1], R[1])],
        highlight: ["n", "x"],
      },
      takeaway: "**cache size**와 **concurrency**가 한 쌍이다",
      narration: "startup log는 GPU KV cache size로 N token을, Maximum concurrency로 X배를 찍는다. 기준은 max_model_len이다.",
      mentions: ["cache size", "concurrency", "max_model_len"],
    },
    {
      label: "기대값",
      title: "byte에서 N을 먼저 구한다",
      subtitle: "Gemma 4 31B full, 80 GiB",
      diagram: {
        nodes: [N("calc", "byte 계산", "80 GiB ÷ 880 KiB", C[0], R[0], "accent"), N("len", "max_model_len", "65,536", C[1], R[0], "muted"), N("n", "cache size", "95,325", C[0], R[1], "accent"), N("x", "concurrency", "X.XX×", C[1], R[1], "muted")],
        edges: [{ from: "calc", to: "n", label: "N" }],
        pulses: [{ from: "calc", to: "n", kind: "payload" }],
        highlight: ["calc"],
      },
      takeaway: "**byte 계산**이 로그의 **cache size**를 미리 알려 준다",
      narration: "공개 config로 구한 880 KiB로 80 GiB를 나누면 로그의 cache size는 95,325 token일 것이라고 기대한다.",
      mentions: ["byte 계산", "cache size"],
    },
    {
      label: "직접 나눔",
      title: "N을 max_model_len으로 직접 나눈다",
      subtitle: "95,325 ÷ 65,536",
      diagram: {
        nodes: [N("calc", "byte 계산", "80 GiB ÷ 880 KiB", C[0], R[0], "muted"), N("len", "max_model_len", "65,536", C[1], R[0], "muted"), N("n", "cache size", "95,325", C[0], R[1], "muted"), N("x", "concurrency", "1.45×", C[1], R[1], "muted"), N("div", "직접 나눔", "= 1.45", C[0], R[2], "accent")],
        edges: [{ from: "n", to: "div" }],
        pulses: [{ from: "n", to: "div", kind: "payload" }],
        highlight: ["div"],
      },
      takeaway: "**직접 나눔**으로 로그의 **cache size**를 배수로 바꾼다",
      narration: "로그의 cache size를 max_model_len으로 직접 나눠 1.45를 얻고, 이 값이 로그가 찍은 배수와 같은지 본다.",
      mentions: ["직접 나눔", "cache size"],
    },
    {
      label: "일치",
      title: "차이가 0이면 같은 단위다",
      subtitle: "1.45 − 1.45",
      diagram: {
        nodes: [N("n", "cache size", "95,325", C[0], R[1], "muted"), N("x", "concurrency", "1.45×", C[1], R[1], "muted"), N("div", "직접 나눔", "= 1.45", C[0], R[2], "muted"), N("delta", "차이 Δ", "0 · 일치", C[1], R[2], "store")],
        edges: [{ from: "n", to: "div" }, { from: "div", to: "delta", dir: "none" }, { from: "x", to: "delta", label: "비교" }],
        pulses: [{ from: "x", to: "delta", kind: "payload" }],
        highlight: ["delta"],
      },
      takeaway: "**차이 Δ**가 0이면 **cache size**를 그대로 읽어도 된다",
      narration: "직접 나눈 값과 concurrency의 차이 Δ가 0이면 표시된 cache size와 배수가 같은 단위라는 뜻이다.",
      mentions: ["차이 Δ", "cache size"],
    },
    {
      label: "불일치",
      title: "어긋나는 로그는 이렇게 보인다",
      subtitle: "(가정) N = 100,000 token, 5.00×",
      diagram: {
        nodes: [N("n", "cache size", "100,000", C[0], R[1], "warn"), N("x", "concurrency", "5.00×", C[1], R[1], "warn"), N("div", "직접 나눔", "= 1.53", C[0], R[2], "muted"), N("delta", "차이 Δ", "3.47", C[1], R[2], "warn")],
        edges: [{ from: "n", to: "div" }, { from: "div", to: "delta", dir: "none" }, { from: "x", to: "delta", label: "비교" }],
        highlight: ["n", "x", "delta"],
      },
      takeaway: "**차이 Δ**가 3.47이면 단위를 의심한다",
      narration: "가정한 로그가 cache size 100,000과 concurrency 5.00을 찍으면 직접 나눈 값은 1.53이라 차이 Δ가 3.47이나 남는다.",
      mentions: ["차이 Δ", "cache size", "concurrency"],
    },
    {
      label: "원인",
      title: "먼저 token-equivalent 환산을 의심한다",
      subtitle: "65,536 × 5.00 = 327,680",
      diagram: {
        nodes: [N("x", "concurrency", "5.00×", C[1], R[1], "muted"), N("delta", "차이 Δ", "3.47", C[1], R[2], "muted"), N("eq", "환산 기준", "327,680?", C[0], R[3], "accent"), N("src", "소스 확인", "두 줄을 만든 곳", C[1], R[3], "accent")],
        edges: [{ from: "delta", to: "src", label: "열어 봄" }, { from: "eq", to: "src", dashed: true }],
        highlight: ["eq", "src"],
      },
      takeaway: "**환산 기준**이 따로 있는지 **소스 확인**으로 가린다",
      narration: "배수에 65,536을 곱한 327,680 token이라는 환산 기준이 따로 있을 수 있다. slot이 늘어난 것은 아니므로 소스 확인으로 두 줄이 어디서 계산되는지 본다.",
      mentions: ["환산 기준", "소스 확인"],
    },
  ],
};

/** overview 절 머리: 로그 두 줄에서 받을 수까지 이 절이 지나는 길. */
export const LOG_JUDGE_SHORT: ShortExplainerSpec = {
  id: "llm-cap-judge",
  tag: "로그에서 판단 (가정)",
  question: "로그 두 줄이 곧 인원?",
  scenes: [
    {
      label: "두 줄",
      title: "서버가 token 수와 배수를 찍는다",
      subtitle: "Gemma 4 31B full, 80 GiB",
      diagram: {
        nodes: [N("n", "cache size", "95,325 token", C[0], R[0], "accent"), N("x", "배수", "1.45×", C[1], R[1], "accent")],
        edges: [{ from: "n", to: "x", dir: "none" }],
        highlight: ["n", "x"],
      },
      takeaway: "**cache size**와 **배수**가 출발점이다",
      narration: "서버를 띄우면 cache size와 배수 두 줄이 찍힌다. 80 GiB를 가정한 Gemma 4 31B full 할당에서는 95,325 token과 1.45×다.",
      mentions: ["cache size", "배수"],
    },
    {
      label: "나눗셈",
      title: "두 숫자는 byte에서 다시 구할 수 있다",
      subtitle: "80 GiB ÷ 880 KiB, 다시 ÷ 65,536",
      diagram: {
        nodes: [N("n", "cache size", "95,325 token", C[0], R[0], "muted"), N("x", "배수", "1.45×", C[1], R[1], "muted"), N("b", "KV 예산", "80 GiB", C[0], R[2], "store"), N("l", "요청 길이", "65,536", C[1], R[2])],
        edges: [{ from: "b", to: "n", label: "÷ 880 KiB" }, { from: "l", to: "x" }],
        pulses: [{ from: "b", to: "n", kind: "payload" }],
        highlight: ["b", "l"],
      },
      takeaway: "**KV 예산**과 **요청 길이**가 두 숫자를 정한다",
      narration: "KV 예산 80 GiB를 token당 880 KiB로 나누면 95,325 token이 되고, 이것을 요청 길이 65,536으로 나누면 1.45가 나온다.",
      mentions: ["KV 예산", "요청 길이"],
    },
    {
      label: "할당",
      title: "회수 여부에 따라 배수가 9.5배 갈린다",
      subtitle: "같은 80 GiB",
      diagram: {
        nodes: [N("x", "배수", "1.45×", C[1], R[1], "muted"), N("b", "KV 예산", "80 GiB", C[0], R[2], "muted"), N("g", "cache group", "회수하면 13.84×", C[0], R[3], "accent")],
        edges: [{ from: "b", to: "g" }],
        pulses: [{ from: "b", to: "g", kind: "payload" }],
        highlight: ["g"],
      },
      takeaway: "어떤 **cache group**이 생겼는지부터 본다",
      narration: "local 층이 window 밖 block을 회수하면 같은 80 GiB의 배수는 13.84×가 된다. 그래서 어떤 cache group이 만들어졌는지 먼저 확인한다.",
      mentions: ["cache group"],
    },
    {
      label: "입장",
      title: "저장 용량과 동시에 받을 요청 수를 구분한다",
      subtitle: "길이·latency·preemption·headroom",
      diagram: {
        nodes: [N("x", "배수", "1.45×", C[1], R[1], "muted"), N("g", "cache group", "회수하면 13.84×", C[0], R[3], "muted"), N("a", "admission", "길이·지연 확인", C[1], R[3], "accent")],
        edges: [{ from: "x", to: "a", dashed: true }],
        highlight: ["a"],
      },
      takeaway: "**admission**은 배수가 아니라 실측으로 정한다",
      narration: "배수는 KV pool에 state가 얼마나 담기는지를 말할 뿐이다. 받을지 정하는 admission은 prompt와 output 길이, latency, preemption, headroom을 함께 보고 정한다.",
      mentions: ["admission", "배수"],
    },
  ],
};

/** #capacity 절 머리: byte → token → request → 할당 방식·로그 검산 → 요청 길이 분포. */
export const CAPACITY_FLOW_SHORT: ShortExplainerSpec = {
  id: "llm-cap-flow",
  tag: "byte에서 요청까지",
  question: "byte가 인원이 되려면?",
  scenes: [
    {
      label: "byte",
      title: "replica에 남은 KV 예산에서 시작한다",
      subtitle: "(가정) 80 GiB",
      diagram: {
        nodes: [N("b", "KV pool", "80 GiB", C[0], R[0], "store"), N("t", "token 하나", "880 KiB", C[1], R[1])],
        highlight: ["b", "t"],
      },
      takeaway: "**KV pool**과 **token 하나**의 byte가 재료다",
      narration: "남은 KV pool 80 GiB와 token 하나의 880 KiB가 재료다. 모두 가정한 값이고 Gemma 4 31B를 full로 잡은 경우다.",
      mentions: ["KV pool", "token 하나"],
    },
    {
      label: "token",
      title: "byte를 token 수로 바꾼다",
      subtitle: "80 GiB ÷ 880 KiB",
      diagram: {
        nodes: [N("b", "KV pool", "80 GiB", C[0], R[0], "muted"), N("t", "token 하나", "880 KiB", C[1], R[1], "muted"), N("n", "token 수", "약 95,325", C[0], R[2], "accent")],
        edges: [{ from: "b", to: "n" }],
        pulses: [{ from: "b", to: "n", kind: "payload" }],
        highlight: ["n"],
      },
      takeaway: "**token 수**는 약 95,325다",
      narration: "예산을 token 하나의 byte로 나누면 token 수가 약 95,325개다. 아직 사용자 수는 아니다.",
      mentions: ["token 수"],
    },
    {
      label: "요청",
      title: "요청 길이로 나눠 memory 상한을 얻는다",
      subtitle: "95,325 ÷ 65,536",
      diagram: {
        nodes: [N("b", "KV pool", "80 GiB", C[0], R[0], "muted"), N("t", "token 하나", "880 KiB", C[1], R[1], "muted"), N("n", "token 수", "약 95,325", C[0], R[2], "muted"), N("x", "배수", "1.45×", C[1], R[2], "accent")],
        edges: [{ from: "n", to: "x" }],
        pulses: [{ from: "n", to: "x", kind: "payload" }],
        highlight: ["x"],
      },
      takeaway: "**배수** 1.45는 memory 상한이다",
      narration: "요청 하나가 최대 길이 65,536을 쓴다고 보면 배수는 1.45다. memory만 따진 상한이다.",
      mentions: ["배수"],
    },
    {
      label: "검산",
      title: "할당 방식과 로그 단위를 확인한다",
      subtitle: "회수하면 13.84×",
      diagram: {
        nodes: [N("n", "token 수", "약 95,325", C[0], R[2], "muted"), N("x", "배수", "1.45×", C[1], R[2], "muted"), N("g", "cache group", "회수하면 13.84×", C[0], R[3], "accent"), N("l", "로그 검산", "N ÷ 65,536", C[1], R[3], "accent")],
        edges: [{ from: "g", to: "x" }, { from: "l", to: "x" }],
        highlight: ["g", "l"],
      },
      takeaway: "**cache group**과 **로그 검산**을 거쳐야 배수를 믿는다",
      narration: "같은 byte라도 cache group에 따라 배수가 1.45에서 13.84로 달라진다. 서버가 찍은 값은 로그 검산으로 단위가 같은지 확인한다.",
      mentions: ["cache group", "로그 검산", "배수"],
    },
    {
      label: "분포",
      title: "요청 길이 분포를 보고 동시에 받을 요청 수를 정한다",
      subtitle: "p50·p95 길이, 부하 시험",
      diagram: {
        nodes: [N("x", "배수", "1.45×", C[1], R[2], "muted"), N("l", "로그 검산", "N ÷ 65,536", C[1], R[3], "muted"), N("d", "길이 분포", "p50 · p95", C[0], R[1], "accent"), N("a", "admission", "부하 시험", C[1], R[1], "accent")],
        edges: [{ from: "d", to: "a" }],
        pulses: [{ from: "d", to: "a", kind: "request" }],
        highlight: ["d", "a"],
      },
      takeaway: "**admission**은 **길이 분포**를 재생해 정한다",
      narration: "실제 input·output 길이 분포를 workload trace로 만들어 부하를 걸고, KV 합이 예산을 넘지 않으면서 latency가 버티는 곳에서 admission 상한을 정한다.",
      mentions: ["admission", "길이 분포"],
    },
  ],
};

export const CAPACITY_BUDGET_SHORT: ShortExplainerSpec = {
  id: "llm-cap-budget",
  tag: "예산 (가정)",
  question: "무엇부터 정할까?",
  scenes: [
    {
      label: "남은 몫",
      title: "가중치와 여유를 빼면 KV 몫이 남는다",
      subtitle: "(가정) 남은 KV 예산",
      diagram: {
        nodes: [N("gpu", "가중치", "먼저 뺀다", C[0], R[0], "muted"), N("room", "실행 여유", "먼저 뺀다", C[0], R[1], "muted"), N("budget", "KV 예산", "80 GiB", C[1], R[0], "store")],
        edges: [{ from: "gpu", to: "budget" }, { from: "room", to: "budget" }],
        pulses: [{ from: "gpu", to: "budget", kind: "payload" }],
        highlight: ["budget"],
      },
      takeaway: "출발점은 **KV 예산** 80 GiB다",
      narration: "GPU 메모리에서 가중치와 실행 여유를 빼고 남는 KV 예산을 80 GiB로 가정한다.",
      mentions: ["KV 예산"],
    },
    {
      label: "요청",
      title: "요청 하나는 최대 65,536 token을 쓴다",
      subtitle: "max_model_len",
      diagram: {
        nodes: [N("gpu", "가중치", "먼저 뺀다", C[0], R[0], "muted"), N("room", "실행 여유", "먼저 뺀다", C[0], R[1], "muted"), N("budget", "KV 예산", "80 GiB", C[1], R[0], "store"), N("req", "요청 하나", "65,536 token", C[0], R[2], "accent")],
        edges: [{ from: "gpu", to: "budget" }, { from: "room", to: "budget" }],
        highlight: ["req"],
      },
      takeaway: "재는 단위는 최대 길이의 **요청 하나**다",
      narration: "요청 하나가 max_model_len인 65,536 token을 모두 쓴다고 놓는다.",
      mentions: ["요청 하나"],
    },
    {
      label: "모르는 값",
      title: "token 하나의 byte를 알아야 나눌 수 있다",
      subtitle: "모델 config에서 구한다",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[1], R[0], "store"), N("req", "요청 하나", "65,536 token", C[0], R[2], "muted"), N("tok", "token byte", "config로 계산", C[1], R[2], "accent")],
        edges: [{ from: "budget", to: "tok" }],
        pulses: [{ from: "budget", to: "tok", kind: "request" }],
        highlight: ["tok"],
      },
      takeaway: "**token byte**가 정해져야 요청 수가 나온다",
      narration: "예산을 요청 수로 바꾸려면 모델 config에서 token byte를 먼저 구해야 한다. 다음 절에서 두 모델의 값을 넣어 본다.",
      mentions: ["token byte"],
    },
  ],
};
