import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. mechanism은 ResidualChainViz, source는 ReformTimelineViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const CROP = N("crop", "수확 100", "마을 한 곳", C[0], R[0], "accent");
const DUE = N("due", "납부·배분", "60자루", C[1], R[0]);
const LEFT = N("left", "남는 몫", "40자루", C[1], R[1]);
const MORE = N("more", "더 거둔 10", "누구 차지?", C[0], R[1], "warn");
const PICK = N("pick", "농가의 선택", "노동·투자", C[0], R[2], "store");

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-cn-over",
  tag: "마을 장부",
  question: "남는 몫은 누구 것일까?",
  scenes: [
    { label: "잔여", title: "60자루가 나가면 40자루가 남는다", subtitle: "(가정) 마을 한 곳", diagram: { nodes: [CROP, DUE, LEFT], edges: [{ from: "crop", to: "due" }, { from: "due", to: "left" }], pulses: [{ from: "due", to: "left", kind: "payload" }], highlight: ["left"] }, takeaway: "**남는 몫**의 처분권을 따져야 한다", narration: "(가정) 수확 100 가운데 60자루를 납부·배분에 쓰면 남는 몫은 40자루다.", mentions: ["수확 100", "납부·배분", "남는 몫"] },
    { label: "추가", title: "더 거둔 10자루는 누구 것일까", subtitle: "두 번째 물음", diagram: { nodes: [CROP, DUE, LEFT, MORE], edges: [{ from: "crop", to: "due" }, { from: "due", to: "left" }, { from: "more", to: "left", dashed: true }], pulses: [{ from: "more", to: "left", kind: "request" }], highlight: ["more"] }, takeaway: "**더 거둔 10**의 주인이 정해져야 한다", narration: "생산이 늘면 더 거둔 10이 누구 몫인지 따져야 한다.", mentions: ["더 거둔 10"] },
    { label: "선택", title: "몫의 주인이 일과 투자를 바꾼다", subtitle: "유인", diagram: { nodes: [CROP, DUE, LEFT, MORE, PICK], edges: [{ from: "crop", to: "due" }, { from: "due", to: "left" }, { from: "more", to: "left", dashed: true }, { from: "more", to: "pick" }], pulses: [{ from: "more", to: "pick", kind: "payload" }], highlight: ["pick"] }, takeaway: "**농가의 선택**은 남는 몫에 달렸다", narration: "누가 갖느냐에 따라 농가의 선택, 곧 노동과 투자가 달라진다.", mentions: ["농가의 선택"] },
  ],
};

const USE = N("use", "사용권", "정해진 기간", C[0], R[0], "accent");
const SALE = N("sale", "파는 권리", "사용권과 다름", C[1], R[0], "muted");
const LAND0 = N("land", "토지", "두 가지 권리", C[0], R[1]);
const PAY = N("pay", "내는 몫", "국가·집단", C[1], R[1]);
const KEEP = N("keep", "남길 몫", "가족", C[0], R[2]);
const PRICE = N("price", "시장 가격", "따로 기록", C[1], R[2], "store");

export const RIGHTS_SPEC: ShortExplainerSpec = {
  id: "hi-cn-rights",
  tag: "권리와 가격",
  question: "생산량에 무엇이 섞였나?",
  scenes: [
    { label: "권리", title: "부칠 권리와 팔 권리는 다르다", subtitle: "토지의 두 권리", diagram: { nodes: [USE, SALE, LAND0], edges: [{ from: "land", to: "use" }, { from: "use", to: "sale", dir: "none", dashed: true }], highlight: ["use", "sale"] }, takeaway: "**사용권**이 있어도 **파는 권리**는 다른 문제다", narration: "토지를 일정 기간 경작하는 사용권과 파는 권리는 다르다.", mentions: ["토지", "사용권", "파는 권리"] },
    { label: "몫", title: "내는 몫과 남길 몫을 가른다", subtitle: "누구에게 가는가", diagram: { nodes: [USE, SALE, LAND0, PAY, KEEP], edges: [{ from: "land", to: "use" }, { from: "use", to: "sale", dir: "none", dashed: true }, { from: "land", to: "pay" }, { from: "land", to: "keep" }], pulses: [{ from: "land", to: "keep", kind: "payload" }], highlight: ["pay", "keep"] }, takeaway: "**내는 몫**과 **남길 몫**은 칸이 다르다", narration: "생산물은 국가·집단에 내는 몫과 가족의 남길 몫으로 나눠 적는다.", mentions: ["내는 몫", "남길 몫"] },
    { label: "가격", title: "시장에서 정해지는 값은 또 다른 칸", subtitle: "따로 적는 기록", diagram: { nodes: [USE, SALE, LAND0, PAY, KEEP, PRICE], edges: [{ from: "land", to: "use" }, { from: "use", to: "sale", dir: "none", dashed: true }, { from: "land", to: "pay" }, { from: "land", to: "keep" }, { from: "keep", to: "price", dir: "none" }], highlight: ["price"] }, takeaway: "**시장 가격**도 따로 적어야 한다", narration: "시장 가격은 생산량이나 몫과 섞지 않는다.", mentions: ["시장 가격"] },
  ],
};

const BASE = N("base", "기본 수확", "100자루", C[0], R[0], "accent");
const FIXED = N("fixed", "정해진 납부", "60자루", C[1], R[0]);
const OLD = N("old", "기존 잔여", "40자루", C[1], R[1]);
const ADD = N("add", "추가 생산", "+10자루", C[0], R[1], "store");
const NEW = N("new", "새 잔여", "50자루", C[1], R[2], "accent");

export const CASE_SPEC: ShortExplainerSpec = {
  id: "hi-cn-case",
  tag: "장부 (가정)",
  question: "10을 남기면 몇 자루?",
  scenes: [
    { label: "기본", title: "100에서 60을 내면 40이 남는다", subtitle: "설명용 사례", diagram: { nodes: [BASE, FIXED, OLD], edges: [{ from: "base", to: "fixed" }, { from: "fixed", to: "old" }], pulses: [{ from: "fixed", to: "old", kind: "payload" }], highlight: ["old"] }, takeaway: "**기존 잔여**는 40자루다", narration: "(가정) 기본 수확 100자루에서 정해진 납부 60자루를 빼면 기존 잔여는 40자루다.", mentions: ["기본 수확", "정해진 납부", "기존 잔여"] },
    { label: "추가", title: "가족이 10자루를 더 거둔다", subtitle: "더 애쓴 몫", diagram: { nodes: [BASE, FIXED, OLD, ADD], edges: [{ from: "base", to: "fixed" }, { from: "fixed", to: "old" }, { from: "base", to: "add" }], pulses: [{ from: "base", to: "add", kind: "request" }], highlight: ["add"] }, takeaway: "**추가 생산** 10자루가 생긴다", narration: "가족이 더 노력해 추가 생산 10자루를 만든다고 하자.", mentions: ["추가 생산"] },
    { label: "귀속", title: "가족이 남기면 처분할 몫이 50", subtitle: "다른 조건은 고정", diagram: { nodes: [BASE, FIXED, OLD, ADD, NEW], edges: [{ from: "base", to: "fixed" }, { from: "fixed", to: "old" }, { from: "base", to: "add" }, { from: "old", to: "new" }, { from: "add", to: "new" }], pulses: [{ from: "add", to: "new", kind: "payload" }], highlight: ["new"] }, takeaway: "**새 잔여**는 50자루로 늘어난다", narration: "납부량·가격·투입비·위험이 그대로이고 추가분을 가족이 가지면 새 잔여는 50자루다.", mentions: ["새 잔여"] },
  ],
};

const WAR = N("war", "19세기", "전쟁·개항", C[0], R[0], "accent");
const COLL = N("coll", "20세기 중엽", "개혁·집단화", C[1], R[0]);
const LOSS = N("loss", "큰 손실", "인명·생산", C[1], R[1], "warn");
const REF = N("ref", "1978년 뒤", "단계적 실험", C[0], R[1], "store");
const STAY = N("stay", "남은 통제", "토지·금융", C[0], R[2]);

export const TIMELINE_SPEC: ShortExplainerSpec = {
  id: "hi-cn-time",
  tag: "긴 순서",
  question: "무엇이 차례로 겹쳤나?",
  scenes: [
    { label: "위기", title: "상업 위에 전쟁과 개항이 겹친다", subtitle: "19세기", diagram: { nodes: [WAR], marks: [{ x: 144, y: 100, text: "국내 상업·수공업 위에", anchor: "middle", tone: "muted" }], highlight: ["war"] }, takeaway: "**19세기**의 위기는 상업이 있는 곳에 왔다", narration: "19세기에는 국내 상업·수공업 위에 전쟁·불평등 조약·배상·항구 개방이 겹쳤다.", mentions: ["19세기", "국내 상업·수공업"] },
    { label: "집단화", title: "토지와 생산 조직을 다시 짠다", subtitle: "큰 손실도 남았다", diagram: { nodes: [WAR, COLL, LOSS], edges: [{ from: "war", to: "coll" }, { from: "coll", to: "loss" }], pulses: [{ from: "war", to: "coll", kind: "request" }], highlight: ["coll", "loss"] }, takeaway: "**20세기 중엽**의 변화에는 **큰 손실**이 따랐다", narration: "20세기 중엽에 토지 개혁과 집단화가 있었고, 대약진과 문화대혁명은 큰 손실을 남겼다.", mentions: ["20세기 중엽", "큰 손실"] },
    { label: "실험", title: "1978년 뒤 실험이 넓어지고 통제도 남는다", subtitle: "가구·가격·기업·특구", diagram: { nodes: [WAR, COLL, LOSS, REF, STAY], edges: [{ from: "war", to: "coll" }, { from: "coll", to: "loss" }, { from: "loss", to: "ref" }, { from: "stay", to: "ref", dir: "none" }], highlight: ["ref", "stay"] }, takeaway: "**1978년 뒤**에도 **남은 통제**가 있었다", narration: "1978년 뒤 실험이 단계적으로 넓어졌지만 국유 부문과 토지·금융의 남은 통제는 계속됐다.", mentions: ["1978년 뒤", "남은 통제"] },
  ],
};

const PLAN = N("plan", "기존 의무", "그대로 둔다", C[0], R[0], "accent");
const OUT = N("out", "그 밖의 거래", "새로 허용", C[1], R[0], "store");
const WHOLE = N("whole", "전국 계획", "단번에 안 버림", C[0], R[1], "muted");
const TRY = N("try", "지방 시험", "실패 비용 제한", C[1], R[1]);
const WIDE = N("wide", "성공 사례", "넓혀 간다", C[0], R[2]);
const GAP = N("gap", "갈린 기회", "호구·지역 차", C[1], R[2], "warn");

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-cn-need",
  tag: "점진 개혁",
  question: "한 번에 다 바꿨을까?",
  scenes: [
    { label: "옆에", title: "있던 의무 옆에 새 거래를 붙인다", subtitle: "한 번에 버리지 않았다", diagram: { nodes: [PLAN, OUT, WHOLE], edges: [{ from: "plan", to: "out" }, { from: "whole", to: "plan" }], pulses: [{ from: "plan", to: "out", kind: "request" }], highlight: ["out"] }, takeaway: "**기존 의무**를 두고 **그 밖의 거래**를 열었다", narration: "초기 개혁은 전국 계획을 단번에 버리지 않고, 기존 의무를 둔 채 그 밖의 거래와 생산을 허용하는 방식이 많았다.", mentions: ["전국 계획", "기존 의무", "그 밖의 거래"] },
    { label: "시험", title: "좁게 시험하고 잘되면 넓힌다", subtitle: "지방별 실험", diagram: { nodes: [PLAN, OUT, WHOLE, TRY, WIDE], edges: [{ from: "plan", to: "out" }, { from: "whole", to: "plan" }, { from: "out", to: "try" }, { from: "try", to: "wide" }], pulses: [{ from: "try", to: "wide", kind: "payload" }], highlight: ["try", "wide"] }, takeaway: "**지방 시험**이 **성공 사례**를 넓히는 통로였다", narration: "지방 시험은 실패 비용을 제한했고 성공 사례를 넓힐 수 있게 했다.", mentions: ["지방 시험", "성공 사례"] },
    { label: "차이", title: "이익과 비용은 고르게 나뉘지 않았다", subtitle: "점진적이어도", diagram: { nodes: [PLAN, OUT, WHOLE, TRY, WIDE, GAP], edges: [{ from: "plan", to: "out" }, { from: "whole", to: "plan" }, { from: "out", to: "try" }, { from: "try", to: "wide" }, { from: "wide", to: "gap", dir: "none" }], highlight: ["gap"] }, takeaway: "**갈린 기회**는 점진 개혁의 그늘이다", narration: "호구·토지 수용·지역 재정·국유은행 신용, 연해와 내륙의 접근 차이가 갈린 기회를 만들었다.", mentions: ["갈린 기회"] },
  ],
};

const HOUSE = N("house", "가구 책임제", "의무 뒤 처분", C[0], R[0], "accent");
const COLLECT = N("collect", "집단 소유", "틀은 유지", C[1], R[0], "muted");
const DUTY = N("duty", "정해진 의무", "먼저 채운다", C[1], R[1]);
const DUAL = N("dual", "이중 경로", "계획+시장", C[0], R[1]);
const ZONE = N("zone", "경제특구", "지역 한정 시험", C[0], R[2], "store");
const AROUND = N("around", "주변 연결", "항구·이주·홍콩", C[1], R[2]);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-cn-names",
  tag: "세 이름",
  question: "세 제도는 어떻게 다를까?",
  scenes: [
    { label: "가구", title: "집단 소유 안에서 가구가 책임진다", subtitle: "농촌 제도", diagram: { nodes: [HOUSE, COLLECT, DUTY], edges: [{ from: "collect", to: "house" }, { from: "house", to: "duty" }], highlight: ["house"] }, takeaway: "**가구 책임제**는 **집단 소유** 틀 안의 제도다", narration: "가구 책임제는 집단 소유를 둔 채 정해진 의무 뒤의 생산물을 가구가 처분하게 했다.", mentions: ["가구 책임제", "집단 소유", "정해진 의무"] },
    { label: "이중", title: "계획 배분과 시장 거래가 함께 간다", subtitle: "전환 방식", diagram: { nodes: [HOUSE, COLLECT, DUTY, DUAL], edges: [{ from: "collect", to: "house" }, { from: "house", to: "duty" }, { from: "house", to: "dual", dir: "none" }], highlight: ["dual"] }, takeaway: "**이중 경로**는 두 거래가 함께 움직인 방식이다", narration: "이중 경로 개혁에서는 계획 배분과 새 시장 거래가 한동안 함께 갔다.", mentions: ["이중 경로"] },
    { label: "특구", title: "특구의 결과는 주변 연결과 함께 읽는다", subtitle: "정책 하나로 보지 않기", diagram: { nodes: [HOUSE, COLLECT, DUTY, DUAL, ZONE, AROUND], edges: [{ from: "collect", to: "house" }, { from: "house", to: "duty" }, { from: "house", to: "dual", dir: "none" }, { from: "dual", to: "zone", dir: "none" }, { from: "around", to: "zone" }], pulses: [{ from: "around", to: "zone", kind: "payload" }], highlight: ["zone", "around"] }, takeaway: "**경제특구**의 성공은 **주변 연결**과 떼지 않는다", narration: "경제특구의 성과는 위치와 항구, 이주 노동, 홍콩 같은 주변 연결과 함께 읽는다.", mentions: ["경제특구", "주변 연결"] },
  ],
};

const OUTPUT = N("output", "늘어난 생산", "성장률", C[0], R[0], "accent");
const CARE = N("care", "무급 돌봄", "누가 맡았나", C[1], R[0]);
const MOVE = N("move", "이주와 교육", "누구의 기회", C[1], R[1]);
const WEST = N("west", "서유럽 격차", "한 가지 잣대", C[0], R[1], "warn");
const LATE = N("late", "1978년 뒤 성장", "한 가지 잣대", C[0], R[2], "warn");

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-cn-comp",
  tag: "넓은 질문",
  question: "성장률만 보면 될까?",
  scenes: [
    { label: "돌봄", title: "늘어난 생산은 누구의 몫 위에 있나", subtitle: "LSE 과정의 질문", diagram: { nodes: [OUTPUT, CARE, MOVE], edges: [{ from: "care", to: "output" }, { from: "move", to: "care", dir: "none" }], highlight: ["care", "move"] }, takeaway: "**늘어난 생산** 아래 **무급 돌봄**을 살핀다", narration: "늘어난 생산이 누구의 무급 돌봄, 이주와 교육 기회 위에 놓였는지 확인한다.", mentions: ["늘어난 생산", "무급 돌봄", "이주와 교육"] },
    { label: "격차", title: "서유럽과의 격차만으로는 모자란다", subtitle: "19세기를 볼 때", diagram: { nodes: [OUTPUT, CARE, MOVE, WEST], edges: [{ from: "care", to: "output" }, { from: "move", to: "care", dir: "none" }, { from: "west", to: "move", dir: "none", dashed: true }], highlight: ["west"] }, takeaway: "**서유럽 격차**만으로 정체라 부르지 않는다", narration: "서유럽 격차만 기준으로 19세기 중국을 정체라 부르면 현지의 변화와 단절을 놓친다.", mentions: ["서유럽 격차"] },
    { label: "성장", title: "뒤의 성장으로 앞을 다 평가하지 않는다", subtitle: "1978년 앞뒤", diagram: { nodes: [OUTPUT, CARE, MOVE, WEST, LATE], edges: [{ from: "care", to: "output" }, { from: "move", to: "care", dir: "none" }, { from: "west", to: "move", dir: "none", dashed: true }, { from: "late", to: "west", dir: "none", dashed: true }], highlight: ["late"] }, takeaway: "**1978년 뒤 성장**만으로 닫지 않는다", narration: "1978년 뒤 성장만으로 앞선 제도의 모든 결과를 평가할 수는 없다.", mentions: ["1978년 뒤 성장"] },
  ],
};

const AVG = N("avg", "국가 평균", "분포를 가린다", C[0], R[0], "warn");
const COAST = N("coast", "연해·내륙", "다른 선택지", C[1], R[0]);
const WORK = N("work", "노동자", "국유·이주", C[1], R[1]);
const LAND = N("land", "마을", "사용권·수용", C[0], R[1]);
const ETC = N("etc", "다른 작동 요인", "인구·교육·환경", C[0], R[2], "store");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-cn-limit",
  tag: "평균의 한계",
  question: "평균은 무엇을 가릴까?",
  scenes: [
    { label: "지역", title: "평균 하나에 지역과 일자리의 차이가 묻힌다", subtitle: "연해와 내륙", diagram: { nodes: [AVG, COAST, WORK], edges: [{ from: "coast", to: "avg" }, { from: "work", to: "coast", dir: "none" }], highlight: ["coast", "work"] }, takeaway: "**국가 평균**은 **연해·내륙**의 차이를 가린다", narration: "연해·내륙의 선택지가 달랐고 국유기업 노동자와 이주 노동자도 달랐는데 국가 평균은 이를 보여 주지 않는다.", mentions: ["국가 평균", "연해·내륙", "노동자"] },
    { label: "땅", title: "땅을 지킨 마을과 잃은 마을도 갈린다", subtitle: "누구의 경제사인가", diagram: { nodes: [AVG, COAST, WORK, LAND], edges: [{ from: "coast", to: "avg" }, { from: "work", to: "coast", dir: "none" }, { from: "land", to: "work", dir: "none" }], highlight: ["land"] }, takeaway: "**마을**의 처지도 같지 않았다", narration: "토지 사용권을 가진 마을과 수용을 겪은 마을의 선택지는 달랐다.", mentions: ["마을"] },
    { label: "원인", title: "고리 하나가 성장의 충분조건은 아니다", subtitle: "함께 작동한 것들", diagram: { nodes: [AVG, COAST, WORK, LAND, ETC], edges: [{ from: "coast", to: "avg" }, { from: "work", to: "coast", dir: "none" }, { from: "land", to: "work", dir: "none" }, { from: "etc", to: "land", dir: "none" }], highlight: ["etc"] }, takeaway: "**다른 작동 요인**도 함께 움직였다", narration: "가구 책임제·특구·무역 말고도 인구정책, 교육, 기술 이전, 국제정치, 환경 비용이라는 다른 작동 요인이 있었다.", mentions: ["다른 작동 요인"] },
  ],
};
