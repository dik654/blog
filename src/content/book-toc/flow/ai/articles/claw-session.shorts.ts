// 장면 1 overview, 장면 2 conversation-runtime, 장면 3 fork-compaction, 장면 4 session-control
/**
 * 글 머리 큰 그림: ai/claw-session(3권 14장 곁가지). 장 흐름(chapter:long-running)의 '실행 기록' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 401 로그인 수정은 글의 사례다.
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
  id: "art-claw-session", tag: "14장 세션 기록", question: "무엇을 저장하나?",
  scenes: steps([
    { label: "갈라짐", title: "401 수정 요청을 다시 찾을 기록이 필요하다", sub: "14장 실행 기록 칸", add: [["req", "요청 하나", "401 수정", 0, 0], ["ses", "세션 기록", "durable", 1, 1, "store"]], link: [["req", "ses"]], take: "**세션 기록**이 **요청 하나**를 잇는다", say: "14장 실행 기록 칸에서 갈라지는 글이다. 로그인 401을 고쳐 달라는 요청 하나를 process가 끝난 뒤에도 세션 기록으로 다시 찾는다.", m: ["요청 하나", "세션 기록"] },
    { label: "한 턴", title: "기록과 효과가 번갈아 생긴다", sub: "append와 실행", add: [["loop", "한 turn", "record·effect", 1, 2]], link: [["ses", "loop"]], take: "**한 turn**은 순차 append다", say: "한 turn은 message를 덧붙이고 tool을 실행하는 일이 번갈아 이어진다. 그 사이에서 멈추면 결과 기록이 비어 있을 수 있다.", m: ["한 turn"] },
    { label: "갈래", title: "fork는 메시지 복사일 뿐이다", sub: "파일은 하나", add: [["fork", "대화 fork", "메시지 복사", 0, 2, "accent"], ["ws", "workspace", "그대로 하나", 0, 3, "warn"]], link: [["loop", "fork"], ["fork", "ws"]], take: "**대화 fork**는 **workspace**를 나누지 않는다", say: "대화 fork는 message를 복제하고 parent ID를 붙이지만 workspace는 같은 것을 물려받는다.", m: ["대화 fork", "workspace"] },
    { label: "재개", title: "다시 열 때는 현재 환경을 다시 확인한다", sub: "기록 ≠ 실행 중", add: [["res", "재개 검사", "다섯 경계", 0, 1, "accent"]], link: [["ses", "res"]], take: "**재개 검사** 뒤에만 이어 간다", say: "저장된 record와 실행 중 runtime은 수명이 다르다. 재개 검사로 workspace, repository, 권한, credential, artifact를 다시 확인한다.", m: ["재개 검사"] },
  ]),
};
