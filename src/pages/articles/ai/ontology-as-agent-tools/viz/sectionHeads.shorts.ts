import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(작은 흐름). 장면마다 상자를 하나둘 더하며, 값은 모두 본문에 있는 것만 쓴다(회사·수치는 지어낸 가정).
 * 본문 대응: overview, sql-fails, naming, permissions, propose, mcp, numbers, eval, sources-check.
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

export const OVERVIEW_HEAD: ShortExplainerSpec = {
  id: "tools-open",
  tag: "24장 출발",
  question: "왜 취소 건이 끼었을까?",
  scenes: flow([
    { l: "질문", t: "에이전트에게 지연 라인을 묻는다", s: "표를 읽고 SQL을 쓴다", add: [["담당자 질문", "지연 라인은?"], ["자유 SQL", "표를 통째로", "warn"]], k: "**자유 SQL**은 표를 통째로 맡긴다", n: "담당자 질문에 에이전트가 주문과 발주 표로 자유 SQL을 썼다(가정)." },
    { l: "틀린 답", t: "두 줄 중 하나는 취소 건이다", s: "틀렸다는 표시가 없다", add: [["SO-1039/1", "취소된 건", "warn"], ["SO-1043/1", "조용히 누락", "warn"]], k: "**조용히 누락**된 건은 더 늦게 드러난다", n: "SO-1039/1은 취소됐는데 올라왔고, 진짜 늦는 SO-1043/1은 조용히 누락됐다(가정)." },
    { l: "대안", t: "객체와 링크와 행위만 도구로 건넨다", s: "같은 질문 Q3으로 본다", add: [["객체와 링크", "업무 말", "store"], ["규칙 붙은 행위", "도구로"]], k: "표 대신 **객체와 링크**를 건넨다", n: "객체와 링크, 규칙 붙은 행위만 도구로 건네면 무엇이 달라지는지 Q3으로 따라간다." },
  ]),
};

export const SQL_HEAD: ShortExplainerSpec = {
  id: "tools-sql",
  tag: "자유 SQL의 함정",
  question: "SQL은 어떻게 틀릴까?",
  scenes: flow([
    { l: "시간", t: "시간 기준과 암묵 필터가 빠진다", s: "SQLite로 돌린 보기", add: [["시간 기준", "출하 2일 빠짐", "warn"], ["암묵 필터", "취소 건 포함", "warn"]], k: "**암묵 필터**를 빠뜨려도 문법은 맞다", n: "시간 기준의 출하 2일과 상태 조건 암묵 필터를 빠뜨리면 취소 건이 들어오고 SO-1043/1이 빠진다." },
    { l: "값·조인", t: "코드값과 조인 경로를 추측한다", s: "approval='Y'는 0행", add: [["코드값 추측", "0행"], ["조인 폭증", "40이 120"]], k: "**조인 폭증**은 합계를 세 배로 만든다", n: "코드값 추측은 0행을 내고, 부품 번호로 붙인 조인 폭증은 수량 40을 120으로 만든다." },
    { l: "판단", t: "현재 공급사와 업무 규칙은 표에 없다", s: "3,500원 대 140,000원", add: [["현재 공급사", "후보에 남음"], ["업무 규칙", "3,500원", "warn"]], k: "**업무 규칙**은 표에 적혀 있지 않다", n: "후보에서 현재 공급사를 빼지 않고, 업무 규칙인 수량 곱을 빠뜨려 3,500원이 나온다." },
  ]),
};

export const NAMING_HEAD: ShortExplainerSpec = {
  id: "tools-naming",
  tag: "이름과 설명",
  question: "모델은 뭘 읽을까?",
  scenes: flow([
    { l: "이름", t: "속성 이름이 곧 업무 지식이다", s: "promise_dt 대 promiseDate", add: [["속성 이름", "promiseDate"], ["표시 이름", "약속 납기"]], k: "**표시 이름**이 붙으면 짐작이 준다", n: "속성 이름이 promiseDate이고 표시 이름이 약속 납기면 모델이 짐작할 일이 줄어든다." },
    { l: "코드값", t: "설명에 코드값을 적는다", s: "APPROVED, IN_REVIEW", add: [["설명의 코드값", "approval 값"], ["에이전트 시험", "사람과 비교"]], k: "**설명의 코드값**은 추측을 막는다", n: "설명의 코드값 목록은 추측을 막고, 에이전트 시험은 사람이 푼 질문과 비교한다." },
    { l: "오류", t: "오류 메시지가 다음 행동을 알려 준다", s: "없는 속성 approved", add: [["오류 메시지", "속성 목록"], ["도구 크기", "속성 6개"]], k: "**오류 메시지**도 설명의 연장이다", n: "오류 메시지는 쓸 수 있는 속성 목록을 돌려주고, 도구 크기는 보이는 속성을 줄여 정한다." },
  ]),
};

export const PERM_HEAD: ShortExplainerSpec = {
  id: "tools-permission",
  tag: "권한",
  question: "에이전트는 뭘 볼까?",
  scenes: flow([
    { l: "원칙", t: "사용자 권한의 부분집합이다", s: "쓰기는 이름 붙은 행위로만", add: [["사용자 권한", "볼 수 있는 것", "store"], ["에이전트 권한", "그 안의 일부"]], k: "**에이전트 권한**은 사용자보다 넓지 않다", n: "에이전트 권한은 사용자 권한의 부분집합이고 쓰기는 행위로만 한다." },
    { l: "시험", t: "행 제한과 열 제한과 도구 목록이 통과했다", s: "파이썬 도구 셋", add: [["행·열 제한", "통과"], ["도구 목록", "실행 없음"]], k: "**도구 목록**에 없는 실행은 닿지 않는다", n: "영업 사용자에게 행·열 제한이 걸렸고, 도구 목록에 없는 실행 행위는 거절됐다." },
    { l: "구멍", t: "링크 도구에는 행 제한이 없었다", s: "SO-1039/1이 보였다", add: [["링크 따라가기", "제한 누락", "warn"], ["객체 읽기", "한 곳에서 제한"]], k: "제한은 **객체 읽기** 한 곳에 건다", n: "링크 따라가기에 제한을 안 걸어 남의 할당이 보였으므로 객체 읽기 한 곳에서 건다." },
  ]),
};

export const PROPOSE_HEAD: ShortExplainerSpec = {
  id: "tools-propose",
  tag: "제안과 승인",
  question: "누가 눌러야 할까?",
  scenes: flow([
    { l: "열기", t: "에이전트에게는 제안만 연다", s: "실행은 목록에 없다", add: [["에이전트", "제안 도구"], ["초안", "PROPOSED"]], k: "에이전트는 **초안**까지만 만든다", n: "에이전트는 제안 도구로 초안만 만든다." },
    { l: "거절", t: "제출 기준은 에이전트에게도 걸린다", s: "S-402는 심사 중", add: [["S-402 시도", "IN_REVIEW", "warn"], ["S-311 초안", "140,000원"]], k: "거절 사유가 **S-311 초안**으로 이끈다", n: "S-402 시도는 제출 기준에 걸리고, S-311 초안은 추가 비용 140,000원을 담는다." },
    { l: "승인", t: "한도를 넘으면 사람이 승인한다", s: "100,000원 한도(가정)", add: [["구매팀장", "사람 승인"], ["실행 행위", "승인 뒤에만", "store"]], k: "**구매팀장** 승인 뒤에만 실행한다", n: "140,000원은 한도를 넘어 구매팀장이 승인하고, 승인된 초안만 실행 행위가 구매 시스템을 부른다." },
  ]),
};

export const MCP_HEAD: ShortExplainerSpec = {
  id: "tools-mcp",
  tag: "MCP로 내놓기",
  question: "서버에 뭘 올릴까?",
  scenes: flow([
    { l: "바깥", t: "바깥 에이전트에게는 MCP 서버가 필요하다", s: "데이터가 밖으로 나간다", add: [["바깥 에이전트", "다른 회사 모델"], ["MCP 서버", "올릴 것 고르기"]], k: "**MCP 서버**에 무엇을 올릴지 정한다", n: "바깥 에이전트에게 열면 MCP 서버가 필요하고, 데이터가 외부로 나가므로 정책을 먼저 확인한다." },
    { l: "목록", t: "제안 행위 하나까지만 올린다", s: "객체 셋, 링크 둘", add: [["객체 셋·링크 둘", "허용 속성만"], ["제안 행위", "실행은 안 올림"]], k: "실행과 승인은 **제안 행위** 뒤에 남긴다", n: "객체 셋·링크 둘과 제안 행위만 올리고, 실행과 승인 행위는 올리지 않는다." },
    { l: "신원", t: "사용자 신원이 끊기면 부분집합이 깨진다", s: "서비스 계정 하나의 함정", add: [["사용자 신원", "서버까지"], ["서비스 계정", "신원 끊김", "warn"]], k: "**사용자 신원**이 서버까지 이어져야 한다", n: "서비스 계정 하나로 연결하면 사용자 신원이 끊긴다." },
  ]),
};

export const NUMBERS_HEAD: ShortExplainerSpec = {
  id: "tools-numbers",
  tag: "공개 숫자",
  question: "정확도가 정말 오를까?",
  scenes: flow([
    { l: "16과 54", t: "한 논문은 16%와 54%를 보고했다", s: "2023년 11월, GPT-4(저자 평가)", add: [["SQL 직접", "16%"], ["지식 그래프", "54%"]], k: "**지식 그래프** 설정은 도구 호출이 아니다", n: "SQL 직접 질문은 16%, 지식 그래프 표현은 54%였다고 저자들이 보고한다." },
    { l: "벤치", t: "기업 규모 벤치마크는 21.3%였다", s: "632문제, 열 1,000개 넘음", add: [["Spider 2.0", "21.3%", "warn"], ["이전 벤치", "91.2%·73.0%"]], k: "**Spider 2.0**과 이전 점수는 거리가 멀다", n: "Spider 2.0에서 저자들의 코드 에이전트는 21.3%를, 이전 벤치에서는 91.2%와 73.0%를 냈다." },
    { l: "결론", t: "자기 질문 묶음으로 재야 한다", s: "결론은 작다", add: [["자기 질문", "내 데이터"], ["직접 측정", "결론의 근거"]], k: "**직접 측정**해야 결론이 선다", n: "객체와 행위 도구가 틀릴 여지를 줄이는지는 자기 질문으로 직접 측정해야 안다." },
  ]),
};

export const EVAL_HEAD: ShortExplainerSpec = {
  id: "tools-eval",
  tag: "평가 묶음",
  question: "뭘 섞어야 가려질까?",
  scenes: flow([
    { l: "정답", t: "Q1~Q5에 정답 사례를 붙인다", s: "맞게 푸는지부터", add: [["정답 사례", "Q1·Q3·Q4"], ["기대 동작", "S-311·140,000"]], k: "**정답 사례**로 맞게 푸는지 잰다", n: "정답 사례는 Q1·Q3·Q4이고 기대 동작은 S-311과 140,000원이다." },
    { l: "거절", t: "거절해야 하는 사례를 섞는다", s: "해 주기만 해도 합격하면 안 된다", add: [["거절 사례", "심사 중·영업"], ["없는 것 묻기", "지어내지 않기"]], k: "**거절 사례**가 없으면 아무 일이나 해도 합격한다", n: "거절 사례와 없는 것 묻기를 섞어 아무 일이나 해 주는 에이전트를 가린다." },
    { l: "기록", t: "호출 횟수와 토큰도 남긴다", s: "합격선은 정하지 않았다", add: [["호출·토큰", "사례마다", "store"], ["합격선", "근거 없음", "warn"]], k: "**합격선** 숫자는 근거가 없어 비워 둔다", n: "호출·토큰을 사례마다 기록하고, 합격선의 숫자는 근거가 없어 정하지 않는다." },
  ]),
};

export const CHECK_HEAD: ShortExplainerSpec = {
  id: "tools-checked",
  tag: "근거의 경계",
  question: "무엇까지 확인했을까?",
  scenes: flow([
    { l: "자료", t: "제품 문서와 초록을 읽었다", s: "2026-12-25 확인", add: [["제품 문서", "요약 도구"], ["논문 초록", "두 편"]], k: "**제품 문서**는 요약 도구를 거쳐 읽었다", n: "제품 문서 넷과 논문 초록 두 편을 열었다." },
    { l: "실험", t: "모델을 붙여 호출한 실험은 없다", s: "파이썬 함수 셋", add: [["파이썬 도구", "세 개"], ["모델 실험", "안 함", "warn"]], k: "**모델 실험**은 하지 않았다", n: "도구는 파이썬 도구이고 모델 실험은 하지 않아 SQL 빈도는 모른다." },
    { l: "판단", t: "확인 못 한 것과 설계 판단을 구분한다", s: "권한 적용·승인 습관", add: [["못 찾은 것", "승인 습관 수치", "warn"], ["설계 판단", "근거 붙이기"]], k: "**설계 판단**은 문서가 말한 것이 아니다", n: "승인 습관의 공개 수치는 못 찾은 것이고, 초안에 근거를 붙이는 방식은 이 글의 설계 판단이다." },
  ]),
};
