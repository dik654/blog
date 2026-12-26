import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(작은 흐름). 장면마다 상자를 하나둘 더하며, 값은 모두 본문에 있는 것만 쓴다(회사·수치는 지어낸 가정).
 * 본문 대응: parts, unit, routes, merge, permissions, reconcile, sources-check.
 */
const SLOTS = [
  [C[0], R[0]], [C[1], R[1]], [C[1], R[2]], [C[0], R[2]], [C[0], R[3]], [C[1], R[3]],
] as const;
type Add = readonly [label: string, role: string, tone?: ShortTone];
type Step = { l: string; t: string; s: string; add: readonly Add[]; k: string; n: string };

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function flow(steps: readonly Step[]) {
  const all: Add[] = [];
  return steps.map((step) => {
    const from = all.length;
    all.push(...step.add);
    const nodes: ShortNode[] = all.map(([label, role, tone], i) => ({
      id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: tone ?? (i >= from ? "accent" : "base"),
    }));
    const edges = nodes.slice(1).map((node, i) => ({ from: `n${i}`, to: node.id }));
    const last = nodes.length - 1;
    const text = norm(step.k + step.n);
    return {
      label: step.l,
      title: step.t,
      subtitle: step.s,
      diagram: {
        nodes,
        edges,
        pulses: last > 0 && step.add.length ? [{ from: `n${last - 1}`, to: `n${last}`, kind: "payload" as const }] : [],
        highlight: nodes.slice(from).map((node) => node.id),
      },
      takeaway: step.k,
      narration: step.n,
      mentions: nodes.map((node) => node.label).filter((label) => text.includes(norm(label))),
    };
  });
}

export const PARTS_HEAD: ShortExplainerSpec = {
  id: "act-parts",
  tag: "행위의 부품",
  question: "행위에는 뭐가 들어갈까?",
  scenes: flow([
    { l: "입력", t: "무엇을 받아 누가 제출하는가", s: "늦는 발주·조건·수량·사유", add: [["입력", "파라미터"], ["제출 기준", "누가·언제"]], k: "**제출 기준**이 먼저 걸러 낸다", n: "입력은 늦는 발주, 고른 공급 조건, 수량, 사유다. 제출 기준은 구매담당 그룹과 승인된 조건, OPEN 상태를 요구한다." },
    { l: "변경", t: "무엇이 바뀌고 어디로 가는가", s: "새 발주 REQUESTED, 옛 발주 SUPERSEDED", add: [["변경 규칙", "생성·링크·할당"], ["원 시스템", "구매 요청 API"]], k: "**원 시스템** 호출이 변경보다 먼저다", n: "변경 규칙은 새 발주를 만들고 할당을 옮긴다. 원 시스템에는 구매 요청 API를 먼저 부른다." },
    { l: "기록", t: "알림과 로그가 남는다", s: "그때 본 지연 일수까지", add: [["부작용", "영업 알림"], ["행위 로그", "제출자·시각", "store"]], k: "**행위 로그**에 그때 본 값이 남는다", n: "부작용은 영업 담당자에게 가는 알림이고, 행위 로그에는 제출자와 시각이 남는다. 지연 일수는 파라미터로 받아야 남는다." },
  ]),
};

export const UNIT_HEAD: ShortExplainerSpec = {
  id: "act-unit",
  tag: "행위의 크기",
  question: "행위를 어디까지 묶을까?",
  scenes: flow([
    { l: "난립", t: "속성마다 설정 행위를 만들면 업무가 조각난다", s: "약속 납기 변경이 세 번의 제출", add: [["날짜 설정", "약속일 넣기", "warn"], ["사유·알림", "따로 제출", "warn"]], k: "**날짜 설정**식 쪼개기는 업무를 조각낸다", n: "약속 납기를 날짜 설정, 사유·알림 행위로 나누면 한 번의 업무가 여러 번의 제출이 된다." },
    { l: "묶기", t: "한 번의 판단은 행위 하나", s: "revisePromiseDate 하나", add: [["약속 변경", "날짜+사유"], ["이전 값", "로그에 남김", "store"]], k: "업무 동작 하나가 **행위 하나**다", n: "약속 변경은 새 날짜와 사유를 한 번에 받고, 이전 값은 로그에 남긴다." },
    { l: "둘", t: "다온부품유통의 행위는 둘이다", s: "제출자·객체·길이 다르다", add: [["대체 발주", "구매 담당"], ["판정", "한 번이면 하나"]], k: "**판정**: 판단이 따로면 행위도 따로", n: "대체 발주와 약속 변경은 제출자와 바뀌는 객체, 원 시스템 길이 달라 합칠 수 없다. 판정 기준은 한 번의 판단인지다." },
  ]),
};

export const ROUTES_HEAD: ShortExplainerSpec = {
  id: "act-routes",
  tag: "원 시스템 길",
  question: "지시는 어떻게 돌아갈까?",
  scenes: flow([
    { l: "지시", t: "지시는 어딘가에서 실제로 실행돼야 한다", s: "정본은 원 시스템", add: [["행위 지시", "온톨로지에서"], ["원 시스템", "구매·ERP", "store"]], k: "**원 시스템**에 닿아야 정본이 맞는다", n: "행위 지시는 구매 요청이면 구매 시스템, 약속 납기면 ERP라는 원 시스템에 들어가야 한다." },
    { l: "먼저 호출", t: "길 가: 외부가 성공해야 바꾼다", s: "API가 있고 원 시스템이 정본", add: [["가: 먼저 호출", "구매 요청"], ["나: 뒤에 알림", "영업 알림"]], k: "**가: 먼저 호출**은 실패하면 변경이 없다", n: "가: 먼저 호출은 구매 요청에 쓰고, 나: 뒤에 알림은 알림이 실패해도 업무가 멈추면 안 될 때 쓴다." },
    { l: "배치", t: "길 다: API가 없으면 배치로 내린다", s: "반영 전까지 두 곳이 다르다", add: [["다: 배치 반영", "ERP 약속일"], ["대기 표시", "ERP 반영 대기", "warn"]], k: "**다: 배치 반영**은 지연 창을 만든다", n: "ERP에 API가 없으면 다: 배치 반영이고, 그 사이 다른 부서는 옛 약속을 보므로 대기 표시를 둔다(가정)." },
  ]),
};

export const MERGE_HEAD: ShortExplainerSpec = {
  id: "act-merge",
  tag: "편집과 원천",
  question: "어느 값이 이길까?",
  scenes: flow([
    { l: "두 값", t: "편집값과 원천값이 한 속성을 두고 겨룬다", s: "01-22와 01-15", add: [["편집값", "01-22"], ["원천값", "01-15", "store"]], k: "원천이 늦게 바뀌는 동안 **두 값**이 생긴다", n: "영업 담당이 고친 편집값은 01-22인데 ERP의 원천값은 아직 01-15다(가정)." },
    { l: "규칙", t: "편집 우선과 최근 값 우선", s: "객체 타입마다 정한다", add: [["편집 우선", "기본값"], ["최근 값 우선", "타임스탬프"]], k: "**최근 값 우선**은 편집을 지울 수 있다", n: "편집 우선은 기본이고, 최근 값 우선은 원천 행의 타임스탬프와 편집 시각을 견준다." },
    { l: "함정", t: "어느 쪽도 완전하지 않다", s: "11:30에 상태만 고친 경우", add: [["11:30 갱신", "01-15로 복귀", "warn"], ["반영 대기 목록", "어긋난 객체"]], k: "**반영 대기 목록**이 있어야 보인다", n: "11:30 갱신처럼 다른 열만 고쳐도 최근 값 우선은 편집을 버린다. 반영 대기 목록으로 어긋난 객체를 본다." },
  ]),
};

export const PERMISSIONS_HEAD: ShortExplainerSpec = {
  id: "act-permissions",
  tag: "권한",
  question: "읽기가 쓰기도 막을까?",
  scenes: flow([
    { l: "두 층", t: "정의를 고치는 층과 값을 다루는 층", s: "스키마 층과 값 층", add: [["스키마 층", "타입 정의"], ["값 층", "객체의 값"]], k: "**값 층**은 원천 보기 권한을 물려받는다", n: "스키마 층은 타입 정의를 누가 고치는지이고, 값 층은 객체 값을 누가 보고 고치는지다." },
    { l: "가림", t: "영업은 담당 고객 행만, 단가는 가린다", s: "설명용 가정", add: [["행 제한", "담당 고객만"], ["열 제한", "단가 가림"]], k: "**행 제한**과 열 제한은 읽기에 걸린다", n: "영업담당은 행 제한으로 담당 고객만 보고, 열 제한으로 단가가 가려진다." },
    { l: "쓰기", t: "읽기 제한은 쓰기를 막지 않는다", s: "문서가 명시", add: [["제출 기준", "쓰기 통제"], ["파생 누출", "내려받기", "warn"]], k: "쓰기는 **제출 기준**과 표식으로 따로 건다", n: "쓰기는 제출 기준과 표식으로 따로 막는다. 파생 누출은 내려받은 결과에 가림이 안 따라가는 문제다." },
  ]),
};

export const RECONCILE_HEAD: ShortExplainerSpec = {
  id: "act-reconcile",
  tag: "대사와 되돌리기",
  question: "어긋난 짝은 누가 찾나?",
  scenes: flow([
    { l: "맞대기", t: "하루 한 번 두 쪽을 맞춘다", s: "요청 번호로 맞댄다", add: [["요청 목록", "구매 시스템", "store"], ["REQUESTED", "온톨로지"]], k: "**요청 목록**과 REQUESTED 발주를 맞댄다", n: "요청 목록과 REQUESTED 발주를 요청 번호로 맞대는 것이 대사 작업이다." },
    { l: "세 모양", t: "어긋남은 세 가지 모양이다", s: "SQLite로 돌려 본 결과(가정)", add: [["짝 없는 요청", "REQ-0001", "warn"], ["번호 없음", "PO-9003", "warn"]], k: "**짝 없는 요청**은 멱등 키로 푼다", n: "짝 없는 요청 REQ-0001은 같은 키로 다시 적용하면 풀리고, 번호 없음 PO-9003은 구매팀에 확인한다." },
    { l: "되돌림", t: "밖에 나간 일은 취소를 먼저 한다", s: "일반 실무 판단", add: [["취소 호출", "외부 먼저"], ["상태 복원", "보상 행위"]], k: "되돌리기는 **보상 행위**로 설계한다", n: "취소 호출을 먼저 하고 상태 복원을 하는 별도의 보상 행위가 안전하다." },
  ]),
};

export const CHECK_HEAD: ShortExplainerSpec = {
  id: "act-checked",
  tag: "근거의 경계",
  question: "무엇까지 확인했을까?",
  scenes: flow([
    { l: "문서", t: "공개 문서를 요약 도구로 읽었다", s: "2026-12-25 확인", add: [["공개 문서", "제품·결제 API"], ["지어낸 값", "회사·번호"]], k: "**지어낸 값**과 문서의 말을 나눈다", n: "공개 문서를 열었고, 회사 이름과 요청 번호 같은 지어낸 값은 문서와 구분한다." },
    { l: "돌려 봄", t: "시나리오는 가짜 시스템에서만", s: "파이썬과 SQLite", add: [["가짜 시스템", "실패 셋"], ["대사 질의", "SQLite"]], k: "**가짜 시스템**의 결과는 제품 결과가 아니다", n: "가짜 시스템의 시나리오 셋과 대사 질의는 실제 제품에서 돌린 것이 아니다." },
    { l: "구멍", t: "확인하지 못한 것이 남는다", s: "되돌리기와 가림 표시", add: [["되돌리기 문서", "못 찾음", "warn"], ["가림 표시", "문서에 없음", "warn"]], k: "**되돌리기 문서**는 찾지 못했다", n: "되돌리기 문서는 찾지 못했고, 가림 표시가 숨김인지 빈 값인지도 문서에 없었다." },
  ]),
};
