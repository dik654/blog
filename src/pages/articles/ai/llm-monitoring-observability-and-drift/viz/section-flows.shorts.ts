import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/llm-monitoring-observability-and-drift의 절 머리 흐름 그림. 기존 그림이 절의 한 조각만 보이는
 * token-latency-breakdown, gpu-queue-monitoring, error-sampling-debugging 절에 둔다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

export const MO_TOKENS: ShortExplainerSpec = {
  id: "mo-tokens",
  tag: "5절 수와 시간",
  question: "무엇을 세고 무엇을 재나?",
  scenes: [
    {
      label: "토큰 수",
      title: "들어온 수와 만든 수를 따로 센다",
      subtitle: "비용과 지연의 단위",
      diagram: { nodes: [REQ("token usage"), N("in", "입력 token", "prefill·예산", C[0], R[1]), N("out", "출력 token", "생성 비용", C[1], R[1])], edges: [{ from: "req", to: "in" }, { from: "req", to: "out" }] },
      takeaway: "**입력 token**과 **출력 token**을 나눠 센다",
      narration: "요청 하나가 쓰고 만든 수를 입력 token과 출력 token으로 나눈다. 입력은 prefill과 context 예산, 출력은 생성 구간에 직접 닿는다.",
      mentions: ["요청 하나", "입력 token", "출력 token"],
    },
    {
      label: "두 시계",
      title: "model 시계와 앱 시계는 범위가 다르다",
      subtitle: "queue·network가 더해진다",
      diagram: { nodes: [REQ("token usage"), N("in", "입력 token", "prefill·예산", C[0], R[1]), N("out", "출력 token", "생성 비용", C[1], R[1]), N("m", "model 시계", "GPU 계산만", C[0], R[2], "accent"), N("a", "앱 시계", "대기·전송 포함", C[1], R[2], "accent")], edges: [{ from: "req", to: "in" }, { from: "req", to: "out" }, { from: "in", to: "m" }, { from: "out", to: "a" }], highlight: ["m", "a"] },
      takeaway: "**앱 시계**는 **model 시계**보다 넓게 잰다",
      narration: "model 시계는 prefill과 decode 계산만 잰다. 앱 시계는 gateway, queue 대기, 전송까지 더해 사용자가 느끼는 시간을 잰다.",
      mentions: ["model 시계", "앱 시계"],
    },
    {
      label: "처리율",
      title: "생성 구간 3.2초에 256 token이면 80/s다",
      subtitle: "TTFT 0.4초는 빼고",
      diagram: { nodes: [REQ("전체 3.6초"), N("in", "입력 token", "prefill·예산", C[0], R[1]), N("out", "출력 token", "256개", C[1], R[1]), N("m", "model 시계", "GPU 계산만", C[0], R[2]), N("a", "앱 시계", "대기·전송 포함", C[1], R[2]), N("tps", "처리율", "80 token/s", C[1], R[3], "accent")], edges: [{ from: "req", to: "in" }, { from: "req", to: "out" }, { from: "in", to: "m" }, { from: "out", to: "a" }, { from: "a", to: "tps" }], highlight: ["tps"] },
      takeaway: "**처리율**의 분모는 TTFT를 뺀 3.2초다",
      narration: "전체 3.6초에서 TTFT 0.4초를 빼면 생성 구간이 3.2초이고, 출력 256개를 그 시간으로 나누면 처리율 80 token/s다.",
      mentions: ["처리율"],
    },
  ],
};

export const MO_QUEUE: ShortExplainerSpec = {
  id: "mo-queue",
  tag: "6절 자원·대기",
  question: "GPU는 왜 놀고 있나?",
  scenes: [
    {
      label: "두 양",
      title: "연산 시간과 차 있는 메모리를 잰다",
      subtitle: "시간과 공간",
      diagram: { nodes: [REQ("처리 중"), N("util", "활용률", "연산 시간 비율", C[0], R[1]), N("mem", "메모리", "KV·weight", C[1], R[1])], edges: [{ from: "req", to: "util" }, { from: "req", to: "mem" }] },
      takeaway: "**활용률**은 시간, **메모리**는 공간이다",
      narration: "요청 하나를 처리하는 GPU에서 활용률은 연산한 시간 비율이고 메모리는 KV cache와 weight, activation이 차지한 양이다.",
      mentions: ["요청 하나", "활용률", "메모리"],
    },
    {
      label: "병목",
      title: "메모리가 가득 차면 batch를 못 키운다",
      subtitle: "그래서 GPU가 논다",
      diagram: { nodes: [REQ("처리 중"), N("util", "활용률", "낮음", C[0], R[1], "warn"), N("mem", "메모리", "가득 참", C[1], R[1], "warn"), N("b", "batch 제한", "더 못 넣음", C[1], R[2], "accent")], edges: [{ from: "req", to: "util" }, { from: "req", to: "mem" }, { from: "mem", to: "b" }], highlight: ["b"] },
      takeaway: "**batch 제한**이 걸리면 활용률이 낮아진다",
      narration: "메모리가 가득 차 batch 제한이 걸리면 연산할 일이 모자라 활용률이 낮게 나온다. 여유가 있는데도 낮으면 scheduling을 의심한다.",
      mentions: ["batch 제한", "활용률", "메모리"],
    },
    {
      label: "대기",
      title: "줄의 길이와 기다린 시간을 함께 본다",
      subtitle: "depth가 늘어도 시간은 그대로일 수 있다",
      diagram: { nodes: [REQ("기다리는 중"), N("util", "활용률", "낮음", C[0], R[1], "warn"), N("mem", "메모리", "가득 참", C[1], R[1], "warn"), N("b", "batch 제한", "더 못 넣음", C[1], R[2]), N("d", "대기 수", "queue depth", C[0], R[2], "accent"), N("t", "대기 시간", "queue time", C[0], R[3], "accent")], edges: [{ from: "req", to: "util" }, { from: "req", to: "mem" }, { from: "mem", to: "b" }, { from: "util", to: "d" }, { from: "d", to: "t" }], highlight: ["d", "t"] },
      takeaway: "**대기 수**만으로 밀린다고 하지 않는다",
      narration: "queue depth인 대기 수가 늘어도 처리 속도가 함께 빨라지면 대기 시간은 그대로일 수 있다. 둘을 같이 봐야 밀린다고 말한다.",
      mentions: ["대기 수", "대기 시간"],
    },
  ],
};

export const MO_SAMPLING: ShortExplainerSpec = {
  id: "mo-sampling",
  tag: "7절 표본·분류",
  question: "드문 실패를 잡으려면?",
  scenes: [
    {
      label: "표본",
      title: "전체를 다 저장하면 비용이 커진다",
      subtitle: "1~10%만 전체 span",
      diagram: { nodes: [REQ("2,000건 중"), N("smp", "표본 저장", "5%만", C[0], R[1], "accent")], edges: [{ from: "req", to: "smp" }], pulses: [{ from: "req", to: "smp", kind: "request" }] },
      takeaway: "**표본 저장**은 비용을 줄인다",
      narration: "요청 하나마다 전체 span을 저장하지 않고 일부만 표본 저장한다. 나머지는 요약 지표만 남긴다.",
      mentions: ["요청 하나", "표본 저장"],
    },
    {
      label: "놓침",
      title: "0.1% 실패는 약 90% 확률로 안 보인다",
      subtitle: "5%, 2,000건",
      diagram: { nodes: [REQ("2,000건 중"), N("smp", "표본 저장", "5%만", C[0], R[1]), N("miss", "놓친 실패", "약 90%", C[1], R[1], "warn"), N("force", "강제 저장", "error는 100%", C[1], R[2], "accent")], edges: [{ from: "req", to: "smp" }, { from: "smp", to: "miss" }, { from: "miss", to: "force" }], highlight: ["miss", "force"] },
      takeaway: "**강제 저장**으로 **놓친 실패**를 막는다",
      narration: "균일 표본 저장만 하면 놓친 실패가 생길 확률이 크다. error가 난 요청은 강제 저장해 열어 볼 수 있게 한다.",
      mentions: ["놓친 실패", "강제 저장", "표본 저장"],
    },
    {
      label: "분류",
      title: "어떤 종류가 늘었는지부터 좁힌다",
      subtitle: "timeout·invalid·tool·5xx",
      diagram: { nodes: [REQ("2,000건 중"), N("smp", "표본 저장", "5%만", C[0], R[1]), N("miss", "놓친 실패", "약 90%", C[1], R[1], "warn"), N("force", "강제 저장", "error는 100%", C[1], R[2]), N("cls", "원인 범주", "실패를 나눔", C[0], R[2], "accent")], edges: [{ from: "req", to: "smp" }, { from: "smp", to: "miss" }, { from: "miss", to: "force" }, { from: "force", to: "cls" }], highlight: ["cls"] },
      takeaway: "**원인 범주**가 조사할 층을 가른다",
      narration: "실패를 원인 범주로 나누면 같은 2%도 timeout이 많은지 invalid output이 많은지에 따라 볼 곳이 갈린다. 그다음 trace를 연다.",
      mentions: ["원인 범주"],
    },
  ],
};
