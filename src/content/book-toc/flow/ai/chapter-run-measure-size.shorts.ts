import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 2권 1부 32장 ‘띄우고, 재고, 판단한다’ 흐름. 부 그림 32장 칸(C1·R0)의 확대다: zoom.origin이 그 칸 가운데(222, 25)이다.
 * 장면 i ↔ 본문 절: 32.1 kv-cache-fundamentals, 32.2 vllm-serving, 32.3 serving-latency-metrics-and-slo,
 * 32.4 model-vram-budgeting, 32.5 llm-serving-capacity, 32.6 inference-optimization-layers (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글의 값이다. 글마다 예시가 달라 요청 하나의 역할 문구도 그 글의 것을 쓴다.
 * 무대 틀: 요청 하나는 C0·R0의 분홍 원 점이고, 절 칸 여섯은 C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C1·R3 길에 처음부터 놓고, 장면마다 선이 한 칸씩 늘어난다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "띄우고 재기"], origin: { x: 222, y: 25 } } as const;

const CELLS = [
  { id: "c1", label: "KV 기록", role: "48→64byte", before: "남는 숫자", x: C[1], y: R[0] },
  { id: "c2", label: "vLLM 입문", role: "4조각 한도", before: "묶어 계산", x: C[1], y: R[1] },
  { id: "c3", label: "지연 측정", role: "200ms 멈춤", before: "도착 시각", x: C[0], y: R[1] },
  { id: "c4", label: "VRAM 계산", role: "바닥 54GB", before: "올라가나", x: C[0], y: R[2] },
  { id: "c5", label: "요청 수용량", role: "배수 1.45×", before: "몇 명까지", x: C[1], y: R[2] },
  { id: "c6", label: "최적화 비교", role: "100→80ms", before: "무엇이 줄까", x: C[1], y: R[3] },
] as const;

/** step번째 절의 그림. 여섯 칸은 처음부터 놓고, 지나온 칸에만 그 글의 값이 남는다. 0은 도입. */
function at(step: number, request: string) {
  const req: ShortNode = { id: "req", label: "요청 하나", role: request, x: C[0], y: R[0], tone: "accent" };
  const nodes: ShortNode[] = [req, ...CELLS.map(({ before, role, ...cell }, i): ShortNode => ({ ...cell, role: i < step ? role : before, tone: i === step - 1 ? "accent" : "muted" }))];
  const path = ["req", ...CELLS.slice(0, step).map((cell) => cell.id)];
  const edges = path.slice(1).map((to, i) => ({ from: path[i], to }));
  const last = edges.at(-1);
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [step ? CELLS[step - 1].id : "req"],
  };
}

export const RUN_MEASURE_SIZE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-run-measure",
  tag: "32장 측정",
  question: "몇 명까지 받을 수 있나?",
  scenes: [
    {
      label: "도착",
      title: "띄워 둔 서버에 요청 하나가 도착한다",
      subtitle: "재고, 받을 수를 정한다",
      diagram: at(0, "질문 한 줄"),
      takeaway: "**요청 하나**를 따라가며 재고 받을 수를 정한다",
      narration: "서버를 띄우면 요청 하나가 도착한다. 이 요청이 남기는 기록과 걸리는 시간, 차지하는 메모리를 차례로 보고 마지막에 몇 명까지 받을지 정한다.",
      mentions: ["요청 하나"],
    },
    {
      label: "KV 기록",
      title: "새 위치 하나가 붙어 기록이 16byte 는다",
      subtitle: "32.1절 · KV Cache 기초",
      diagram: at(1, "새 위치 하나"),
      takeaway: "**KV 기록**은 이 예에서 **48→64byte**로 는다",
      narration: "모델의 한 층에 이미 처리한 위치가 3개 있으면 KV 기록은 48byte이다. 요청 하나가 새 위치를 처리하면 16byte가 붙어 64byte가 된다. 숫자는 설명용 가정이다.",
      mentions: ["KV 기록", "48→64byte", "요청 하나"],
    },
    {
      label: "입문",
      title: "길이가 다른 요청을 계산마다 다시 묶는다",
      subtitle: "32.2절 · vLLM 입문",
      diagram: at(2, "입력 6 · 출력 3"),
      takeaway: "**4조각 한도** 안에서 요청이 매번 다시 묶인다",
      narration: "요청 하나의 입력은 6조각, 원하는 출력은 3조각이다. 한 번에 4조각, 요청 2개까지만 계산하므로 처음에는 입력 4조각을 읽고, 다음에는 남은 2조각과 다른 요청의 2조각을 함께 읽는다. 숫자는 설명용 가정이다.",
      mentions: ["4조각 한도", "요청 하나"],
    },
    {
      label: "지연",
      title: "전체 1.327초만 보면 멈춘 곳이 숨는다",
      subtitle: "32.3절 · TTFT·TPOT·ITL과 SLO",
      diagram: at(3, "보낸 시각 0초"),
      takeaway: "도착 시각을 하나씩 남겨야 **200ms 멈춤**이 보인다",
      narration: "요청을 보낸 순간을 0초로 두면 첫 토큰은 1초에 도착하고, 이어지는 네 간격은 40·45·200·42ms여서 마지막 도착은 1.327초다. 전체 시간만 적으면 200ms 멈춤은 사라진다. 숫자는 설명용 가정이다.",
      mentions: ["200ms 멈춤"],
    },
    {
      label: "VRAM",
      title: "가중치를 넣고도 요청 몫이 더 필요하다",
      subtitle: "32.4절 · 모델 VRAM 계산",
      diagram: at(4, "길이가 는다"),
      takeaway: "가중치 **바닥 54GB**는 적재 판정이 아니다",
      narration: "27B 모델의 가중치를 모두 BF16으로 저장하면 약 54GB가 바닥이다. 요청 하나가 길어지면 KV와 고정 state가 그 위에 더해지므로 실제 peak와 남는 여유까지 확인해야 한다.",
      mentions: ["바닥 54GB", "요청 하나"],
    },
    {
      label: "몇 명",
      title: "남은 80 GiB를 요청 길이로 나눈다",
      subtitle: "32.5절 · LLM Serving Capacity",
      diagram: at(5, "최대 65,536"),
      takeaway: "모든 층을 다 잡으면 **배수 1.45×**다",
      narration: "남은 KV 예산 80 GiB를 token 하나의 880 KiB로 나누면 약 95,325 token이 들어간다. 요청 하나의 최대 길이 65,536으로 다시 나누면 1.45배다. 설명용 가정이며 실제 상한은 부하를 걸어 확인한다.",
      mentions: ["배수 1.45×", "요청 하나"],
    },
    {
      label: "시간표",
      title: "한 계산이 두 배 빨라져도 80 ms가 걸린다",
      subtitle: "32.6절 · 추론 최적화",
      diagram: at(6, "100 ms 걸림"),
      takeaway: "요청 전체로 보면 **100→80ms**만 줄어든다",
      narration: "요청 하나가 100 ms 걸리고 그중 관계 계산이 40 ms라고 하자. 이 계산만 두 배 빠르게 하면 20 ms가 줄어 80 ms가 되고, 열 배 빠르게 해도 나머지 60 ms는 남는다. 숫자는 설명용 가정이다.",
      mentions: ["100→80ms", "요청 하나"],
    },
  ],
};
