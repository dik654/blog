// 장면 1 overview, 장면 2 sql-fails, 장면 3 tools, 장면 4 naming, 장면 5 permissions, 장면 6 propose, 장면 7 mcp, 장면 8 numbers, 장면 9 eval, 장면 10 sources-check
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/ontology-as-agent-tools(4권 5부 24장). 장 층의 "도구로 주기" 칸을 확대한 그림이다.
 * 주인공 "지연 주문"(속이 빈 분홍 원 점)은 장 흐름과 같은 자리(C0·R0)에 있다. 회사·숫자는 지어낸 가정이다.
 * 장면마다 앞 장면의 마지막 결과 하나를 이어받고 새 상자 둘을 더한다.
 */
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "도구로 주기"], origin: { x: 222, y: 25 } } as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Scene = { l: string; t: string; s: string; add: readonly [Spec, Spec]; k: string; n: string };

const DATA: readonly Scene[] = [
  { l: "개요", t: "취소된 주문이 지연 목록에 올라왔다", s: "1절 · 틀렸다는 표시가 없다", add: [["자유 SQL", "표를 통째로", "warn"], ["틀린 목록", "취소 건 포함", "warn"]], k: "**틀린 목록**은 틀렸다고 알려 주지 않는다", n: "지연 주문을 묻자 에이전트가 쓴 자유 SQL이 틀린 목록을 냈다(가정)." },
  { l: "함정", t: "자유 SQL은 다섯 모습으로 틀린다", s: "2절 · 문법은 맞는데 답이 틀린다", add: [["다섯 모습", "시간·값·조인"], ["업무 규칙", "3,500원", "warn"]], k: "**업무 규칙**은 표에 적혀 있지 않다", n: "다섯 모습 가운데 추가 비용의 업무 규칙을 빠뜨리면 3,500원이 나온다." },
  { l: "도구", t: "도구 셋으로 Q3이 풀린다", s: "3절 · 호출 두 번", add: [["도구 셋", "조회·링크·제안"], ["S-311", "7일·18,500원"]], k: "호출 두 번으로 **S-311**이 후보가 된다", n: "도구 셋 가운데 조회 두 번으로 승인된 다른 공급사 S-311이 나온다." },
  { l: "이름", t: "이름과 설명이 곧 프롬프트다", s: "4절 · 코드값을 설명에 적는다", add: [["업무 말", "promiseDate"], ["코드값 설명", "APPROVED 등"]], k: "**코드값 설명**이 추측을 막는다", n: "속성 이름을 업무 말로 짓고 코드값 설명을 적는다." },
  { l: "권한", t: "에이전트 권한은 사용자 권한 안이다", s: "5절 · 링크 도구의 구멍", add: [["부분집합", "사용자 권한 안"], ["읽기 한 곳", "행·열 제한"]], k: "**읽기 한 곳**에 제한을 건다", n: "에이전트 권한은 사용자 권한의 부분집합이고, 제한은 읽기 한 곳에 건다." },
  { l: "제안", t: "제안은 에이전트가, 승인은 사람이", s: "6절 · 140,000원이 한도를 넘는다", add: [["제안 초안", "140,000원"], ["팀장 승인", "실행 전에"]], k: "**팀장 승인** 뒤에만 실행한다", n: "제안 초안의 140,000원이 한도 100,000원을 넘어 팀장 승인을 기다린다(가정)." },
  { l: "MCP", t: "바깥에 열면 무엇을 올릴지 정한다", s: "7절 · 신원이 이어져야 한다", add: [["올릴 목록", "객체·제안만"], ["사용자 신원", "서버까지"]], k: "**사용자 신원**이 끊기면 권한 상속도 끊긴다", n: "MCP 서버의 올릴 목록은 객체와 제안 행위뿐이고, 사용자 신원이 서버까지 이어져야 한다." },
  { l: "숫자", t: "공개 숫자는 거리가 있다", s: "8절 · 16%·54%·21.3%", add: [["공개 숫자", "설정이 다름", "warn"], ["자기 질문", "직접 측정"]], k: "**자기 질문**으로 직접 재야 안다", n: "공개 숫자는 설정이 달라 그대로 못 쓰고, 자기 질문으로 잰다." },
  { l: "평가", t: "맞게 푸는 것과 거절하는 것", s: "9절 · 거절 사례를 섞는다", add: [["정답 사례", "Q1~Q5"], ["거절 사례", "심사 중·영업"]], k: "**거절 사례**를 섞어야 가려진다", n: "정답 사례에 거절 사례를 섞어 아무 일이나 해 주는 에이전트를 거른다." },
  { l: "한계", t: "확인한 것과 못 한 것을 나눈다", s: "10절 · 모델 실험은 안 함", add: [["확인한 것", "문서·SQLite"], ["못 한 것", "모델 실험", "warn"]], k: "근거의 **경계**를 남긴다", n: "확인한 것은 문서와 SQLite 결과이고, 못 한 것은 모델 실험이다." },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-onto-tools",
  tag: "24장 에이전트 도구",
  question: "에이전트에게 뭘 줄까?",
  scenes: DATA.map((d, i) => {
    const prev = i === 0 ? null : DATA[i - 1].add[1];
    const nodes: ShortNode[] = [{ id: "req", label: "지연 주문", role: i === 0 ? "에이전트에 물음" : "SO-1042/2", x: C[0], y: R[0], tone: "accent" }];
    if (prev) nodes.push({ id: "prev", label: prev[0], role: prev[1], x: C[1], y: R[0], tone: prev[2] ?? "muted" });
    nodes.push({ id: "a", label: d.add[0][0], role: d.add[0][1], x: C[1], y: R[1], tone: d.add[0][2] ?? "base" });
    nodes.push({ id: "b", label: d.add[1][0], role: d.add[1][1], x: C[0], y: R[2], tone: d.add[1][2] ?? "accent" });
    const edges = [{ from: prev ? "prev" : "req", to: "a" }, { from: "a", to: "b" }];
    if (prev) edges.unshift({ from: "req", to: "prev" });
    const text = norm(d.k + d.n);
    return {
      label: d.l,
      title: d.t,
      subtitle: d.s,
      diagram: { nodes, edges, pulses: [{ from: "a", to: "b", kind: "request" as const }], highlight: ["a", "b"], zoom: ZOOM },
      takeaway: d.k,
      narration: d.n,
      mentions: nodes.map((n) => n.label).filter((label) => text.includes(norm(label))),
    };
  }),
};
