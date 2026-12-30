// 장면 1 overview, 장면 2 origins, 장면 3 pipeline, 장면 4 normalize, 장면 5 blocking, 장면 6 fellegi-sunter,
// 장면 7 cluster, 장면 8 threshold, 장면 9 llm, 장면 10 gate, 장면 11 incremental, 장면 12 wrong, 장면 13 sources-check
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/source-tables-to-objects-entity-resolution(4권 5부 22장). 장 층의 "표를 객체로" 칸을 확대한 그림이다.
 * 주인공 "지연 주문"(속이 빈 분홍 원 점)은 장 흐름과 같은 자리(C0·R0)에 있다. 회사·숫자는 지어낸 가정이다.
 * 장면마다 앞 장면의 마지막 결과 하나를 이어받고 새 상자 둘을 더한다.
 */
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "표를 객체로"], origin: { x: 222, y: 25 } } as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Scene = { l: string; t: string; s: string; add: readonly [Spec, Spec]; k: string; n: string };

const DATA: readonly Scene[] = [
  { l: "개요", t: "품번이 세 가지라 표를 합칠 수 없다", s: "1절 · 같은 부품이 세 표기", add: [["표 세 장", "ERP·구매·엑셀", "store"], ["세 가지", "같음·기록·관문"]], k: "합치기 전에 **세 가지**를 정한다", n: "지연 주문의 부품은 표 세 장에서 다르게 적혀 있다. 같음·기록·관문의 세 가지를 정해야 객체로 올린다." },
  { l: "원천", t: "원천마다 여덟 가지를 적어 둔다", s: "2절 · 주인 없는 엑셀이 위험", add: [["원천 조사", "여덟 질문"], ["주인 없음", "엑셀 정본", "warn"]], k: "주인 없는 값은 **주인**을 정하거나 올리지 않는다", n: "원천 조사는 시스템마다 여덟 질문을 적는 일이다. 주인 없음으로 남는 엑셀이 가장 위험하다." },
  { l: "길", t: "원본에서 객체까지 네 층을 지난다", s: "3절 · 어디서 틀렸는지 거슬러 본다", add: [["네 층", "원본→정제→통합"], ["객체 타입", "표 하나가 뒷받침"]], k: "**네 층**으로 나눠야 틀린 곳을 찾는다", n: "원본, 정제, 통합, 객체까지 네 층을 거친다. 마지막에는 통합한 표 하나가 객체 타입 하나를 뒷받침한다." },
  { l: "정규화", t: "규칙으로 풀리는 만큼 먼저 푼다", s: "4절 · 417은 P-00417", add: [["정규화", "P-00417"], ["후보 둘", "V-402·V-405", "warn"]], k: "품번은 **정규화**로, 해오름부품은 남는다", n: "정규화는 417을 P-00417로 맞춘다. 그래도 해오름부품은 마스터 후보 둘 때문에 이름만으로 못 정한다." },
  { l: "차단", t: "모든 쌍 대신 후보만 비교한다", s: "5절 · 499,500 대 49,500쌍", add: [["차단", "같은 칸끼리"], ["후보 쌍", "49,500쌍"]], k: "**차단**은 비교를 줄이고 일부를 놓친다", n: "1,000건을 100건씩 열 칸으로 나누고 같은 칸 안에서만 비교한다고 하자. 이 차단을 거친 후보 쌍은 499,500쌍에서 49,500쌍으로 줄어든다. 정답 중 놓친 6쌍은 다음 단계에서도 찾을 수 없다." },
  { l: "점수", t: "필드의 무게를 더해 확률을 만든다", s: "6절 · 청솔정밀 0.9996", add: [["무게 합", "11.38 · 5.18"], ["같을 확률", "0.9996 · 0.9732", "warn"]], k: "**무게 합**을 확률로 바꾼다", n: "후보 쌍마다 필드별 증거를 더해 두 회사가 같을 확률을 구한다. 청솔정밀과 V-203, 해오름부품과 V-402는 각각 무게 합 11.38에 확률 0.9996이다. 해오름부품과 V-405는 무게 합 5.18에 확률 0.9732다." },
  { l: "군집", t: "약한 연결 하나가 덩어리를 합친다", s: "7절 · 3과 4가 7", add: [["군집", "3+4=7", "warn"], ["대응표", "S-402 결정", "store"]], k: "결정은 **대응표**에 남겨 갈라낼 수 있게 한다", n: "군집은 약한 쌍 하나로 3과 4가 7이 될 수 있다. 원래 행과 판정은 대응표에 남긴다." },
  { l: "문턱", t: "문턱은 두 실수의 비용으로 정한다", s: "8절 · 100 ÷ 101 ≈ 0.990", add: [["문턱 0.99", "자동 병합"], ["사람 검토", "사이 구간"]], k: "이 예에서는 **문턱 0.99**를 쓰고 후보가 여럿이면 따로 살핀다", n: "잘못 합친 비용이 100배라면 두 선택의 기대 손실이 같은 지점은 100 ÷ 101이다. 이 예에서는 반올림한 문턱 0.99 이상을 자동 병합 대상으로 삼는다. 0.10 이하는 버리고 그 사이나 한 행에 높은 점수가 둘 이상인 경우는 사람이 확인한다." },
  { l: "LLM", t: "언어 모델은 애매한 구간에만 쓴다", s: "9절 · 교차 문자는 따로 잰다", add: [["LLM 판정", "애매 구간만"], ["판정자 기록", "누가 정했나", "store"]], k: "**LLM 판정**도 누가 했는지 남긴다", n: "LLM 판정은 후보를 좁히고 점수를 매기고도 남은 쌍에만 쓰고, 누가 정했는지 판정자 기록을 남긴다." },
  { l: "관문", t: "검사에 걸린 행은 객체로 올리지 않는다", s: "10절 · 발주 7745가 걸린다", add: [["관문", "실패 행 격리"], ["예외 목록", "원인 불명", "warn"]], k: "걸린 행은 **예외 목록**에 보인다", n: "관문의 검사가 실패한 행을 돌려주면 그 행은 예외 목록으로 가고, 지연 주문의 답에는 원인 불명으로 보인다." },
  { l: "갱신", t: "이 화면의 데이터는 언제 것인가", s: "11절 · 최대 24시간 50분", add: [["증분 갱신", "삭제가 구멍"], ["데이터 시각", "24시간 50분"]], k: "화면에 **데이터 시각**을 함께 보인다", n: "증분 갱신에서는 삭제가 구멍이 된다. 야간 파일이면 화면 정보가 최대 24시간 50분 묵으므로 데이터 시각을 보인다(가정)." },
  { l: "정정", t: "원천이 틀리면 고칠 길이 넷이다", s: "12절 · 만료일 있는 정정 표", add: [["원천 정정", "원칙"], ["정정 표", "만료일", "store"]], k: "**원천 정정**이 원칙, 덮기는 만료일을 둔다", n: "원천 정정이 원칙이고, 당장 덮어야 하면 만료일을 적은 정정 표를 조인한다." },
  { l: "한계", t: "확인한 것과 못 한 것을 나눈다", s: "13절 · 값은 지어낸 가정", add: [["확인한 것", "Splink·dbt 등"], ["못 한 것", "원 논문 등", "warn"]], k: "근거의 **경계**를 남긴다", n: "확인한 것은 공개 문서이고 못 한 것은 원 논문 등이다. 회사와 수치는 가정이라 내 데이터로 다시 잰다." },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-onto-lift",
  tag: "22장 표에서 객체로",
  question: "표 셋은 어떻게 객체가 될까?",
  scenes: DATA.map((d, i) => {
    const prev = i === 0 ? null : DATA[i - 1].add[1];
    const nodes: ShortNode[] = [{ id: "req", label: "지연 주문", role: i === 0 ? "품번이 제각각" : "P-00417 40개", x: C[0], y: R[0], tone: "accent" }];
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
