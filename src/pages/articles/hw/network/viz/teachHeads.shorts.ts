import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hw/network의 도입 수업 절(#incident·#path·#number·#why·#names·#mechanism) 머리 그림.
 * 숫자는 본문의 값이며 400Gb/s → 100Gb/s 협상은 (가정)이다.
 */
const N = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[0], y: R[0], tone });

/** 상자를 쓴 순서대로 ㄹ자 자리에 놓고 잇는다. 마지막에 더한 상자를 강조한다. */
const SPOTS = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2]] as const;
function chain(items: ShortNode[], kind: ShortPulseKind = "request"): ShortDiagram {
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

const design = N("design", "설계한 경로", "400Gb/s");
const nego = N("nego", "실제 협상", "100Gb/s", "warn");
const crc = N("crc", "CRC 오류", "재전송 증가", "warn");
const p99 = N("p99", "p99 지연", "길어짐");

export const NET_INCIDENT_SHORT: ShortExplainerSpec = {
  id: "net-incident",
  tag: "망 기초",
  question: "연결됐는데 왜 느릴까?",
  scenes: [
    { label: "협상", title: "연결됨 표시 뒤에서 속도가 낮게 맺어졌다", subtitle: "(가정) 400Gb/s 설계", diagram: chain([design, nego]), takeaway: "**실제 협상** 값은 100Gb/s였다", narration: "(가정) 양쪽 포트에는 연결됨이 떴다. 그런데 설계한 경로 400Gb/s가 실제 협상에서는 100Gb/s로 맺어졌다.", mentions: ["실제 협상", "설계한 경로", "100Gb/s"] },
    { label: "오류", title: "CRC 오류와 재전송이 함께 늘었다", subtitle: "다시 보내는 만큼 늦어진다", diagram: chain([design, nego, crc]), takeaway: "**CRC 오류**와 재전송이 겹쳤다", narration: "낮은 속도에 더해 CRC 오류와 재전송 증가가 나타났다. 같은 data를 다시 보내는 시간이 붙는다.", mentions: ["CRC 오류", "재전송 증가"] },
    { label: "p99", title: "애플리케이션의 p99가 길어졌다", subtitle: "경로를 따라가며 찾는다", diagram: chain([design, nego, crc, p99]), takeaway: "**p99 지연**의 자리는 경로를 따라 찾는다", narration: "결과로 p99 지연이 길어졌다. message는 host 통로와 NIC, 여러 switch를 지나 상대 process에서 끝나므로 어디서 기다렸는지를 따라가야 한다.", mentions: ["p99 지연"] },
  ],
};
const data = N("data", "보낼 data", "작게 잘림");
const way = N("way", "다음 길", "interface 선택");
const queue = N("queue", "출구 queue", "flow가 몰림");
const redo = N("redo", "다시 보냄", "속도도 늦춤");
const done = N("done", "상대의 확인", "완료 시각");

export const NET_PATH_SHORT: ShortExplainerSpec = {
  id: "net-path",
  tag: "망 기초",
  question: "데이터는 어디를 지날까?",
  scenes: [
    { label: "자르기", title: "데이터가 작은 단위로 나뉘어 다음 경로를 따른다", subtitle: "이름 붙이기 전의 경로", diagram: chain([data, way], "payload"), takeaway: "**보낼 data**마다 **다음 길**이 정해진다", narration: "보낼 data는 작은 단위로 잘려 interface와 다음 길을 고른다.", mentions: ["보낼 data", "다음 길"] },
    { label: "대기", title: "같은 출구에 몰리면 줄이 선다", subtitle: "여러 flow가 한 곳으로", diagram: chain([data, way, queue], "payload"), takeaway: "**출구 queue**에서 기다림이 생긴다", narration: "여러 flow가 같은 출구에 몰리면 출구 queue가 생긴다.", mentions: ["출구 queue"] },
    { label: "재전송", title: "오류나 혼잡을 만나면 다시 보낸다", subtitle: "속도를 늦추기도 한다", diagram: chain([data, way, queue, redo]), takeaway: "**다시 보냄**도 완료 시간에 들어간다", narration: "오류나 혼잡을 만나면 다시 보냄이 일어나거나 속도를 늦춘다.", mentions: ["다시 보냄"] },
    { label: "확인", title: "상대가 받았다는 확인까지가 한 번이다", subtitle: "application 시각 · port counter", diagram: chain([data, way, queue, redo, done]), takeaway: "**상대의 확인** 시각과 counter를 나란히 놓는다", narration: "상대의 확인이 돌아온 application 완료 시각과 port counter를 같은 구간에 놓는다.", mentions: ["상대의 확인", "완료 시각"] },
  ],
};

const wire = N("wire", "400Gb/s", "선로 표기값");
const byte = N("byte", "50GB/s", "8로 나눈 값");
const cost = N("cost", "아직 안 뺀 것", "framing·제어", "muted");
const low = N("low", "100Gb/s 협상", "12.5GB/s", "warn");

export const NET_NUMBER_SHORT: ShortExplainerSpec = {
  id: "net-number",
  tag: "망 기초",
  question: "400Gb/s는 몇 GB?",
  scenes: [
    { label: "나누기", title: "비트를 바이트로 환산하면 초당 50GB다", subtitle: "400 ÷ 8", diagram: chain([wire, byte]), takeaway: "**400Gb/s**는 **50GB/s**다", narration: "400Gb/s를 8로 나누면 50GB/s다. 선로에 적힌 값이다.", mentions: ["400Gb/s", "50GB/s"] },
    { label: "빠진 값", title: "아직 빼지 않은 비용이 있다", subtitle: "protocol·동시 traffic", diagram: chain([wire, byte, cost]), takeaway: "50GB/s는 **아직 안 뺀 것**이 남은 값이다", narration: "framing·protocol·흐름 제어와 동시 traffic은 아직 안 뺀 것이다.", mentions: ["아직 안 뺀 것"] },
    { label: "협상", title: "100Gb/s로 맺으면 출발점이 줄어든다", subtitle: "100 ÷ 8", diagram: chain([wire, byte, cost, low]), takeaway: "**100Gb/s 협상**이면 **12.5GB/s**에서 출발한다", narration: "100Gb/s 협상이 되면 출발점부터 12.5GB/s로 줄어든다.", mentions: ["100Gb/s 협상", "12.5GB/s"] },
  ],
};

const up = N("up", "Link UP", "신호가 오감");
const fit = N("fit", "남은 관문", "속도·경로·MTU");
const app = N("app", "요청 성공", "application");
const tail = N("tail", "가장 늦은 flow", "합계에 가려짐", "warn");

export const NET_WHY_SHORT: ShortExplainerSpec = {
  id: "net-why",
  tag: "망 기초",
  question: "UP이면 끝난 걸까?",
  scenes: [
    { label: "UP", title: "UP은 신호가 오간다는 뜻에 가깝다", subtitle: "그 뒤가 남아 있다", diagram: chain([up, fit]), takeaway: "**Link UP** 뒤에도 **남은 관문**이 있다", narration: "Link UP은 두 끝이 신호를 주고받는다는 정도의 뜻이다. 속도·경로·MTU는 남은 관문이다.", mentions: ["Link UP", "남은 관문"] },
    { label: "성공", title: "경로가 맞아도 요청 성공은 따로 본다", subtitle: "application의 결과", diagram: chain([up, fit, app]), takeaway: "**요청 성공**은 마지막에 확인한다", narration: "설정이 맞아도 요청 성공은 application에서 따로 확인한다.", mentions: ["요청 성공", "application"] },
    { label: "tail", title: "합계 처리량은 느린 한 흐름을 가린다", subtitle: "Traffic matrix와 함께", diagram: chain([up, fit, app, tail]), takeaway: "**가장 늦은 flow**를 따로 본다", narration: "Aggregate 처리량은 incast와 가장 늦은 flow의 tail을 가릴 수 있다.", mentions: ["가장 늦은 flow"] },
  ],
};

const frame = N("frame", "Frame 옮기기", "가까운 상대로");
const eth = N("eth", "Ethernet link", "가까운 상대로", "store");
const table = N("table", "Routing table", "다음 길 선택", "store");
const cc = N("cc", "Queue", "혼잡 제어", "store");

export const NET_NAMES_SHORT: ShortExplainerSpec = {
  id: "net-names",
  tag: "망 기초",
  question: "역할의 이름은?",
  scenes: [
    { label: "link", title: "가까운 상대로 옮기는 규칙", subtitle: "Frame 전달", diagram: chain([frame, eth]), takeaway: "**Ethernet link** 속도는 goodput과 다르다", narration: "Frame을 가까운 상대로 옮기는 규칙이 Ethernet link다. link rate와 application goodput은 같지 않다.", mentions: ["Ethernet link"] },
    { label: "route", title: "다음 길을 고르는 표", subtitle: "목적지에 맞춰", diagram: chain([frame, eth, table]), takeaway: "**Routing table**의 왕복 길은 다를 수 있다", narration: "목적지에 맞는 다음 길은 Routing table이 고른다. 가는 길과 돌아오는 길이 대칭이라는 보장은 없다.", mentions: ["Routing table"] },
    { label: "queue", title: "여러 흐름이 기다리는 완충 공간", subtitle: "Queue·congestion control", diagram: chain([frame, eth, table, cc]), takeaway: "**Queue**는 drop 없이도 tail을 늘린다", narration: "여러 flow가 기다리는 곳이 Queue다. drop이 없어도 tail latency와 head-of-line blocking이 생길 수 있다.", mentions: ["Queue"] },
  ],
};

const load = N("load", "트래픽 표", "누가 누구에게");
const good = N("good", "goodput", "실제 전송률");
const link = N("link", "링크 조건", "양 끝이 같게");
const fabric = N("fabric", "leaf-spine", "uplink 합");
const watch = N("watch", "counter", "p99와 대조");

export const NET_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "net-mech",
  tag: "망 기초",
  question: "안에서는 무엇을 볼까?",
  scenes: [
    { label: "트래픽", title: "먼저 보내는 모양과 실제 속도를 잰다", subtitle: "서버 네트워크 절", diagram: chain([load, good]), takeaway: "**트래픽 표**와 goodput부터 잡는다", narration: "누가 누구에게 보내는지 트래픽 표를 만들고 goodput을 잰다.", mentions: ["트래픽 표", "goodput"] },
    { label: "링크", title: "양 끝의 링크 조건을 맞춘다", subtitle: "Ethernet 절", diagram: chain([load, good, link]), takeaway: "**링크 조건**은 양 끝에서 같아야 한다", narration: "lane·PHY·FEC·module·매체의 링크 조건을 양 끝에서 맞춘다.", mentions: ["링크 조건"] },
    { label: "fabric", title: "여러 링크가 모이면 상향 링크의 대역폭을 합산한다", subtitle: "leaf-spine", diagram: chain([load, good, link, fabric]), takeaway: "**leaf-spine**은 장애 상태까지 계산한다", narration: "leaf-spine에서는 host 용량과 살아 있는 uplink 합을 견준다.", mentions: ["leaf-spine", "uplink 합"] },
    { label: "판정", title: "같은 구간의 카운터와 p99로 판정한다", subtitle: "CRC·FEC·drop·재전송", diagram: chain([load, good, link, fabric, watch]), takeaway: "**counter**를 p99와 함께 읽는다", narration: "가동한 뒤에는 CRC·FEC·drop·retransmit counter를 payload 완료율, p99와 함께 본다.", mentions: ["counter", "p99"] },
  ],
};
