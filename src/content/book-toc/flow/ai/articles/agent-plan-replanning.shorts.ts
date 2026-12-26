// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-plan, 장면 5 why-plan, 장면 6 planning-and-plan-mode, 장면 7 executable-plan, 장면 8 reflection, 장면 9 plan-boundaries
/**
 * 글 머리 큰 그림: ai/agent-plan-replanning(3권 14장 곁가지). 장 흐름(chapter:long-running)의 '실행 계약' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 작업 A~D와 버전 3·4는 글의 가정이다.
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
  id: "art-replan", tag: "14장 재계획", question: "전제가 바뀌면?",
  scenes: steps([
    { label: "갈라짐", title: "검사까지 끝났는데 자료가 바뀌었다", sub: "14장 실행 계약 칸", add: [["req", "요청 하나", "코드 작업", 0, 1], ["src", "자료 버전", "3 → 4", 1, 0, "warn"]], link: [["src", "req"]], take: "**자료 버전**이 바뀌면 무엇을 다시 할까", say: "14장 실행 계약 칸에서 갈라지는 글이다. 요청 하나를 검사까지 끝냈는데 처음 읽은 자료 버전이 3에서 4로 바뀌었다.", m: ["요청 하나", "자료 버전"] },
    { label: "연결", title: "무엇을 읽어 무엇을 만드는지 잇는다", sub: "입력에서 결과로", add: [["link", "입력 연결", "읽음→만듦", 1, 1]], link: [["src", "link"]], take: "**입력 연결**로 영향을 따라간다", say: "각 작업이 읽은 입력과 만든 결과를 입력 연결로 남기면 변경의 영향을 따라갈 수 있다.", m: ["입력 연결"] },
    { label: "네 작업", title: "A→B→C와 따로 노는 D, 모두 네 개", sub: "가정", add: [["abc", "A·B·C", "자료에 의존", 0, 2], ["d", "D", "무관한 화면", 0, 0, "muted"]], link: [["link", "abc"]], take: "**A·B·C**는 자료에, **D**는 무관", say: "A는 자료를 읽고 B는 파일을 만들며 C는 검사한다. A·B·C는 이어져 있고 D는 자료와 무관한 안내 화면이다.", m: ["A·B·C", "D"] },
    { label: "작업 칸", title: "작업마다 입력·담당·결과·근거를 둔다", sub: "완료는 검사와 함께", add: [["card", "작업 기록", "담당·완료 근거", 1, 2, "store"]], link: [["abc", "card"]], take: "**작업 기록**이 완료의 근거다", say: "작업 기록에는 입력 버전과 담당자, 만들 결과, 통과해야 할 검사를 적는다. 완료 표시는 검사 결과와 함께 바뀐다.", m: ["작업 기록"] },
    { label: "낡은 근거", title: "버전 없는 완료 표시는 못 믿는다", sub: "실행 전과 후의 확인", add: [["chk", "두 번 확인", "실행 전·후", 1, 3]], link: [["card", "chk"]], take: "**두 번 확인**은 질문이 다르다", say: "실행 전에는 순환과 입력, 자원을 확인하고 실행 뒤에는 실제 입력이 달라졌는지 확인한다. 두 번 확인은 질문이 서로 다르다.", m: ["두 번 확인"] },
    { label: "이름", title: "계획·분해·재계획을 구분한다", sub: "역할이 다른 이름", add: [["chk", "이름 붙이기", "계획·분해·재계획", 1, 3, "accent"]], take: "**이름 붙이기**로 역할을 나눈다", say: "순서와 의존을 만드는 일은 planning, 큰 목표를 쪼개는 일은 decomposition, 새 관측으로 고치는 일은 replanning이라는 이름을 붙이기로 구분한다.", m: ["이름 붙이기"] },
    { label: "다시 열기", title: "B와 C만 다시 열고 D는 보존한다", sub: "schema v3 → v4", add: [["abc", "B·C", "다시 열림", 0, 2, "accent"], ["d", "D", "보존", 0, 0, "store"]], take: "**B·C**만 열고 **D**는 남긴다", say: "schema가 v4가 되면 v3을 읽은 B와 그 결과를 읽은 C, 곧 B·C만 다시 연다. 입력이 그대로인 D는 보존한다.", m: ["B·C", "D"] },
    { label: "피드백", title: "실패 설명을 다음 시도가 읽는다", sub: "Reflexion의 기억 갱신", add: [["mem", "실패 기록", "다음 입력", 0, 3, "store"]], link: [["chk", "mem"]], take: "**실패 기록**이 다음 시도의 입력이다", say: "C가 경로 불일치를 보고하면 관측과 수정 대상, 다시 돌릴 검사를 실패 기록에 적고 다음 B가 읽는다. 가정이다.", m: ["실패 기록"] },
    { label: "틀린 연결", title: "연결 기록이 틀리면 재계획도 틀린다", sub: "빠뜨림과 과잉", add: [["link", "입력 연결", "틀릴 수 있음", 1, 1, "warn"]], take: "**입력 연결**은 실제 읽은 것으로", say: "입력 연결을 빠뜨리면 낡은 결과를 놓치고, 모두 이으면 전체를 다시 돌린다. 실제 읽은 입력에서 확인한다.", m: ["입력 연결"] },
  ]),
};
