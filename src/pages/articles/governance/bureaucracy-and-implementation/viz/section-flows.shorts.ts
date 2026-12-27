// 절 머리의 작은 흐름 그림 다섯 개(why-delegate, agency, measurement, control, boundary). 수치는 본문의 가상 사례다.
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulse } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, col: 0 | 1, row: number, label: string, role: string];
type Link = readonly [from: string, to: string];

// 보이는 상자에 걸린 선만 그린다. 분홍 원은 이번 장면에서 새로 지나는 선 하나다.
function picture(cells: readonly Cell[], links: readonly Link[], focus: Link, lift = 0): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([id, col, row, label, role]) => ({
    id, label, role, x: C[col], y: row === 1.5 ? 113 - lift : R[row], tone: id === focus[1] ? "accent" : "base",
  }));
  const shown = new Set(cells.map((c) => c[0]));
  const edges = links.filter(([a, b]) => shown.has(a) && shown.has(b)).map(([from, to]) => ({ from, to }));
  const pulses: ShortPulse[] = [{ from: focus[0], to: focus[1], kind: "request" }];
  return { nodes, edges, pulses, highlight: [focus[1]] };
}

// 1절: 맡길 수밖에 없는 까닭
const dCouncil: Cell = ["council", 0, 0, "의회", "기준을 정함"];
const dCars: Cell = ["cars", 0, 1, "점검 대상", "1,000대"];
const dSkill: Cell = ["skill", 1, 1, "전문성", "장비와 지식"];
const dNew: Cell = ["fresh", 1, 2, "새 개조", "조례는 늦다"];
const dAgency: Cell = ["agency", 1, 0, "집행기관", "개별 판정"];
const dTime: Cell = ["time", 0, 2, "검사 시간", "200 검사관·일"];
const dFast: Cell = ["fast", 0, 3, "빠른 점검", "1,000대"];
const dDeep: Cell = ["deep", 1, 3, "정밀 점검", "200대"];
const dLinks: readonly Link[] = [["council", "cars"], ["cars", "skill"], ["skill", "fresh"], ["council", "agency"], ["cars", "time"], ["time", "fast"], ["time", "deep"]];

export const DELEGATE_FLOW: ShortExplainerSpec = {
  id: "pl-bureau-delegate",
  tag: "1절 위임",
  question: "왜 맡길 수밖에 없나?",
  scenes: [
    { label: "양", title: "표결로 1,000대를 볼 수는 없다", subtitle: "첫째 이유", diagram: picture([dCouncil, dCars], dLinks, ["council", "cars"]), takeaway: "**점검 대상**이 많아 의회가 한 대씩 볼 수 없다.", narration: "의회는 기준을 정할 수 있다. 그러나 점검 대상 1,000대의 배터리와 제동장치를 표결로 확인할 수는 없다.", mentions: ["점검 대상", "의회"] },
    { label: "지식과 시간", title: "흔적을 읽고 새 수법을 따라간다", subtitle: "둘째·셋째 이유", diagram: picture([dCouncil, dCars, dSkill, dNew], dLinks, ["skill", "fresh"]), takeaway: "**전문성**이 필요하고 새 개조에는 빨리 대응해야 한다.", narration: "과열 신호를 읽으려면 장비와 기술 지식, 곧 전문성이 필요하다. 새 개조 방식이 나올 때마다 조례 전체를 고치면 대응이 늦다.", mentions: ["전문성", "새 개조"] },
    { label: "맡김", title: "조건을 붙여 맡긴다", subtitle: "목표·권한·금지선·이의 절차", diagram: picture([dCouncil, dCars, dSkill, dNew, dAgency], dLinks, ["council", "agency"]), takeaway: "세부 기준과 판정은 **집행기관**이 맡는다.", narration: "의회는 목표·권한·금지선·이의 제기 절차를 정하고, 집행기관에 세부 기준과 개별 판정을 맡긴다.", mentions: ["집행기관", "의회"] },
    { label: "시간 장부", title: "열 명의 스무 날", subtitle: "(가정) 10명 × 20일", diagram: picture([dCouncil, dCars, dSkill, dNew, dAgency, dTime], dLinks, ["cars", "time"]), takeaway: "쓸 수 있는 **검사 시간**은 200 검사관·일이다.", narration: "검사관 10명이 20일 일하면 검사 시간은 200 검사관·일이다. 한 검사관의 하루를 한 단위로 센 값이다.", mentions: ["검사 시간", "200 검사관·일"] },
    { label: "두 속도", title: "빠르게 볼까, 깊게 볼까", subtitle: "하루 5대와 하루 1대", diagram: picture([dCouncil, dCars, dSkill, dNew, dAgency, dTime, dFast, dDeep], dLinks, ["time", "deep"]), takeaway: "**정밀 점검**만 하면 200대가 한계다.", narration: "모두 빠른 점검으로 보면 1,000대를 채우지만 모두 정밀 점검으로 보면 200대뿐이다. 어느 차량에 깊은 시간을 쓸지 정해야 한다.", mentions: ["빠른 점검", "정밀 점검", "200대"] },
  ],
};

// 2절: 맡긴 뒤 갈라지는 정보
const aCouncil: Cell = ["council", 0, 0, "의회", "목표를 안다"];
const aInspector: Cell = ["inspector", 0, 1, "검사관", "현장을 본다"];
const aCover: Cell = ["cover", 1, 1, "배터리 덮개", "개조 흔적"];
const aReport: Cell = ["report", 1, 0, "보고서", "위험 등급만"];
const aCount: Cell = ["count", 0, 2, "완료 기록", "하루 5대"];
const aLuck: Cell = ["luck", 1, 2, "사고 여부", "운도 섞임"];
const aAgain: Cell = ["again", 0, 3, "재검사", "표본 대조"];
const aLinks: readonly Link[] = [["council", "inspector"], ["inspector", "cover"], ["report", "council"], ["inspector", "count"], ["cover", "luck"], ["count", "again"]];

export const AGENCY_FLOW: ShortExplainerSpec = {
  id: "pl-bureau-agency",
  tag: "2절 정보 차이",
  question: "누가 무엇을 모를까?",
  scenes: [
    { label: "맡김", title: "목표와 현장이 떨어진다", subtitle: "주인·대리인 문제", diagram: picture([aCouncil, aInspector], aLinks, ["council", "inspector"]), takeaway: "**의회**는 목표를, **검사관**은 현장을 안다.", narration: "의회는 왜 점검하는지를 알고, 일을 맡은 검사관은 차량 앞에서 현장을 본다. 사람의 성품을 의심하는 말이 아니다.", mentions: ["의회", "검사관"] },
    { label: "숨은 정보", title: "흔적 대신 등급이 올라간다", subtitle: "판정 전", diagram: picture([aCouncil, aInspector, aCover, aReport], aLinks, ["inspector", "cover"]), takeaway: "의회에는 **보고서**의 위험 등급만 보인다.", narration: "검사관은 배터리 덮개의 개조 흔적을 직접 보지만 의회는 보고서에 적힌 위험 등급만 본다.", mentions: ["배터리 덮개", "보고서"] },
    { label: "숨은 행동", title: "다섯 대라는 숫자 뒤", subtitle: "판정 뒤", diagram: picture([aCouncil, aInspector, aCover, aReport, aCount], aLinks, ["inspector", "count"]), takeaway: "**완료 기록**만으로는 얼마나 꼼꼼했는지 모른다.", narration: "하루 5대를 처리했다는 완료 기록만으로는 어려운 결함을 끝까지 추적했는지 확인할 수 없다.", mentions: ["완료 기록"] },
    { label: "운", title: "결과만 보고 거꾸로 알 수 없다", subtitle: "거리와 날씨도 끼어든다", diagram: picture([aCouncil, aInspector, aCover, aReport, aCount, aLuck], aLinks, ["cover", "luck"]), takeaway: "**사고 여부**만으로 점검의 질을 판정할 수 없다.", narration: "같은 결함도 운행 거리와 날씨에 따라 사고로 이어질 수도 있고 아닐 수도 있다. 사고 여부 하나로 점검의 좋고 나쁨을 말할 수 없다.", mentions: ["사고 여부"] },
    { label: "대조", title: "표본을 다시 본다", subtitle: "시간과 비용이 든다", diagram: picture([aCouncil, aInspector, aCover, aReport, aCount, aLuck, aAgain], aLinks, ["count", "again"]), takeaway: "**재검사**는 행동을 더 보이게 하지만 공짜가 아니다.", narration: "무작위 재검사와 작업 기록은 검사관의 행동을 더 보이게 하지만 그만큼 시간과 비용을 쓴다.", mentions: ["재검사", "검사관"] },
  ],
};

// 4절: 완료 보상과 두 노력
const mTime = (role: string): Cell => ["time", 0, 0, "검사관 시간", role];
const mFast = (role: string): Cell => ["fast", 0, 1, "빠른 점검", role];
const mDeep = (role: string): Cell => ["deep", 1, 1, "정밀 조사", role];
const mReward: Cell = ["reward", 0, 2, "완료 보상", "β를 올림"];
const mValue: Cell = ["value", 1, 2, "전체 가치", "30 → 23.33"];
const mError: Cell = ["error", 0, 3, "오류율", "재검사로 봄"];
const mTeam: Cell = ["team", 1, 3, "팀 나누기", "인계 오류"];
const mLinks: readonly Link[] = [["time", "fast"], ["time", "deep"], ["reward", "fast"], ["deep", "value"], ["reward", "error"], ["value", "team"]];

export const MEASURE_FLOW: ShortExplainerSpec = {
  id: "pl-bureau-measure",
  tag: "4절 평가 숫자",
  question: "숫자를 걸면 뭐가 밀릴까?",
  scenes: [
    { label: "같은 시간", title: "두 일이 한 시간을 나눈다", subtitle: "설명용 모형", diagram: picture([mTime("두 일이 나눔"), mFast("세기 쉽다"), mDeep("잘 안 보인다")], mLinks, ["time", "deep"]), takeaway: "**빠른 점검**과 **정밀 조사**는 시간을 두고 다툰다.", narration: "검사관 시간은 빠른 점검과 정밀 조사가 함께 쓴다. 앞의 것은 완료 건수로 쉽게 세지만 뒤의 것은 그렇지 않다.", mentions: ["검사관 시간", "빠른 점검", "정밀 조사"] },
    { label: "보상", title: "세기 쉬운 쪽에 돈을 건다", subtitle: "완료 건수 성과급", diagram: picture([mTime("두 일이 나눔"), mFast("보상이 붙음"), mDeep("잘 안 보인다"), mReward], mLinks, ["reward", "fast"]), takeaway: "**완료 보상**은 빠른 점검에만 직접 닿는다.", narration: "완료 보상 β를 올리면 빠른 점검에서 얻는 것이 커진다. 정밀 조사의 질은 완료 건수로 직접 보상하지 못한다.", mentions: ["완료 보상", "빠른 점검"] },
    { label: "이동", title: "β가 5에서 15로", subtitle: "(가정) γ=0.5, μ=10", diagram: picture([mTime("두 일이 나눔"), mFast("0 → 13.33"), mDeep("10 → 3.33"), mReward, mValue], mLinks, ["deep", "value"]), takeaway: "정밀 가치를 세 배로 두면 **전체 가치**는 줄어든다.", narration: "β를 5에서 15로 올리면 빠른 점검 노력은 0에서 13.33으로, 정밀 조사 노력은 10에서 3.33으로 바뀐다. 정밀 조사의 가치를 세 배로 둔 전체 가치는 30에서 23.33이 된다.", mentions: ["빠른 점검", "정밀 조사", "전체 가치"] },
    { label: "보완", title: "숫자 하나로 대신하지 않는다", subtitle: "γ=0이면 결론이 다르다", diagram: picture([mTime("두 일이 나눔"), mFast("0 → 13.33"), mDeep("10 → 3.33"), mReward, mValue, mError, mTeam], mLinks, ["reward", "error"]), takeaway: "**오류율**도 함께 보고, 팀을 나누는 길도 있다.", narration: "완료 건수는 필요한 숫자이므로 오류율 같은 값을 함께 본다. 팀 나누기는 밀어내는 힘을 약하게 하지만 인계 오류라는 비용이 생긴다. 성과급이 언제나 해롭다는 뜻은 아니다.", mentions: ["오류율", "팀 나누기", "인계 오류"] },
  ],
};

// 5절: 네 통제
const first: Cell = ["first", 0, 1.5, "첫 판정", "차량 점검"];
const cRule = (role: string): Cell => ["rule", 1, 0, "미리 조건", role];
const cAgain = (role: string): Cell => ["again", 1, 1, "다시 보기", role];
const cCompare = (role: string): Cell => ["compare", 1, 2, "견주기", role];
const cOpen = (role: string): Cell => ["open", 1, 3, "밖에 공개", role];
const cLinks: readonly Link[] = [["first", "rule"], ["first", "again"], ["first", "compare"], ["first", "open"]];

export const CONTROL_FLOW: ShortExplainerSpec = {
  id: "pl-bureau-control",
  tag: "5절 통제",
  question: "어디에서 다시 볼까?",
  scenes: [
    { label: "사전", title: "점검 전에 조건을 건다", subtitle: "항목·이해충돌 금지·기록", diagram: picture([first, cRule("기록 형식")], cLinks, ["first", "rule"]), takeaway: "**미리 조건**을 걸면 판정의 틀이 생긴다.", narration: "첫 판정에 미리 조건을 건다. 점검 항목, 이해충돌 금지와 기록 형식을 점검 전에 정한다.", mentions: ["미리 조건", "첫 판정"] },
    { label: "사후", title: "통과 차량을 다시 검사한다", subtitle: "무작위 표본", diagram: picture([first, cRule("기록 형식"), cAgain("표본 재검사")], cLinks, ["first", "again"]), takeaway: "**다시 보기**로 첫 판정의 오류를 확인한다.", narration: "다시 보기는 통과 차량을 무작위로 뽑아 다른 검사관이 살피는 방법이다.", mentions: ["다시 보기"] },
    { label: "비교", title: "두 팀이 따로 판정한다", subtitle: "새 개조 방식의 위험도", diagram: picture([first, cRule("기록 형식"), cAgain("표본 재검사"), cCompare("두 팀 판정")], cLinks, ["first", "compare"]), takeaway: "**견주기**는 한 기관만 가진 정보를 확인한다.", narration: "견주기는 서로 다른 팀이나 외부 시험기관의 판정을 나란히 놓는 방법이다.", mentions: ["견주기"] },
    { label: "공개", title: "근거와 오류율을 내놓는다", subtitle: "식별정보는 가린다", diagram: picture([first, cRule("기록 형식"), cAgain("표본 재검사"), cCompare("두 팀 판정"), cOpen("오류율")], cLinks, ["first", "open"]), takeaway: "**밖에 공개**하면 외부 검토가 열린다.", narration: "밖에 공개할 때는 익명 처리한 판정 근거와 오류율을 내놓아 다른 사람이 살필 수 있게 한다.", mentions: ["밖에 공개", "오류율"] },
    { label: "값", title: "네 방법마다 값이 붙는다", subtitle: "모든 비용을 없애지는 못한다", diagram: picture([first, cRule("새 결함에 느림"), cAgain("검사 시간"), cCompare("업무 중복"), cOpen("영향력 편중")], cLinks, ["first", "open"]), takeaway: "통제를 고른다는 것은 **치를 값**도 고르는 일이다.", narration: "미리 조건은 새 결함에 느리고, 다시 보기는 검사 시간을 더 쓰며, 견주기는 업무가 겹친다. 밖에 공개한 자료는 읽을 시간과 조직이 있는 쪽이 더 잘 쓴다. 치를 값이 없는 방법은 없다.", mentions: ["미리 조건", "다시 보기", "견주기", "밖에 공개"], textOnly: [] },
  ],
};

// 6절: 결정에서 결과까지 되짚기
const bStart: Cell = ["start", 0, 0, "처음 결정", "두 목표"];
const bTime: Cell = ["time", 0, 1, "검사 시간", "200 검사관·일"];
const bRule: Cell = ["rule", 1, 1, "규칙과 예외", "신호와 순서"];
const bReward: Cell = ["reward", 1, 2, "완료 보상", "시간 배분"];
const bResult: Cell = ["result", 0, 2, "실제 점검", "쌓인 결과"];
const bAbove: Cell = ["above", 0, 3, "국가 사이", "윗자리 없음"];
const bLinks: readonly Link[] = [["start", "time"], ["time", "rule"], ["rule", "reward"], ["reward", "result"], ["result", "above"]];

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "pl-bureau-boundary",
  tag: "6절 되짚기",
  question: "어느 선택을 고칠까?",
  scenes: [
    { label: "출발", title: "두 목표가 시간을 만난다", subtitle: "1,000대와 위험 차량 먼저", diagram: picture([bStart, bTime], bLinks, ["start", "time"]), takeaway: "**처음 결정**은 200 검사관·일 안에서 움직인다.", narration: "처음 결정에는 1,000대 점검과 위험 차량 먼저라는 두 목표가 있다. 검사 시간은 200 검사관·일이다.", mentions: ["처음 결정", "검사 시간"] },
    { label: "규칙", title: "순서와 예외가 정해진다", subtitle: "위험 신호의 기준", diagram: picture([bStart, bTime, bRule], bLinks, ["time", "rule"]), takeaway: "**규칙과 예외**가 누구를 자세히 볼지 가른다.", narration: "규칙과 예외를 볼 때는 위험 신호 기준이 잘못되지 않았는지, 검사 순서에 편향이 없었는지 묻는다.", mentions: ["규칙과 예외"] },
    { label: "보상", title: "평가가 시간을 옮긴다", subtitle: "정밀 조사가 밀렸는가", diagram: picture([bStart, bTime, bRule, bReward], bLinks, ["rule", "reward"]), takeaway: "**완료 보상**이 정밀 조사를 밀어냈는지 따로 본다.", narration: "완료 보상이 정밀 조사를 밀어냈는지, 재검사에서 같은 오류가 되풀이됐는지 나눠 본다.", mentions: ["완료 보상"] },
    { label: "결과", title: "선택이 쌓인 곳", subtitle: "게으름이 없어도 생긴다", diagram: picture([bStart, bTime, bRule, bReward, bResult], bLinks, ["reward", "result"]), takeaway: "**실제 점검**은 여러 선택이 쌓인 결과다.", narration: "실제 점검이 처음 결정과 다르면 어느 선택에서 갈라졌는지 찾아야 고칠 곳이 보인다.", mentions: ["실제 점검", "처음 결정"] },
    { label: "다음", title: "강제할 윗자리가 없다면", subtitle: "다음 글의 질문", diagram: picture([bStart, bTime, bRule, bReward, bResult, bAbove], bLinks, ["result", "above"]), takeaway: "**국가 사이**에는 한 단계 위의 집행자가 없다.", narration: "이 사례는 최종 집행자가 있는 한 도시 안의 일이다. 국가 사이에서는 약속과 통제가 어떻게 달라질까?", mentions: ["국가 사이"] },
  ],
};
