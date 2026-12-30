import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. mechanism 절은 ResponsibilityStagesViz, comparison 절은 FrankfurtBranchViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const link = (from: string, to: string): ShortEdge => ({ from, to });
const tie = (from: string, to: string): ShortEdge => ({ from, to, dir: "none", dashed: true });

const DOOR = N("door", "창고 문 열기", "같은 몸짓", 0, 0, "accent");
const BRIBE = N("bribe", "돈 받고 협력", "첫째 사정", 1, 0);
const THREAT = N("threat", "가족 위협", "둘째 사정", 1, 1);
const MISTAKE = N("mistake", "고장 착각", "셋째 사정", 0, 1);
const ASK = N("ask", "살필 것", "정보·이유·강제", 0, 2, "store");
const O_EDGES = [link("door", "bribe"), link("door", "threat")];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-fw-over",
  tag: "세 사정",
  question: "같은 행동, 같은 책임?",
  scenes: [
    { label: "협력", title: "돈을 받았거나 위협을 받았다", subtitle: "(가정) 도난 사건", diagram: { nodes: [DOOR, BRIBE, THREAT], edges: O_EDGES, highlight: ["bribe", "threat"] }, takeaway: "**돈 받고 협력**과 **가족 위협**은 책임이 다르다", narration: "창고 문 열기는 같아도 돈 받고 협력한 경우와 가족 위협을 받은 경우는 책임 판단이 다르다.", mentions: ["창고 문 열기", "돈 받고 협력", "가족 위협"] },
    { label: "착각", title: "문이 고장 난 줄 알고 열었다", subtitle: "알았느냐의 차이", diagram: { nodes: [DOOR, BRIBE, THREAT, MISTAKE], edges: [...O_EDGES, link("door", "mistake")], highlight: ["mistake"] }, takeaway: "**고장 착각**은 결과를 모르고 연 경우다", narration: "고장 착각으로 연 사람도 몸의 움직임은 똑같다.", mentions: ["고장 착각"] },
    { label: "살필 것", title: "달리 할 수 있었느냐만으로는 모자란다", subtitle: "조건을 더 본다", diagram: { nodes: [DOOR, BRIBE, THREAT, MISTAKE, ASK], edges: [...O_EDGES, link("door", "mistake"), link("mistake", "ask")], highlight: ["ask"] }, takeaway: "**살필 것**은 정보, 자기 이유, 강제와 장애다", narration: "살필 것은 정보를 알았는지, 자기 이유로 움직였는지, 강제나 통제 장애가 있었는지다.", mentions: ["살필 것"] },
  ],
};

const OPTIONS = N("options", "선택지·정보", "행동하기 전", 0, 0, "accent");
const REASON = N("reason", "이유 비교", "욕구·믿음·가치", 1, 0);
const BLOCK = N("block", "끼어드는 것", "위협·조종·중독", 1, 1, "warn");
const BLAME = N("blame", "책임 판단", "칭찬·비난·처벌", 1, 2, "store");
const ACTOR = N("actor", "행위자", "견주는 사람", 0, 1);
const OWN = N("own", "내 성격·숙고", "원인은 있음", 0, 2);
const GUN = N("gun", "총구 위협", "거부 비용↑", 0, 3, "warn");

export const FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-fw-flow",
  tag: "네 단계",
  question: "원인이 있으면 강제?",
  scenes: [
    { label: "앞", title: "고를 길을 두고 이유를 견준다", subtitle: "행동 전의 일", diagram: { nodes: [OPTIONS, REASON, ACTOR], edges: [link("options", "reason"), link("actor", "reason")], highlight: ["options", "reason"] }, takeaway: "**선택지·정보** 위에서 **이유 비교**가 일어난다", narration: "선택지·정보가 있고 행위자는 욕구·믿음·가치로 이유 비교를 한다.", mentions: ["선택지·정보", "행위자", "이유 비교"] },
    { label: "끼어듦", title: "압력은 저마다 다르게 들어온다", subtitle: "판단은 맨 끝", diagram: { nodes: [OPTIONS, REASON, ACTOR, BLOCK, BLAME], edges: [link("options", "reason"), link("actor", "reason"), link("reason", "block"), link("block", "blame")], highlight: ["block", "blame"] }, takeaway: "**끼어드는 것**까지 본 뒤 **책임 판단**을 한다", narration: "위협·조종·중독·발작은 끼어드는 것이고, 책임 판단은 맨 마지막이다.", mentions: ["끼어드는 것", "책임 판단"] },
    { label: "원인과 강제", title: "원인이 있어도 강제는 아닐 수 있다", subtitle: "총구와 성격의 차이", diagram: { nodes: [OPTIONS, REASON, ACTOR, BLOCK, BLAME, OWN, GUN], edges: [link("options", "reason"), link("actor", "reason"), link("reason", "block"), link("block", "blame"), tie("own", "gun")], highlight: ["own", "gun"] }, takeaway: "**총구 위협**은 선택지를 남겨도 책임을 줄인다", narration: "내 성격·숙고에도 원인은 있지만 자신의 이유로 본다. 총구 위협은 거부 비용을 비정상적으로 키운다.", mentions: ["내 성격·숙고", "총구 위협"] },
  ],
};

const TOTAL = N("total", "통제 조건 100", "(가정) 설명용", 0, 0, "accent");
const INFO = N("info", "정보 25", "결과를 이해", 1, 0);
const ALT = N("alt", "대안 25", "실행 가능", 1, 1);
const RESP = N("resp", "이유 반응 25", "자기 이유에", 1, 2);
const FREE = N("free", "강제 없음 25", "위협·조종 없음", 1, 3);
const VICTIM = N("victim", "위협받은 직원", "강제 없음 붕괴", 0, 3, "warn");
const SLEEP = N("sleep", "수면보행", "정보·반응 약함", 0, 2, "warn");
const C_BASE = [TOTAL, INFO, ALT];
const C_ALL = [...C_BASE, RESP, FREE];
const C_EDGES = [link("total", "info"), link("info", "alt"), link("alt", "resp"), link("resp", "free")];

export const CASE_SPEC: ShortExplainerSpec = {
  id: "ph-fw-case",
  tag: "100점 표",
  question: "어느 근거가 빠졌나?",
  scenes: [
    { label: "앞 둘", title: "정보와 대안에 25씩", subtitle: "법률 점수가 아니다", diagram: { nodes: C_BASE, edges: C_EDGES.slice(0, 2), highlight: ["info", "alt"] }, takeaway: "**정보 25**와 **대안 25**부터 확인한다", narration: "통제 조건 100에서 정보 25는 결과의 이해, 대안 25는 실행 가능한 길이다.", mentions: ["통제 조건 100", "정보 25", "대안 25"] },
    { label: "뒤 둘", title: "이유 반응과 강제 없음에 25씩", subtitle: "공모자는 넷 다 갖춤", diagram: { nodes: C_ALL, edges: C_EDGES, highlight: ["resp", "free"] }, takeaway: "**이유 반응 25**와 **강제 없음 25**가 더해진다", narration: "이유 반응 25와 강제 없음 25를 더한다. 스스로 공모한 사람은 넷을 다 갖췄다고 가정한다.", mentions: ["이유 반응 25", "강제 없음 25"] },
    { label: "위협", title: "위협받은 직원은 마지막 칸이 무너진다", subtitle: "(가정) 창고 사례", diagram: { nodes: [...C_ALL, VICTIM], edges: [...C_EDGES, tie("free", "victim")], highlight: ["victim"] }, takeaway: "**위협받은 직원**은 **강제 없음 25**가 크게 무너진다", narration: "위협받은 직원은 강제 없음 25 조건이 크게 무너진다.", mentions: ["위협받은 직원", "강제 없음 25"] },
    { label: "수면", title: "모르면 다른 문이 있어도 소용없다", subtitle: "점수의 합이 아니다", diagram: { nodes: [...C_ALL, VICTIM, SLEEP], edges: [...C_EDGES, tie("free", "victim"), tie("resp", "sleep")], highlight: ["sleep"] }, takeaway: "**수면보행**은 정보와 이유 반응이 약하다", narration: "수면보행은 행동을 이해하지 못한 경우다. 길이 있었어도 몰랐다면 책임이 되살아나지 않는다.", mentions: ["수면보행"] },
  ],
};

const Q = N("q", "원인이 있음", "같은 말일까", 0, 0, "accent");
const DET = N("det", "결정론", "상태+법칙", 1, 0);
const FIX = N("fix", "뒤의 일", "정해짐", 1, 1);
const FORCE = N("force", "강제", "위협이나 힘", 0, 1, "warn");
const BENT = N("bent", "이유 체계", "꺾임", 0, 2, "warn");
const COMPAT = N("compat", "능력은 남음", "참이어도", 1, 2, "store");
const INCOMPAT = N("incompat", "거짓이어야", "진짜 대안엔", 1, 3, "store");

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-fw-pic",
  tag: "결정론과 강제",
  question: "정해지면 강제인가?",
  scenes: [
    { label: "결정론", title: "결정론은 세계에 관한 주장이다", subtitle: "형이상학", diagram: { nodes: [Q, DET, FIX], edges: [link("det", "fix")], highlight: ["det", "fix"] }, takeaway: "**결정론**은 뒤의 일까지 정해진다는 주장이다", narration: "결정론은 한 시점의 세계 상태와 자연 법칙이 주어지면 뒤의 일이 정해진다고 말한다.", mentions: ["결정론", "뒤의 일"] },
    { label: "강제", title: "강제는 사람 사이의 조건이다", subtitle: "비용과 이유를 꺾는다", diagram: { nodes: [Q, DET, FIX, FORCE, BENT], edges: [link("det", "fix"), link("force", "bent")], highlight: ["force", "bent"] }, takeaway: "**강제**는 위협이나 힘으로 **이유 체계**를 꺾는다", narration: "강제는 다른 사람이 위협이나 힘으로 선택 비용과 이유 체계를 꺾는 관계적 조건이다.", mentions: ["강제", "이유 체계"] },
    { label: "입장", title: "결정론 아래 통제를 두고 갈린다", subtitle: "어느 쪽도 여기서 정하지 않는다", diagram: { nodes: [Q, DET, FIX, FORCE, BENT, COMPAT, INCOMPAT], edges: [link("det", "fix"), link("force", "bent"), tie("compat", "incompat")], highlight: ["compat", "incompat"] }, takeaway: "**능력은 남음**과 **거짓이어야**가 맞선다", narration: "결정론이 참이어도 능력은 남는다는 입장과, 진짜 대안에는 결정론이 거짓이어야 한다는 입장이 있다.", mentions: ["능력은 남음", "거짓이어야"] },
  ],
};

const WHY = N("why", "책임 묻기", "왜 통제를?", 0, 0, "accent");
const HARM = N("harm", "피해 확인", "하는 구실", 1, 0, "store");
const RULE = N("rule", "규칙과 관계", "지키고 고침", 1, 1, "store");
const ALLB = N("allb", "모두 비난", "공정성 잃음", 0, 1, "warn");
const GROW = N("grow", "반응하는 능력", "키우지 못함", 0, 2, "warn");
const NONE = N("none", "모두 면책", "원인만 보고", 1, 2, "warn");
const LOST = N("lost", "흐려지는 차이", "숙고·약속·교육", 1, 3, "warn");

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-fw-need",
  tag: "책임의 구실",
  question: "통제가 왜 필요할까?",
  scenes: [
    { label: "구실", title: "책임을 묻는 일이 하는 것", subtitle: "피해·규칙·관계", diagram: { nodes: [WHY, HARM, RULE], edges: [link("why", "harm"), link("harm", "rule")], highlight: ["harm", "rule"] }, takeaway: "**책임 묻기**는 규칙과 관계를 지키는 구실을 한다", narration: "책임 묻기에는 피해 확인이라는 구실이 있고, 규칙을 지키게 하며 관계를 고치는 구실도 있다.", mentions: ["책임 묻기", "피해 확인"] },
    { label: "과잉", title: "통제 밖까지 똑같이 비난하면", subtitle: "잃는 것 둘", diagram: { nodes: [WHY, HARM, RULE, ALLB, GROW], edges: [link("why", "harm"), link("harm", "rule"), link("why", "allb"), link("allb", "grow")], highlight: ["allb", "grow"] }, takeaway: "어쩔 수 없던 결과까지 **비난**하면 공정성을 잃는다", narration: "당사자가 어찌할 수 없던 결과까지 모두 비난하면 공정하지 않다. 이유에 반응하는 능력, 곧 이유를 듣고 행동을 바꾸는 능력도 기르기 어렵다.", mentions: ["모두 비난", "반응하는 능력"] },
    { label: "면책", title: "원인만 보고 책임을 없애면", subtitle: "반대쪽의 손실", diagram: { nodes: [WHY, HARM, RULE, ALLB, GROW, NONE, LOST], edges: [link("why", "harm"), link("harm", "rule"), link("why", "allb"), link("allb", "grow"), link("none", "lost")], highlight: ["none", "lost"] }, takeaway: "**모두 면책**하면 **흐려지는 차이**가 생긴다", narration: "원인이 있었다고 모두 면책하면 숙고·약속·교육·예방이 만드는 차이가 흐려져 설명하기 어렵다.", mentions: ["모두 면책", "흐려지는 차이"] },
  ],
};

const CTRL = N("ctrl", "책임의 통제", "무엇이 필요?", 0, 0, "accent");
const ALTP = N("altp", "대안 가능성", "다르게 할까", 1, 0);
const SRC = N("src", "행위의 원천", "내 가치·숙고", 1, 1);
const RC = N("rc", "책임 통제", "이해·반응·조절", 0, 1);
const LAW = N("law", "법과 도덕", "문턱이 다름", 0, 2, "muted");
const M_EDGES = [link("ctrl", "altp"), link("ctrl", "src")];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-fw-name",
  tag: "세 이름",
  question: "어떤 통제를 말하나?",
  scenes: [
    { label: "둘", title: "다른 길과 행동의 출처를 가른다", subtitle: "자주 함께 있다", diagram: { nodes: [CTRL, ALTP, SRC], edges: M_EDGES, highlight: ["altp", "src"] }, takeaway: "**대안 가능성**과 **행위의 원천**은 다른 물음이다", narration: "대안 가능성은 다르게 할 수 있었는지를, 행위의 원천은 자기 가치와 숙고에서 나왔는지를 묻는다.", mentions: ["대안 가능성", "행위의 원천"] },
    { label: "통제", title: "이해하고 반응하고 조절하는 능력", subtitle: "확인할 조건", diagram: { nodes: [CTRL, ALTP, SRC, RC], edges: [...M_EDGES, link("ctrl", "rc")], highlight: ["rc"] }, takeaway: "**책임 통제**는 최종 이론보다 확인할 조건에 가깝다", narration: "책임 통제는 정보를 이해하고 이유에 반응하며 행동을 조절하는 능력이다.", mentions: ["책임 통제"] },
    { label: "법", title: "법적 책임의 문턱은 다를 수 있다", subtitle: "목적도 다르다", diagram: { nodes: [CTRL, ALTP, SRC, RC, LAW], edges: [...M_EDGES, link("ctrl", "rc"), tie("rc", "law")], highlight: ["law"] }, takeaway: "**법과 도덕**의 책임은 목적과 문턱이 다를 수 있다", narration: "법과 도덕의 책임은 같은 조건을 보더라도 문턱이 다를 수 있다.", mentions: ["법과 도덕"] },
  ],
};

const BOOK = N("book", "에픽테토스", "『엥케이리디온』", 0, 0, "accent");
const MINE = N("mine", "우리에게 달림", "판단·욕구·혐오", 1, 0, "store");
const OTHER = N("other", "다 안 달림", "몸·평판·지위", 1, 1);
const AIM = N("aim", "실천 지침", "판단에 힘쓰기", 0, 1);
const PROOF = N("proof", "형이상학 문제", "못 푼다", 1, 2, "warn");
const WARE = N("ware", "창고에 적용", "조절 범위 묻기", 0, 2);
const E_EDGES = [link("book", "mine"), tie("mine", "other")];

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-fw-src",
  tag: "원전",
  question: "자유를 증명했을까?",
  scenes: [
    { label: "구분", title: "달린 것과 다 안 달린 것", subtitle: "고대의 실천 철학", diagram: { nodes: [BOOK, MINE, OTHER], edges: E_EDGES, highlight: ["mine", "other"] }, takeaway: "**우리에게 달림**과 **다 안 달림**을 가른다", narration: "에픽테토스는 판단·욕구·혐오를 우리에게 달린 것으로, 몸·평판·지위를 우리에게 다 달려 있지는 않은 것으로 둔다.", mentions: ["에픽테토스", "우리에게 달림", "다 안 달림"] },
    { label: "지침", title: "결과보다 판단과 대응에 힘쓴다", subtitle: "쓰임새", diagram: { nodes: [BOOK, MINE, OTHER, AIM], edges: [...E_EDGES, link("book", "aim")], highlight: ["aim"] }, takeaway: "이 구분은 **실천 지침**이다", narration: "결과를 통째로 쥐려 하지 말라는 실천 지침이다.", mentions: ["실천 지침"] },
    { label: "한계", title: "결정론 문제까지 풀지는 않는다", subtitle: "이 글의 적용 범위", diagram: { nodes: [BOOK, MINE, OTHER, AIM, PROOF, WARE], edges: [...E_EDGES, link("book", "aim"), tie("other", "proof"), link("aim", "ware")], highlight: ["proof", "ware"] }, takeaway: "**창고에 적용**할 때도 자유의 증명으로 쓰지 않는다", narration: "지침만으로 형이상학 문제는 풀리지 않는다. 창고에 적용할 때는 직원이 조절할 수 있던 범위를 묻는 출발점으로만 쓴다.", mentions: ["형이상학 문제", "창고에 적용"] },
  ],
};

const FREEQ = N("freeq", "자유의 증거", "무엇이 될까", 0, 0, "accent");
const RAND = N("rand", "무작위 사건", "동전 던지기처럼", 1, 0);
const LEAD = N("lead", "내가 이끔?", "별도 문제", 1, 1, "warn");
const FEEL = N("feel", "자유의 느낌", "중요한 자료", 0, 1, "store");
const HIDE = N("hide", "숨은 압력", "중독·조종·무지", 0, 2, "warn");
const ALLX = N("allx", "함께 보기", "강제·통제 기록", 1, 2, "store");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-fw-limit",
  tag: "오해 둘",
  question: "우연이면 자유로울까?",
  scenes: [
    { label: "무작위", title: "우연히 정해져도 내가 이끈 것은 아니다", subtitle: "첫째 오해", diagram: { nodes: [FREEQ, RAND, LEAD], edges: [link("rand", "lead")], highlight: ["rand", "lead"] }, takeaway: "**무작위 사건**이 통제를 늘리는지는 따로 따진다", narration: "무작위 사건으로 정해진 선택이라고 해서 ‘내가 이끔?’이라는 물음에 곧바로 그렇다고 답할 수는 없다.", mentions: ["무작위 사건", "내가 이끔?"] },
    { label: "느낌", title: "느끼는 동안에도 압력은 작동한다", subtitle: "둘째 오해", diagram: { nodes: [FREEQ, RAND, LEAD, FEEL, HIDE], edges: [link("rand", "lead"), link("feel", "hide")], highlight: ["feel", "hide"] }, takeaway: "**자유의 느낌**은 자료지만 완전한 증명은 아니다", narration: "자유의 느낌이 있어도 중독·조종·무지·사회적 압력 같은 숨은 압력이 작동할 수 있다.", mentions: ["자유의 느낌", "숨은 압력"] },
    { label: "함께", title: "여러 자료를 함께 놓는다", subtitle: "책임 판단", diagram: { nodes: [FREEQ, RAND, LEAD, FEEL, HIDE, ALLX], edges: [link("rand", "lead"), link("feel", "hide"), link("hide", "allx")], highlight: ["allx"] }, takeaway: "**함께 보기**에는 느낌, 반응, 대안, 강제, 기록이 든다", narration: "함께 보기는 느낌, 이유 반응, 대안, 강제와 실제 통제 기록을 같이 놓는 일이다.", mentions: ["함께 보기"] },
  ],
};
