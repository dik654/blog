import type { ShortDiagram, ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 1부 한 스텝 안에서 일어나는 일) 흐름. 부 층 그림의 이 장 칸(C1·R1)의 확대다: zoom.origin은 그 상자 가운데(222, 99)이다.
 * 장면 i ↔ 본문 절: 1 도입(target null), 2 vllm-scheduler, 3 continuous-batching-step-anatomy,
 * 4 prefill-decode-phase-dynamics, 5 정리(target null). 더 읽기 글은 주 흐름에 넣지 않는다.
 * 숫자는 해당 절 글의 설명용 가정 값이다. 세 글의 사례(한도·입력 길이)는 서로 달라 앞 글의 결과를 다음 글의 입력으로 잇지 않는다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)의 분홍 원이고, 글 칸 셋은 시계 방향 길(C1·R0 → C1·R1 → C0·R1)에 처음부터 놓는다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝 안"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const CELLS = [
  { id: "budget", label: "토큰 예산", role: "몫과 순서", x: C[1], y: R[0] },
  { id: "assign", label: "스텝 배정", role: "한 번의 목록", x: C[1], y: R[1] },
  { id: "phase", label: "읽기·생성", role: "서로의 간섭", x: C[0], y: R[1] },
] as const;

interface Frame {
  /** 요청 하나의 지금 모습 */
  req: string;
  /** 켤 칸. 0~2, 없으면 도입·정리 */
  active?: number;
  activeRole?: string;
  /** 진행 중 요청의 지금 모습 */
  other: string;
  /** C0·R2에 두는 이 장면의 세부 상자 */
  detail?: { label: string; role: string };
  /** 정리 장면: 세 칸을 모두 켠다 */
  all?: boolean;
}

function frame({ req, active, activeRole, other, detail, all }: Frame): ShortDiagram {
  const cells = CELLS.map((cell, i) => {
    if (cell.id === "budget" && (active === 1 || active === 2)) {
      return N(cell.id, cell.label, active === 1 ? "8−2=6" : "6−2=4", cell.x, cell.y);
    }
    return N(cell.id, cell.label, i === active && activeRole ? activeRole : cell.role, cell.x, cell.y, i === active ? "accent" : all ? "base" : "muted");
  });
  const nodes: ShortNode[] = [
    N("req", "요청 하나", req, C[0], R[0], "accent"),
    ...cells,
    N("other", "진행 중 요청", other, C[1], R[2], "muted"),
    ...(detail ? [N("detail", detail.label, detail.role, C[0], R[2], "store")] : []),
  ];
  // 세 예의 한도는 각각 5, 8, 6이다. 새 입력에서 출발하고 마지막 장면에서만 전체 순서를 잇는다.
  const path = all ? ["req", "budget", "assign", "phase", "detail"]
    : active === 2 ? ["req", "budget", "phase", "detail"]
    : active === 1 ? ["req", "budget", "assign"]
    : active === undefined ? [] : ["req", CELLS[active].id];
  const edges = path.slice(1).map((to, i) => ({ from: path[i], to }));
  return {
    nodes,
    edges,
    pulses: (all ? edges.slice(-1) : edges).map((edge) => ({ ...edge, kind: edge.to === "detail" ? "payload" : "request" })),
    highlight: active !== undefined ? [CELLS[active].id] : all ? ["detail"] : ["req"],
    zoom: ZOOM,
  };
}

export const INSIDE_ONE_STEP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-inside-step",
  tag: "2장 한 스텝",
  question: "한 번의 계산은 누구 몫일까?",
  scenes: ([
    {
      label: "도착",
      title: "긴 입력이 답을 쓰는 요청들 사이에 온다",
      subtitle: "몫, 배정, 갈림을 차례로",
      diagram: frame({ req: "긴 새 입력", other: "답을 쓰는 중" }),
      takeaway: "**요청 하나**와 **진행 중 요청**이 같은 계산을 나눠 쓴다",
      narration: "답을 쓰고 있는 진행 중 요청 사이로 요청 하나가 긴 입력을 들고 온다. 새 입력만 붙들면 기존 답이 멈추고 기존 답만 이어 가면 새 요청이 시작하지 못하므로, 한 번에 계산할 양을 나눠야 한다.",
      mentions: ["요청 하나", "진행 중 요청"],
    },
    {
      label: "토큰 예산",
      title: "5조각 중 2를 먼저 쓰면 3조각이 남는다",
      subtitle: "2.1절 · vLLM Scheduler",
      diagram: frame({ req: "입력 12조각", active: 0, activeRole: "5−1−1=3", other: "둘이 1조각씩" }),
      takeaway: "**토큰 예산** 5에서 **요청 하나**의 이번 몫은 3이다",
      narration: "한 번에 처리할 수 있는 양은 총 5조각이다. 진행 중 요청 둘이 1조각씩 가져간다. 새 요청 하나의 입력은 12조각이고 한 번에 최대 4조각까지 읽을 수 있지만, 이번 토큰 예산에서 남은 몫은 3조각이다. 처리 순서와 저장 공간이 모자랄 때 누구를 잠시 뺄지도 정해야 한다. 숫자는 설명용 가정이다.",
      mentions: ["토큰 예산", "요청 하나", "진행 중 요청"],
      textOnly: ["저장 공간"], // 2.1의 선점 조건이다. 상자는 다음 장면(세 가지 조건)에서 그린다.
    },
    {
      label: "스텝 배정",
      title: "8토큰 중 2를 쓰면 새 요청은 6을 받는다",
      subtitle: "2.2절 · Scheduling step 해부",
      diagram: frame({ req: "입력 10토큰", active: 1, activeRole: "1+1+6=8", other: "둘이 1토큰씩", detail: { label: "저장 공간", role: "없으면 못 받음" } }),
      takeaway: "**스텝 배정**은 토큰·자리·**저장 공간**을 모두 통과해야 한다",
      narration: "이번 사례의 한도는 8토큰이다. 진행 중 요청 둘이 2토큰을 쓰고 입력 10토큰인 요청 하나가 6토큰을 받아 스텝 배정 목록에 오른다. 토큰이 남아도 요청 자리나 저장 공간이 없으면 목록에 들지 못한다.",
      mentions: ["스텝 배정", "저장 공간", "요청 하나", "진행 중 요청"],
    },
    {
      label: "읽기·생성",
      title: "6자리 중 2자리를 먼저 쓰면 새 입력 20자리를 다섯 번에 읽는다",
      subtitle: "2.3절 · Prefill과 decode의 간섭",
      diagram: frame({ req: "입력 20위치", active: 2, activeRole: "4위치씩 5번", other: "둘이 1위치씩", detail: { label: "첫 출력", role: "다섯 번째에" } }),
      takeaway: "이 **읽기·생성** 예에서 **첫 출력**은 다섯 번째에 나온다",
      narration: "한도 6에서 진행 중 요청 둘이 답을 1위치씩 이어 쓰면, 요청 하나는 4위치씩만 읽는다. 읽기·생성이 한 실행에 섞인 채 4→8→12→16→20위치로 나아가고 다섯 번째에야 첫 출력을 고를 수 있다. 조각을 키울지는 양쪽 지연을 재서 정한다.",
      mentions: ["읽기·생성", "첫 출력", "요청 하나", "진행 중 요청"],
    },
    {
      label: "다음 장",
      title: "계산이 돌 때마다 KV 기록이 쌓인다",
      subtitle: "장의 끝에서 다음 장으로",
      diagram: frame({ req: "답을 쓰는 중", other: "함께 계속", detail: { label: "KV 기록", role: "놓을 자리 필요" }, all: true }),
      takeaway: "**요청 하나**의 **KV 기록**을 어디에 둘지가 다음 질문이다",
      narration: "토큰 예산으로 몫을 정하고 스텝 배정을 거쳐 읽기·생성이 함께 돌았다. 이제 요청 하나도 답을 쓰는 쪽에 들어가며, 계산할수록 늘어나는 KV 기록을 놓을 자리가 있어야 다음 배정이 성공한다.",
      mentions: ["토큰 예산", "스텝 배정", "읽기·생성", "요청 하나", "KV 기록"],
    },
  ] satisfies ShortScene[]).map(withBranches("inside-one-step")),
};
