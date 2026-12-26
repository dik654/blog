import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 2권 4부 13장 ‘부하 시험·비용·라우팅·장애’ 흐름. 부 그림 13장 칸(C1·R0)의 확대다: zoom.origin이 그 칸 가운데(222, 25)이다.
 * 장면 i ↔ 본문 절: 44.1 llm-serving-ops, 44.2 serving-benchmark-methodology, 44.3 inference-cost-and-capacity-planning,
 * 44.4 inference-failure-absorption, 44.5 batch-inference-lane-and-shared-pool, 44.6 model-sleep-wake-and-load-time (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글의 값(설명용 가정)이다. 글마다 예시가 달라 요청 하나의 역할 문구도 그 글의 것을 쓴다.
 * 무대 틀: 요청 하나는 C0·R0의 분홍 원 점이고, 절 칸 여섯은 C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C1·R3 길에 처음부터 놓고, 장면마다 선이 한 칸씩 늘어난다.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영"], origin: { x: 222, y: 25 } } as const;

const CELLS = [
  { id: "c1", label: "운영 계약", role: "동시에 60건", before: "무엇을 지키나", x: C[1], y: R[0] },
  { id: "c2", label: "부하 측정", role: "0.5→2.0초", before: "어디서 꺾이나", x: C[1], y: R[1] },
  { id: "c3", label: "비용·용량", role: "GPU 9장", before: "몇 장 필요한가", x: C[0], y: R[1] },
  { id: "c4", label: "장애 흡수", role: "나가던 답은 끊김", before: "죽으면 어디까지", x: C[0], y: R[2] },
  { id: "c5", label: "배치 차선", role: "빈 208시간", before: "노는 GPU는", x: C[1], y: R[2] },
  { id: "c6", label: "재우기", role: "0.64~16초", before: "안 쓰는 모델", x: C[1], y: R[3] },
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

export const OPERATE_SERVING_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-operate",
  tag: "13장 운영",
  question: "약속한 지연을 지키려면?",
  scenes: ([
    {
      label: "도착",
      title: "서비스 중인 서버에 요청 하나가 도착한다",
      subtitle: "재고, 세고, 견딘다",
      diagram: at(0, "답을 기다림"),
      takeaway: "**요청 하나**가 약속한 지연 안에 답을 받아야 한다",
      narration: "서비스를 열고 나면 요청 하나마다 지켜야 할 약속이 생긴다. 이 장은 그 약속을 정하고 재는 데서 시작해 비용과 장애, 남는 GPU까지 따라간다.",
      mentions: ["요청 하나"],
    },
    {
      label: "계약",
      title: "들어온 요청은 끝날 때까지 안에 머문다",
      subtitle: "44.1절 · LLM 서빙 운영",
      diagram: at(1, "평균 3초 머묾"),
      takeaway: "초당 20건이 3초씩 머물면 **동시에 60건**이다",
      narration: "요청 하나는 문지기 서버(gateway)에서 조건과 마감을 확인받고 준비된 복제본으로 간다. 초당 20건이 평균 3초 머무는 설명용 예에서는 언제나 60건쯤이 안에 있어서, 지연 목표와 준비된 용량을 함께 관리해야 한다.",
      mentions: ["동시에 60건", "요청 하나"],
    },
    {
      label: "부하",
      title: "도착률을 높이면 기다림이 가파르게 는다",
      subtitle: "44.2절 · 서빙 성능 측정",
      diagram: at(2, "줄에서 기다림"),
      takeaway: "**부하 측정**은 **0.5→2.0초**처럼 꺾이는 곳을 찾는다",
      narration: "서버가 초당 10건을 처리하는 가장 단순한 대기열 모형이라면, 요청 하나가 머무는 시간은 도착률 8에서 0.5초이고 9.5에서는 2초다. 실제 서빙은 식보다 복잡해서 도착률을 차례로 올려 가며 잰다.",
      mentions: ["부하 측정", "0.5→2.0초", "요청 하나"],
    },
    {
      label: "비용",
      title: "바쁜 시간의 수요를 장당 처리량으로 나눈다",
      subtitle: "44.3절 · 추론 비용과 용량",
      diagram: at(3, "300토큰 처리"),
      takeaway: "6,000 ÷ 700을 올려 **GPU 9장**을 계획한다",
      narration: "요청 하나가 300토큰이고 가장 바쁠 때 초당 20건이면 6,000토큰이 필요하다. 한 장의 1,000토큰 가운데 70%만 쓰기로 하면 9장이며, 모두 설명용 가정이다.",
      mentions: ["GPU 9장", "요청 하나"],
    },
    {
      label: "장애",
      title: "GPU가 죽으면 답이 나가던 요청은 끊긴다",
      subtitle: "44.4절 · 장애 흡수",
      diagram: at(4, "어디까지 갔나"),
      takeaway: "**장애 흡수**의 결과는 요청이 간 거리에 달렸다",
      narration: "다른 복제본이 남아 있다면 새 요청과 첫 토큰 전의 요청은 거기서 다시 시작할 수 있다. 글자가 이미 나가던 요청 하나는 중간 상태가 새 복제본에 없어 끊긴다.",
      mentions: ["장애 흡수", "요청 하나"],
    },
    {
      label: "배치",
      title: "첨두에 맞춘 풀은 나머지 시간에 빈다",
      subtitle: "44.5절 · 배치 차선",
      diagram: at(5, "급하지 않음"),
      takeaway: "**빈 208시간**에 급하지 않은 일을 채운다",
      narration: "16장짜리 풀을 대화형이 하루 176 GPU-시간만 쓰면 208 GPU-시간이 남는다. 마감만 지키면 되는 요청 하나는 이 자리에서 처리하고, 대화형이 돌아오면 물러난다. 설명용 가정이다.",
      mentions: ["빈 208시간", "요청 하나"],
    },
    {
      label: "재우기",
      title: "내려 둔 모델은 올리는 시간이 더 붙는다",
      subtitle: "44.6절 · 재우기와 깨우기",
      diagram: at(6, "재운 모델 앞"),
      takeaway: "어디서 올리느냐로 **0.64~16초**가 갈린다",
      narration: "모델이 여럿인데 GPU가 모자라면 덜 쓰는 것을 내려 둔다. 그 모델을 부른 요청 하나는 16GB 가중치가 CPU 메모리에 있으면 0.64초, 원격 저장소에 있으면 16초를 더 기다린다. 대역폭은 가정이다.",
      mentions: ["0.64~16초", "요청 하나"],
    },
  ] satisfies ShortScene[]).map(withBranches("operate-serving")),
};
