import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: ../../hybrid-attention-serving/Capacity.tsx(#capacity, #capacity-sliding, #capacity-logs)와 ../../llm-serving-capacity.tsx 머리 계산 장부.
 * 숫자는 모두 (가정): 남은 KV 예산 80 GiB, max_model_len 65,536, BF16, Gemma 4 31B 880 KiB/token, Muse Glimmer 30B 52 KiB/token.
 * 세 묶음: KV 용량 식(CAPACITY_FORMULA_SHORT), cache group 할당 비교(CACHE_GROUP_SHORT), 로그 두 줄 읽기(LOG_TWO_LINES_SHORT).
 */

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const CAPACITY_FORMULA_SHORT: ShortExplainerSpec = {
  id: "llm-capacity-formula",
  tag: "KV 용량 식 (가정)",
  question: "남은 80 GiB는 몇 배의 요청이 될까?",
  scenes: [
    {
      label: "재료",
      title: "세 재료를 먼저 놓습니다",
      subtitle: "Gemma 4 31B, 모든 층 full",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[0], R[0], "store"), N("tok", "token 하나", "880 KiB", C[1], R[0]), N("req", "요청 하나", "65,536 token", C[1], R[1])],
        highlight: ["budget", "tok", "req"],
      },
      takeaway: "**KV 예산**, **token 하나**, **요청 하나**가 재료입니다",
      narration: "남은 KV 예산 80 GiB, token 하나의 KV 880 KiB, 요청 하나의 최대 길이 65,536 token이 재료입니다. 모두 가정한 값입니다.",
      mentions: ["KV 예산", "token 하나", "요청 하나"],
    },
    {
      label: "나눗셈",
      title: "예산을 token byte로 나누면 token 칸입니다",
      subtitle: "83,886,080 KiB ÷ 880 KiB",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "880 KiB", C[1], R[0], "muted"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 95,325", C[0], R[1], "accent")],
        edges: [{ from: "budget", to: "slots" }],
        pulses: [{ from: "budget", to: "slots", kind: "payload" }],
        highlight: ["slots"],
      },
      takeaway: "나눈 몫이 **token 칸** 약 95,325개입니다",
      narration: "80 GiB를 KiB로 바꾼 83,886,080을 880으로 나누면 token 칸이 약 95,325개 나옵니다.",
      mentions: ["token 칸"],
    },
    {
      label: "배수",
      title: "요청 길이로 다시 나눕니다",
      subtitle: "95,325 ÷ 65,536",
      diagram: {
        nodes: [N("budget", "KV 예산", "80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "880 KiB", C[1], R[0], "muted"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 95,325", C[0], R[1], "muted"), N("mult", "배수", "1.45×", C[0], R[2], "accent")],
        edges: [{ from: "slots", to: "mult" }],
        pulses: [{ from: "slots", to: "mult", kind: "payload" }],
        highlight: ["mult"],
      },
      takeaway: "최대 길이 요청이 **배수** 1.45개 들어갑니다",
      narration: "한 요청이 최대 길이를 쓴다고 보고 95,325를 65,536으로 나누면 배수는 1.45입니다.",
      mentions: ["배수"],
    },
    {
      label: "바꾸기",
      title: "나누는 수만 52 KiB로 바꿉니다",
      subtitle: "Muse Glimmer 30B, 같은 80 GiB",
      diagram: {
        nodes: [N("budget", "KV 예산", "같은 80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "52 KiB", C[1], R[0], "accent"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 1,613,193", C[0], R[1], "accent")],
        edges: [{ from: "budget", to: "slots" }],
        pulses: [{ from: "budget", to: "slots", kind: "payload" }],
        highlight: ["tok", "slots"],
      },
      takeaway: "**token 하나**가 작아지면 **token 칸**이 크게 늘어납니다",
      narration: "예산은 그대로 두고 token 하나를 52 KiB로 바꾸면 token 칸이 약 1,613,193개가 됩니다. 880을 52로 바꾼 만큼 약 17배 늘었습니다.",
      mentions: ["token 하나", "token 칸"],
    },
    {
      label: "24배",
      title: "같은 길이로 나누면 24.61배입니다",
      subtitle: "1,613,193 ÷ 65,536",
      diagram: {
        nodes: [N("budget", "KV 예산", "같은 80 GiB", C[0], R[0], "muted"), N("tok", "token 하나", "52 KiB", C[1], R[0], "muted"), N("req", "요청 하나", "65,536 token", C[1], R[1], "muted"), N("slots", "token 칸", "약 1,613,193", C[0], R[1], "muted"), N("mult", "배수", "24.61×", C[0], R[2], "accent"), N("old", "Gemma", "full은 1.45×", C[1], R[2], "muted")],
        edges: [{ from: "slots", to: "mult" }, { from: "old", to: "mult", dir: "none", dashed: true }],
        pulses: [{ from: "slots", to: "mult", kind: "payload" }],
        highlight: ["mult", "old"],
      },
      takeaway: "같은 예산의 **배수**가 **Gemma**의 1.45에서 24.61로 움직입니다",
      narration: "1,613,193을 65,536으로 나누면 배수는 24.61입니다. 같은 80 GiB가 token 하나의 byte에 따라 Gemma의 1.45에서 24.61까지 달라집니다.",
      mentions: ["배수", "Gemma"],
    },
  ],
};

export const CACHE_GROUP_SHORT: ShortExplainerSpec = {
  id: "llm-cache-group-alloc",
  tag: "cache group 할당 (가정)",
  question: "같은 80 GiB가 왜 1.45배도, 13.84배도 될까?",
  scenes: [
    {
      label: "두 층",
      title: "Gemma의 층은 두 종류입니다",
      subtitle: "요청 하나는 65,536 token",
      diagram: {
        nodes: [N("req", "요청 하나", "65,536 token", C[0], R[0]), N("local", "local 50층", "window 1,024", C[0], R[1]), N("global", "global 10층", "전체 65,536", C[1], R[1])],
        edges: [{ from: "req", to: "local" }],
        highlight: ["local", "global"],
      },
      takeaway: "**local 50층**은 최근 1,024만 읽고 **global 10층**은 전체를 읽습니다",
      narration: "sliding window를 쓰는 local 50층은 최근 1,024 token만 읽고, global 10층은 65,536 token 전체를 읽습니다.",
      mentions: ["local 50층", "global 10층"],
    },
    {
      label: "full",
      title: "모든 층을 full로 잡으면 55 GiB입니다",
      subtitle: "local도 65,536 token 몫을 예약",
      diagram: {
        nodes: [N("local", "local 50층", "65,536 예약", C[0], R[0], "warn"), N("global", "global 10층", "전체 65,536", C[1], R[0]), N("alloc", "full 할당", "880 KiB × 65,536", C[0], R[1], "accent"), N("gb", "요청당 byte", "55 GiB", C[1], R[1], "accent")],
        edges: [{ from: "local", to: "alloc" }, { from: "global", to: "gb" }, { from: "alloc", to: "gb" }],
        pulses: [{ from: "alloc", to: "gb", kind: "payload" }],
        highlight: ["alloc", "gb"],
      },
      takeaway: "**full 할당**은 요청당 55 GiB를 잡습니다",
      narration: "엔진이 local 층도 full처럼 할당하면 요청당 byte가 880 KiB에 65,536 token을 곱한 55 GiB가 됩니다.",
      mentions: ["full 할당", "요청당 byte"],
    },
    {
      label: "1.45배",
      title: "80 GiB를 55 GiB로 나누면 1.45배입니다",
      subtitle: "앞의 token 칸 계산과 같은 값",
      diagram: {
        nodes: [N("alloc", "full 할당", "880 KiB × 65,536", C[0], R[0], "muted"), N("gb", "요청당 byte", "55 GiB", C[1], R[0], "muted"), N("full", "full 배수", "1.45×", C[1], R[1], "accent")],
        edges: [{ from: "gb", to: "full", label: "80 GiB ÷" }],
        pulses: [{ from: "gb", to: "full", kind: "payload" }],
        highlight: ["full"],
      },
      takeaway: "**full 배수**는 1.45입니다",
      narration: "예산 80 GiB를 요청당 byte 55 GiB로 나누면 1.45배로, token 칸으로 센 값과 같습니다.",
      mentions: ["full 배수", "요청당 byte"],
    },
    {
      label: "회수",
      title: "window 밖 block을 회수하면 5.78 GiB입니다",
      subtitle: "50 × 16,384 × 1,024 + 10 × 8,192 × 65,536",
      diagram: {
        nodes: [N("local", "local 50층", "1,024만 유지", C[0], R[0], "accent"), N("global", "global 10층", "전체 65,536", C[1], R[0]), N("alloc", "block 회수", "local은 window만", C[0], R[1], "accent"), N("gb", "요청당 byte", "5.78 GiB", C[1], R[1], "accent")],
        edges: [{ from: "local", to: "alloc" }, { from: "global", to: "gb" }, { from: "alloc", to: "gb" }],
        pulses: [{ from: "alloc", to: "gb", kind: "payload" }],
        highlight: ["alloc", "gb"],
      },
      takeaway: "**block 회수**가 요청당 byte를 5.78 GiB로 줄입니다",
      narration: "local 층이 window 1,024 token의 block만 남기면 요청당 byte는 5.78 GiB로 줄고, global 10층이 대부분을 차지합니다.",
      mentions: ["block 회수", "요청당 byte"],
    },
    {
      label: "13.84배",
      title: "같은 80 GiB가 13.84배가 됩니다",
      subtitle: "80 ÷ 5.78",
      diagram: {
        nodes: [N("gb", "요청당 byte", "5.78 GiB", C[0], R[0], "muted"), N("full", "full 배수", "1.45×", C[1], R[1], "muted"), N("reclaim", "회수 배수", "13.84×", C[0], R[1], "accent")],
        edges: [{ from: "gb", to: "reclaim", label: "80 GiB ÷" }, { from: "full", to: "reclaim", dir: "none", dashed: true }],
        pulses: [{ from: "gb", to: "reclaim", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "13.84 ÷ 1.45 ≈ 9.5배", tone: "accent", anchor: "middle" }],
        highlight: ["reclaim"],
      },
      takeaway: "**회수 배수**가 full 배수보다 9.5배 큽니다",
      narration: "80 GiB를 5.78 GiB로 나누면 13.84배입니다. 같은 byte인데 할당 방식 하나로 1.45배와 13.84배, 곧 9.5배 차이가 납니다.",
      mentions: ["회수 배수", "full 배수"],
    },
    {
      label: "확인",
      title: "어느 쪽인지는 startup log가 알려 줍니다",
      subtitle: "config가 아니라 엔진이 정합니다",
      diagram: {
        nodes: [N("reclaim", "회수 배수", "13.84×", C[0], R[0], "muted"), N("full", "full 배수", "1.45×", C[1], R[0], "muted"), N("log", "startup log", "cache group 수", C[0], R[1], "accent"), N("warn", "hybrid 경고", "끄면 full 할당", C[1], R[1], "warn")],
        edges: [{ from: "log", to: "reclaim", dir: "none" }, { from: "warn", to: "full", dir: "none" }, { from: "log", to: "warn", dir: "none", label: "읽기" }],
        highlight: ["log", "warn"],
      },
      takeaway: "**startup log**의 cache group 수와 **hybrid 경고**로 가립니다",
      narration: "엔진이 어떤 cache group을 만들었는지는 startup log의 group 수와 hybrid 경고에서 읽습니다. 경고가 있으면 full 할당일 수 있습니다.",
      mentions: ["startup log", "hybrid 경고"],
    },
  ],
};

export const LOG_TWO_LINES_SHORT: ShortExplainerSpec = {
  id: "llm-log-two-lines",
  tag: "startup log 두 줄 (가정)",
  question: "로그의 두 숫자가 같은 단위인지 어떻게 확인할까?",
  scenes: [
    {
      label: "두 줄",
      title: "서버가 두 줄을 찍습니다",
      subtitle: "token 수 N과 배수 X",
      diagram: {
        nodes: [N("len", "max_model_len", "65,536", C[1], R[0], "muted"), N("n", "cache size", "N token", C[0], R[1]), N("x", "concurrency", "X.XX×", C[1], R[1])],
        highlight: ["n", "x"],
      },
      takeaway: "**cache size**와 **concurrency**가 한 쌍입니다",
      narration: "startup log는 GPU KV cache size로 N token을, Maximum concurrency로 X배를 찍습니다. 기준은 max_model_len입니다.",
      mentions: ["cache size", "concurrency", "max_model_len"],
    },
    {
      label: "기대값",
      title: "byte에서 N을 먼저 구합니다",
      subtitle: "Gemma 4 31B full, 80 GiB",
      diagram: {
        nodes: [N("calc", "byte 계산", "80 GiB ÷ 880 KiB", C[0], R[0], "accent"), N("len", "max_model_len", "65,536", C[1], R[0], "muted"), N("n", "cache size", "95,325", C[0], R[1], "accent"), N("x", "concurrency", "X.XX×", C[1], R[1], "muted")],
        edges: [{ from: "calc", to: "n", label: "N" }],
        pulses: [{ from: "calc", to: "n", kind: "payload" }],
        highlight: ["calc"],
      },
      takeaway: "**byte 계산**이 로그의 **cache size**를 미리 알려 줍니다",
      narration: "공개 config로 구한 880 KiB로 80 GiB를 나누면 로그의 cache size는 95,325 token일 것이라고 기대합니다.",
      mentions: ["byte 계산", "cache size"],
    },
    {
      label: "직접 나눔",
      title: "N을 max_model_len으로 직접 나눕니다",
      subtitle: "95,325 ÷ 65,536",
      diagram: {
        nodes: [N("calc", "byte 계산", "80 GiB ÷ 880 KiB", C[0], R[0], "muted"), N("len", "max_model_len", "65,536", C[1], R[0], "muted"), N("n", "cache size", "95,325", C[0], R[1], "muted"), N("x", "concurrency", "1.45×", C[1], R[1], "muted"), N("div", "직접 나눔", "= 1.45", C[0], R[2], "accent")],
        edges: [{ from: "n", to: "div" }],
        pulses: [{ from: "n", to: "div", kind: "payload" }],
        highlight: ["div"],
      },
      takeaway: "**직접 나눔**으로 로그의 **cache size**를 배수로 바꿉니다",
      narration: "로그의 cache size를 max_model_len으로 직접 나눠 1.45를 얻고, 이 값이 로그가 찍은 배수와 같은지 봅니다.",
      mentions: ["직접 나눔", "cache size"],
    },
    {
      label: "일치",
      title: "차이가 0이면 같은 단위입니다",
      subtitle: "1.45 − 1.45",
      diagram: {
        nodes: [N("n", "cache size", "95,325", C[0], R[1], "muted"), N("x", "concurrency", "1.45×", C[1], R[1], "muted"), N("div", "직접 나눔", "= 1.45", C[0], R[2], "muted"), N("delta", "차이 Δ", "0 · 일치", C[1], R[2], "store")],
        edges: [{ from: "n", to: "div" }, { from: "div", to: "delta", dir: "none" }, { from: "x", to: "delta", label: "비교" }],
        pulses: [{ from: "x", to: "delta", kind: "payload" }],
        highlight: ["delta"],
      },
      takeaway: "**차이 Δ**가 0이면 **cache size**를 그대로 읽어도 됩니다",
      narration: "직접 나눈 값과 concurrency의 차이 Δ가 0이면 표시된 cache size와 배수가 같은 단위라는 뜻입니다.",
      mentions: ["차이 Δ", "cache size"],
    },
    {
      label: "불일치",
      title: "어긋나는 로그는 이렇게 보입니다",
      subtitle: "(가정) N = 100,000 token, 5.00×",
      diagram: {
        nodes: [N("n", "cache size", "100,000", C[0], R[1], "warn"), N("x", "concurrency", "5.00×", C[1], R[1], "warn"), N("div", "직접 나눔", "= 1.53", C[0], R[2], "muted"), N("delta", "차이 Δ", "3.47", C[1], R[2], "warn")],
        edges: [{ from: "n", to: "div" }, { from: "div", to: "delta", dir: "none" }, { from: "x", to: "delta", label: "비교" }],
        highlight: ["n", "x", "delta"],
      },
      takeaway: "**차이 Δ**가 3.47이면 단위를 의심합니다",
      narration: "가정한 로그가 cache size 100,000과 concurrency 5.00을 찍으면 직접 나눈 값은 1.53이라 차이 Δ가 3.47이나 남습니다.",
      mentions: ["차이 Δ", "cache size", "concurrency"],
    },
    {
      label: "원인",
      title: "먼저 token-equivalent 환산을 의심합니다",
      subtitle: "65,536 × 5.00 = 327,680",
      diagram: {
        nodes: [N("x", "concurrency", "5.00×", C[1], R[1], "muted"), N("delta", "차이 Δ", "3.47", C[1], R[2], "muted"), N("eq", "환산 기준", "327,680?", C[0], R[3], "accent"), N("src", "소스 확인", "두 줄을 만든 곳", C[1], R[3], "accent")],
        edges: [{ from: "delta", to: "src", label: "열어 봄" }, { from: "eq", to: "src", dashed: true }],
        highlight: ["eq", "src"],
      },
      takeaway: "**환산 기준**이 따로 있는지 **소스 확인**으로 가립니다",
      narration: "배수에 65,536을 곱한 327,680 token이라는 환산 기준이 따로 있을 수 있습니다. slot이 늘어난 것은 아니므로 소스 확인으로 두 줄이 어디서 계산되는지 봅니다.",
      mentions: ["환산 기준", "소스 확인"],
    },
  ],
};
