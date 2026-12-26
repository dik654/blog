// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 ethernet, 장면 10 field-lab
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/network(카탈로그 route gpu/hw-network). 39장 between-servers 장 그림의 "망 기초" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "메시지 하나"는 장 그림과 같은 이름·자리(C0·R0)·색(accent, request 점)이다.
 * 질문 하나: 얼마를 보내고 어디서 막힐까? 숫자는 글의 값이며 400→100Gb/s 협상과 80GB·1.1초는 (가정)이다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "서버 사이"], origin: { x: 222, y: 25 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const req = N("req", "메시지 하나", "서버 밖으로", 0, 0, "accent");
const link = N("link", "링크 UP", "100Gb/s 협상", 0, 1, "warn");
const queue = N("queue", "출구 queue", "기다림·재전송", 1, 1);
const rate = N("rate", "선로 표기값", "12.5GB/s", 1, 0);
const route = N("route", "주소와 길", "상대를 정함", 1, 2);
const peer = N("peer", "상대 process", "payload 받음", 0, 2);
const check = N("check", "counter·p99", "같은 구간", 1, 3);
const matrix = N("matrix", "트래픽 표", "누가 누구에게", 1, 0);
const goodput = N("goodput", "goodput", "72.7GB/s", 1, 2);
const chain = N("chain", "링크 조건", "lane·FEC·매체", 0, 3);
const leaf = N("leaf", "leaf-spine", "장애 때 1.33:1", 1, 3);

/** 같은 상자에 이번 장면의 이름·역할을 덧씌운다. */
const as = (node: ShortNode, patch: Partial<ShortNode>): ShortNode => ({ ...node, ...patch });

const E = (from: string, to: string) => ({ from, to });

/** nodes에 없는 상자를 가리키는 선은 빼고 그린다. 첫 강조 상자로 들어오는 선에 점을 띄운다. */
function diagram(nodes: ShortNode[], edges: { from: string; to: string }[], highlight: string[], kind: "request" | "payload" = "request") {
  const into = edges.find((edge) => edge.to === highlight[0]) ?? edges[edges.length - 1];
  return {
    nodes: nodes.map((node) => (highlight.includes(node.id) && node.tone === "base" ? { ...node, tone: "accent" as const } : node)),
    edges,
    pulses: [{ ...into, kind }],
    zoom: ZOOM,
    highlight,
  };
}

const PATH = [E("req", "link"), E("link", "queue")];
const RATE = [...PATH, E("queue", "rate")];
const GATES = [...RATE, E("queue", "route"), E("route", "peer")];
const INSIDE = [...GATES, E("route", "check")];
const LOAD = [...PATH, E("queue", "matrix"), E("queue", "goodput"), E("goodput", "peer"), E("goodput", "check")];
const WIRE = [...PATH, E("queue", "matrix"), E("queue", "goodput"), E("goodput", "peer"), E("peer", "chain"), E("chain", "leaf")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-hw-net",
  tag: "망 기초",
  question: "얼마를 보내고 어디서 막힐까?",
  scenes: [
    {
      label: "사건",
      title: "400Gb/s로 설계한 길이 100Gb/s로 맺어졌다",
      subtitle: "(가정) 화면에는 연결됨",
      diagram: diagram([req, link], [E("req", "link")], ["link"]),
      takeaway: "**링크 UP**은 설계한 속도를 보장하지 않는다",
      narration: "(가정) 양쪽 포트에는 연결됨이 떴지만 400Gb/s로 설계한 경로가 100Gb/s로 협상됐다. 메시지 하나가 지날 길에서 CRC 오류와 재전송이 늘고 p99도 길어졌다.",
      mentions: ["링크 UP", "100Gb/s", "메시지 하나"],
    },
    {
      label: "경로",
      title: "잘린 data는 길을 고르고 줄을 선다",
      subtitle: "이름 붙이기 전의 경로",
      diagram: diagram([req, link, queue], PATH, ["queue"], "payload"),
      takeaway: "몰리면 **출구 queue**에서 기다린다",
      narration: "메시지 하나는 작게 잘려 다음 길을 고른다. 여러 flow가 몰리면 출구 queue가 생기고, 오류나 혼잡을 만나면 재전송하거나 속도를 늦춘다.",
      mentions: ["메시지 하나", "출구 queue", "재전송"],
    },
    {
      label: "숫자",
      title: "400Gb/s는 50GB/s, 100Gb/s면 12.5GB/s다",
      subtitle: "선로에 적힌 값",
      diagram: diagram([req, link, queue, rate], RATE, ["rate"]),
      takeaway: "**선로 표기값**부터 12.5GB/s로 줄어든다",
      narration: "400Gb/s를 8로 나누면 50GB/s다. 100Gb/s로 협상되면 선로 표기값은 12.5GB/s가 된다. framing과 동시 traffic은 아직 빼지 않았다.",
      mentions: ["선로 표기값", "12.5GB/s", "100Gb/s"],
    },
    {
      label: "세 관문",
      title: "메시지는 세 관문을 차례로 지난다",
      subtitle: "상대 · 길 · 받기",
      diagram: diagram([req, link, queue, rate, route, peer], GATES, ["route", "peer"]),
      takeaway: "**상대 process**가 받아야 끝난다",
      narration: "먼저 주소와 길이 상대를 정하고, 링크와 여러 갈래 길을 지난 뒤, 상대 process가 payload를 마저 받는다.",
      mentions: ["주소와 길", "상대 process"],
    },
    {
      label: "따로",
      title: "앞 관문을 지났다고 끝난 것은 아니다",
      subtitle: "UP · 경로 · 성공",
      diagram: diagram([req, as(link, { role: "신호만 확인" }), queue, rate, route, peer], GATES, ["link"]),
      takeaway: "**링크 UP** 뒤의 속도·경로·성공은 따로 본다",
      narration: "링크 UP은 두 끝이 신호를 주고받는다는 정도의 뜻이다. 속도·경로·MTU가 맞는지, 상대 process까지 성공하는지는 남은 관문이다.",
      mentions: ["링크 UP", "상대 process"],
    },
    {
      label: "이름",
      title: "역할에 표준 이름을 하나씩 붙인다",
      subtitle: "link · table · queue",
      diagram: diagram(
        [req, as(link, { label: "Ethernet link", role: "가까운 상대로", tone: "store" }), as(queue, { label: "Queue", role: "혼잡 제어", tone: "store" }), rate, as(route, { label: "Routing table", role: "다음 길 선택", tone: "store" }), peer],
        GATES,
        ["link", "route", "queue"],
      ),
      takeaway: "**Ethernet link** 속도와 실제 전송률은 다르다",
      narration: "Frame을 옮기는 규칙은 Ethernet link, 다음 길을 고르는 표는 Routing table, 기다리는 공간은 Queue와 congestion control이다.",
      mentions: ["Ethernet link", "Routing table", "Queue"],
    },
    {
      label: "내부",
      title: "판정은 같은 traffic에서 counter까지 본다",
      subtitle: "세 관문의 안쪽",
      diagram: diagram([req, link, queue, rate, route, peer, check], INSIDE, ["check"]),
      takeaway: "**counter·p99**를 같은 구간에 놓는다",
      narration: "속도를 판정할 때는 같은 트래픽에서 payload 완료율과 counter·p99를 함께 본다. 여기서부터 내부 구조와 계산으로 내려간다.",
      mentions: ["counter·p99", "payload"],
      textOnly: ["payload"],
    },
    {
      label: "트래픽",
      title: "누가 누구에게 보내는지 세고 goodput을 잰다",
      subtitle: "Traffic matrix · 유효 전송률",
      diagram: diagram([req, link, queue, matrix, peer, goodput, check], LOAD, ["matrix", "goodput"], "payload"),
      takeaway: "**트래픽 표**를 만들고 **goodput**으로 잰다",
      narration: "상대와 크기, 동시에 몰리는 흐름을 트래픽 표에 적는다. 800Gb/s의 상한은 100GB/s지만 80GB를 1.1초에 옮겼다면(가정) goodput은 72.7GB/s다.",
      mentions: ["트래픽 표", "goodput", "72.7GB/s"],
    },
    {
      label: "Ethernet",
      title: "양 끝 조건을 맞추고 uplink 합을 잰다",
      subtitle: "Compatibility · Oversubscription",
      diagram: diagram([req, link, queue, matrix, peer, goodput, chain, leaf], WIRE, ["chain", "leaf"]),
      takeaway: "**링크 조건**을 맞춰도 **leaf-spine**은 따로 계산한다",
      narration: "lane·PHY·FEC·module·매체의 링크 조건이 양 끝에서 맞아야 한다. leaf-spine은 host 8×100G와 uplink 4×200G면 1.00:1이지만 하나가 빠지면 1.33:1이다.",
      mentions: ["링크 조건", "leaf-spine", "1.33:1"],
    },
    {
      label: "드릴",
      title: "명령 출력으로 속도와 오류를 가린다",
      subtitle: "link에서 앱까지",
      diagram: {
        nodes: [req, N("ok", "400000Mb/s", "CRC 증가 0", 1, 0), N("bad", "100000Mb/s", "CRC +8240", 1, 1, "warn")],
        edges: [{ from: "req", to: "ok" }, { from: "ok", to: "bad" }],
        pulses: [{ from: "ok", to: "bad", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ok", "bad"],
      },
      takeaway: "**100000Mb/s**면 앱보다 물리 link를 먼저 고친다",
      footnote: "예시 출력이며 실측이 아니다",
      narration: "메시지 하나가 지나는 link를 명령으로 읽는다. 정상 예시는 400000Mb/s에 CRC 증가 0이고, 실패 예시는 100000Mb/s에 CRC +8240이다.",
      mentions: ["메시지 하나", "400000Mb/s", "CRC 증가 0", "100000Mb/s", "CRC +8240"],
    },
  ],
};
