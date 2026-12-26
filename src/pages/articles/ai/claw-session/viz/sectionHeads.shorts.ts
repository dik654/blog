/**
 * ai/claw-session의 절 머리 흐름 그림. 구체물은 로그인 401 수정 요청이다. 파일 auth.ts와 fork 두 후보는 글의 사례다.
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

export const SESSION_RECORD: ShortExplainerSpec = {
  id: "cs-record", tag: "세션", question: "세션은 무엇일까?",
  scenes: steps([
    { label: "요청", title: "401 오류를 고쳐 달라는 요청", sub: "설명만으로는 안 끝남", add: [["u", "사용자", "수정 요청", 1, 0, "muted"], ["req", "401 요청", "user message", 0, 1]], link: [["u", "req"]], take: "**401 요청**이 시작점이다", say: "사용자가 로그인 401 오류 수정을 요청했다고 하자. 401 요청은 원인 설명만으로 끝나지 않는다.", m: ["401 요청"] },
    { label: "연결", title: "어느 workspace에서 무엇을 바꿨나 잇는다", sub: "tool call과 결과", add: [["ses", "세션", "identity", 1, 1, "accent"], ["rec", "tool 기록", "call·result", 1, 2, "store"]], link: [["req", "ses"], ["ses", "rec"]], take: "**세션**이 **tool 기록**을 묶는다", say: "세션은 어떤 요청에서 시작했고 어느 workspace를 읽었으며 무엇을 바꿨는지를 tool 기록으로 잇는다.", m: ["세션", "tool 기록"] },
    { label: "구분", title: "context는 다음 요청의 입력이다", sub: "세션과 다르다", add: [["ctx", "context", "다음 입력", 0, 2]], link: [["ses", "ctx"]], take: "**context**는 **세션**에서 다시 만든다", say: "context는 다음 model request에 넣을 입력이고, 세션은 그 context를 다시 만들 때 참고하는 저장 record다.", m: ["context", "세션"] },
    { label: "효과", title: "effect는 attempt와도 다르다", sub: "timeout이어도 바뀔 수 있음", add: [["eff", "effect", "파일 변경", 0, 3, "warn"]], link: [["rec", "eff"]], take: "**effect**는 따로 확인한다", say: "edit attempt가 timeout돼도 파일은 이미 바뀌었을 수 있으므로 effect는 attempt와 따로 확인한다.", m: ["effect"] },
  ]),
};

export const TURN_LOOP: ShortExplainerSpec = {
  id: "cs-turn", tag: "한 turn", question: "어떤 순서일까?",
  scenes: steps([
    { label: "입력", title: "user message를 먼저 덧붙인다", sub: "run_turn", add: [["in", "로그인 401", "입력", 1, 0, "muted"], ["u", "user 기록", "먼저 append", 0, 1, "store"]], link: [["in", "u"]], take: "**user 기록**이 먼저다", say: "run_turn은 user 기록을 session에 먼저 추가한다.", m: ["user 기록"] },
    { label: "응답", title: "stream을 assistant message로 조립한다", sub: "ToolUse 포함", add: [["a", "assistant", "ToolUse", 1, 1]], link: [["u", "a"]], take: "**assistant** 기록에 call이 남는다", say: "provider stream을 assistant message로 조립해 저장하면 ToolUse의 call id와 입력이 남는다.", m: ["assistant", "ToolUse"] },
    { label: "실행", title: "hook과 permission을 거쳐 실행한다", sub: "host가 판정", add: [["x", "권한·실행", "파일 변경", 1, 2, "warn"]], link: [["a", "x"]], take: "**권한·실행**은 host runtime의 몫이다", say: "허용된 tool만 실행한다. 권한·실행 단계에서 파일이 바뀌어도 아직 결과 기록은 없다.", m: ["권한·실행"] },
    { label: "결과", title: "ToolResult를 덧붙이고 반복한다", sub: "다음 요청이 읽음", add: [["r", "ToolResult", "결과 append", 0, 2, "store"]], link: [["x", "r"]], take: "**ToolResult**가 있어야 결과를 안다", say: "결과는 ToolResult message로 덧붙이고 다음 provider request가 이를 읽는다. 여러 단계를 묶은 transaction은 아니다.", m: ["ToolResult"] },
    { label: "빈틈", title: "effect 뒤 결과 전에 멈추면 모호하다", sub: "조회 뒤에만 재실행", add: [["c", "crash", "digest 조회", 0, 3, "warn"]], link: [["x", "c"]], take: "**crash** 뒤에는 먼저 조회한다", say: "effect 후 ToolResult 전에 crash가 나면 파일은 바뀌었을 수 있으므로 digest 조회 없이 재실행하지 않는다.", m: ["crash", "digest 조회"] },
  ]),
};

export const FORK: ShortExplainerSpec = {
  id: "cs-fork", tag: "fork", question: "fork는 branch일까?",
  scenes: steps([
    { label: "원본", title: "원본 session과 파일 하나", sub: "auth.ts", add: [["s", "원본 세션", "messages", 0, 0], ["f", "auth.ts", "파일 하나", 1, 1, "store"]], link: [["s", "f"]], take: "**원본 세션**이 **auth.ts**를 가리킨다", say: "원본 세션은 message를 갖고 workspace의 auth.ts를 고친다.", m: ["원본 세션", "auth.ts"] },
    { label: "복사", title: "fork는 message를 복제하고 출처를 적는다", sub: "parent_session_id", add: [["k", "fork 세션", "parent ID", 1, 0, "accent"]], link: [["s", "k"]], take: "**fork 세션**은 복제본이다", say: "fork 세션은 새 session ID를 받고 message를 복제하며 parent ID를 기록한다.", m: ["fork 세션"] },
    { label: "섞임", title: "workspace는 물려받아 같은 파일을 고친다", sub: "결과가 섞일 수 있음", add: [["m", "섞임 위험", "같은 파일", 0, 1, "warn"]], link: [["k", "f"], ["f", "m"]], take: "**섞임 위험**은 파일이 하나라서다", say: "workspace_root를 상속해도 별도 worktree는 없으니 같은 auth.ts를 고치면 섞임 위험이 생긴다.", m: ["섞임 위험"] },
    { label: "합치기", title: "merge는 base 대비 diff를 합친다", sub: "hardening 목표", add: [["g", "merge", "diff·재검증", 0, 2]], link: [["m", "g"]], take: "**merge**는 대화 이어 붙이기가 아니다", say: "merge 대상은 conversation이 아니라 common base 대비 artifact diff이며, 충돌을 풀고 다시 test한다. pinned source의 구현은 아니다.", m: ["merge"] },
  ]),
};

export const CONTROL: ShortExplainerSpec = {
  id: "cs-control", tag: "재개", question: "이어하기는 안전한가?",
  scenes: steps([
    { label: "두 수명", title: "record와 실행 중 process는 따로 산다", sub: "저장 ≠ 실행 중", add: [["j", "JSONL", "저장 record", 0, 0, "store"], ["p", "runtime", "실행 자원", 1, 1]], take: "**JSONL**과 **runtime**은 수명이 다르다", say: "JSONL file이 남아 있어도 process가 돌고 있다는 뜻은 아니고, runtime을 끝내도 record는 지워지지 않는다.", m: ["JSONL", "runtime"] },
    { label: "찾기", title: "workspace별 폴더에서 session을 찾는다", sub: "alias는 넓게 검색", add: [["w", "workspace 폴더", "fingerprint", 0, 1]], link: [["j", "w"]], take: "**workspace 폴더**는 권한이 아니다", say: "SessionStore는 workspace 폴더로 나눠 저장하지만 latest 같은 alias는 다른 workspace까지 찾을 수 있다. 권한 부여는 아니다.", m: ["workspace 폴더"] },
    { label: "검증", title: "재개 전에 다섯 경계를 다시 확인한다", sub: "현재 환경 기준", add: [["v", "재개 검사", "다섯 경계", 0, 2, "accent"]], link: [["w", "v"], ["v", "p"]], take: "**재개 검사**가 새 runtime을 연다", say: "재개 검사는 workspace, repository, 권한, credential, artifact를 현재 환경에 맞춘 뒤 새 runtime을 만든다.", m: ["재개 검사"] },
    { label: "정지", title: "cancel·pause·shutdown은 범위가 다르다", sub: "삭제는 아니다", add: [["c", "정지 명령", "범위가 다름", 0, 3]], link: [["v", "c"]], take: "**정지 명령**은 record를 지우지 않는다", say: "cancel은 turn의 시도를 끝내고 pause와 shutdown은 자원을 정리하는 정지 명령이다. 어느 것도 record 삭제는 아니다.", m: ["정지 명령"] },
  ]),
};
