/**
 * 절 머리 그림(본문 대응: #overview, #black-box, #small-case, #inside-rule, #why-exceptions, #postmortem, #provisional, #lesson-limits).
 * #lesson-terms는 LessonsLedgerViz를, #scope-test는 LessonRuleBranchViz를 h2 바로 아래에 둔다. 숫자는 글의 가정 사례 값이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3];
type Link = [from: string, to: string];

/** show에 든 상자만 그리고 hot을 켠다. 선은 양끝이 다 보일 때만 잇고, 점은 hot으로 들어오는 선을 따라간다. */
function frame(boxes: readonly Box[], links: readonly Link[], show: readonly string[], hot: readonly string[], roles: Record<string, string> = {}) {
  const nodes = boxes.filter(([id]) => show.includes(id)).map(([id, label, role, col, row]): ShortNode => ({
    id, label, role: roles[id] ?? role, x: C[col], y: R[row], tone: hot.includes(id) ? "accent" : "base",
  }));
  const edges = links.filter(([a, b]) => show.includes(a) && show.includes(b)).map(([from, to]) => ({ from, to }));
  const pulses = edges.filter((e) => hot.includes(e.to)).map((e) => ({ ...e, kind: "payload" as const }));
  return { nodes, edges, pulses, highlight: hot };
}

const OVER: Box[] = [["old", "기록 12개", "프로필 A", 0, 0], ["zero", "결과 0개", "정리 실패", 0, 1], ["lost", "0개가 됨", "그대로 덮음", 1, 1], ["rule", "다음 규칙", "범위·예외·검사", 1, 0]];
const OVER_L: Link[] = [["old", "zero"], ["zero", "lost"], ["lost", "rule"]];

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-overview",
  tag: "손실 한 번",
  question: "복구하면 끝일까?",
  scenes: [
    { label: "결과", title: "빈 정리 결과가 도착한다", subtitle: "기록은 12개였다", diagram: frame(OVER, OVER_L, ["old", "zero"], ["zero"]), takeaway: "**결과 0개**가 12개 위에 올 수 있다", narration: "프로필 A에는 기록 12개가 있는데 정리 작업이 결과 0개를 돌려준다.", mentions: ["기록 12개", "결과 0개", "프로필 A"] },
    { label: "손실", title: "그대로 덮으면 모두 사라진다", subtitle: "복구해도 조건은 남는다", diagram: frame(OVER, OVER_L, ["old", "zero", "lost"], ["lost"]), takeaway: "**0개가 됨**은 복구해도 다시 일어날 수 있다", narration: "결과를 그대로 저장해 0개가 됨. 복구해도 같은 조건을 만나면 다음 담당자가 같은 실수를 한다.", mentions: ["0개가 됨"] },
    { label: "규칙", title: "다음 행동을 규칙으로 남긴다", subtitle: "시간표만으로는 부족", diagram: frame(OVER, OVER_L, ["old", "zero", "lost", "rule"], ["rule"]), takeaway: "**다음 규칙**에는 범위·예외·검사가 있다", narration: "사건의 시간표와 함께 다음 규칙을 남긴다. 범위와 예외와 검사를 갖춰야 한다.", mentions: ["다음 규칙", "예외", "검사"] },
  ],
};

const STEPS: Box[] = [["keep", "근거 보존", "사건과 복구", 0, 0], ["narrow", "좁은 규칙", "적용 경로", 0, 1], ["test", "예외와 검사", "실패·정상", 1, 1], ["owner", "담당·재검토", "반례로 갱신", 1, 0]];
const STEPS_L: Link[] = [["keep", "narrow"], ["narrow", "test"], ["test", "owner"]];

export const BLACKBOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-steps",
  tag: "네 단계",
  question: "무엇을 거치나?",
  scenes: [
    { label: "근거", title: "사라진 것과 실행 경로를 적는다", subtitle: "근거부터 남긴다", diagram: frame(STEPS, STEPS_L, ["keep", "narrow"], ["keep"]), takeaway: "**근거 보존**이 첫 단계다", narration: "먼저 무엇이 사라졌고 어떤 경로로 실행됐는지 근거 보존부터 한다.", mentions: ["근거 보존"] },
    { label: "규칙", title: "그 경로만 좁게 막는다", subtitle: "예외를 붙인다", diagram: frame(STEPS, STEPS_L, ["keep", "narrow", "test"], ["narrow", "test"]), takeaway: "**좁은 규칙**에 예외와 검사를 붙인다", narration: "그 경로에서 다음에 막을 것을 좁은 규칙으로 정하고, 정상 동작까지 막지 않게 예외와 검사를 만든다.", mentions: ["좁은 규칙", "예외와 검사"] },
    { label: "갱신", title: "새 반례가 나오면 규칙을 고친다", subtitle: "담당자가 맡는다", diagram: frame(STEPS, STEPS_L, ["keep", "narrow", "test", "owner"], ["owner"]), takeaway: "**담당·재검토**가 규칙을 살려 둔다", narration: "담당·재검토를 정해 두고, 새 반례가 나오면 규칙을 갱신한다.", mentions: ["담당·재검토", "반례"] },
  ],
};

const CASES: Box[] = [["old", "기록 12개", "프로필 A", 0, 0], ["fail", "실패 0개", "12개 지킴", 0, 1], ["del", "삭제 0개", "권한 확인 뒤", 1, 1], ["four", "검사 4개", "0·5·12·삭제", 1, 2]];
const CASES_L: Link[] = [["old", "fail"], ["old", "del"], ["del", "four"]];

export const CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-cases",
  tag: "두 상황",
  question: "0이면 다 같은가?",
  scenes: [
    { label: "실패", title: "실패한 0개는 지워선 안 된다", subtitle: "12개를 지킨다", diagram: frame(CASES, CASES_L, ["old", "fail"], ["fail"]), takeaway: "**실패 0개**는 기존 12개를 보존한다", narration: "정리 작업의 실패 0개를 그대로 저장하면 12개가 지워지므로 보존한다(가정).", mentions: ["실패 0개", "12개"] },
    { label: "삭제", title: "요청한 삭제의 0개는 정상이다", subtitle: "대상과 권한을 확인", diagram: frame(CASES, CASES_L, ["old", "fail", "del"], ["del"]), takeaway: "**삭제 0개**는 요청한 상태다", narration: "사용자가 삭제를 요청하고 대상과 권한을 확인했다면 삭제 0개는 정상이다(가정).", mentions: ["삭제 0개", "권한"] },
    { label: "네 검사", title: "숫자만으로는 가를 수 없다", subtitle: "검사 4개로 시작", diagram: frame(CASES, CASES_L, ["old", "fail", "del", "four"], ["four"]), takeaway: "**검사 4개**로 두 상황을 가른다", narration: "빈 결과, 5개로 줄어든 결과, 검증한 12개, 명시적 삭제의 검사 4개로 시작한다(가정).", mentions: ["검사 4개", "삭제"] },
  ],
};

const INSIDE: Box[] = [["path", "실행 경로", "교체? 삭제?", 0, 0], ["check", "결과 확인", "완전한가", 0, 1], ["auth", "의도·권한", "누가·무엇을", 1, 1], ["log", "사건 기록", "근거 link", 1, 0]];
const INSIDE_L: Link[] = [["path", "check"], ["check", "auth"], ["auth", "log"]];

export const INSIDE_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-inside",
  tag: "세 가지 정보",
  question: "무엇을 알아야 하나?",
  scenes: [
    { label: "경로", title: "교체 경로인지 삭제 경로인지", subtitle: "규칙에 필요한 정보", diagram: frame(INSIDE, INSIDE_L, ["path", "check"], ["path", "check"]), takeaway: "**실행 경로**와 결과가 먼저다", narration: "실행 경로가 교체인지 명시적 삭제인지, 그리고 결과 확인으로 새 결과가 완전한지를 본다.", mentions: ["실행 경로", "결과 확인", "삭제"] },
    { label: "권한", title: "누가 무엇을 바꿀 권한이 있나", subtitle: "의도도 확인한다", diagram: frame(INSIDE, INSIDE_L, ["path", "check", "auth"], ["auth"]), takeaway: "**의도·권한**이 같은 0을 가른다", narration: "누가 어떤 대상을 바꿀 권한을 가졌는지와 의도를 함께 확인한다.", mentions: ["의도·권한", "누가"] },
    { label: "기록", title: "시간표는 링크로만 잇는다", subtitle: "두 문서는 다른 질문", diagram: frame(INSIDE, INSIDE_L, ["path", "check", "auth", "log"], ["log"]), takeaway: "**사건 기록**은 규칙에 복사하지 않는다", narration: "언제 사라졌고 언제 복구했는지는 사건 기록에 두고, 규칙은 근거 link로 잇는다.", mentions: ["사건 기록", "근거 link"] },
  ],
};

const WHY: Box[] = [["all0", "0은 막기", "빈 결과 금지", 0, 0], ["del", "삭제 0개", "함께 막힘", 0, 1], ["pos", "0보다 크면", "저장한다", 1, 0], ["five", "부분 5개", "그대로 통과", 1, 1], ["both", "경로와 예외", "함께 둔다", 0, 2], ["wide", "모든 AI", "넓히지 않음", 1, 2]];
const WHY_L: Link[] = [["all0", "del"], ["pos", "five"], ["del", "both"], ["both", "wide"]];

export const WHY_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-why",
  tag: "두 가지 과잉",
  question: "숫자 규칙이면 될까?",
  scenes: [
    { label: "0 막기", title: "빈 결과를 다 막으면 삭제도 막힌다", subtitle: "정상 동작이 실패", diagram: frame(WHY, WHY_L, ["all0", "del"], ["del"]), takeaway: "**0은 막기**만으로는 부족하다", narration: "0은 막기라는 규칙은 사용자가 정당하게 요청한 삭제까지 막는다.", mentions: ["0은 막기", "삭제"] },
    { label: "양수 통과", title: "양수만 보면 5개도 받아들인다", subtitle: "불완전한 결과", diagram: frame(WHY, WHY_L, ["all0", "del", "pos", "five"], ["pos", "five"]), takeaway: "**0보다 크면**은 불완전을 놓친다", narration: "0보다 크면 저장한다고 하면 12개 중 5개만 남은 불완전한 결과가 통과한다.", mentions: ["0보다 크면", "5개"] },
    { label: "경로·예외", title: "경로와 예외를 함께 적는다", subtitle: "범위는 좁게 둔다", diagram: frame(WHY, WHY_L, ["all0", "del", "pos", "five", "both", "wide"], ["both", "wide"]), takeaway: "**경로와 예외**를 갖춘 좁은 규칙", narration: "경로와 예외를 함께 적는다. 한 사건으로 모든 AI 출력이 위험하다고 넓히지 않는다.", mentions: ["경로와 예외", "모든 AI"] },
  ],
};

const PM: Box[] = [["loss", "잃은 12개", "postmortem-021", 0, 0], ["why", "원인 경로", "실패를 교체로", 0, 1], ["act", "후속 조치", "담당·완료 기준", 1, 1], ["lesson", "lesson", "검사 연결", 1, 0]];
const PM_L: Link[] = [["loss", "why"], ["why", "act"], ["act", "lesson"]];

export const POSTMORTEM_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-pm",
  tag: "사건 기록",
  question: "주의하면 끝일까?",
  scenes: [
    { label: "사건", title: "잃은 것과 원인 경로를 적는다", subtitle: "postmortem-021", diagram: frame(PM, PM_L, ["loss", "why"], ["why"]), takeaway: "**원인 경로**까지가 사건 기록이다", narration: "postmortem-021에는 잃은 12개와 복구 과정, 실패를 정상 교체로 분류한 원인 경로를 둔다(가정).", mentions: ["잃은 12개", "원인 경로", "postmortem-021"] },
    { label: "조치", title: "조치에는 담당자와 완료 기준", subtitle: "주의한다로 끝내지 않음", diagram: frame(PM, PM_L, ["loss", "why", "act"], ["act"]), takeaway: "**후속 조치**는 실행을 확인할 수 있게", narration: "후속 조치에는 완전성 검사를 더할 담당자와 완료 기준을 둔다.", mentions: ["후속 조치", "담당"] },
    { label: "lesson", title: "기준만 lesson으로 가져온다", subtitle: "시간표는 그대로", diagram: frame(PM, PM_L, ["loss", "why", "act", "lesson"], ["lesson"]), takeaway: "**lesson**은 검사와 이어진다", narration: "그 기준을 lesson에 가져오고 4가지 검사를 연결한다. 시간표는 postmortem-021에 남긴다.", mentions: ["lesson", "검사"] },
  ],
};

const PROV: Box[] = [["one", "한 사건", "근거 하나", 0, 0], ["prov", "잠정 규칙", "교체 경로만", 0, 1], ["change", "새 계약", "부분 갱신 등", 1, 1], ["fix", "정본 갱신", "대체 표시", 1, 0]];
const PROV_L: Link[] = [["one", "prov"], ["prov", "change"], ["change", "fix"]];

export const PROVISIONAL_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-prov",
  tag: "잠정 규칙",
  question: "몇 번 나야 쓰나?",
  scenes: [
    { label: "한 건", title: "한 번이어도 좁게 시작한다", subtitle: "반복을 기다리지 않음", diagram: frame(PROV, PROV_L, ["one", "prov"], ["prov"]), takeaway: "**잠정 규칙**은 교체 경로에 한정한다", narration: "한 사건의 근거만 있으면 교체 경로에 한정한 잠정 규칙으로 시작한다.", mentions: ["한 사건", "잠정 규칙"] },
    { label: "변화", title: "저장 방식이 바뀌면 다시 본다", subtitle: "그대로 복사 금지", diagram: frame(PROV, PROV_L, ["one", "prov", "change"], ["change"]), takeaway: "**새 계약**에는 그대로 복사하지 않는다", narration: "새 저장소가 부분 갱신을 쓰거나 삭제 방식이 달라지면 새 계약으로 보고 다시 살핀다.", mentions: ["새 계약", "부분 갱신"] },
    { label: "갱신", title: "현재 정본을 고치고 대체를 표시", subtitle: "과거 사실은 그대로", diagram: frame(PROV, PROV_L, ["one", "prov", "change", "fix"], ["fix"]), takeaway: "**정본 갱신**은 사건 기록을 안 바꾼다", narration: "담당자가 반례와 검사 결과로 정본 갱신을 하고 대체 관계를 표시한다. 사건의 과거 사실은 고치지 않는다.", mentions: ["정본 갱신", "대체"] },
  ],
};

const LIMIT: Box[] = [["four", "검사 4개", "모두 통과", 0, 0], ["gap", "미검증", "동시 쓰기 등", 0, 1], ["more", "불변식·관측", "경로에 맞게", 1, 1], ["who", "개선 담당자", "결과를 확인", 1, 0]];
const LIMIT_L: Link[] = [["four", "gap"], ["gap", "more"], ["more", "who"]];

export const LIMIT_HEAD_SHORT: ShortExplainerSpec = {
  id: "lesson-limit",
  tag: "검증의 끝",
  question: "통과면 안전할까?",
  scenes: [
    { label: "통과", title: "4개를 통과해도 남는 것이 있다", subtitle: "동시 쓰기·전송 중단", diagram: frame(LIMIT, LIMIT_L, ["four", "gap"], ["gap"]), takeaway: "**미검증** 경로는 그대로 남는다", narration: "검사 4개를 통과해도 동시 쓰기나 전송 중단은 미검증이다.", mentions: ["검사 4개", "미검증", "동시 쓰기"] },
    { label: "넓히기", title: "범위를 넓히면 검사도 넓힌다", subtitle: "근거가 함께 필요", diagram: frame(LIMIT, LIMIT_L, ["four", "gap", "more"], ["more"]), takeaway: "**불변식·관측**을 더해야 넓힌다", narration: "적용 범위를 넓히려면 경로에 맞는 불변식·관측과 근거를 함께 더한다.", mentions: ["불변식·관측", "경로"] },
    { label: "담당", title: "비난은 피해도 담당은 남는다", subtitle: "실행과 검증에 연결", diagram: frame(LIMIT, LIMIT_L, ["four", "gap", "more", "who"], ["who"]), takeaway: "**개선 담당자**가 결과를 확인한다", narration: "개인을 비난하지 않아도 개선 담당자와 확인할 결과는 적는다.", mentions: ["개선 담당자", "결과"] },
  ],
};
