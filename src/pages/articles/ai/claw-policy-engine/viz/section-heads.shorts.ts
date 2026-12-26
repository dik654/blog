/**
 * 절 머리 흐름 그림(본문 대응: 각 export 이름의 절). 숫자는 본문에 있는 값만 쓴다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const CELLS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

/** 상자를 뱀 모양으로 놓고 앞에서부터 shown개를 잇는다. 아직 안 온 칸은 흐리다. hot은 이번 장면에서 켜는 상자다. */
function draw(items: readonly (readonly [string, string])[], shown: number, hot: number, role?: string) {
  const nodes = items.map(([label, base], i): ShortNode => ({
    id: `n${i}`,
    label,
    role: i === hot && role ? role : base,
    x: C[CELLS[i][0]],
    y: R[CELLS[i][1]],
    tone: i === hot ? "accent" : i < shown ? "base" : "muted",
  }));
  const edges: ShortEdge[] = nodes.slice(1, shown).map((node, i) => ({ from: `n${i}`, to: node.id }));
  const last = edges[hot - 1];
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [`n${hot}`] };
}

const RELEASE_HEAD_SHORT_ITEMS = [["입력 고정", "SHA·규칙"], ["장애 주입", "위조 exit 0"], ["결과 비교", "실제 effect"], ["판정", "배포 안 함"]] as const;

export const RELEASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "policy-gate",
  tag: "배포 검사",
  question: "무엇이면 배포를 막나?",
  scenes: [
    {
      label: "고정",
      title: "먼저 입력과 규칙 순서를 고정한다",
      subtitle: "같은 fixture",
      diagram: draw(RELEASE_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**입력 고정**이 있어야 비교가 된다",
      narration: "입력 고정은 lane 입력과 SHA·규칙, 곧 repository SHA와 policy generation, 규칙 순서를 붙잡는 일이다.",
      mentions: ["입력 고정", "SHA·규칙"],
    },
    {
      label: "주입",
      title: "일부러 깨뜨려 넣는다",
      subtitle: "stale·위조·만료",
      diagram: draw(RELEASE_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**장애 주입**으로 빈틈을 찾는다",
      narration: "장애 주입에서는 위조 exit 0, stale base, 승인 만료 같은 상황을 만든다.",
      mentions: ["장애 주입", "위조 exit 0"],
    },
    {
      label: "비교",
      title: "규칙 결과와 실제 실행을 견준다",
      subtitle: "base와 candidate",
      diagram: draw(RELEASE_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**결과 비교**는 실제 effect까지 본다",
      narration: "결과 비교는 matching rule, action 순서, decision event와 executor의 실제 effect를 견준다.",
      mentions: ["결과 비교", "실제 effect"],
    },
    {
      label: "판정",
      title: "풀리지 않으면 내보내지 않는다",
      subtitle: "실패 시 차단",
      diagram: draw(RELEASE_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**판정**은 충돌이 남으면 배포 안 함이다",
      narration: "판정에서 충돌이 남았거나 stale snapshot으로 effect가 실행됐다면 배포 안 함으로 둔다.",
      mentions: ["판정", "배포 안 함"],
    },
  ],
};
