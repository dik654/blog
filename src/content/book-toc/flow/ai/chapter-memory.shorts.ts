import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 8장). 부 그림의 8장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-memory-lifecycle. 숫자는 그 글의 설명용 가정이다.
 * 주인공 ‘테스트 수정’은 분홍 원 점. 사례 글 다섯 편은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "세션 너머"], origin: { x: 66, y: 173 } } as const;
const SLOTS = [
  { id: "req", label: "테스트 수정", role: "연결 오류", x: C[0], y: R[0] },
  { id: "main", label: "세션 너머", role: "메모와 색인", x: C[1], y: R[0] },
  { id: "out", label: "새 세션", role: "색인을 읽음", x: C[1], y: R[1] },
  { id: "next", label: "MCP 연결", role: "9장 남의 도구", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const MEMORY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agent-memory",
  tag: "8장 기억",
  question: "내일 세션도 알까?",
  scenes: ([
    {
      label: "새 세션",
      title: "어제 8턴 걸려 알아낸 것이 사라졌다",
      subtitle: "창은 세션과 함께 닫힌다",
      diagram: focus(0, { 0: "8턴이 사라짐" }),
      takeaway: "어제의 기록이 없으면 **테스트 수정**을 처음부터 다시 한다",
      narration: "어제 테스트 수정에 8턴을 쓰고 나서야 DB를 먼저 띄워야 한다는 사실을 알아냈다. 오늘 새 세션에는 그 기록이 없다(가정 사례).",
      mentions: ["테스트 수정", "8턴"],
    },
    {
      label: "적어 두기",
      title: "적어 둔 메모만 다음 세션으로 건너간다",
      subtitle: "8.1 · 층, 쓰기, 정리, 지시 파일",
      diagram: focus(1, { 0: "파일에 적음", 1: "메모와 색인" }),
      takeaway: "**세션 너머**에는 파일에 적은 것만 남는다",
      narration: "세션 너머로 넘길 것은 메모로 적는다. 메모는 층으로 나눠 작은 색인만 싣고, 틀린 줄은 정리에서 고치며, 사람은 짧은 지시 파일을 쓴다.",
      mentions: ["세션 너머", "메모", "색인", "파일"],
    },
    {
      label: "싣기",
      title: "메모 90개의 색인과 본문 2개를 읽는 데 3,050토큰이 든다",
      subtitle: "다음 부는 도구를 붙인다",
      diagram: focus(3, { 1: "90개 색인·본문 2", 2: "3,050 토큰" }),
      takeaway: "**새 세션**은 색인과 필요한 본문만 읽는다",
      narration: "메모 300개를 전부 실으면 120,000토큰이 든다. 90개로 정리한 뒤 새 세션에 색인 2,250토큰과 필요한 메모 두 개의 본문 800토큰만 싣는다. 합하면 3,050토큰이다. 다음 부의 9장은 MCP 연결로 남의 도구를 붙인다.",
      mentions: ["새 세션", "3,050", "MCP 연결"],
    },
  ] satisfies ShortScene[]).map(withBranches("memory")),
};
