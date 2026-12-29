import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·mechanism 절은 WaterSplitViz와 GateFeedbackViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, more: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...more });
const D = (nodes: ShortNode[], edges: ShortEdge[], more: Partial<ShortDiagram> = {}): ShortDiagram => ({ nodes, edges, ...more });

const water = N("water", "물 100단위", "저수지에서 논", C[0], R[0], "accent");
const all = N("all", "끝까지 열기", "흙이 무너짐", C[0], R[1], "warn");
const slow = N("slow", "조금씩 열기", "흐름을 확인", C[1], R[0]);
const reach = N("reach", "여러 논", "85 닿음(가정)", C[1], R[1], "store");

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-dw-over",
  tag: "수문",
  question: "세게 열면 좋을까?",
  scenes: [
    { label: "저수지", title: "물 100단위를 아래 논으로", subtitle: "(가정) 수문 하나", diagram: D([water, all], [E("water", "all")], { highlight: ["all"] }), takeaway: "**끝까지 열기**는 흙을 무너뜨린다", narration: "물 100단위를 보낼 때 수문을 끝까지 열면 흙이 무너지고 앞 논에 물이 몰려, 작물에 닿는 물은 60뿐이다.", mentions: ["물 100단위", "끝까지 열기"] },
    { label: "나눠 열기", title: "조금씩 열어 흐름을 본다", subtitle: "보면서 고친다", diagram: D([water, all, slow, reach], [E("water", "all"), E("water", "slow"), E("slow", "reach")], { highlight: ["slow", "reach"] }), takeaway: "**조금씩 열기**로 85가 여러 논에 닿는다(가정)", narration: "조금씩 열어 흐름을 확인하면 85가 여러 논에 닿는다고 가정한다.", mentions: ["조금씩 열기", "여러 논"] },
    { label: "무위", title: "하지 말라는 명령이 아니다", subtitle: "이름·욕망·붙잡음", diagram: D([water, all, slow, reach, N("wuwei", "무위(無為)", "무행동이 아님", C[0], R[2], "accent")], [E("water", "all"), E("water", "slow"), E("slow", "reach")], { highlight: ["wuwei"] }), takeaway: "**무위(無為)**를 아무것도 안 하기로 줄이지 않는다", narration: "무위(無為)는 이런 차이를 생각하게 하지만 아무것도 하지 말라는 명령은 아니다.", mentions: ["무위(無為)"] },
  ],
};

const name = N("name", "이름", "비교를 가능하게", C[0], R[0], "accent");
const want = N("want", "욕망·경쟁", "반대편도 생김", C[0], R[1]);
const act = N("act", "통치자 개입", "원하는 상태", C[0], R[2]);
const lose = N("lose", "놓치는 것", "변화와 되먹임", C[1], R[2], "warn");

export const LINKS_SPEC: ShortExplainerSpec = {
  id: "ph-dw-box",
  tag: "세 연결",
  question: "이름은 무엇을 만드나?",
  scenes: [
    { label: "이름", title: "나누면 욕망도 함께 생긴다", subtitle: "아름다움·성공·소유", diagram: D([name, want], [E("name", "want")], { pulses: [{ from: "name", to: "want", kind: "request" }], highlight: ["want"] }), takeaway: "**이름**은 반대편과 경쟁 욕망도 만든다", narration: "이름은 비교를 가능하게 하지만 욕망·경쟁도 함께 만든다.", mentions: ["이름", "욕망·경쟁"] },
    { label: "밀기", title: "세밀하게 정하고 밀어붙인다", subtitle: "현지의 반응을 놓친다", diagram: D([name, want, act, lose], [E("name", "want"), E("want", "act"), E("act", "lose", { dashed: true })], { highlight: ["act", "lose"] }), takeaway: "**통치자 개입**이 셀수록 되먹임을 놓칠 수 있다", narration: "통치자 개입이 원하는 상태를 밀어붙일수록 놓치는 것이 생길 수 있다.", mentions: ["통치자 개입", "놓치는 것"] },
    { label: "여지", title: "스스로 변할 여지를 남긴다", subtitle: "자연스러움은 야생만이 아니다", diagram: D([name, want, act, lose, N("room", "스스로 변함", "조건에 맞게", C[1], R[1], "store")], [E("name", "want"), E("want", "act"), E("act", "lose", { dashed: true }), E("lose", "room", { dir: "none" })], { highlight: ["room"] }), takeaway: "무위는 **스스로 변함**의 여지를 말한다고 읽힌다", narration: "무위는 과한 강요를 경계하는 말로 읽을 수 있고, ‘스스로 변한다’는 말은 조건에 맞게 변할 여지를 뜻한다.", mentions: ["스스로 변함"] },
  ],
};

const big = N("big", "한 번에 열기", "짧게 큰 동작", C[0], R[0]);
const many = N("many", "나눠 열기", "작게 여러 번", C[0], R[1], "accent");
const count = N("count", "동작 횟수", "둘째가 더 많음", C[1], R[1]);
const fit = N("fit", "맞춰 조정", "물·흙·흡수", C[1], R[0], "store");

export const ACTION_SPEC: ShortExplainerSpec = {
  id: "ph-dw-act",
  tag: "동작량",
  question: "많이 움직이면 강제일까?",
  scenes: [
    { label: "두 방식", title: "크게 한 번, 작게 여러 번", subtitle: "같은 수문", diagram: D([big, many], [E("big", "many", { dir: "none", dashed: true })], { highlight: ["many"] }), takeaway: "**나눠 열기**도 분명히 동작이다", narration: "한 번에 열기는 큰 동작, 나눠 열기는 작은 동작 여러 번이다.", mentions: ["한 번에 열기", "나눠 열기"] },
    { label: "횟수", title: "횟수만 세면 거꾸로다", subtitle: "둘째가 더 많이 움직였다", diagram: D([big, many, count], [E("big", "many", { dir: "none", dashed: true }), E("many", "count")], { highlight: ["count"] }), takeaway: "**동작 횟수**로는 무위를 설명하지 못한다", narration: "동작 횟수만 세면 둘째가 더 많이 행동했다.", mentions: ["동작 횟수"] },
    { label: "맞춤", title: "무엇에 맞추는지를 본다", subtitle: "명령이냐 조정이냐", diagram: D([big, many, count, fit], [E("big", "many", { dir: "none", dashed: true }), E("many", "count"), E("count", "fit")], { pulses: [{ from: "count", to: "fit", kind: "request" }], highlight: ["fit"] }), takeaway: "**맞춰 조정**할수록 대상의 변화가 다음 행동을 이끈다", narration: "물의 속도와 흙 상태, 아래 논의 흡수에 맞춰 조정하는지가 갈림길이다.", mentions: ["맞춰 조정"] },
  ],
};

const mark = N("mark", "성공이란 상태", "이름으로 고정", C[0], R[0], "accent");
const index = N("index", "지표", "모두가 쫓음", C[0], R[1]);
const ugly = N("ugly", "아름다움", "추함도 생김", C[0], R[2]);
const seat = N("seat", "높은 지위", "차지하려 다툼", C[1], R[2]);

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-dw-need",
  tag: "이름의 문제",
  question: "이름이 경쟁을 부를까?",
  scenes: [
    { label: "지표", title: "성공이라 부르면 쫓게 된다", subtitle: "계획에는 이름이 필요", diagram: D([mark, index], [E("mark", "index")], { highlight: ["index"] }), takeaway: "**지표**가 생기면 모두 그쪽으로 몰린다", narration: "이름이 없으면 계획이 어렵지만 성공이란 상태를 고정하면 지표를 쫓는다.", mentions: ["성공이란 상태", "지표"] },
    { label: "반대편", title: "높이면 반대편과 다툼이 생긴다", subtitle: "아름다움과 지위", diagram: D([mark, index, ugly, seat], [E("mark", "index"), E("index", "ugly"), E("ugly", "seat")], { highlight: ["ugly", "seat"] }), takeaway: "**아름다움**은 추함을, **높은 지위**는 다툼을 부른다", narration: "아름다움을 세우면 추함이 생기고, 높은 지위를 귀하게 만들면 차지하려는 다툼이 커진다.", mentions: ["아름다움", "높은 지위"] },
    { label: "수문", title: "목표 이름과 도달량은 다르다", subtitle: "붙들리지 않는 태도", diagram: D([mark, index, ugly, seat, N("open", "최대 개방", "도달 60", C[1], R[1], "warn")], [E("mark", "index"), E("index", "ugly"), E("ugly", "seat"), E("seat", "open", { dir: "none", dashed: true })], { highlight: ["open"] }), takeaway: "**최대 개방**을 실제 도달량과 혼동하지 않는다", narration: "이름을 버리라는 처방보다 구분에 붙들리지 않는 태도를 시험한다. 최대 개방이 곧 도달량은 아니다.", mentions: ["최대 개방"] },
  ],
};

const dao = N("dao", "도(道)", "생겨 변하는 길", C[0], R[0], "accent");
const diff = N("diff", "이름의 구분", "차이·욕망·대립", C[0], R[1]);
const wu = N("wu", "무위(無為)", "억지 조작 줄임", C[0], R[2], "store");

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-dw-name",
  tag: "세 이름",
  question: "세 말은 어떻게 이어지나?",
  scenes: [
    { label: "도", title: "고정된 이름에 다 안 담긴다", subtitle: "만물이 생기고 변하는 길", diagram: D([dao, diff], [E("dao", "diff")], { highlight: ["diff"] }), takeaway: "**도(道)**는 대상 이름 하나로 다 담기 어렵다", narration: "도(道)는 만물이 생기고 변하는 길을 가리키고, 이름의 구분은 차이를 만든다.", mentions: ["도(道)", "이름의 구분"] },
    { label: "무위", title: "흐름을 억지로 조작하지 않는다", subtitle: "이름을 쓰되 한계를 안다", diagram: D([dao, diff, wu], [E("dao", "diff"), E("diff", "wu")], { highlight: ["wu"] }), takeaway: "**무위(無為)**는 억지 조작을 줄이는 태도다", narration: "무위(無為)는 사물의 흐름을 자기 목적에 맞춰 억지로 조작하는 행위를 줄인다.", mentions: ["무위(無為)"] },
    { label: "맞바꿈", title: "일대일 번역은 관계를 끊는다", subtitle: "실체·거짓·무행동 아님", diagram: D([dao, diff, wu, N("one", "일대일 번역", "관계가 끊긴다", C[1], R[2], "warn")], [E("dao", "diff"), E("diff", "wu"), E("wu", "one", { dashed: true })], { highlight: ["one"] }), takeaway: "이름을 쓰되 한계를 알고, 행동하되 소유하지 않는다", narration: "도를 실체 하나, 이름을 늘 거짓, 무위를 무행동으로 두는 일대일 번역은 관계를 끊는다.", mentions: ["일대일 번역"] },
  ],
};

const one = N("ch1", "1장", "늘 그대로 아님", C[0], R[0]);
const two = N("ch2", "2장", "대립이 서로 낳음", C[0], R[1]);
const last = N("ch37", "37장", "無為而無不為", C[0], R[2], "accent");
const move = N("self", "萬物將自化", "스스로 변함", C[1], R[2], "store");

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-dw-src",
  tag: "원문",
  question: "원문은 무엇을 말하나?",
  scenes: [
    { label: "1·2장", title: "이름과 대립에서 시작한다", subtitle: "『도덕경』", diagram: D([one, two], [E("ch1", "ch2")], { highlight: ["ch2"] }), takeaway: "**1장**과 **2장**은 이름과 대립을 말한다", narration: "1장은 말할 수 있는 도는 늘 그대로의 도가 아니라 하고, 2장은 대립이 서로를 낳는다고 놓는다.", mentions: ["1장", "2장"] },
    { label: "37장", title: "무위이면서 못 이루는 게 없다", subtitle: "만물이 스스로 변한다", diagram: D([one, two, last, move], [E("ch1", "ch2"), E("ch2", "ch37"), E("ch37", "self")], { highlight: ["ch37", "self"] }), takeaway: "**萬物將自化**: 지키면 스스로 변할 것", narration: "37장은 無為而無不為라 적고, 제후와 왕이 지키면 萬物將自化라고 잇는다.", mentions: ["37장", "無為而無不為", "萬物將自化"] },
    { label: "읽기 한계", title: "한 저자의 체계로 단정하지 않는다", subtitle: "편집 시기와 판본", diagram: D([one, two, last, move, N("ver", "판본·층위", "장마다 따진다", C[1], R[1], "warn")], [E("ch1", "ch2"), E("ch2", "ch37"), E("ch37", "self"), E("self", "ver", { dir: "none", dashed: true })], { highlight: ["ver"] }), takeaway: "**판본·층위**를 따져 읽어야 한다", narration: "세 장을 함께 읽되 판본·층위를 고려한다. 완성된 체계처럼 단정하지 않는다.", mentions: ["판본·층위"] },
  ],
};

const t1 = N("t1", "비행동", "옮겨 온 말", C[0], R[0]);
const t2 = N("t2", "비강제 행동", "옮겨 온 말", C[1], R[0]);
const t3 = N("t3", "애쓰지 않음", "옮겨 온 말", C[0], R[1]);
const t4 = N("t4", "목적 안 앞섬", "옮겨 온 말", C[1], R[1]);

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "ph-dw-cmp",
  tag: "번역",
  question: "무위는 한 뜻일까?",
  scenes: [
    { label: "갈림", title: "여러 말로 옮겨 왔다", subtitle: "하나로 합의하지 않았다", diagram: D([t1, t2, t3, t4], [E("t1", "t2", { dir: "none" }), E("t3", "t4", { dir: "none" })], { highlight: ["t1", "t2"] }), takeaway: "**비행동**과 **비강제 행동**은 같지 않다", narration: "비행동, 비강제 행동, 애쓰지 않음, 목적 안 앞섬 등으로 옮겨 왔다.", mentions: ["비행동", "비강제 행동", "애쓰지 않음", "목적 안 앞섬"] },
    { label: "중심", title: "의도를 보나, 판단을 보나", subtitle: "해석마다 가운데가 다르다", diagram: D([t1, t2, t3, t4, N("mind", "행위자 의도", "어떤 해석", C[0], R[2], "store"), N("judge", "가치 부여", "다른 해석", C[1], R[2], "store")], [E("t1", "t2", { dir: "none" }), E("t3", "t4", { dir: "none" })], { highlight: ["mind", "judge"] }), takeaway: "**행위자 의도**와 **가치 부여** 중 무엇이 중심인가", narration: "어떤 해석은 행위자 의도를, 다른 해석은 이름과 가치 부여를 가운데 둔다.", mentions: ["행위자 의도", "가치 부여"] },
    { label: "85", title: "결과 85가 증명은 아니다", subtitle: "의도·조건·넘긴 비용", diagram: D([t1, t2, t3, t4, N("mind", "행위자 의도", "함께 본다", C[0], R[2], "store"), N("cost", "넘긴 비용", "85만으론 모름", C[1], R[2], "warn")], [E("t1", "t2", { dir: "none" }), E("t3", "t4", { dir: "none" })], { highlight: ["cost"] }), takeaway: "개념은 85가 아니라 **개입의 성격**을 묻는다", narration: "85라는 숫자만으로는 모른다. 행위자 의도, 물길 조건, 남에게 넘긴 비용으로 개입의 성격을 본다.", mentions: ["행위자 의도", "넘긴 비용"], textOnly: ["개입의 성격"] },
  ],
};

const laozi = N("lz", "노자·장자", "저자·시대 다름", C[0], R[0]);
const huang = N("hl", "황로·도교", "실천이 다름", C[1], R[0]);
const label = N("tag", "도가라는 이름", "후대의 분류", C[1], R[1], "muted");
const mkt = N("mkt", "시장·무개입", "곧 같지 않음", C[0], R[1], "warn");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-dw-lim",
  tag: "범위",
  question: "어디까지 말할 수 있나?",
  scenes: [
    { label: "전통", title: "도가는 하나가 아니다", subtitle: "이름은 후대에 붙었다", diagram: D([laozi, huang, label], [E("lz", "tag", { dir: "none" }), E("hl", "tag", { dir: "none" })], { highlight: ["tag"] }), takeaway: "수문 한 사례가 **노자·장자**를 대표하지 못한다", narration: "노자·장자와 황로·도교는 서로 다르고 도가라는 이름은 후대의 분류다.", mentions: ["노자·장자", "황로·도교", "도가라는 이름"] },
    { label: "적용", title: "시장에 맡기기와 같지 않다", subtitle: "규제 없애기도 아니다", diagram: D([laozi, huang, label, mkt], [E("lz", "tag", { dir: "none" }), E("hl", "tag", { dir: "none" })], { highlight: ["mkt"] }), takeaway: "**시장·무개입**을 무위라고 곧바로 부르지 않는다", narration: "시장·무개입이나 규제 철폐를 무위와 바로 같다고 할 수 없다.", mentions: ["시장·무개입"] },
    { label: "묻기", title: "굳은 흐름은 누구 편인가", subtitle: "억지냐, 여는 것이냐", diagram: D([laozi, huang, label, mkt, N("who", "누구에게 유리", "먼저 확인", C[0], R[2], "accent")], [E("lz", "tag", { dir: "none" }), E("hl", "tag", { dir: "none" }), E("mkt", "who")], { highlight: ["who"] }), takeaway: "**누구에게 유리**한지 보고 억지 여부를 따진다", narration: "지금의 권력과 굳은 흐름이 누구에게 유리한지 확인한 뒤 개입이 억지인지 막힌 흐름을 여는지 따진다.", mentions: ["누구에게 유리"] },
  ],
};
