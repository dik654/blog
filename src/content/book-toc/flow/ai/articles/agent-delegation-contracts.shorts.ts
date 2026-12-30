import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 글 머리 큰 그림: ai/agent-delegation-contracts (3권 3부 11장 "하위 에이전트" 칸의 확대, 원점 (222, 25)).
// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-delegation, 장면 5 why-delegation,
// 장면 6 delegation-contract, 장면 7 manager-handoff, 장면 8 parallel-merge, 장면 9 delegation-boundaries.
// 주인공은 "요청 하나"(분홍 원, C0·R0)이고 3건·2건·겹침 1건·4건은 모두 본문의 가정이다.
const ZOOM = { path: ["3권 에이전트", "능력 붙이기", "하위 에이전트"], origin: { x: 222, y: 25 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role = "자료 두 개 조사", tone: ShortNode["tone"] = "base"): ShortNode => N("req", "요청 하나", role, 0, 0, tone);
const VER = (role = "같은 시점·목표", tone: ShortNode["tone"] = "base"): ShortNode => N("ver", "기준 판본", role, 1, 0, tone);
const A = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("a", "작업자 A", role, 0, 1, tone);
const B = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("b", "작업자 B", role, 1, 1, tone);
const MERGE = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("merge", "합치는 쪽", role, 0, 2, tone);
const IDS = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("ids", "제출 식별자", role, 1, 2, tone);
const OUT = (role = "3+2−1=4건", tone: ShortNode["tone"] = "store"): ShortNode => N("out", "합친 보고", role, 0, 3, tone);
const PACT = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("pact", "위임 계약", role, 1, 3, tone);
const LIMIT = N("limit", "남는 한계", "비용·같은 오류", 1, 3, "warn");

const SPLIT: NonNullable<ShortDiagram["edges"]> = [{ from: "req", to: "ver" }, { from: "ver", to: "a" }, { from: "ver", to: "b" }];
const JOIN: NonNullable<ShortDiagram["edges"]> = [...SPLIT, { from: "a", to: "merge" }, { from: "b", to: "merge" }];
const GATHER: NonNullable<ShortDiagram["edges"]> = [...JOIN, { from: "merge", to: "out" }];
const TAGGED: NonNullable<ShortDiagram["edges"]> = [...SPLIT, { from: "a", to: "ids" }, { from: "b", to: "ids" }, { from: "ids", to: "merge" }, { from: "merge", to: "out" }];
const START: NonNullable<ShortDiagram["edges"]> = [{ from: "req", to: "a" }, { from: "req", to: "b" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-delegation",
  tag: "11장 위임",
  question: "나눈 결과는 어떻게 합치나?",
  scenes: [
    {
      label: "나누기",
      title: "자료 두 개를 두 작업자가 나눠 읽는다",
      subtitle: "나누기 전에 경계부터 정한다",
      diagram: {
        nodes: [REQ(undefined, "accent"), A("문서 1"), B("문서 2")],
        edges: START,
        pulses: [{ from: "req", to: "a", kind: "request" }],
        highlight: ["a", "b"],
        zoom: ZOOM,
      },
      takeaway: "**작업자 A**와 **작업자 B**는 맡는 자료가 다르다",
      narration: "요청 하나가 자료 두 개를 읽어 보고서 하나를 만들어 달라고 한다. 작업자 A는 문서 1을, 작업자 B는 문서 2를 맡는다.",
      mentions: ["요청 하나", "작업자 A", "작업자 B"],
    },
    {
      label: "흐름",
      title: "같은 기준을 건네고 따로 받아 합친다",
      subtitle: "전달 → 읽기 → 제출 → 확인",
      diagram: { nodes: [REQ(), VER(undefined, "accent"), A("자기 자료만"), B("자기 자료만"), MERGE("근거 확인", "accent")], edges: JOIN, highlight: ["ver", "merge"], zoom: ZOOM },
      takeaway: "**기준 판본**을 나눠 주고 **합치는 쪽**이 확인한다",
      narration: "일을 나누는 쪽이 같은 기준 판본과 목표를 건넨다. 각자 정한 자리에 결과를 쓰고, 합치는 쪽이 판본과 근거를 확인한 뒤 최종 결과를 만든다.",
      mentions: ["기준 판본", "합치는 쪽"],
    },
    {
      label: "3과 2",
      title: "3건과 2건에서 겹친 1건을 빼면 4건이다",
      subtitle: "숫자는 모두 가정",
      diagram: { nodes: [REQ(), VER(), A("문제 3건"), B("문제 2건"), MERGE("겹침 1건"), OUT()], edges: GATHER, pulses: [{ from: "merge", to: "out", kind: "payload" }], highlight: ["out"], zoom: ZOOM },
      takeaway: "**합친 보고**는 3+2−1=**4건**이다",
      narration: "작업자 A는 3건, 작업자 B는 2건을 찾고 같은 문제가 1건 겹친다(가정). 합친 보고에 남는 고유 문제는 4건이다.",
      mentions: ["작업자 A", "작업자 B", "합친 보고", "4건"],
    },
    {
      label: "책임",
      title: "읽을 판본, 쓸 파일, 합칠 담당을 나눈다",
      subtitle: "제출물에는 식별자가 붙는다",
      diagram: { nodes: [REQ("원래 담당이 판단"), VER("나누는 쪽 고정"), A("자기 파일"), B("자기 파일"), MERGE("한 담당자"), OUT(), IDS("근거와 판본", "accent")], edges: TAGGED, highlight: ["ids"], zoom: ZOOM },
      takeaway: "**합치는 쪽**은 **제출 식별자**와 근거를 함께 받는다",
      narration: "A와 B는 각각 다른 파일에 쓰고 보고서는 한 담당자가 만든다. 합치는 쪽이 받는 제출물에는 문제, 근거 위치, 읽은 판본, 제출 식별자가 담긴다.",
      mentions: ["합치는 쪽", "제출 식별자"],
    },
    {
      label: "실패",
      title: "두 번 온 결과와 다른 판본이 문제를 만든다",
      subtitle: "재요청·최신 문서·동시 쓰기",
      diagram: { nodes: [REQ("원래 담당이 판단"), VER("기준과 비교"), A("응답이 늦음", "warn"), B("최신 문서 읽음", "warn"), MERGE("합치기 보류"), OUT("판본 확인 전 보류"), IDS("중복 제출 제외", "accent")], edges: TAGGED, highlight: ["a", "b"], zoom: ZOOM },
      takeaway: "**제출 식별자**는 두 번 더하기를 막는다",
      narration: "A의 응답이 늦어 다시 요청했는데 둘 다 돌아오면 제출 식별자로 거른다. 작업자 B가 최신 문서를 임의로 읽었다면 기준 판본이 달라 그대로 합치지 않는다.",
      mentions: ["제출 식별자", "작업자 B", "기준 판본"],
    },
    {
      label: "계약",
      title: "맡기는 요청에 입력과 반환 조건을 적는다",
      subtitle: "이것이 delegation contract",
      diagram: { nodes: [REQ("원래 담당이 판단"), VER("입력 판본"), A("허용 범위"), B("허용 범위"), MERGE("완료 검사"), OUT(), IDS("A1·B1"), PACT("목표·형식·기한")], edges: TAGGED, highlight: ["pact"], zoom: ZOOM },
      takeaway: "**위임 계약**에는 입력과 반환 조건이 함께 있다",
      narration: "위임 계약에는 목표, 입력 판본, 허용 범위, 결과 형식, 기한, 완료 검사를 적는다. 제출물 A1·B1은 이 조건에 맞춰 돌아온다.",
      mentions: ["위임 계약", "A1·B1"],
    },
    {
      label: "4건",
      title: "A1과 B1을 합쳐 네 문제를 남긴다",
      subtitle: "중앙이 보고하는 manager call",
      diagram: { nodes: [REQ("원래 담당이 판단"), VER("doc1·doc2 r1"), A("x·y·z"), B("z·w"), MERGE("manager"), OUT("x·y·z·w 4건"), IDS("A1·B1"), PACT("목표·형식·기한", "base")], edges: TAGGED, pulses: [{ from: "ids", to: "merge", kind: "payload" }, { from: "merge", to: "out", kind: "payload" }], highlight: ["out"], zoom: ZOOM },
      takeaway: "**manager**가 z를 하나로 합쳐 **4건**을 낸다",
      narration: "A1은 x·y·z, B1은 z·w를 낸다(가정). manager인 합치는 쪽이 원문 위치를 확인해 겹친 z를 하나로 합치면 x·y·z·w 4건이 남는다.",
      mentions: ["manager", "4건", "합치는 쪽"],
    },
    {
      label: "검사",
      title: "판본, 식별자, 근거 순서로 검사해 합친다",
      subtitle: "위임이 검사를 대신하지 않는다",
      diagram: { nodes: [REQ("원래 담당이 판단"), VER("① 판본 확인", "accent"), A("x·y·z"), B("z·w"), MERGE("③ 근거 확인"), OUT("고유 4건"), IDS("② 식별자 확인"), PACT("목표·형식·기한", "base")], edges: TAGGED, highlight: ["ver"], zoom: ZOOM },
      takeaway: "**합친 보고**를 만드는 검사는 앱이 설계한다",
      narration: "합치기 전에 형식과 판본을 보고, 이미 적용한 제출 식별자인지 확인한 다음 원문 근거를 검증해 합친 보고를 만든다. 이 검사는 애플리케이션이 따로 설계한다.",
      mentions: ["합친 보고", "판본", "제출 식별자"],
    },
    {
      label: "남는 것",
      title: "작업자를 늘려도 비용과 같은 오류는 남는다",
      subtitle: "투표 수와 검증은 다르다",
      diagram: { nodes: [REQ("원래 담당이 판단"), VER("기준 판본"), A("같은 가정", "warn"), B("같은 가정", "warn"), MERGE("합치는 비용"), OUT("고유 4건"), IDS("A1·B1"), LIMIT], edges: TAGGED, highlight: ["limit"], zoom: ZOOM },
      takeaway: "**남는 한계**는 합치는 비용과 겹쳐 틀리는 일이다",
      narration: "자료가 독립일 때는 병렬 읽기가 유리해도 합치는 비용이 더 클 수 있다. 같은 가정을 나눠 가진 작업자들이 같은 오류를 내면 표만 늘어나는 것이 남는 한계다.",
      mentions: ["남는 한계", "합치는 비용"],
    },
  ],
};
