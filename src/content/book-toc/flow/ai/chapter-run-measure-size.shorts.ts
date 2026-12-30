import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 2권 1부 1장 ‘띄우고, 재고, 판단한다’ 흐름. 부 그림 1장 칸(C1·R0)의 확대다: zoom.origin이 그 칸 가운데(222, 25)이다.
 * 장면 i ↔ 본문 절: 1.1 kv-cache-fundamentals, 1.2 vllm-serving, 1.3 serving-latency-metrics-and-slo,
 * 1.4 model-vram-budgeting, 1.5 llm-serving-capacity, 1.6 inference-optimization-layers (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글의 값이다. 글마다 예시가 달라 요청 하나의 역할 문구도 그 글의 것을 쓴다.
 * 여섯 칸의 자리는 고정한다. 입력과 현재 칸만 강조해 각 예시의 숫자가 다음 계산의 입력처럼 보이지 않게 한다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "띄우고 재기"], origin: { x: 222, y: 25 } } as const;

const CELLS = [
  { id: "c1", label: "KV 기록", role: "48→64byte", before: "남는 숫자", x: C[1], y: R[0] },
  { id: "c2", label: "vLLM 입문", role: "4조각 한도", before: "묶어 계산", x: C[1], y: R[1] },
  { id: "c3", label: "지연 측정", role: "200ms 멈춤", before: "도착 시각", x: C[0], y: R[1] },
  { id: "c4", label: "VRAM 계산", role: "약 54GB", before: "올라가나", x: C[0], y: R[2] },
  { id: "c5", label: "요청 수용량", role: "최대 길이의 1.45배", before: "몇 개분일까", x: C[1], y: R[2] },
  { id: "c6", label: "최적화 비교", role: "100→80ms", before: "무엇이 줄까", x: C[1], y: R[3] },
] as const;

/** 0은 도입이다. 입력에서 현재 칸까지 다른 칸을 가로지르지 않을 때만 선을 긋는다. */
function at(step: number, request: string) {
  const req: ShortNode = { id: "req", label: "요청 하나", role: request, x: C[0], y: R[0], tone: "accent" };
  const nodes: ShortNode[] = [req, ...CELLS.map(({ before, role, ...cell }, i): ShortNode => ({ ...cell, role: i === step - 1 ? role : before, tone: i === step - 1 ? "accent" : "muted" }))];
  const active = CELLS[step - 1];
  const edges = active && step <= 3 ? [{ from: "req", to: active.id }] : [];
  const last = edges.at(-1);
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: active ? ["req", active.id] : ["req"],
  };
}

export const RUN_MEASURE_SIZE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-run-measure",
  tag: "1장 측정",
  question: "서버 한 대가 요청을 얼마나 감당할까?",
  scenes: [
    {
      label: "도착",
      title: "띄워 둔 서버에 요청 하나가 도착한다",
      subtitle: "메모리와 응답 시간",
      diagram: at(0, "질문 한 줄"),
      takeaway: "**요청 하나**를 처리할 때 필요한 메모리와 시간을 잰다",
      narration: "서버에 요청 하나가 도착한다. 이때 남기는 기록과 걸리는 시간, 차지하는 메모리를 서로 다른 예로 살펴본다. 동시에 받을 수 있는 요청 수를 정하려면 메모리와 응답 시간을 모두 확인해야 한다.",
      mentions: ["요청 하나"],
    },
    {
      label: "KV 기록",
      title: "새 위치 하나가 붙어 기록이 16byte 는다",
      subtitle: "1.1절 · KV Cache 기초",
      diagram: at(1, "새 위치 하나"),
      takeaway: "**KV 기록**은 이 예에서 **48→64byte**로 는다",
      narration: "모델의 한 층에 이미 처리한 위치가 3개 있으면 KV 기록은 48byte이다. 요청 하나가 새 위치를 처리하면 16byte가 붙어 64byte가 된다. 숫자는 설명용 가정이다.",
      mentions: ["KV 기록", "48→64byte", "요청 하나"],
    },
    {
      label: "입문",
      title: "길이가 다른 요청을 계산마다 다시 묶는다",
      subtitle: "1.2절 · vLLM 입문",
      diagram: at(2, "입력 6 · 출력 3"),
      takeaway: "**4조각 한도** 안에서 요청이 매번 다시 묶인다",
      narration: "요청 하나의 입력은 6조각, 원하는 출력은 3조각이다. 한 번에 4조각, 요청 2개까지만 계산하므로 처음에는 입력 4조각을 읽고, 다음에는 남은 2조각과 다른 요청의 2조각을 함께 읽는다. 숫자는 설명용 가정이다.",
      mentions: ["4조각 한도", "요청 하나"],
    },
    {
      label: "지연",
      title: "전체 1.327초만 보면 멈춘 곳이 숨는다",
      subtitle: "1.3절 · TTFT·TPOT·ITL과 SLO",
      diagram: at(3, "보낸 시각 0초"),
      takeaway: "도착 시각을 하나씩 남겨야 **200ms 멈춤**이 보인다",
      narration: "요청을 보낸 순간을 0초로 두면 첫 토큰은 1초에 도착하고, 이어지는 네 간격은 40·45·200·42ms여서 마지막 도착은 1.327초다. 전체 시간만 적으면 200ms 멈춤은 사라진다. 숫자는 설명용 가정이다.",
      mentions: ["200ms 멈춤"],
    },
    {
      label: "VRAM",
      title: "가중치를 넣고도 요청 몫이 더 필요하다",
      subtitle: "1.4절 · 모델 VRAM 계산",
      diagram: at(4, "문맥이 길어짐"),
      takeaway: "가중치만 **약 54GB**이고 요청을 처리할 공간도 필요하다",
      narration: "27B 모델의 가중치를 모두 BF16으로 저장하면 약 54GB가 든다. 요청 하나의 문맥이 길어지면 KV가 커진다. 요청마다 일정하게 드는 상태와 실행 공간은 따로 더한다. 실제 최대 사용량과 남는 여유도 확인한다.",
      mentions: ["약 54GB", "요청 하나"],
    },
    {
      label: "용량",
      title: "다른 서버에서 KV에 쓸 80 GiB는 최대 길이 요청 몇 개분일까?",
      subtitle: "1.5절 · 요청 수용량",
      diagram: at(5, "최대 65,536토큰"),
      takeaway: "모든 층에서 KV를 유지하면 **최대 길이의 1.45배**가 들어간다",
      narration: "이번에는 KV에 쓸 수 있는 메모리가 80 GiB인 서버를 가정한다. 토큰당 880 KiB면 약 95,325토큰이 들어간다. 요청 하나의 최대 길이 65,536토큰으로 나누면 1.45배다. 실제로 동시에 받을 요청 수는 부하 시험으로 확인한다.",
      mentions: ["최대 길이의 1.45배", "요청 하나"],
    },
    {
      label: "시간표",
      title: "한 계산이 두 배 빨라져도 80 ms가 걸린다",
      subtitle: "1.6절 · 추론 최적화",
      diagram: at(6, "100 ms 걸림"),
      takeaway: "한 계산이 두 배 빨라지면 이 예에서 전체 시간은 **100→80ms**가 된다",
      narration: "요청 하나가 100 ms 걸리고 그중 관계 계산이 40 ms라고 하자. 이 계산만 두 배 빠르게 하면 20 ms가 줄어 80 ms가 되고, 열 배 빠르게 해도 나머지 60 ms는 남는다. 숫자는 설명용 가정이다.",
      mentions: ["100→80ms", "요청 하나"],
    },
  ],
};
