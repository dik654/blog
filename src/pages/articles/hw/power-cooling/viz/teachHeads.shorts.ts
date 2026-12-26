import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: gpu/hw-power-cooling의 도입 수업 절(#incident·#path·#why·#names·#mechanism) 머리 그림.
 * 숫자는 본문의 값이며 10.5kW·12kW 사건은 (가정)이다.
 */
const N = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[0], y: R[0], tone });

/** 상자를 쓴 순서대로 ㄹ자 자리에 놓고 잇는다. 마지막에 더한 상자를 강조한다. */
const SPOTS = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2]] as const;
function chain(items: ShortNode[], kind: ShortPulseKind = "payload"): ShortDiagram {
  const nodes = items.map((node, i) => ({ ...node, x: C[SPOTS[i][0]], y: R[SPOTS[i][1]] }));
  const last = nodes[nodes.length - 1];
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes: nodes.map((node) => (node === last && node.tone === "base" ? { ...node, tone: "accent" as const } : node)),
    edges,
    pulses: edges.length ? [{ ...edges[edges.length - 1], kind }] : [],
    highlight: [last.id],
  };
}

const load = N("load", "랙 p95 부하", "10.5kW");
const cut = N("cut", "feed 하나", "끊음", "warn");
const rest = N("rest", "남은 경로", "허용 12kW");
const trip = N("trip", "보호 장치", "동작해 꺼짐", "warn");

export const POWER_INCIDENT_SHORT: ShortExplainerSpec = {
  id: "pc-incident",
  tag: "전력·냉각",
  question: "왜 랙이 꺼졌을까?",
  scenes: [
    { label: "정상", title: "두 경로를 합치면 넉넉해 보였다", subtitle: "(가정) p95 10.5kW", diagram: chain([load, cut]), takeaway: "정상일 때 버틴 랙에서 **feed 하나**를 끊었다", narration: "(가정) 랙 p95 부하는 10.5kW였고 A/B 두 경로를 합치면 넉넉했다. 여기서 feed 하나를 끊었다.", mentions: ["10.5kW", "feed 하나"] },
    { label: "몰림", title: "남은 경로에 순간 부하가 몰렸다", subtitle: "(가정) 허용 12kW", diagram: chain([load, cut, rest]), takeaway: "**남은 경로** 하나가 부하를 받는다", narration: "허용치가 12kW인 남은 경로에 순간 부하가 몰렸다.", mentions: ["남은 경로", "12kW"] },
    { label: "차단", title: "보호 장치가 동작해 랙이 꺼졌다", subtitle: "cable 두 개로는 부족하다", diagram: chain([load, cut, rest, trip]), takeaway: "**보호 장치**가 동작하면 이중화가 소용없다", narration: "순간 부하에 보호 장치가 동작했다. 남은 breaker·PDU·UPS와 냉각 경로가 같은 작업의 피크를 받아 내야 이중화다.", mentions: ["보호 장치"] },
  ],
};

const site = N("site", "시설 경로", "전원이 들어옴");
const server = N("server", "rack·서버", "계산과 fan");
const heat = N("heat", "열", "공기나 물에");
const out = N("out", "방출 설비", "밖으로 버림");
const weak = N("weak", "약한 경로", "운영 상한", "warn");

export const POWER_PATH_SHORT: ShortExplainerSpec = {
  id: "pc-path",
  tag: "전력·냉각",
  question: "전기는 어디로 갈까?",
  scenes: [
    { label: "전기", title: "전원은 시설 경로를 지나 서버에 들어온다", subtitle: "이름 붙이기 전의 경로", diagram: chain([site, server]), takeaway: "**시설 경로**에서 **rack·서버**로 들어온다", narration: "전원은 시설 경로를 지나 rack·서버에 들어온다.", mentions: ["시설 경로", "rack·서버"] },
    { label: "열", title: "쓴 에너지는 거의 전부 열이 된다", subtitle: "계산과 fan의 몫", diagram: chain([site, server, heat]), takeaway: "계산과 fan에 쓴 에너지는 거의 **열**이 된다", narration: "계산과 fan에 쓴 에너지는 거의 전부 열이 되어 공기나 물에 실린다.", mentions: ["열", "fan"] },
    { label: "방출", title: "열은 최종 방출 설비까지 나간다", subtitle: "실외로 버려야 끝난다", diagram: chain([site, server, heat, out]), takeaway: "열의 길은 **방출 설비**에서 끝난다", narration: "열은 최종 방출 설비까지 나간다.", mentions: ["방출 설비"] },
    { label: "상한", title: "가장 약한 남은 경로가 상한을 정한다", subtitle: "전기 경로·fan·pump 상실", diagram: chain([site, server, heat, out, weak]), takeaway: "상한은 **약한 경로**가 정한다", narration: "전기 경로나 fan·pump가 사라지면 두 흐름을 함께 다시 계산한다. 운영 상한은 정상 합계가 아니라 남은 약한 경로가 정한다.", mentions: ["약한 경로", "fan"] },
  ],
};

const cable = N("cable", "A/B cable", "두 개를 꽂음");
const up = N("up", "같은 상류", "독립이 아님", "warn");
const cap = N("cap", "랙 상한", "최소 허용치로");
const cool = N("cool", "냉각 상실", "fan·pump·CDU", "warn");

export const POWER_WHY_SHORT: ShortExplainerSpec = {
  id: "pc-why",
  tag: "전력·냉각",
  question: "앞이 통과면 끝일까?",
  scenes: [
    { label: "상류", title: "upstream이 같으면 독립 경로가 아니다", subtitle: "cable 수만으로는 모른다", diagram: chain([cable, up]), takeaway: "**A/B cable**이 **같은 상류**에 묶일 수 있다", narration: "A/B cable이 있어도 같은 상류에 묶이면 독립된 경로가 아니다.", mentions: ["A/B cable", "같은 상류"] },
    { label: "상한", title: "한쪽을 잃은 값으로 상한을 다시 계산한다", subtitle: "남는 최소 허용치", diagram: chain([cable, up, cap]), takeaway: "**랙 상한**은 남는 허용치로 정한다", narration: "한쪽을 잃은 뒤 남는 최소 허용치로 랙 상한을 다시 계산해야 한다.", mentions: ["랙 상한", "최소 허용치"] },
    { label: "냉각", title: "냉각도 하나가 빠진 상태를 본다", subtitle: "전력 부하와 같은 시간창", diagram: chain([cable, up, cap, cool]), takeaway: "**냉각 상실** 뒤 잔열의 길을 확인한다", narration: "fan·pump·door·CDU 가운데 하나가 빠지는 냉각 상실 뒤에 잔열이 어느 경로로 가는지를 전력 부하와 같은 시간창에서 본다.", mentions: ["냉각 상실", "fan", "CDU"] },
  ],
};

const feedin = N("feedin", "랙 전력", "나눠 보냄");
const pdu = N("pdu", "PDU·busway", "나누고 잰다", "store");
const ups = N("ups", "UPS·A/B feed", "끊김을 버팀", "store");
const air = N("air", "CRAH·RDHx", "열을 옮김", "store");
const dlc = N("dlc", "DLC·CDU", "열을 옮김", "store");

export const POWER_NAMES_SHORT: ShortExplainerSpec = {
  id: "pc-names",
  tag: "전력·냉각",
  question: "역할의 이름은?",
  scenes: [
    { label: "분배", title: "랙에 전력을 나누고 재는 장치", subtitle: "상류 허용치는 따로", diagram: chain([feedin, pdu]), takeaway: "**PDU·busway**의 outlet 합계는 상류 허용치와 다르다", narration: "랙에 전력을 나누고 재는 장치가 PDU·busway다. outlet 합계와 upstream breaker·phase의 허용치는 다르다.", mentions: ["PDU·busway"] },
    { label: "버팀", title: "전원 중단 사이를 버티는 경로", subtitle: "plug 두 개의 함정", diagram: chain([feedin, pdu, ups]), takeaway: "**UPS·A/B feed**도 failure domain을 확인한다", narration: "전원 중단 사이를 버티는 경로가 UPS·A/B feed다. plug가 두 개라고 failure domain이 저절로 독립되지는 않는다.", mentions: ["UPS·A/B feed"] },
    { label: "냉각", title: "공기나 물로 열을 옮기는 설비", subtitle: "물을 쓴다고 같지 않다", diagram: chain([feedin, pdu, ups, air, dlc]), takeaway: "**CRAH·RDHx**와 **DLC·CDU**는 구성이 다르다", narration: "공기나 물로 열을 옮기는 설비가 CRAH·RDHx와 DLC·CDU다. 열을 물로 옮긴다는 점이 같아도 RDHx와 cold-plate DLC는 같은 구성이 아니다.", mentions: ["CRAH·RDHx", "DLC·CDU"] },
  ],
};

const watt = N("watt", "입력 전력", "PSU에서 잼");
const room = N("room", "방의 열", "같은 크기");
const feed = N("feed", "남는 전력", "feed 상실 뒤");
const path = N("path", "냉각 경로", "칩에서 시설로");
const gate = N("gate", "채택 시험", "고장을 넣음");

export const POWER_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "pc-mech",
  tag: "전력·냉각",
  question: "안에서는 무엇을 볼까?",
  scenes: [
    { label: "입력", title: "먼저 서버에 실제로 들어간 전력을 잰다", subtitle: "입력 전력 절", diagram: chain([watt, room]), takeaway: "**입력 전력**이 곧 방의 열 예산이다", narration: "작업을 돌리며 잰 입력 전력으로 방의 열을 잡는다.", mentions: ["입력 전력", "방의 열"] },
    { label: "여유", title: "feed 하나를 잃은 뒤의 여유를 센다", subtitle: "랙 전원 이중화 절", diagram: chain([watt, room, feed]), takeaway: "**남는 전력**은 feed 상실 상태에서 센다", narration: "feed 상실 뒤의 남는 전력을 계산한다.", mentions: ["남는 전력", "feed 상실"] },
    { label: "열", title: "칩의 열이 시설까지 가는 길을 본다", subtitle: "냉각 경로 절", diagram: chain([watt, room, feed, path]), takeaway: "**냉각 경로**에서 막힌 구간을 찾는다", narration: "냉각 경로를 칩에서 시설로 따라가며 막힌 구간을 찾는다.", mentions: ["냉각 경로"] },
    { label: "판정", title: "고장을 넣은 시험으로 채택한다", subtitle: "release gate 절", diagram: chain([watt, room, feed, path, gate]), takeaway: "**채택 시험**은 고장을 넣고 본다", narration: "마지막 채택 시험에서는 고장을 넣고 전력·온도·작업 결과를 같은 시각에 적는다.", mentions: ["채택 시험"] },
  ],
};
