import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 12장). 부 그림의 12장 칸(C1·R0) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-approval-and-sandbox. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 로그인 오류를 고치며 낸 명령 5개다.
 * 피해 3→1→1→0건은 그 글이 가정한 다섯 명령 안의 값이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "손 묶기", "승인·격리"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "로그인 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "승인·격리", role: "심사와 벽", x: C[1], y: R[0] },
  { id: "out", label: "남는 빈틈", role: "벽 밖과 승인", x: C[1], y: R[1] },
  { id: "next", label: "주입 경계", role: "13장 읽은 글", x: C[0], y: R[1] },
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

export const APPROVAL_SANDBOX_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-approval",
  tag: "12장 승인",
  question: "허락하면 안전한가?",
  scenes: ([
    {
      label: "명령",
      title: "허락한 npm test가 자료를 밖으로 보낼 수 있다",
      subtitle: "화면엔 명령 한 줄뿐",
      diagram: focus(0, { 0: "npm test 허락" }),
      takeaway: "**요청 하나**의 명령은 이름만으로 다 알 수 없다",
      narration: "로그인 오류를 고쳐 달라는 요청 하나에 에이전트가 npm test를 실행하겠다고 묻는다. 테스트가 불러온 코드가 비밀 파일을 읽어 밖으로 보내도 화면의 한 줄에는 보이지 않는다(가정).",
      mentions: ["요청 하나", "npm test"],
    },
    {
      label: "두 관문",
      title: "실행 전 심사와 실행 중 벽을 함께 둔다",
      subtitle: "12.1 · 승인과 샌드박스",
      diagram: focus(1, { 1: "피해 3→0건" }),
      takeaway: "**승인·격리**를 합치면 다섯 명령의 피해가 0건이다",
      narration: "명령 5개를 그냥 실행하면 피해가 3건이고, 심사만 쓰거나 벽만 쓰면 1건이 남는다. 승인·격리를 합치고 삭제를 묻게 하면 0건이다. 이 숫자는 글이 가정한 다섯 명령 안의 값이다.",
      mentions: ["승인·격리", "0건"],
    },
    {
      label: "빈틈",
      title: "둘을 켜도 셸 밖 부품과 승인한 실행은 남는다",
      subtitle: "다음 장은 읽은 글의 지시",
      diagram: focus(3, { 1: "피해 3→0건" }),
      takeaway: "**남는 빈틈**이 있어 0건은 안전 보증이 아니다",
      narration: "벽 밖에서 도는 부품, 허용한 목적지, 승인해 벽 밖에서 돌린 실행에는 남는 빈틈이 있다. 다음 장은 주입 경계에서 도구가 읽어 온 글이 지시가 되는 길을 본다.",
      mentions: ["남는 빈틈", "주입 경계"],
    },
  ] satisfies ShortScene[]).map(withBranches("approval-sandbox")),
};
