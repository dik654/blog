import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 상자를 왼쪽 위에서 뱀 모양으로 이어 놓고 장면마다 최대 두 개를 더한다. 숫자는 모두 본문 값이다. */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function scene(
  label: string,
  title: string,
  subtitle: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  kind: ShortPulseKind = "payload",
) {
  const nodes: ShortNode[] = boxes.map(([name, role, tone], i) => ({
    id: `n${i}`,
    label: name,
    role,
    x: C[SLOTS[i][0]],
    y: R[SLOTS[i][1]],
    // 상자가 둘뿐인 장면은 한 줄이라 무대가 비므로 키를 키운다
    h: boxes.length <= 2 ? 90 : undefined,
    tone: tone ?? (i === boxes.length - 1 ? "accent" : "base"),
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind }] : [], highlight: [nodes[nodes.length - 1].id] },
    takeaway,
    narration,
    mentions,
  };
}

const STOP: Box = ["냉동기 7대", "한꺼번에 정지", "warn"];
const HEAT: Box = ["방 온도", "분당 약 2°C"];
const HOT: Box = ["일부 구역", "15분에 40°C"];
const FIX: Box = ["원인과 복구", "10분 + 20분"];
const OFF: Box = ["서버", "그 전에 꺼짐", "warn"];

export const OVERVIEW: ShortExplainerSpec = {
  id: "dccool-overview",
  tag: "2008년 사고",
  question: "고치면 늦지 않을까?",
  scenes: [
    scene("정지", "찬물을 만드는 냉동기 7대가 멈췄다", "2008년 Hosting365", [STOP, HEAT],
      "**냉동기 7대**가 서자 **방 온도**가 분당 약 2°C씩 올랐다",
      "아일랜드의 호스팅 회사 Hosting365에서 냉동기 7대가 한꺼번에 멈췄다. 방 온도는 분당 약 2°C씩 오르기 시작했다.",
      ["냉동기 7대", "방 온도"]),
    scene("40°C", "15분 만에 일부 구역이 40°C를 넘었다", "열이 쌓인다", [STOP, HEAT, HOT],
      "**일부 구역**은 15분 만에 40°C를 넘었다",
      "열은 순간에 끊기지 않고 몇 분에 걸쳐 쌓인다. 일부 구역은 15분 만에 40°C를 넘었다.",
      ["일부 구역"]),
    scene("늦은 복구", "고치는 데 걸린 30분보다 열이 빨랐다", "원인 10분, 복구 20분", [STOP, HEAT, HOT, FIX, OFF],
      "**원인과 복구**가 끝나기 전에 **서버**가 꺼졌다",
      "원인을 찾는 데 10분, 퓨즈를 갈고 다시 돌리는 데 20분이 걸렸다. 원인과 복구가 끝나기 전에 서버는 이미 꺼졌다.",
      ["원인과 복구", "서버"]),
  ],
};

const FAN: Box = ["서버 팬", "1번 고리"];
const INLET: Box = ["랙 앞 흡기", "2번 고리"];
const CRAH: Box = ["공조기", "3번 고리"];
const PUMP: Box = ["펌프와 배관", "4번 고리"];
const CHILL: Box = ["냉동기", "5번 고리"];
const TOWER: Box = ["옥상 탑", "6번 고리"];
const OUTAIR: Box = ["바깥 공기", "7번 고리"];

export const BLACK_BOX: ShortExplainerSpec = {
  id: "dccool-chain",
  tag: "열의 길",
  question: "열은 어디로 나가나?",
  scenes: [
    scene("서버 쪽", "서버가 쓴 전기는 거의 전부 열이 된다", "팬과 흡기", [FAN, INLET],
      "**서버 팬**이 **랙 앞 흡기**를 빨아들여 열을 싣는다",
      "서버 팬은 랙 앞 흡기의 찬 공기를 빨아들인다. 서버가 쓴 전기는 거의 전부 열이 되어 그 공기에 실린다.",
      ["서버 팬", "랙 앞 흡기"]),
    scene("방과 물", "공기의 열이 찬물로 갈아탄다", "코일과 배관", [FAN, INLET, CRAH, PUMP],
      "**공조기**에서 열이 공기를 떠나 물로 옮겨 간다",
      "방 공기는 공조기의 찬물 코일에서 식는다. 열을 받은 물은 펌프와 배관이 돌린다.",
      ["공조기", "펌프와 배관"]),
    scene("건물 밖", "냉동기와 옥상 탑이 열을 버린다", "바깥 공기까지", [FAN, INLET, CRAH, PUMP, CHILL, TOWER],
      "**냉동기**의 열은 **옥상 탑**이 바깥으로 버린다",
      "냉동기가 물을 다시 차갑게 만들고, 냉동기에서 나온 열은 옥상 탑이 바깥으로 버린다.",
      ["냉동기", "옥상 탑"]),
    scene("일곱 고리", "고리 하나만 멈춰도 열이 방에 쌓인다", "마지막은 바깥 공기", [FAN, INLET, CRAH, PUMP, CHILL, TOWER, OUTAIR],
      "끝은 **바깥 공기**다. 중간이 끊기면 방에 열이 남는다",
      "일곱 고리의 끝은 바깥 공기다. 고리마다 정전 때 받는 전기가 달라서 먼저 서는 것도 다르다.",
      ["바깥 공기"]),
  ],
};

const BLIP: Box = ["짧은 정전", "약 5ms 초과", "warn"];
const CHECK: Box = ["보호 점검", "스스로 확인"];
const REST: Box = ["냉동기 재기동", "10~15분"];
const UPS: Box = ["펌프와 팬", "배터리에 연결", "store"];
const TANK: Box = ["찬물 탱크", "12분을 메움", "store"];
const AGAIN: Box = ["복전 전환", "또 재기동", "warn"];

export const WHY: ShortExplainerSpec = {
  id: "dccool-why",
  tag: "쉬는 시간",
  question: "12분을 무엇이 메우나?",
  scenes: [
    scene("끊김", "5ms만 넘게 끊겨도 냉동기는 다시 켠다", "1/4 사이클", [BLIP, CHECK],
      "**짧은 정전** 뒤에는 **보호 점검**부터 돈다",
      "냉동기 제어기는 약 5ms를 넘는 짧은 정전을 견디지 못한다. 다시 켜질 때 보호 점검이 돈다.",
      ["짧은 정전", "보호 점검"], "request"),
    scene("재기동", "점검을 마치고 찬물을 내기까지 10~15분", "급속형은 4~5분", [BLIP, CHECK, REST],
      "**냉동기 재기동**은 고장이 아니라 일부러 쉬는 시간이다",
      "제어보드와 압축기, 오일 압력, 물 계통을 확인하느라 냉동기 재기동에는 보통 10~15분이 걸린다.",
      ["냉동기 재기동"], "request"),
    scene("메우기", "냉동기 대신 펌프와 팬을 살려 둔다", "탱크의 찬물", [BLIP, CHECK, REST, UPS, TANK],
      "**펌프와 팬**이 **찬물 탱크**의 물을 계속 돌린다",
      "그 틈은 펌프와 팬을 배터리에 물리고 찬물 탱크를 두어 메운다. 탱크의 찬물이 냉동기를 대신한다.",
      ["펌프와 팬", "찬물 탱크"]),
    scene("두 번째", "전원이 돌아올 때 또 한 번 멈출 수 있다", "100ms~1초 순간 정전", [BLIP, CHECK, REST, UPS, TANK, AGAIN],
      "**복전 전환**까지 견딜 탱크 여유를 다시 센다",
      "한전 전원으로 되돌리는 복전 전환도 100ms~1초의 순간 정전을 만든다. 덜 찬 탱크로 두 번째 12분을 맞을 수 있다.",
      ["복전 전환"], "request"),
  ],
};

const N_CH: Box = ["칠러", "냉동기"];
const N_TES: Box = ["축열조", "찬물 탱크"];
const N_CRAH: Box = ["CRAH·CRAC", "공조기"];
const N_TOW: Box = ["냉각탑", "바깥에 버림"];
const N_FREE: Box = ["프리쿨링", "외기로 식힘"];
const N_DLC: Box = ["DLC", "칩에 물"];
const N_CDU: Box = ["CDU", "2차 루프 관리"];

export const NAMES: ShortExplainerSpec = {
  id: "dccool-names",
  tag: "업계 이름",
  question: "고리를 뭐라 부르나?",
  scenes: [
    scene("찬물", "냉동기는 칠러, 탱크는 축열조다", "12분과 8.3m³", [N_CH, N_TES],
      "**칠러**가 쉬는 동안 **축열조**가 찬물을 댄다",
      "12분을 쉬는 냉동기가 칠러이고, 그 틈을 메우는 8.3m³ 탱크가 축열조다.",
      ["칠러", "축열조"]),
    scene("방과 옥상", "방 안 공조기와 옥상 설비", "냉각탑과 드라이쿨러", [N_CH, N_TES, N_CRAH, N_TOW],
      "**CRAH·CRAC**는 방을, **냉각탑**은 바깥을 맡는다",
      "방의 공조기는 CRAH·CRAC라 부른다. 냉각탑은 물을 증발시켜 칠러의 열을 버리고, 드라이쿨러는 팬과 코일만 쓴다.",
      ["CRAH·CRAC", "냉각탑", "칠러"]),
    scene("외기", "압축기를 끄고 바깥 공기로 식힌다", "이코노마이저", [N_CH, N_TES, N_CRAH, N_TOW, N_FREE],
      "**프리쿨링**은 차가운 외기로 식히는 운전이다",
      "프리쿨링은 압축기를 돌리지 않는 운전이다. 외기로 물만 식히면 수측, 외기를 들이면 공기측이라 한다.",
      ["프리쿨링"]),
    scene("물의 길", "칩까지 물을 보내는 길", "콜드플레이트", [N_CH, N_TES, N_CRAH, N_TOW, N_FREE, N_DLC, N_CDU],
      "**DLC**의 물은 **CDU**의 펌프가 돌린다",
      "칩에 금속판을 붙여 물로 식히는 방식이 DLC다. CDU는 시설 냉수와 서버 냉각수를 갈라놓고 2차 루프의 펌프를 관리한다.",
      ["DLC", "CDU"]),
  ],
};

const WP: Box = ["공급사 백서", "열 모델"];
const WPV: Box = ["12분·41°C", "실측 아님", "store"];
const STD: Box = ["학회 기준", "ASHRAE"];
const STDV: Box = ["습도 한도", "70% 또는 50%", "store"];
const LAB: Box = ["대학 실험", "CPU 랙 실측"];
const LABV: Box = ["펌프 정지", "23·56·305초", "store"];
const VEN: Box = ["벤더 주장", "측정 근거 없음", "warn"];

export const SOURCE: ShortExplainerSpec = {
  id: "dccool-source",
  tag: "근거의 종류",
  question: "이 숫자는 어디서 왔나?",
  scenes: [
    scene("모델", "12분과 41°C는 백서의 모델이다", "Schneider WP179", [WP, WPV],
      "**공급사 백서**의 값은 구성에 따른 모델 결과다",
      "공급사 백서가 12분·41°C 같은 값을 준다. 41°C는 예시 방을 넣은 열 모델의 결과다.",
      ["공급사 백서", "12분·41°C"]),
    scene("기준", "습도 한도는 학회 기준표가 정한다", "ASHRAE 5판", [WP, WPV, STD, STDV],
      "**학회 기준**은 쿠폰 결과로 **습도 한도**를 고른다",
      "학회 기준은 은과 구리 쿠폰의 부식 두께를 보고 습도 한도를 70% 또는 50%로 고른다.",
      ["학회 기준", "습도 한도"]),
    scene("실측", "펌프 정지의 몇십 초는 실험값이다", "빙엄턴대", [WP, WPV, STD, STDV, LAB, LABV],
      "**대학 실험**의 **펌프 정지** 값은 CPU 랙에서 쟀다",
      "대학 실험에서 2차 펌프 전부 정지 뒤 스로틀링까지 부하 100%에서 23초, 25%에서 56초, 유휴에서 305초였다.",
      ["대학 실험", "펌프 정지"]),
    scene("주장", "1초라는 말은 따로 놓고 본다", "Vertiv 블로그", [WP, WPV, STD, STDV, LAB, LABV, VEN],
      "**벤더 주장**은 실측과 나란히만 둔다",
      "UPS를 파는 회사의 글은 칩이 1초 안에 한계에 닿는다고 쓰지만 시험 조건이 없다. 이 벤더 주장은 실측과 나란히만 둔다.",
      ["벤더 주장"]),
  ],
};

const RULE: Box = ["여유 시간", "비상시 숫자"];
const FREE: Box = ["냉수 온도", "외기냉방 시간"];
const HUM: Box = ["습도", "부식 쿠폰"];
const ICE: Box = ["동파와 피크", "겨울과 여름"];
const WATER: Box = ["루프의 물", "100μm 유로"];
const TWIN: Box = ["펌프·CDU", "이중화 층위"];
const ROUND: Box = ["감시와 순회", "클럭과 차압"];

export const OPERATIONS: ShortExplainerSpec = {
  id: "dccool-ops",
  tag: "평소 운영",
  question: "평소엔 무엇을 지키나?",
  scenes: [
    scene("온도", "여유 시간 안에서 냉수 온도를 올린다", "일곱 도시의 시간", [RULE, FREE],
      "**냉수 온도**가 높을수록 외기냉방이 길어진다",
      "비상시 여유 시간이 정해지면 냉수 온도를 고른다. 서울은 7°C에서 연 2,348시간, 18°C에서 4,877시간을 압축기 없이 돈다.",
      ["여유 시간", "냉수 온도"], "request"),
    scene("공기", "습도는 쿠폰으로, 계절은 미리 챙긴다", "70%와 50%", [RULE, FREE, HUM, ICE],
      "**습도** 상한은 쿠폰이, **동파와 피크**는 계절 점검이 지킨다",
      "습도 상한은 부식 쿠폰 결과로 70%나 50%를 고른다. 겨울 동파와 여름 피크에 맞춰 설비를 미리 손본다.",
      ["습도", "동파와 피크"], "request"),
    scene("물", "약 100μm 유로가 막히지 않게 한다", "글리콜·필터·충진", [RULE, FREE, HUM, ICE, WATER, TWIN],
      "**루프의 물**이 묽어지거나 막히면 **펌프·CDU** 여유도 사라진다",
      "루프의 물은 글리콜 25% 이상과 필터 차압으로 지킨다. 펌프·CDU는 어느 층위까지 둘로 나눌지 정한다.",
      ["루프의 물", "펌프·CDU"], "request"),
    scene("순회", "사용률 100%여도 클럭이 내려갈 수 있다", "화면과 점검표", [RULE, FREE, HUM, ICE, WATER, TWIN, ROUND],
      "**감시와 순회**에서 같은 CDU에 몰린 스로틀을 찾는다",
      "감시와 순회에서는 클럭, 유량, 필터 차압을 함께 읽는다. 스로틀이 한 CDU에 몰리면 시설 냉각 문제로 본다.",
      ["감시와 순회"], "request"),
  ],
};

const UP: Box = ["온도 올림", "냉수와 흡기"];
const GAIN: Box = ["얻는 것", "외기냉방 시간", "store"];
const LOSS: Box = ["잃는 것", "남는 폭 12K→5K", "warn"];
const PACK: Box = ["함께 갖출 것", "빠른 재기동"];
const EDGE: Box = ["숫자의 경계", "가정과 모델"];
const ORDER: Box = ["끄는 순서", "미리 정함"];

export const LIMITS: ShortExplainerSpec = {
  id: "dccool-limits",
  tag: "맞바꿈",
  question: "온도를 올려도 될까?",
  scenes: [
    scene("맞바꿈", "흡기 27°C는 20°C보다 폭이 좁다", "32°C까지", [UP, GAIN, LOSS],
      "**온도 올림**은 시간을 얻고 비상 여유를 내준다",
      "온도 올림으로 외기냉방 시간은 늘지만, 32°C까지 남는 폭이 12K에서 5K로 준다. 분당 6°C면 2분이 약 50초가 된다.",
      ["온도 올림"], "request"),
    scene("묶음", "재기동·펌프 UPS·축열조가 한 묶음이다", "순서가 있다", [UP, GAIN, LOSS, PACK],
      "**함께 갖출 것**을 먼저 갖춘 뒤 온도를 올린다",
      "함께 갖출 것은 빠른 재기동, UPS에 물린 펌프, 충분한 축열조다. RagingWire는 재기동을 줄인 뒤에 냉수를 올렸다.",
      ["함께 갖출 것"], "request"),
    scene("경계", "계산값과 실측값을 섞어 읽지 않는다", "GPU 랙 실측은 없다", [UP, GAIN, LOSS, PACK, EDGE, ORDER],
      "**숫자의 경계**를 적고 **끄는 순서**를 미리 정한다",
      "숫자의 경계는 분명하다. 분당 6°C는 단순화이고 23초는 CPU 랙 실험이다. 덜 중요한 랙부터 끄는 순서도 미리 정해 둔다.",
      ["숫자의 경계", "끄는 순서"], "request"),
  ],
};
