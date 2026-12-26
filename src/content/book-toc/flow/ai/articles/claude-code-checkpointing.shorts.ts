// 장면 1 overview, 장면 2 coverage, 장면 3 recovery-plan
/**
 * 글 머리 큰 그림: ai/claude-code-checkpointing(3권 14장 곁가지). 장 흐름(chapter:long-running)의 '실행 기록' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. auth.ts·generated.ts·INC-81은 글의 가정이다.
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-checkpoint", tag: "14장 되감기", question: "무엇이 돌아갈까?",
  scenes: steps([
    { label: "갈라짐", title: "한 session이 세 가지를 바꿨다", sub: "14장 실행 기록 칸", add: [["req", "요청 하나", "세션 작업", 0, 0], ["eff", "세 변화", "파일 2·티켓 1", 1, 1]], link: [["req", "eff"]], take: "**요청 하나**가 **세 변화**를 남겼다", say: "14장 실행 기록 칸에서 갈라지는 글이다. 요청 하나를 처리하며 auth.ts와 generated.ts를 바꾸고 INC-81 티켓을 만드는 세 변화가 생겼다.", m: ["요청 하나", "세 변화"] },
    { label: "교집합", title: "추적된 파일 수정만 되돌아간다", sub: "R = auth.ts", add: [["r", "복구 집합", "auth.ts", 1, 2, "accent"], ["out", "집합 밖", "생성 파일·티켓", 0, 2, "warn"]], link: [["eff", "r"], ["eff", "out"]], take: "**복구 집합**에는 auth.ts만 남는다", say: "파일 변화이면서 direct edit로 기록된 것만 복구 집합에 든다. Bash가 쓴 generated.ts와 티켓은 집합 밖이다.", m: ["복구 집합", "집합 밖"] },
    { label: "주인", title: "남은 것은 종류마다 복구 주인이 다르다", sub: "git·backup·보상", add: [["own", "복구 주인", "종류마다 다름", 0, 3, "store"]], link: [["out", "own"]], take: "**복구 주인**을 따로 정한다", say: "집합 밖의 변화는 command log와 Git, transaction과 compensation처럼 종류마다 다른 복구 주인이 맡는다.", m: ["복구 주인"] },
  ]),
};
