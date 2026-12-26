/**
 * ai/claude-code-checkpointing의 절 머리 흐름 그림. overview·coverage 절은 기존 그림이 절 머리에 있다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];
interface Step { label: string; title: string; sub: string; add: readonly Cell[]; link?: readonly (readonly [string, string])[]; take: string; say: string; m: readonly string[] }

/** 장면마다 앞 그림에 상자를 더한다(같은 id면 그 상자를 바꾼다). */
function steps(list: readonly Step[]): ShortScene[] {
  const nodes = new Map<string, ShortNode>();
  const edges: ShortEdge[] = [];
  return list.map((s): ShortScene => {
    for (const [nid, label, role, col, row, tone] of s.add) nodes.set(nid, { id: nid, label, role, x: C[col], y: R[row], tone: tone ?? "base" });
    const fresh = (s.link ?? []).map(([from, to]) => ({ from, to }));
    edges.push(...fresh);
    const last = fresh.at(-1);
    return {
      label: s.label, title: s.title, subtitle: s.sub,
      diagram: { nodes: [...nodes.values()], edges: [...edges], pulses: last ? [{ ...last, kind: "request" }] : [], highlight: s.add.map((c) => c[0]) },
      takeaway: s.take, narration: s.say, mentions: s.m,
    };
  });
}

export const RECOVERY: ShortExplainerSpec = {
  id: "cc-ckpt-plan", tag: "복구 주인", question: "누가 되돌릴까?",
  scenes: steps([
    { label: "직접 편집", title: "직접 편집은 checkpoint가 맡는다", sub: "diff와 함께", add: [["e", "직접 편집", "auth.ts", 0, 0], ["c", "checkpoint", "diff로 복원", 1, 1, "accent"]], link: [["e", "c"]], take: "**직접 편집**은 **checkpoint**로", say: "직접 편집은 checkpoint와 diff로 복원한다.", m: ["직접 편집", "checkpoint"] },
    { label: "Bash 파일", title: "Bash가 만든 파일은 기록과 백업으로", sub: "local file", add: [["b", "Bash 파일", "generated.ts", 0, 1], ["g", "Git·backup", "command log", 1, 2]], link: [["b", "g"]], take: "**Bash 파일**은 **Git·backup**으로", say: "Bash 파일은 command log와 Git·backup으로 복원한다.", m: ["Bash 파일", "Git·backup"] },
    { label: "원격", title: "DB·API는 조회와 보상으로", sub: "remote effect", add: [["r", "원격 변화", "INC-81", 0, 2, "warn"], ["k", "보상 처리", "operation ID", 1, 3]], link: [["r", "k"]], take: "**원격 변화**는 **보상 처리**로", say: "원격 변화는 transaction, stable operation ID, status lookup과 compensation을 쓰는 보상 처리로 맡는다.", m: ["원격 변화", "보상 처리"] },
    { label: "파괴 전", title: "지우기 전에는 영수증부터 고정한다", sub: "대상·승인·rollback", add: [["d", "파괴 작업", "먼저 고정", 0, 3, "warn"]], take: "**파괴 작업** 전에 대상부터 고정한다", say: "파괴 작업 전에는 target과 approval, rollback receipt를 먼저 고정한다.", m: ["파괴 작업"] },
  ]),
};
