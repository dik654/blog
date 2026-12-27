import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. mechanism 절은 DroughtResponseViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const BAND = N("band", "이동 집단", "익숙한 장소로", C[0], R[0], "accent");
const PLACE = N("place", "익숙한 장소", "계절마다 다시", C[1], R[0]);
const NEIGHBOR = N("nbr", "다른 집단", "짝·재료·정보", C[1], R[1]);
const SEEK = N("seek", "살피는 것", "물과 먹이", C[0], R[1]);

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-hd-over",
  tag: "오간 방식",
  question: "아무 데나 떠돌았을까?",
  scenes: [
    { label: "장소", title: "익숙한 곳을 계절에 맞춰 찾는다", subtitle: "방향이 있는 이동", diagram: { nodes: [BAND, PLACE, SEEK], edges: [{ from: "band", to: "place" }, { from: "seek", to: "band" }], pulses: [{ from: "band", to: "place", kind: "request" }], highlight: ["place"] }, takeaway: "**익숙한 장소**를 정해진 철에 다시 찾는다", narration: "사람들은 물과 먹이를 살피며 익숙한 장소를 다시 찾았다.", mentions: ["익숙한 장소"] },
    { label: "교환", title: "다른 집단과도 이어진다", subtitle: "고립되지 않았다", diagram: { nodes: [BAND, PLACE, SEEK, NEIGHBOR], edges: [{ from: "band", to: "place" }, { from: "seek", to: "band" }, { from: "band", to: "nbr", dir: "both" }], highlight: ["nbr"] }, takeaway: "**다른 집단**과 짝·재료·정보를 주고받았다", narration: "이동 집단은 다른 집단과 짝과 도구 재료, 정보를 주고받았다.", mentions: ["이동 집단", "다른 집단"] },
    { label: "가정", title: "식량 100으로 위험 나누기를 센다", subtitle: "설명용 가정", diagram: { nodes: [BAND, PLACE, SEEK, NEIGHBOR, N("food", "식량 100", "스무 명 (가정)", C[0], R[2], "store")], edges: [{ from: "band", to: "place" }, { from: "seek", to: "band" }, { from: "band", to: "nbr", dir: "both" }, { from: "seek", to: "food", dir: "none", dashed: true }], highlight: ["food"] }, takeaway: "**식량 100**은 실제 장부가 아닌 가정이다", narration: "스무 명의 식량 100은 특정 시대의 평균이 아닌 설명용 가정이다.", mentions: ["식량 100"] },
  ],
};

const ENV = N("env", "환경과 계절", "장소와 때", C[0], R[0]);
const GROUP = N("band", "이동 집단", "거처·돌봄 조정", C[1], R[0], "accent");
const NET = N("net", "이웃 사회망", "관계와 의무", C[1], R[1]);
const KNOW = N("know", "쌓이는 것", "관찰과 기억", C[0], R[1], "store");

export const LINKS_SPEC: ShortExplainerSpec = {
  id: "hi-hd-link",
  tag: "세 연결",
  question: "무엇이 함께 움직였나?",
  scenes: [
    { label: "환경", title: "계절이 갈 곳을 바꾼다", subtitle: "관찰과 기억이 쌓인다", diagram: { nodes: [ENV, GROUP, KNOW], edges: [{ from: "env", to: "band" }, { from: "env", to: "know" }], pulses: [{ from: "env", to: "band", kind: "payload" }], highlight: ["env"] }, takeaway: "**환경과 계절**을 읽고 자리를 옮긴다", narration: "환경과 계절이 물·식물·동물의 장소와 때를 바꾸면 이동 집단이 움직인다.", mentions: ["환경과 계절", "이동 집단"] },
    { label: "관계", title: "이웃과는 주고받는 의무가 생긴다", subtitle: "물건·정보·도움", diagram: { nodes: [ENV, GROUP, KNOW, NET], edges: [{ from: "env", to: "band" }, { from: "env", to: "know" }, { from: "band", to: "net", dir: "both" }], pulses: [{ from: "band", to: "net", kind: "request" }], highlight: ["net"] }, takeaway: "**이웃 사회망**은 도움과 의무를 함께 남긴다", narration: "이웃 사회망에서는 물건과 정보, 도움을 주고받는다.", mentions: ["이웃 사회망"] },
    { label: "제약", title: "갈 수 있는 거리에는 한계가 있다", subtitle: "자유롭기만 하지 않다", diagram: { nodes: [ENV, GROUP, KNOW, NET, N("limit", "돌봄과 경계", "거리·속도 제한", C[0], R[2], "warn")], edges: [{ from: "env", to: "band" }, { from: "env", to: "know" }, { from: "band", to: "net", dir: "both" }, { from: "limit", to: "net", dir: "none" }], highlight: ["limit"] }, takeaway: "**돌봄과 경계**가 이동의 속도를 정한다", narration: "어린이·노인·다친 사람의 돌봄과 경계가 갈 거리와 속도를 정한다. 기후 변화도 그렇다.", mentions: ["돌봄과 경계"] },
  ],
};

const near = (role: string, tone: Tone = "base"): ShortNode => N("near", "가까운 곳", role, C[0], R[0], tone);
const far = (role: string): ShortNode => N("far", "계절 장소", role, C[1], R[0]);
const trade = (role: string): ShortNode => N("trade", "이웃 교환", role, C[0], R[1]);
const sum = (role: string, tone: Tone = "store"): ShortNode => N("sum", "얻은 합계", role, C[1], R[1], tone);
const SUM_EDGES = [{ from: "near", to: "sum" }, { from: "far", to: "sum" }, { from: "trade", to: "sum" }] as const;

export const CASE_SPEC: ShortExplainerSpec = {
  id: "hi-hd-case",
  tag: "세 경로 (가정)",
  question: "85로 충분할까?",
  scenes: [
    { label: "평소", title: "세 경로가 100을 채운다", subtitle: "(가정) 스무 명의 몫", diagram: { nodes: [near("60"), far("25"), trade("15"), sum("100")], edges: SUM_EDGES, pulses: [{ from: "near", to: "sum", kind: "payload" }], highlight: ["sum"] }, takeaway: "**얻은 합계**는 평소에 100이다", narration: "(가정) 가까운 곳 60, 계절 장소 25, 이웃 교환 15를 더하면 얻은 합계는 100이다.", mentions: ["가까운 곳", "계절 장소", "이웃 교환", "얻은 합계"] },
    { label: "가뭄", title: "가까운 몫이 절반으로 준다", subtitle: "다른 몫은 그대로라면", diagram: { nodes: [near("60 → 30", "warn"), far("25"), trade("15"), sum("70", "warn")], edges: SUM_EDGES, highlight: ["near"] }, takeaway: "**가까운 곳**이 30으로 줄면 합계 70", narration: "가뭄으로 가까운 곳의 몫이 30이 되면 다른 몫이 그대로일 때 70이다.", mentions: ["가까운 곳", "70"] },
    { label: "대응", title: "먼 곳과 교환을 늘려도 모자란다", subtitle: "남은 15", diagram: { nodes: [near("30", "warn"), far("25 → 35"), trade("15 → 20"), sum("85"), N("gap", "부족 15", "저장·섭취·이동", C[1], R[2], "warn")], edges: [...SUM_EDGES, { from: "sum", to: "gap", dir: "none", dashed: true }], pulses: [{ from: "far", to: "sum", kind: "payload" }], highlight: ["gap"] }, takeaway: "합계 85, **부족 15**는 다른 방법의 몫이다", narration: "계절 장소에서 35를 얻고 이웃 교환을 20으로 늘려도 85다. 부족 15는 저장물·섭취량 조정·추가 이동의 조합으로 메운다.", mentions: ["계절 장소", "이웃 교환", "부족 15"] },
  ],
};

const COAST = N("coast", "해안", "정해진 때", C[0], R[0]);
const INLAND = N("inland", "내륙 유적", "조개가 나옴", C[1], R[0], "store");
const RIVER = N("river", "강가·고지", "돌아올 장소", C[0], R[1]);

export const ROUTE_SPEC: ShortExplainerSpec = {
  id: "hi-hd-route",
  tag: "장소 일정",
  question: "조개 하나로 다 알까?",
  scenes: [
    { label: "일정", title: "서로 다른 장소를 때맞춰 오간다", subtitle: "거처가 없다는 뜻이 아니다", diagram: { nodes: [COAST, RIVER], edges: [{ from: "coast", to: "river", dir: "both" }], pulses: [{ from: "coast", to: "river", kind: "request" }], highlight: ["river"] }, takeaway: "**해안**과 **강가·고지**를 잇는 일정이 있다", narration: "해안과 강가·고지처럼 다른 장소를 정해진 때에 오갔다.", mentions: ["해안", "강가·고지"] },
    { label: "흔적", title: "내륙에 바닷가 조개가 남는다", subtitle: "이동과 교환의 추정", diagram: { nodes: [COAST, RIVER, INLAND], edges: [{ from: "coast", to: "river", dir: "both" }, { from: "coast", to: "inland", dashed: true }], highlight: ["inland"] }, takeaway: "**내륙 유적**의 조개는 먼 연결의 단서다", narration: "내륙 유적에서 조개가 나오면 이동이나 교환을 추정할 수 있다.", mentions: ["내륙 유적"] },
    { label: "모름", title: "누가 어떻게 옮겼는지는 남지 않는다", subtitle: "물건 하나의 한계", diagram: { nodes: [COAST, RIVER, INLAND, N("who", "옮긴 방법", "알 수 없음", C[1], R[1], "warn")], edges: [{ from: "coast", to: "river", dir: "both" }, { from: "coast", to: "inland", dashed: true }, { from: "inland", to: "who", dir: "none" }], highlight: ["who"] }, takeaway: "**옮긴 방법**은 조개만으로 정하지 못한다", narration: "직접 걸었는지, 몇 손을 거쳤는지, 선물인지 거래인지가 옮긴 방법의 빈칸이다.", mentions: ["옮긴 방법"] },
  ],
};

const STORE = N("store", "저장 시설", "작거나 없음", C[0], R[0], "muted");
const MEMORY = N("memory", "장소의 기억", "흉년의 완충", C[1], R[0], "store");
const LEAN = N("lean", "흉년", "먹을 것 부족", C[0], R[1], "warn");
const HELP = N("help", "도움 청할 곳", "넓은 사회망", C[1], R[1], "accent");

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-hd-need",
  tag: "저장고",
  question: "무엇이 흉년을 막았나?",
  scenes: [
    { label: "기억", title: "창고 대신 아는 곳이 있다", subtitle: "저장 시설이 작을 때", diagram: { nodes: [STORE, MEMORY, LEAN], edges: [{ from: "store", to: "memory" }, { from: "lean", to: "store", dir: "none" }], highlight: ["memory"] }, takeaway: "**장소의 기억**이 완충 장치가 된다", narration: "저장 시설이 작으면 다른 곳을 아는 장소의 기억이 흉년을 버티게 한다.", mentions: ["저장 시설", "장소의 기억"] },
    { label: "관계", title: "도움을 청할 관계도 쌓는다", subtitle: "넓은 사회망", diagram: { nodes: [STORE, MEMORY, LEAN, HELP], edges: [{ from: "lean", to: "store", dir: "none" }, { from: "store", to: "memory" }, { from: "memory", to: "help", dir: "none" }], highlight: ["help"] }, takeaway: "**도움 청할 곳**도 흉년의 대비다", narration: "도움 청할 곳이 있으면 한곳의 실패를 버틸 여지가 생긴다.", mentions: ["도움 청할 곳"] },
    { label: "비용", title: "관계를 지키는 데 자원이 든다", subtitle: "공짜가 아니다", diagram: { nodes: [STORE, MEMORY, LEAN, HELP, N("cost", "드는 비용", "방문·선물·의례", C[1], R[2], "warn")], edges: [{ from: "lean", to: "store", dir: "none" }, { from: "store", to: "memory" }, { from: "memory", to: "help", dir: "none" }, { from: "cost", to: "help" }], pulses: [{ from: "cost", to: "help", kind: "payload" }], highlight: ["cost"] }, takeaway: "**드는 비용**은 시간과 자원이다", narration: "넓은 사회망에는 방문·선물·혼인·의례의 시간과 자원이 드는 비용으로 붙는다.", mentions: ["드는 비용"] },
  ],
};

const MOVE = N("move", "계절 이동", "반복해 오감", C[0], R[0], "accent");
const ACT = N("act", "행동", "생활 방식", C[1], R[0]);
const CYCLE = N("cycle", "맞추는 주기", "먹이·물·날씨", C[0], R[1]);
const RISK = N("risk", "위험 분담망", "교환과 의무", C[0], R[2], "accent");
const REL = N("rel", "관계", "실패를 나눔", C[1], R[2]);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-hd-name",
  tag: "세 이름",
  question: "세 이름은 뭘 가리키나?",
  scenes: [
    { label: "이동", title: "계절 이동은 행동이다", subtitle: "먹이와 물의 주기", diagram: { nodes: [MOVE, ACT, CYCLE], edges: [{ from: "move", to: "act" }, { from: "cycle", to: "move" }], highlight: ["move"] }, takeaway: "**계절 이동**은 목적지 없는 떠돎이 아니다", narration: "계절 이동은 먹이와 물의 주기에 맞춘 행동이다.", mentions: ["계절 이동", "행동"] },
    { label: "분담", title: "위험 분담망은 관계다", subtitle: "한곳의 실패를 나눈다", diagram: { nodes: [MOVE, ACT, CYCLE, RISK, REL], edges: [{ from: "cycle", to: "move" }, { from: "move", to: "act" }, { from: "risk", to: "rel" }], highlight: ["risk"] }, takeaway: "**위험 분담망**은 광역 충격에 약해진다", narration: "위험 분담망은 교환과 의무로 맺은 관계다. 모두가 같은 충격을 받으면 완충력이 준다.", mentions: ["위험 분담망", "관계"] },
    { label: "증거", title: "대리 지표는 증거다", subtitle: "흔적으로 행동을 추정", diagram: { nodes: [MOVE, ACT, CYCLE, RISK, REL, N("proxy", "대리 지표", "남은 흔적", C[0], R[3], "accent"), N("proof", "증거", "추정의 근거", C[1], R[3], "store")], edges: [{ from: "cycle", to: "move" }, { from: "move", to: "act" }, { from: "risk", to: "rel" }, { from: "proxy", to: "proof" }], pulses: [{ from: "proxy", to: "proof", kind: "payload" }], highlight: ["proxy"] }, takeaway: "**대리 지표**는 흔적이지 결론이 아니다", narration: "대리 지표는 물건·퇴적층·뼈의 성분처럼 추정의 증거가 되는 흔적이다.", mentions: ["대리 지표", "증거"] },
  ],
};

const MOVED = N("res", "자원 이동", "약 13만 년 전", C[0], R[0], "store");
const DIST = N("dist", "집단 사이", "300km 떨어짐", C[1], R[0]);
const TRACE = N("trace", "남은 것", "물질의 자취", C[0], R[1]);
const LATER = N("shell", "장거리 조개", "더 뒤의 시기", C[1], R[1]);

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-hd-src",
  tag: "먼 관계",
  question: "거리는 무엇을 말하나?",
  scenes: [
    { label: "자원", title: "멀리 떨어진 집단 사이를 오간다", subtitle: "Smithsonian 자료", diagram: { nodes: [MOVED, DIST, TRACE], edges: [{ from: "res", to: "dist" }, { from: "res", to: "trace" }], pulses: [{ from: "res", to: "dist", kind: "payload" }], highlight: ["dist"] }, takeaway: "**자원 이동**의 거리는 300km다", narration: "약 13만 년 전, 300km 떨어진 집단 사이의 자원 이동 흔적이 있다.", mentions: ["자원 이동", "300km"] },
    { label: "조개", title: "뒤에는 조개도 멀리 간다", subtitle: "먼 관계의 단서", diagram: { nodes: [MOVED, DIST, TRACE, LATER], edges: [{ from: "res", to: "dist" }, { from: "res", to: "trace" }, { from: "dist", to: "shell" }], highlight: ["shell"] }, takeaway: "**장거리 조개** 이동도 함께 다룬다", narration: "더 뒤의 장거리 조개 이동은 먼 관계가 오래되었다는 단서다.", mentions: ["장거리 조개"] },
    { label: "뜻", title: "관계의 뜻까지는 정해지지 않는다", subtitle: "다른 유적과 비교", diagram: { nodes: [MOVED, DIST, TRACE, LATER, N("mean", "시장·의무", "아직 모름", C[1], R[2], "warn")], edges: [{ from: "res", to: "dist" }, { from: "res", to: "trace" }, { from: "dist", to: "shell" }, { from: "shell", to: "mean", dashed: true }], highlight: ["mean"] }, takeaway: "**시장·의무**는 다른 유적과 견줘야 한다", narration: "누가 옮겼고 어떤 의무가 따랐는지, 시장·의무의 모습은 거리만으로 알 수 없다.", mentions: ["시장·의무"] },
  ],
};

const MYTH = N("myth", "통념", "큰 사냥만으로", C[0], R[0], "warn");
const MILL = N("mill", "맷돌 흔적", "야생 풀씨 가공", C[1], R[0], "store");
const SKILL = N("skill", "식물 지식", "가공 기술", C[1], R[1]);
const WHEN = N("when", "연대", "1만8천 년+ 전", C[0], R[1]);

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-hd-comp",
  tag: "윌란드라",
  question: "사냥만 하며 살았을까?",
  scenes: [
    { label: "통념", title: "맷돌 흔적이 통념을 흔든다", subtitle: "UNESCO의 설명", diagram: { nodes: [MYTH, MILL, SKILL], edges: [{ from: "mill", to: "myth" }, { from: "mill", to: "skill" }], highlight: ["mill"] }, takeaway: "**맷돌 흔적**은 식물 가공을 보여 준다", narration: "윌란드라의 맷돌 흔적은 큰 사냥만이라는 통념을 깬다.", mentions: ["맷돌 흔적", "통념"] },
    { label: "연대", title: "그 체계는 아주 오래됐다", subtitle: "1만8천 년보다 앞선다", diagram: { nodes: [MYTH, MILL, SKILL, WHEN], edges: [{ from: "mill", to: "myth" }, { from: "mill", to: "skill" }, { from: "mill", to: "when", dir: "none" }], highlight: ["when"] }, takeaway: "**연대**는 1만8천 년 전보다 앞선다", narration: "야생 풀씨 가공 체계의 연대는 1만8천 년 전보다 앞선다.", mentions: ["연대", "야생 풀씨 가공"] },
    { label: "범위", title: "한 곳을 모든 사회로 넓히지 않는다", subtitle: "환경마다 다르다", diagram: { nodes: [MYTH, MILL, SKILL, WHEN, N("other", "다른 환경", "해안·초원·숲", C[1], R[2], "muted")], edges: [{ from: "mill", to: "myth" }, { from: "mill", to: "skill" }, { from: "mill", to: "when", dir: "none" }, { from: "skill", to: "other", dashed: true }], highlight: ["other"] }, takeaway: "**다른 환경**에 그대로 옮기지 않는다", narration: "해안·초원·열대림·한랭지 같은 다른 환경은 먹이와 이동 주기가 달랐다.", mentions: ["다른 환경"] },
  ],
};

const REC = N("claim", "큰 결론", "자료를 넘는다", C[0], R[0], "warn");
const EQUAL = N("equal", "늘 평등·평화", "확정 못 함", C[1], R[0]);
const EVID = N("evid", "지역 증거", "따로 확인", C[1], R[1], "store");
const EDGE = N("edge", "늘 생존 직전", "확정 못 함", C[0], R[1]);

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-hd-lim",
  tag: "한계",
  question: "어디까지 말할 수 있나?",
  scenes: [
    { label: "평등", title: "언제나 평화로웠다고 할 수 없다", subtitle: "반대 결론도 같다", diagram: { nodes: [REC, EQUAL, EVID], edges: [{ from: "equal", to: "claim" }, { from: "evid", to: "equal" }], highlight: ["equal"] }, takeaway: "**늘 평등·평화**는 자료보다 큰 말이다", narration: "늘 평등·평화였다는 결론은 자료보다 큰 결론이다.", mentions: ["늘 평등·평화", "큰 결론"] },
    { label: "결핍", title: "늘 굶주렸다고도 할 수 없다", subtitle: "지역 증거로 확인", diagram: { nodes: [REC, EQUAL, EVID, EDGE], edges: [{ from: "evid", to: "equal" }, { from: "equal", to: "claim" }, { from: "edge", to: "claim" }], highlight: ["edge"] }, takeaway: "**늘 생존 직전**도 확정할 수 없다", narration: "늘 생존 직전이었다는 말도 지역별 증거로 따로 확인해야 한다.", mentions: ["늘 생존 직전"] },
    { label: "보존", title: "남는 재료가 따로 있다", subtitle: "보존 조건의 영향", diagram: { nodes: [REC, EQUAL, EVID, EDGE, N("keep", "보존 조건", "돌·뼈가 유리", C[0], R[2], "store")], edges: [{ from: "evid", to: "equal" }, { from: "equal", to: "claim" }, { from: "edge", to: "claim" }, { from: "keep", to: "edge", dir: "none", dashed: true }], highlight: ["keep"] }, takeaway: "**보존 조건**이 눈에 보이는 것을 고른다", narration: "보존 조건 때문에 나무·섬유·말과 몸짓은 사라지기 쉽다.", mentions: ["보존 조건"] },
  ],
};
