/**
 * ai/agent-plan-replanning의 절 머리 흐름 그림. executable-plan·plan-boundaries 절은 기존 그림이 절 머리에 있다.
 * 작업 A~D와 자료 버전은 글의 가정이다.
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

export const OVERVIEW: ShortExplainerSpec = {
  id: "apr-overview", tag: "질문", question: "어디부터 다시 할까?",
  scenes: steps([
    { label: "완료", title: "읽고 만들고 검사까지 마쳤다", sub: "버전 3 기준", add: [["a", "자료", "버전 3", 0, 0], ["b", "완료 결과", "검사 통과", 1, 1]], link: [["a", "b"]], take: "**완료 결과**는 **자료**에 기대고 있다", say: "자료를 읽고 코드를 만들어 검사까지 마쳤다. 완료 결과는 처음 읽은 자료에 기대고 있다.", m: ["자료", "완료 결과"] },
    { label: "변경", title: "처음 읽은 자료가 바뀌었다", sub: "버전 4", add: [["n", "새 자료", "버전 4", 0, 1, "warn"]], link: [["n", "b"]], take: "**새 자료**가 나왔다", say: "그런데 새 자료가 나왔다. 무엇을 다시 해야 할까?", m: ["새 자료"] },
    { label: "두 함정", title: "전부 반복도, 표시만 믿기도 문제다", sub: "비용 또는 낡은 결과", add: [["x", "전부 반복", "비용 큼", 0, 2, "muted"], ["y", "표시만 믿기", "낡은 제출", 1, 2, "warn"]], link: [["n", "x"], ["b", "y"]], take: "**전부 반복**과 **표시만 믿기** 사이를 찾는다", say: "전부 반복하면 비용이 크고 표시만 믿기를 택하면 낡은 결과를 제출한다. 그 사이의 방법을 찾는다.", m: ["전부 반복", "표시만 믿기"] },
  ]),
};

export const BLACK_BOX: ShortExplainerSpec = {
  id: "apr-black-box", tag: "네 자리", question: "계획은 누가 맡나?",
  scenes: steps([
    { label: "나누기", title: "목표를 검사 가능한 결과로 나눈다", sub: "계획 자리", add: [["goal", "최종 목표", "검사 가능", 1, 0, "muted"], ["p", "계획", "작은 결과", 0, 1]], link: [["goal", "p"]], take: "**계획**이 목표를 나눈다", say: "계획 자리는 최종 목표를 검사 가능한 작은 결과로 나눈다.", m: ["계획"] },
    { label: "만들기", title: "준비된 입력을 받아 결과를 만든다", sub: "실행 자리", add: [["r", "실행", "결과 만듦", 1, 1]], link: [["p", "r"]], take: "**실행**은 준비된 입력만 받는다", say: "실행 자리는 준비된 입력을 받아 결과를 만든다.", m: ["실행"] },
    { label: "확인", title: "결과가 조건을 만족하는지 본다", sub: "확인 자리", add: [["v", "확인", "조건 검사", 1, 2, "accent"]], link: [["r", "v"]], take: "**확인**이 조건을 검사한다", say: "확인 자리는 그 결과가 조건을 만족하는지 검사한다.", m: ["확인"] },
    { label: "다시", title: "새 사실은 영향받은 연결만 연다", sub: "재계획", add: [["n", "새 사실", "영향만 다시", 0, 2, "warn"]], link: [["n", "v"], ["p", "n"]], take: "**새 사실**은 영향받은 곳만 연다", say: "새 사실이 들어오면 영향을 받는 연결만 다시 연다.", m: ["새 사실"] },
  ]),
};

export const SMALL_CASE: ShortExplainerSpec = {
  id: "apr-small-case", tag: "작은 예", question: "무엇이 이어졌나?",
  scenes: steps([
    { label: "A", title: "A는 자료 버전 3을 읽는다", sub: "가정", add: [["src", "자료", "버전 3", 1, 0, "store"], ["a", "작업 A", "읽는 작업", 0, 1]], link: [["src", "a"]], take: "**작업 A**가 출발점이다", say: "작업 A는 자료 버전 3을 읽는다. 가정이다.", m: ["작업 A"] },
    { label: "B·C", title: "B는 만들고 C는 그것을 검사한다", sub: "사슬", add: [["b", "작업 B", "client.ts", 1, 1], ["c", "작업 C", "검사", 1, 2]], link: [["a", "b"], ["b", "c"]], take: "**작업 B**와 **작업 C**가 A에 이어진다", say: "작업 B는 그 자료로 client.ts를 만들고 작업 C는 그 파일을 검사한다.", m: ["작업 B", "작업 C"] },
    { label: "D", title: "D는 자료와 무관하다", sub: "모두 네 작업", add: [["d", "작업 D", "고정 화면", 0, 2, "muted"]], take: "**작업 D**는 따로 있다", say: "작업 D는 이 자료와 무관한 고정 안내 화면을 찍는다.", m: ["작업 D"] },
    { label: "v4", title: "버전 4가 나오면 B·C만 다시 한다", sub: "D는 조건부 보존", add: [["n", "자료 v4", "B·C 영향", 0, 0, "warn"]], link: [["n", "b"]], take: "**자료 v4**는 B와 C에 닿는다", say: "네 작업이 끝난 뒤 자료 v4를 발견했다. B와 C는 다시 해야 하고, D는 입력과 검사 조건이 같다면 보존할 수 있다.", m: ["자료 v4"] },
  ]),
};

export const INSIDE: ShortExplainerSpec = {
  id: "apr-inside", tag: "작업 칸", question: "작업에 뭘 적을까?",
  scenes: steps([
    { label: "대기", title: "A의 결과가 오기 전 B는 기다린다", sub: "의존", add: [["a", "A 결과", "자료", 0, 0], ["b", "작업 B", "대기", 1, 1]], link: [["a", "b"]], take: "**작업 B**는 **A 결과**를 기다린다", say: "작업 B는 A 결과를 받기 전까지 기다린다.", m: ["작업 B", "A 결과"] },
    { label: "칸", title: "입력 버전·담당·파일·검사를 적는다", sub: "B의 칸", add: [["f", "B의 기록", "입력·담당·검사", 1, 2, "store"]], link: [["b", "f"]], take: "**B의 기록**에 검사가 들어간다", say: "B의 기록에는 읽을 자료 버전과 담당자, 만들 파일, 통과해야 할 검사를 적는다.", m: ["B의 기록"] },
    { label: "넘기기", title: "C에는 정확한 파일 버전을 넣는다", sub: "완료는 검사와 함께", add: [["c", "작업 C", "B 파일 버전", 0, 2]], link: [["f", "c"]], take: "**작업 C**는 버전을 받는다", say: "작업 C에는 B가 만든 파일의 정확한 버전을 넣고, 끝났다는 상태는 검사 결과와 함께 바꾼다.", m: ["작업 C"] },
    { label: "나누기", title: "크면 더 작은 결과로 다시 나눈다", sub: "경계에서 검증", add: [["s", "하위 결과", "모두 필요", 1, 3]], link: [["f", "s"]], take: "**하위 결과**가 다 모여야 끝난다", say: "작업이 너무 크면 더 작게 나눈다. 상위 작업은 필요한 하위 결과가 모두 준비됐을 때 끝난다.", m: ["하위 결과"] },
  ]),
};

export const WHY: ShortExplainerSpec = {
  id: "apr-why", tag: "낡은 근거", question: "완료면 믿을까?",
  scenes: steps([
    { label: "표시", title: "완료 표시만으로는 버전을 모른다", sub: "v3인가 v4인가", add: [["f", "client 파일", "v3? v4?", 1, 0, "muted"], ["b", "B 완료", "버전 모름", 0, 1, "warn"]], link: [["f", "b"]], take: "**B 완료**는 어느 버전인지 말하지 않는다", say: "B 완료라는 표시만 있으면 버전 3으로 만든 파일인지 4로 만든 파일인지 알 수 없다.", m: ["B 완료"] },
    { label: "통과", title: "C의 통과도 대상 파일이 있어야 한다", sub: "재사용 판정", add: [["c", "C 통과", "어느 파일?", 1, 1, "warn"]], link: [["b", "c"]], take: "**C 통과**는 대상 파일이 있어야 한다", say: "C 통과 결과도 어느 파일을 검사했는지 없으면 다시 써도 되는지 판정할 수 없다.", m: ["C 통과"] },
    { label: "실행 전", title: "순환·입력·자원을 먼저 확인한다", sub: "미리 확인", add: [["v", "실행 전", "순환·입력·자원", 0, 2, "accent"]], link: [["v", "b"]], take: "**실행 전**에는 구조를 본다", say: "계획 실행 전에는 연결이 순환하지 않는지, 필요한 입력과 자원이 있는지 확인한다.", m: ["실행 전"] },
    { label: "실행 뒤", title: "실행 뒤에는 입력이 바뀌었나 본다", sub: "새 관측", add: [["w", "실행 뒤", "입력 변화", 1, 2, "accent"]], link: [["c", "w"]], take: "**실행 뒤**에는 다른 질문을 한다", say: "실행 뒤에는 실제 입력이 달라졌는지 확인한다. 같은 계획을 읽지만 묻는 것이 다르다.", m: ["실행 뒤"] },
  ]),
};

export const PLANNING: ShortExplainerSpec = {
  id: "apr-planning", tag: "세 이름", question: "계획과 무엇이 다른가?",
  scenes: steps([
    { label: "계획", title: "순서와 의존 관계를 만든다", sub: "planning", add: [["acts", "여러 행동", "실행 전", 1, 0, "muted"], ["p", "planning", "순서·의존", 0, 1]], link: [["acts", "p"]], take: "**planning**은 실행 전이다", say: "실행 전에 여러 행동의 순서와 의존 관계를 만드는 일이 planning이다.", m: ["planning"] },
    { label: "모드", title: "검토와 실행 권한을 나눈 운영 방식", sub: "plan mode", add: [["m", "plan mode", "제품마다 다름", 1, 1, "muted"]], link: [["p", "m"]], take: "**plan mode**의 권한은 설정에 달렸다", say: "계획 검토와 실행 권한을 분리하는 plan mode가 실제로 무엇을 허용하는지는 제품과 설정마다 다르다.", m: ["plan mode"] },
    { label: "분해", title: "큰 목표를 작은 목표로 나눈다", sub: "decomposition", add: [["d", "decomposition", "subgoal", 0, 2]], link: [["p", "d"]], take: "**decomposition**은 목표를 나눈다", say: "큰 목표를 독립적으로 검사할 수 있는 작은 목표로 나누는 일이 decomposition이다.", m: ["decomposition"] },
    { label: "재계획", title: "새 관측으로 깨진 전제를 고친다", sub: "replanning", add: [["r", "replanning", "영향 계산", 1, 2, "accent"]], link: [["d", "r"]], take: "**replanning**은 새 관측 뒤에 온다", say: "새 관측으로 깨진 전제와 영향을 계산해 계획을 바꾸는 일이 replanning이다.", m: ["replanning"] },
  ]),
};

export const REFLECTION: ShortExplainerSpec = {
  id: "apr-reflection", tag: "기억 갱신", question: "실패를 어디에 적나?",
  scenes: steps([
    { label: "실패", title: "C가 경로 불일치를 보고한다", sub: "client:r1", add: [["f", "client:r1", "검사 대상", 1, 0, "muted"], ["c", "C 검사", "경로 불일치", 0, 1, "warn"]], link: [["f", "c"]], take: "**C 검사**가 실패를 관측한다", say: "C 검사가 client:r1의 경로 불일치를 보고했다고 하자. 가정이다.", m: ["C 검사"] },
    { label: "적기", title: "관측과 수정 대상, 재검사를 적는다", sub: "srₜ를 mem에 추가", add: [["m", "기억 mem", "append srₜ", 1, 1, "store"]], link: [["c", "m"]], take: "**기억 mem**에 덧붙인다", say: "평가한 실패를 말로 정리한 srₜ에 관측과 수정 대상, 다시 돌릴 검사를 적어 기억 mem에 덧붙인다.", m: ["srₜ", "mem"] },
    { label: "다음", title: "다음 B가 읽고 r2를 만든다", sub: "다시 검사", add: [["b", "다음 B", "r2 만듦", 1, 2, "accent"]], link: [["m", "b"], ["b", "c"]], take: "**다음 B**가 기록을 읽는다", say: "다음 B 실행은 이 기록을 읽고 r2를 만들며 C가 다시 검사한다. 논문이 파일 무효화를 구현했다는 뜻은 아니다.", m: ["다음 B"] },
  ]),
};
