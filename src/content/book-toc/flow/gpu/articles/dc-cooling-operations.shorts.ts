// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace, 장면 7 source, 장면 8 operations, 장면 9 limits
import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-cooling-operations(통산 48장). 장 층(chapter:datacenter-operations)의 "냉각 운영" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 "400kW 방의 열"은 C0·R0에 있고 역할 문구만 바뀐다. 열과 값은 하늘색 네모(payload), 제어는 분홍 원(request)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 운영", "냉각 운영"], origin: { x: 66, y: 99 } } as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

function scene(
  label: string,
  title: string,
  subtitle: string,
  heatRole: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  kind: ShortPulseKind = "payload",
) {
  const nodes: ShortNode[] = [{ id: "heat", label: "400kW 방의 열", role: heatRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([name, role, tone], i) => nodes.push({ ...SLOTS[i], label: name, role, tone: tone ?? "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "heat" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-dc-cooling",
  tag: "48장 냉각 운영",
  question: "냉각이 멈추면 몇 분?",
  scenes: [
    scene("사고", "냉동기가 서면 열은 방에 남는다", "1절 · 2008년의 사고", "빠질 곳이 없음",
      [["냉동기 정지", "2008년 7대", "warn"], ["서버 꺼짐", "복구보다 먼저", "warn"]],
      "**냉동기 정지** 뒤의 열은 고치는 시간을 기다리지 않는다",
      "400kW 방의 열을 따라가기 전에 실제 사고를 본다. 다른 방인 Hosting365에서는 냉동기 정지 뒤 복구하기 전에 서버 꺼짐이 먼저 왔다.",
      ["400kW 방의 열", "냉동기 정지", "서버 꺼짐"]),
    scene("일곱 고리", "열은 일곱 고리를 지나 밖으로 간다", "2절 · 열의 길", "서버에서 출발",
      [["팬과 흡기", "1·2번 고리"], ["공조기·펌프", "3·4번 고리"], ["냉동기와 탑", "5·6번 고리"], ["바깥 공기", "7번 고리"]],
      "**냉동기와 탑** 같은 고리 하나만 서도 열이 방에 쌓인다",
      "400kW 방의 열은 팬과 흡기, 공조기·펌프, 냉동기와 탑을 지나 바깥 공기로 나간다.",
      ["400kW 방의 열", "팬과 흡기", "공조기·펌프", "냉동기와 탑", "바깥 공기"]),
    scene("2분", "공기만 데워지면 분당 6°C씩 오른다", "3절 · 20°C에서 32°C까지", "공기에 쌓임",
      [["분당 6°C", "공기만 계산"], ["남는 시간", "약 2분", "store"], ["찬물 8.3m³", "12분 몫", "store"]],
      "**남는 시간**은 약 2분인데 메울 시간은 12분이다",
      "400kW 방의 열이 공기에만 쌓이면 분당 6°C다. 흡기 20°C(가정)에서 남는 시간은 약 2분이고, 12분을 메우려면 찬물 8.3m³가 든다.",
      ["400kW 방의 열", "분당 6°C", "남는 시간", "찬물 8.3m³"]),
    scene("틈", "냉동기는 점검하느라 12분을 쉰다", "4절 · 틈을 메우는 것", "탱크 물로 받음",
      [["재기동 12분", "보호 점검"], ["펌프와 팬", "배터리에 연결", "store"], ["찬물 탱크", "대신 공급", "store"]],
      "**재기동 12분**은 **펌프와 팬**과 **찬물 탱크**가 메운다",
      "400kW 방의 열은 재기동 12분 동안에도 계속 나온다. 펌프와 팬을 배터리에 물려 찬물 탱크의 물로 받아 낸다.",
      ["400kW 방의 열", "재기동 12분", "펌프와 팬", "찬물 탱크"]),
    scene("이름", "냉동기는 칠러, 탱크는 축열조다", "5절 · 업계 이름", "고리마다 이름",
      [["칠러", "냉동기"], ["축열조", "찬물 탱크"], ["CDU", "칩 냉각수"]],
      "**칠러**, **축열조**, **CDU**가 이 뒤의 이름이다",
      "400kW 방의 열을 받는 냉동기는 칠러, 탱크는 축열조다. 칩까지 가는 물의 길은 CDU가 관리한다.",
      ["400kW 방의 열", "칠러", "축열조", "CDU"], "request"),
    scene("수랭 랙", "펌프가 서면 분이 아니라 초를 센다", "6절 · 115kW 랙(가정)", "일부는 물로",
      [["115kW 랙", "분당 130L"], ["2차 펌프", "전부 정지 23초", "warn"], ["1차 펌프", "약 1,872초"]],
      "**2차 펌프**와 **1차 펌프** 중 어느 것이 섰는지가 가른다",
      "400kW 방의 열 옆에 115kW 랙을 들인다(가정). CPU 랙 실측에서 2차 펌프가 다 서면 23초, 1차 펌프만 서면 약 1,872초가 남았다.",
      ["400kW 방의 열", "115kW 랙", "2차 펌프", "1차 펌프"]),
    scene("근거", "모델, 기준, 실측을 갈라 읽는다", "7절 · 숫자의 출처", "숫자의 출처",
      [["백서 모델", "12분·41°C"], ["학회 기준", "온습도 한도"], ["대학 실측", "CPU 랙"]],
      "**백서 모델**의 값은 **대학 실측**과 무게가 다르다",
      "400kW 방의 열에 붙인 숫자는 백서 모델, 학회 기준, 대학 실측에서 왔다.",
      ["400kW 방의 열", "백서 모델", "학회 기준", "대학 실측"], "request"),
    scene("평소", "평소에는 온도와 물을 지킨다", "8절 · 매일의 운영", "매일 빼는 중",
      [["외기냉방", "냉수 온도"], ["습도 상한", "쿠폰 70/50%"], ["루프의 물", "농도와 필터"]],
      "**외기냉방**, **습도 상한**, **루프의 물**이 평소의 일이다",
      "400kW 방의 열을 빼는 평소 비용은 외기냉방 시간이 줄여 준다. 습도 상한과 루프의 물을 지켜야 계산한 여유가 남는다.",
      ["400kW 방의 열", "외기냉방", "습도 상한", "루프의 물"], "request"),
    scene("맞바꿈", "온도를 올리면 2분이 약 50초가 된다", "9절 · 흡기 27°C", "여유가 준다",
      [["흡기 27°C", "남은 폭 5K"], ["약 50초", "공기만 계산", "warn"], ["끄는 순서", "미리 정함", "store"]],
      "온도는 **약 50초**라는 여유를 알고 올린다",
      "400kW 방의 열은 그대로인데 흡기 27°C면 32°C까지 약 50초다. 끄는 순서도 미리 정해 둔다.",
      ["400kW 방의 열", "흡기 27°C", "약 50초", "끄는 순서"]),
  ],
};
