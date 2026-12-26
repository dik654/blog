// 장면 1 overview, 장면 2 parts, 장면 3 unit, 장면 4 routes, 장면 5 order, 장면 6 merge, 장면 7 permissions, 장면 8 approval, 장면 9 reconcile, 장면 10 sources-check
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/ontology-actions-writeback-permissions(4권 5부 23장). 장 층의 "쓰는 행위" 칸을 확대한 그림이다.
 * 주인공 "지연 주문"(속이 빈 분홍 원 점)은 장 흐름과 같은 자리(C0·R0)에 있다. 회사·숫자는 지어낸 가정이다.
 * 장면마다 앞 장면의 마지막 결과 하나를 이어받고 새 상자 둘을 더한다.
 */
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "쓰는 행위"], origin: { x: 222, y: 25 } } as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Scene = { l: string; t: string; s: string; add: readonly [Spec, Spec]; k: string; n: string };

const DATA: readonly Scene[] = [
  { l: "개요", t: "누가 대체 지시를 했는지 답할 수 없다", s: "1절 · 읽기만 하면 흔적이 흩어진다", add: [["읽기 화면", "15일 지연"], ["행위 단추", "요청+기록"]], k: "결정 뒤의 절반을 **행위 단추**에 넣는다", n: "읽기 화면은 지연 주문의 15일 지연과 추가 비용까지만 보여 준다. 행위 단추가 요청과 기록까지 맡는다." },
  { l: "부품", t: "행위에는 다섯 가지 부품이 있다", s: "2절 · 입력·기준·변경·원천·로그", add: [["제출 기준", "누가·언제"], ["행위 로그", "그때 본 값", "store"]], k: "**행위 로그**에는 그때 본 값을 남긴다", n: "제출 기준이 막고, 행위 로그에 제출하는 순간의 지연 일수까지 남긴다." },
  { l: "크기", t: "업무 동작 하나가 행위 하나", s: "3절 · 설정 행위의 난립을 피한다", add: [["행위 둘", "발주·약속 변경"], ["판정 기준", "한 번의 판단"]], k: "**판정 기준**은 한 번의 판단인지다", n: "지연 주문의 행위 둘은 제출자와 객체가 달라 합칠 수 없다. 판정 기준은 한 번의 판단으로 내리는 결정인지다." },
  { l: "길", t: "원 시스템으로 돌아가는 길은 셋", s: "4절 · 먼저 호출·알림·배치", add: [["먼저 호출", "구매 요청"], ["배치 반영", "ERP 약속일"]], k: "API가 없으면 **배치 반영**의 지연 창이 생긴다", n: "구매 요청은 먼저 호출이고, API 없는 ERP는 배치 반영이라 지연 창이 생긴다(가정)." },
  { l: "순서", t: "먼저 부르고 나중에 바꾼다", s: "5절 · REQ-0001과 남는 구멍", add: [["남는 구멍", "외부만 성공", "warn"], ["멱등 키", "같은 지시 한 번", "store"]], k: "다시 눌러도 **멱등 키**면 요청은 하나다", n: "외부만 성공하는 남는 구멍은 제품이 못 메우므로, 멱등 키로 같은 지시가 요청 하나가 되게 한다." },
  { l: "병합", t: "편집값과 원천값이 부딪친다", s: "6절 · 01-22와 01-15", add: [["편집 우선", "01-22 유지"], ["최근 값 우선", "01-15 복귀", "warn"]], k: "**편집 우선**도 최근 값 우선도 완전하지 않다", n: "편집 우선은 01-22를 유지하고, 최근 값 우선은 원천의 갱신이 새로우면 01-15로 돌아간다(가정)." },
  { l: "권한", t: "읽기 제한은 쓰기를 막지 않는다", s: "7절 · 두 층의 권한", add: [["읽기 제한", "행·열 가림"], ["쓰기 통제", "제출 기준"]], k: "**쓰기 통제**는 따로 건다", n: "읽기 제한은 조회에만 걸리므로 쓰기 통제는 제출 기준과 표식으로 따로 건다." },
  { l: "승인", t: "140,000원은 팀장 승인이 필요하다", s: "8절 · 제안·승인·실행", add: [["승인 한도", "100,000원", "store"], ["팀장 승인", "제안자 ≠ 승인자"]], k: "한도를 넘으면 **팀장 승인** 뒤에 실행한다", n: "승인 한도 100,000원을 넘는 140,000원은 제안, 팀장 승인, 실행의 세 행위로 나뉜다(설명용 규칙)." },
  { l: "대사", t: "어긋난 짝은 대사 작업이 찾는다", s: "9절 · 되돌리기는 취소 먼저", add: [["대사 작업", "하루 한 번"], ["보상 행위", "취소 뒤 복원"]], k: "**대사 작업**이 짝 없는 요청을 찾는다", n: "대사 작업은 요청 목록과 발주를 맞대고, 밖에 나간 일은 보상 행위로 취소를 먼저 한다." },
  { l: "한계", t: "확인한 것과 못 한 것을 나눈다", s: "10절 · 문서·가짜 시스템", add: [["확인한 것", "제품 문서"], ["못 한 것", "되돌리기 문서", "warn"]], k: "근거의 **경계**를 남긴다", n: "확인한 것은 공개 문서이고 못 한 것은 되돌리기 문서 등이다. 시나리오는 가짜 시스템에서만 돌렸다." },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-onto-act",
  tag: "23장 읽기에서 행위로",
  question: "결정은 어떻게 남을까?",
  scenes: DATA.map((d, i) => {
    const prev = i === 0 ? null : DATA[i - 1].add[1];
    const nodes: ShortNode[] = [{ id: "req", label: "지연 주문", role: i === 0 ? "대체 발주 필요" : "SO-1042/2", x: C[0], y: R[0], tone: "accent" }];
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
