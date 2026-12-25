import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 1부 1장 띄우고, 재고, 판단한다) 흐름. 부 층 1장 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "2권 추론 › 서버 한 대 › 띄우고 재기"다.
 * 장면 i ↔ 본문 절: 1.1 kv-cache-fundamentals, 1.2 vllm-serving, 1.3 serving-latency-metrics-and-slo,
 * 1.4 model-vram-budgeting, 1.5 llm-serving-capacity, 1.6 inference-optimization-layers (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글에 있는 설명용 가정 값이다. 절마다 사례가 달라서 요청 하나의 역할 숫자도 절 글의 것을 쓴다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "띄우고 재기"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "요청 하나", role, C[0], R[0], tone);

export const RUN_MEASURE_SIZE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-run-measure",
  tag: "1장 띄우고 재고 판단",
  question: "서버에 도착한 요청 하나는 무엇을 거쳐 몇 명까지 받을지로 바뀔까?",
  scenes: [
    {
      label: "도착",
      title: "서버를 띄우면 요청 하나가 도착한다",
      subtitle: "장의 흐름: 지연과 메모리를 재고 받을 수를 정한다",
      diagram: {
        nodes: [REQ("질문 한 줄"), N("srv", "서버", "띄워 둔 상태", C[1], R[1])],
        edges: [{ from: "req", to: "srv" }],
        pulses: [{ from: "req", to: "srv", kind: "request" }],
        zoom: ZOOM,
        highlight: ["srv"],
      },
      takeaway: "**요청 하나**의 기록으로 지연과 메모리를 잰다",
      narration: "서버를 띄우면 요청 하나가 도착한다. 이 장은 그 요청 하나로 지연과 메모리를 재 보고, 몇 명까지 받을지 정하는 순서를 따라간다.",
      mentions: ["요청 하나", "서버"],
    },
    {
      label: "KV 기록",
      title: "처리한 위치마다 KV 기록이 남아 길어진다",
      subtitle: "1.1절 · KV Cache 기초",
      diagram: {
        nodes: [REQ("새 위치 하나"), N("kv", "KV 기록", "3위치 48byte", C[1], R[0], "store"), N("after", "붙인 뒤", "4위치 64byte", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "kv", label: "붙임" }, { from: "kv", to: "after", label: "16byte" }],
        pulses: [{ from: "req", to: "kv", kind: "request" }, { from: "kv", to: "after", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["kv", "after"],
      },
      takeaway: "**KV 기록**은 위치가 붙을 때마다 48byte에서 64byte로 는다",
      narration: "모델의 한 층에 이미 처리한 위치가 3개 있으면 KV 기록은 48byte이다. 요청 하나가 새 위치를 처리하면 16byte가 붙어 64byte가 된다. 숫자는 모두 설명용 가정이다.",
      mentions: ["KV 기록", "48byte", "64byte"],
    },
    {
      label: "한 스텝",
      title: "한 번에 4조각만 들어가서 요청이 매번 다시 섞인다",
      subtitle: "1.2절 · vLLM 입문",
      diagram: {
        nodes: [REQ("입력 6 · 출력 3"), N("others", "다른 요청", "B 2·2, C 3·1", C[0], R[1], "muted"), N("step", "한 스텝", "4조각 · 요청 2개", C[1], R[0], "accent"), N("next", "다음 스텝", "A 2조각 + B 2조각", C[1], R[1])],
        edges: [{ from: "req", to: "step" }, { from: "others", to: "step" }, { from: "step", to: "next" }],
        pulses: [{ from: "req", to: "step", kind: "request" }],
        zoom: ZOOM,
        highlight: ["step", "next"],
      },
      takeaway: "**한 스텝**은 4조각이 한도이고 다음 스텝은 새로 고른다",
      narration: "요청 하나의 입력은 6조각이다. 한 번에 4조각, 요청 2개까지만 계산하므로 처음에는 입력 4조각만 읽고, 다음 스텝에는 남은 2조각과 다른 요청 B의 2조각이 함께 들어간다.",
      mentions: ["한 스텝", "다음 스텝", "다른 요청"],
    },
    {
      label: "지연",
      title: "응답이 도착한 시각을 남겨야 200ms 멈춤이 보인다",
      subtitle: "1.3절 · TTFT·TPOT·ITL과 SLO",
      diagram: {
        nodes: [REQ("보낸 시각 0초"), N("ttft", "TTFT", "첫 도착 1초", C[1], R[0]), N("itl", "ITL", "40·45·200·42ms", C[1], R[1], "accent"), N("e2e", "E2E", "마지막 1.327초", C[0], R[1])],
        edges: [{ from: "req", to: "ttft" }, { from: "ttft", to: "itl" }, { from: "itl", to: "e2e" }],
        pulses: [{ from: "ttft", to: "itl", kind: "request" }],
        zoom: ZOOM,
        highlight: ["itl"],
      },
      takeaway: "**ITL**을 하나씩 남겨야 중간의 멈춤이 보인다",
      narration: "요청을 보낸 순간을 0초로 두면 TTFT는 1초이고, 이어서 네 간격 ITL이 40·45·200·42ms로 도착해 E2E는 1.327초가 된다. E2E만 보면 200ms 멈춘 곳이 숨는다. 숫자는 설명용 가정이다.",
      mentions: ["TTFT", "ITL", "E2E"],
    },
    {
      label: "VRAM",
      title: "가중치 54GB는 바닥이고 적재 판정은 실제 peak까지 본다",
      subtitle: "1.4절 · 모델 VRAM 계산",
      diagram: {
        nodes: [REQ("context가 늘면"), N("w", "가중치", "BF16 54GB", C[1], R[0], "store"), N("state", "요청 상태", "KV·고정 state", C[0], R[1]), N("peak", "실제 peak", "실측해서 확인", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "state" }, { from: "state", to: "peak" }, { from: "w", to: "peak" }],
        pulses: [{ from: "req", to: "state", kind: "request" }],
        zoom: ZOOM,
        highlight: ["state", "peak"],
      },
      takeaway: "**가중치**에 **요청 상태**를 더하고 **실제 peak**로 판정한다",
      narration: "27B 모델의 가중치를 모두 BF16으로 저장하면 약 54GB가 바닥이다. 요청 하나가 길어지면 KV와 고정 state가 그 위에 더해지고, 실제 peak까지 확인해야 GPU에 올릴 수 있는지 정해진다.",
      mentions: ["가중치", "요청 상태", "실제 peak"],
    },
    {
      label: "몇 명",
      title: "남은 80 GiB가 받을 수 있는 요청 수로 바뀐다",
      subtitle: "1.5절 · LLM Serving Capacity",
      diagram: {
        nodes: [REQ("최대 65,536 token"), N("budget", "KV 예산", "남은 80 GiB", C[1], R[0], "store"), N("slots", "token 칸", "약 95,325", C[1], R[1]), N("mult", "배수", "1.45×", C[0], R[1], "accent")],
        edges: [{ from: "budget", to: "slots", label: "나눔" }, { from: "slots", to: "mult" }, { from: "req", to: "mult" }],
        pulses: [{ from: "slots", to: "mult", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["slots", "mult"],
      },
      takeaway: "**KV 예산**을 token 크기로 나누면 **배수** 1.45가 나온다",
      narration: "남은 KV 예산 80 GiB를 token 하나의 880 KiB로 나누면 token 칸이 약 95,325개이다. 이것을 요청 하나의 최대 길이 65,536으로 나누면 배수가 1.45가 된다. 모두 설명용 가정이다.",
      mentions: ["KV 예산", "token 칸", "배수"],
    },
    {
      label: "시간표",
      title: "한 계산만 두 배 빨라져도 요청 하나는 80 ms가 걸린다",
      subtitle: "1.6절 · 추론 최적화",
      diagram: {
        nodes: [REQ("100 ms 걸림"), N("a", "입력 확인", "15 ms", C[1], R[0]), N("b", "관계 계산", "40→20 ms", C[1], R[1], "accent"), N("c", "값 변환", "35 ms", C[1], R[2]), N("d", "결과 전송", "10 ms", C[1], R[3]), N("t", "도착 시각", "80 ms", C[0], R[3], "store")],
        edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }, { from: "d", to: "t" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        zoom: ZOOM,
        highlight: ["b", "t"],
      },
      takeaway: "**관계 계산**을 두 배로 줄여도 **도착 시각**은 80 ms다",
      narration: "요청 하나가 100 ms 걸리고 그중 관계 계산이 40 ms라고 하자. 이 계산만 두 배 빠르게 하면 20 ms가 줄어 도착 시각이 80 ms가 되고, 열 배로 줄여도 나머지 60 ms는 남는다. 숫자는 설명용 가정이다.",
      mentions: ["관계 계산", "도착 시각"],
    },
  ],
};
