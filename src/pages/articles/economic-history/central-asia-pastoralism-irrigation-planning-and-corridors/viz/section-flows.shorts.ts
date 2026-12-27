import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 기존 그림이 없는 절에만 둔다(3절·4절은 물 장부·교역 방향 그림이 머리다).
 * 물의 양은 글의 설명용 가정이다. 선은 읽는 순서나 연결이며 양을 뜻하지 않는다.
 */
type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1, tone?: ShortNode["tone"]];

function draw(cells: readonly Cell[], links: readonly (readonly [string, string])[] = [], fresh: readonly string[] = []): ShortDiagram {
  return {
    // 칸 좌표의 두 축을 바꿔 놓는다. 상자가 둘뿐인 장면이 세로로 서서 무대를 채운다.
    nodes: cells.map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[row === 1 ? 1 : 0], y: R[col], tone: tone ?? "base" })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.length ? [{ from: links[links.length - 1][0], to: links[links.length - 1][1], kind: "payload" }] : [],
    highlight: [...fresh],
  };
}

function scene(label: string, title: string, subtitle: string, diagram: ShortDiagram, takeaway: string, narration: string, mentions: readonly string[]): ShortScene {
  return { label, title, subtitle, diagram, takeaway, narration, mentions };
}

/* 1절 overview */
const O_ALL: Cell = ["all", "물 100", "강·저수지", 0, 0, "accent"];
const O_COT: Cell = ["cot", "면화", "60", 1, 0];
const O_FOOD: Cell = ["food", "식량작물", "25", 0, 1];
const O_LIFE: Cell = ["life", "생활·생태", "15", 1, 1];

export const CA_OVERVIEW: ShortExplainerSpec = {
  id: "hi-ca-over",
  tag: "1절 물 장부",
  question: "물은 누가 쓰나?",
  scenes: [
    scene("면화", "물 100 가운데 면화가 60을 쓴다", "설명용 가정", draw([O_ALL, O_COT], [["all", "cot"]], ["cot"]),
      "**면화**가 **물 100**의 60을 가져간다", "(가정) 강과 저수지에서 쓸 수 있는 물 100 가운데 면화가 60을 쓴다.", ["물 100", "면화"]),
    scene("나머지", "식량 25와 생활·생태 15", "합은 100", draw([O_ALL, O_COT, O_FOOD, O_LIFE], [["all", "cot"], ["all", "food"]], ["food", "life"]),
      "**식량작물**과 **생활·생태**가 나머지를 나눈다", "식량작물에 25, 가정과 생태계에 15가 간다. 생활·생태 몫까지 더하면 100이다.", ["식량작물", "생활·생태"]),
    scene("가뭄", "총량 70에서 면화 55를 지키면", "남는 것은 15", draw([["all", "총량 70", "가뭄·상류 사용", 0, 0, "warn"], ["cot", "면화 55", "먼저 유지", 1, 0], ["food", "식량 10", "25에서", 0, 1], ["life", "생활·생태 5", "15에서", 1, 1]], [["all", "cot"], ["all", "food"]], ["all"]),
      "**총량 70**에서는 **식량 10**, **생활·생태 5**가 남는다", "총량 70에서 면화 55를 먼저 떼면 식량 10과 생활·생태 5만 남는다. 실제 유역 배분표는 아니다.", ["총량 70", "면화 55", "식량 10", "생활·생태 5"]),
  ],
};

/* 2절 black-box */
const B_GRASS: Cell = ["grass", "초원 목축", "목초 이동권", 0, 0, "accent"];
const B_OASIS: Cell = ["oasis", "오아시스", "수로·상하류", 1, 0, "accent"];
const B_TOWN: Cell = ["town", "도시·대상로", "상품·세금·지식", 0, 1];
const B_PLAN: Cell = ["plan", "제국·소련", "철도·생산 목표", 1, 1];

export const CA_BLACKBOX: ShortExplainerSpec = {
  id: "hi-ca-box",
  tag: "2절 나눠 보기",
  question: "무엇이 얽혀 있나?",
  scenes: [
    scene("두 생업", "초원 목축과 오아시스 농업", "권리가 서로 다르다", draw([B_GRASS, B_OASIS], [], ["grass", "oasis"]),
      "**초원 목축**과 **오아시스**는 다른 권리가 필요하다", "초원 목축은 계절에 따라 물과 풀을 옮겨 쓰는 권리가, 오아시스는 수로 관리와 상·하류 협상이 중요하다.", ["초원 목축", "오아시스"]),
    scene("대상로", "도시와 대상로가 바깥을 잇는다", "네 방향의 이웃", draw([B_GRASS, B_OASIS, B_TOWN], [["grass", "town"]], ["town"]),
      "**도시·대상로**가 상품·세금·지식을 연결한다", "도시·대상로는 중국·남아시아·이란·러시아 사이의 상품·세금·지식을 연결했다.", ["도시·대상로"]),
    scene("할당", "제국과 소련이 목표를 새로 정한다", "집단농장·공장", draw([B_GRASS, B_OASIS, B_TOWN, B_PLAN], [["oasis", "plan"]], ["plan"]),
      "**제국·소련**이 철도와 생산 목표를 새로 짠다", "러시아 제국과 소련, 곧 제국·소련은 철도·국경·집단농장·공장과 면화·광물·에너지 생산 목표를 새로 정했다.", ["제국·소련"]),
    scene("1991 뒤", "나라는 나뉘어도 흐름은 넘는다", "1991년 뒤", draw([B_GRASS, B_OASIS, ["town", "국가별 분리", "통화·관세·기업", 0, 1], ["plan", "국경 넘기", "물·전력·이주", 1, 1, "accent"]], [["town", "plan"]], ["town", "plan"]),
      "**국가별 분리** 뒤에도 **국경 넘기**는 이어진다", "1991년 뒤 국가별 분리로 통화·관세·기업이 갈렸지만 물·전력·철도·이주 노동의 국경 넘기는 계속된다.", ["국가별 분리", "국경 넘기"]),
  ],
};

/* 5절 need */
const N_DAM: Cell = ["dam", "대규모 관개", "면화·곡물", 0, 0, "accent"];
const N_GAIN: Cell = ["gain", "늘어난 것", "생산·일자리", 1, 0];
const N_COST: Cell = ["cost", "남길 비용", "강·토양·식수", 0, 1, "warn"];

export const CA_NEED: ShortExplainerSpec = {
  id: "hi-ca-need",
  tag: "5절 두 성과표",
  question: "생산이 늘면 끝일까?",
  scenes: [
    scene("산출", "대규모 관개가 생산을 늘린다", "한쪽 성과표", draw([N_DAM, N_GAIN], [["dam", "gain"]], ["gain"]),
      "**대규모 관개**가 생산과 일자리를 늘렸다", "대규모 관개는 면화·곡물 생산과 일자리를 늘렸다.", ["대규모 관개"]),
    scene("비용", "강과 토양에 비용이 남을 수 있다", "상품 장부 밖", draw([N_DAM, N_GAIN, N_COST], [["dam", "gain"], ["dam", "cost"]], ["cost"]),
      "**남길 비용**은 상품 장부에 다 보이지 않는다", "강 유량·토양·어업·식수에 남길 비용이 있다. 하류 주민의 염분·먼지·질병은 상품 장부에 충분히 나타나지 않는다.", ["남길 비용"]),
    scene("외화", "독립 뒤 수출과 송금은 충격도 전한다", "유가·환율", draw([["dam", "수출·송금", "외화를 만듦", 0, 0, "accent"], ["gain", "바깥 충격", "유가·환율", 1, 0, "warn"]], [["dam", "gain"]], ["dam", "gain"]),
      "**수출·송금**은 **바깥 충격**도 함께 들여온다", "자원 수출·송금은 외화를 만들지만 유가·러시아 경기·환율·이주 규정의 바깥 충격을 전한다.", ["수출·송금", "바깥 충격"]),
    scene("회랑", "회랑은 통과량 말고도 본다", "네 가지 확인", draw([["dam", "수출·송금", "외화를 만듦", 0, 0], ["gain", "바깥 충격", "유가·환율", 1, 0], ["road", "새 회랑", "통관·유지비", 0, 1, "accent"], ["land", "현지 몫", "기업·토지", 1, 1]], [["road", "land"]], ["road", "land"]),
      "**새 회랑**은 통과량만으로 평가하지 않는다", "새 회랑은 지역 기업의 연결, 통관 시간, 유지비, 토지 수용까지 현지 몫과 함께 봐야 한다.", ["새 회랑", "현지 몫"]),
  ],
};

/* 6절 names */
const M_HERD: Cell = ["herd", "목축", "계절 이동", 0, 0, "accent"];
const M_FARM: Cell = ["farm", "수로 농업", "곡물", 1, 0, "accent"];

export const CA_NAMES: ShortExplainerSpec = {
  id: "hi-ca-name",
  tag: "6절 이름",
  question: "어떤 이름을 붙이나?",
  scenes: [
    scene("보완", "가축과 곡물이 서로 기대는 관계", "목축·관개 보완성", draw([M_HERD, M_FARM], [["herd", "farm"]], ["herd", "farm"]),
      "**목축**과 **수로 농업**은 서로 보완한다", "목축·관개 보완성은 계절 이동하는 목축과 수로 농업이 가축·곡물·시장·위험 분산으로 이어지는 관계다.", ["목축", "수로 농업"]),
    scene("외부비용", "목표는 채우고 손실은 장부 밖으로", "계획 할당의 외부비용", draw([["herd", "생산 목표", "할당 달성", 0, 0], ["farm", "장부 밖", "염분·건강", 1, 0, "warn"]], [["herd", "farm"]], ["herd", "farm"]),
      "**생산 목표**의 비용이 **장부 밖**으로 넘어간다", "생산 목표를 달성한 조직의 장부 밖으로 물 고갈·염분·건강 손실이 넘어가는 현상이 계획 할당의 외부비용이다.", ["생산 목표", "장부 밖"]),
    scene("회랑 의존", "바다에 닿지 않으면 국경을 거친다", "내륙 회랑 의존", draw([["herd", "내륙국", "바다 없음", 0, 0, "accent"], ["farm", "여러 국경", "철도·항만", 1, 0]], [["herd", "farm"]], ["herd", "farm"]),
      "**내륙국**의 화물은 **여러 국경**을 거친다", "바다에 직접 닿지 않는 내륙국은 여러 국경·철도·항만·관세 체계를 거친다. 회랑이 늘어도 경로 하나의 차질은 가격에 남는다.", ["내륙국", "여러 국경"]),
  ],
};

/* 7절 mechanism */
const K_WATER: Cell = ["water", "관개수로", "면화·곡물", 0, 0, "accent"];
const K_RAIL: Cell = ["rail", "철도 수출", "수입 발생", 1, 0];
const K_SHARE: Cell = ["share", "수입 나눔", "농가·기업·국가", 1, 1, "store"];

export const CA_MECHANISM: ShortExplainerSpec = {
  id: "hi-ca-mech",
  tag: "7절 외화의 길",
  question: "돈은 어디로 가나?",
  scenes: [
    scene("수출", "관개로 키운 것을 철도로 판다", "면화·곡물", draw([K_WATER, K_RAIL], [["water", "rail"]], ["rail"]),
      "**관개수로**에서 나온 것이 **철도 수출**로 간다", "관개수로로 생산한 면화와 곡물을 철도 수출로 내보낸다.", ["관개수로", "철도 수출"]),
    scene("나눔", "수입은 여러 손이 나눈다", "국영기업·운송회사", draw([K_WATER, K_RAIL, K_SHARE], [["water", "rail"], ["rail", "share"]], ["share"]),
      "**수입 나눔**에 국영기업과 운송회사도 있다", "국영기업·농가·운송회사·국가가 수입 나눔에 참여한다.", ["수입 나눔"]),
    scene("에너지·송금", "나라마다 기대는 외화가 다르다", "관로와 송금", draw([["water", "에너지 수출", "관로·가격 계약", 0, 0, "accent"], ["rail", "노동 송금", "고용·송금 비용", 1, 0, "accent"], ["share", "예산·가계", "환율·세수", 1, 1, "store"]], [["rail", "share"]], ["water", "rail", "share"]),
      "**에너지 수출**과 **노동 송금**은 다른 길이다", "에너지 수출국은 파이프라인과 가격 계약이 예산을 좌우한다. 노동 송금 의존국은 가계 소비·환율·세수에 닿는다.", ["에너지 수출", "노동 송금"]),
    scene("차질", "협력이 끊기면 이웃에게 번진다", "국경의 비용", draw([["water", "협력 끊김", "물·전력·관세", 0, 0, "warn"], ["rail", "이웃 나라", "식량·전력·수출", 1, 0, "warn"]], [["water", "rail"]], ["water", "rail"]),
      "**협력 끊김**은 **이웃 나라**의 생산에 닿는다", "국경마다 서류·검사·환적이 겹치면 비용이 남는다. 협력 끊김이 생기면 한 나라의 결정이 이웃 나라의 식량·전력·수출로 번진다.", ["협력 끊김", "이웃 나라"]),
  ],
};

/* 8절 source */
const S_REP: Cell = ["rep", "세계은행", "2004 Box 1", 0, 0, "accent"];
const S_AMU: Cell = ["amu", "아무다리야", "관개 150% 확대", 0, 1];
const S_SYR: Cell = ["syr", "시르다리야", "관개 130% 확대", 1, 1];

export const CA_SOURCE: ShortExplainerSpec = {
  id: "hi-ca-src",
  tag: "8절 원문 대조",
  question: "원문은 뭐라고 하나?",
  scenes: [
    scene("보고서", "보고서가 두 강 전체를 요약한다", "1970~1989년", draw([S_REP, ["work", "늘어난 시설", "저수지·운하·펌프", 1, 0]], [["rep", "work"]], ["work"]),
      "**세계은행** 요약은 **늘어난 시설**에서 시작한다", "세계은행 2004년 보고서의 Box 1은 1970~1989년 저수지·운하·펌프가 크게 늘었다고 적는다. 늘어난 시설이 출발점이다.", ["세계은행", "늘어난 시설"]),
    scene("면적", "두 유역의 관개 면적이 늘었다", "확대 비율", draw([S_REP, ["work", "늘어난 시설", "저수지·운하·펌프", 1, 0], S_AMU, S_SYR], [["rep", "amu"]], ["amu", "syr"]),
      "**아무다리야** 150%, **시르다리야** 130% 확대", "관개 면적은 아무다리야 유역에서 150%, 시르다리야 유역에서 130% 확대됐다고 쓴다.", ["아무다리야", "시르다리야"]),
    scene("아랄해", "생산 곁에 환경 비용이 남았다", "강물 대부분이 관개로", draw([["rep", "관개 전환", "강물 대부분", 0, 0, "accent"], ["work", "아랄해", "면적 50% 감소", 1, 0, "warn"], ["amu", "댄 것", "면화·과일·일", 0, 1]], [["rep", "work"]], ["rep", "work", "amu"]),
      "**관개 전환**과 **아랄해** 감소가 함께 적혔다", "강물 대부분의 관개 전환으로 아랄해 면적이 50% 줄었다. 관개가 댄 것은 면화·곡물·과일과 일자리이지만 환경 비용이 남았다.", ["관개 전환", "아랄해", "댄 것"]),
    scene("협정", "교환은 1998년 협정으로 제도가 됐다", "보고서 부록", draw([["rep", "3국 협정", "1998·3·17", 0, 0, "accent"], ["work", "물·전력 교환", "7절의 예", 1, 0]], [["rep", "work"]], ["rep", "work"]),
      "**3국 협정**이 **물·전력 교환**의 제도 사례다", "부록에는 1998년 3월 17일 카자흐스탄·키르기스스탄·우즈베키스탄의 3국 협정이 물·전력 교환의 예로 실려 있다.", ["3국 협정", "물·전력 교환"]),
  ],
};

/* 9절 comparison */
const P_SEA: Cell = ["sea", "1500년 이후", "해상운송 우위", 0, 0, "accent"];
const P_NORTH: Cell = ["north", "제국·소련", "북향 연결", 1, 0];
const P_PIPE: Cell = ["pipe", "독립 뒤", "에너지 관로", 0, 1];
const P_RAIL: Cell = ["rail", "2010년대", "중국·유럽 철도", 1, 1];

export const CA_COMPARE: ShortExplainerSpec = {
  id: "hi-ca-cmp",
  tag: "9절 교역축",
  question: "길은 언제 바뀌었나?",
  scenes: [
    scene("바다와 북쪽", "바다가 앞선 뒤 북쪽 연결이 선다", "ADB 연표", draw([P_SEA, P_NORTH], [["sea", "north"]], ["sea", "north"]),
      "**1500년 이후** 바다, 다음은 **제국·소련**", "ADB 연구는 1500년 이후 해상운송의 우위와 제국·소련 시기의 북향 연결을 한 연표에 둔다.", ["1500년 이후", "제국·소련"]),
    scene("새 회랑", "독립 뒤 관로와 철도가 늘었다", "두 흐름", draw([P_SEA, P_NORTH, P_PIPE, P_RAIL], [["pipe", "rail"]], ["pipe", "rail"]),
      "**독립 뒤** 관로, **2010년대** 중국·유럽 철도", "독립 뒤 에너지 파이프라인이, 2010년대에는 중국·유럽 철도가 확대됐다.", ["독립 뒤", "2010년대"]),
    scene("비용", "선로가 있다고 싸지는 않다", "실제 이용", draw([["sea", "새 선로", "지도 위 거리", 0, 0, "accent"], ["north", "국경 절차", "규정·환적·빈도", 1, 0], ["pipe", "문전 비용", "기업이 지불", 1, 1, "warn"]], [["sea", "north"], ["north", "pipe"]], ["sea", "north", "pipe"]),
      "**새 선로**보다 **문전 비용**을 확인한다", "새 선로가 있어도 국경 절차·기업 규정·환적·운행 빈도·화물 종류가 이용을 정한다. 문전 비용은 따로 봐야 한다.", ["새 선로", "국경 절차", "문전 비용"]),
  ],
};

/* 10절 limits */
const L_KZ: Cell = ["kz", "카자흐스탄", "초원·에너지", 0, 0];
const L_MT: Cell = ["mt", "키르·타지크", "산악·수력·이주", 1, 0];
const L_TM: Cell = ["tm", "투르크멘", "가스", 0, 1];
const L_UZ: Cell = ["uz", "우즈베크", "인구·관개·산업", 1, 1];

export const CA_LIMITS: ShortExplainerSpec = {
  id: "hi-ca-lim",
  tag: "10절 한계",
  question: "하나로 묶어도 될까?",
  scenes: [
    scene("두 유형", "초원과 산악의 제약", "나라마다 다르다", draw([L_KZ, L_MT], [], ["kz", "mt"]),
      "**카자흐스탄**과 **키르·타지크**는 다르다", "카자흐스탄은 넓은 초원과 에너지가, 키르·타지크로 줄여 적은 두 산악국은 수력과 이주가 제약이다.", ["카자흐스탄", "키르·타지크"]),
    scene("다섯 나라", "가스와 관개·산업", "남은 두 나라", draw([L_KZ, L_MT, L_TM, L_UZ], [], ["tm", "uz"]),
      "**투르크멘**과 **우즈베크**도 제약이 다르다", "투르크멘의 가스, 우즈베크의 인구·관개·산업도 서로 다른 조건이다.", ["투르크멘", "우즈베크"]),
    scene("범위", "바깥 연결이 경제 범위를 바꾼다", "경계 너머", draw([["kz", "다섯 공화국", "국가 평균", 0, 0], ["mt", "이웃 지역", "아프간·신장 등", 1, 0, "accent"]], [["mt", "kz"]], ["kz", "mt"]),
      "**이웃 지역**까지 넣으면 범위가 달라진다", "아프가니스탄과 신장, 카스피 주변 같은 이웃 지역의 연결은 다섯 공화국의 경제 범위를 바꾼다.", ["이웃 지역", "다섯 공화국"]),
    scene("사람", "국가 평균만으로는 모른다", "함께 볼 자료", draw([["kz", "국가 평균", "한 줄 요약", 0, 0], ["mt", "사람별 자료", "여성·농민 등", 1, 0, "accent"]], [["kz", "mt"]], ["kz", "mt"]),
      "**국가 평균** 옆에 **사람별 자료**를 둔다", "여성·농민·목축민·이주노동자와 하류 도시의 사람별 자료를 국가 평균과 함께 봐야 한다.", ["국가 평균", "사람별 자료"]),
  ],
};
