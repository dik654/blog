import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: overview(1분 요약, 여섯 칸) → scope(범위) → reach-split(어디까지 되는가) → ping-limits(ping이 말하지 않는 것)
 *           → port-up(포트는 Up인데).
 * 공유 주소: 내 서버 10.0.10.25/24, 게이트웨이 10.0.10.1, 외부 IP 203.0.113.10(문서용 대역), 이름 app.example.com.
 * 분홍 원은 확인하려고 보내는 작은 요청, 하늘색 네모는 돌아온 답이나 실제 데이터다.
 */

// ── 1분 요약: 여섯 칸 ────────────────────────────────────────────
// 왼쪽 칸을 내려가며 범위 → 물리 → IP·VLAN·ARP → 게이트웨이, 아래에서 오른쪽으로 넘어가 방화벽·NAT → (위로) DNS·앱.
const O_NODES: readonly ShortNode[] = [
  { id: "scope", label: "범위", role: "누가·언제부터", x: C[0], y: R[0], tone: "accent" },
  { id: "phy", label: "물리", role: "링크 불·케이블", x: C[0], y: R[1] },
  { id: "l2", label: "IP·VLAN·ARP", role: "주소·이웃 MAC", x: C[0], y: R[2] },
  { id: "gw", label: "게이트웨이", role: "밖으로 가는 경로", x: C[0], y: R[3] },
  { id: "fw", label: "방화벽·NAT", role: "통과·주소 변환", x: C[1], y: R[3] },
  { id: "app", label: "DNS·앱", role: "이름·포트·응답", x: C[1], y: R[2], tone: "store" },
];
const O_EDGES: readonly ShortEdge[] = [
  { from: "scope", to: "phy", label: "좁힌 뒤" },
  { from: "phy", to: "l2", label: "링크 있음" },
  { from: "l2", to: "gw", label: "주소 있음" },
  { from: "gw", to: "fw" },
  { from: "fw", to: "app", label: "통과" },
];

export const ORDER_SHORT: ShortExplainerSpec = {
  id: "netfault-order",
  tag: "망 고장 좁히기 · 1분 요약",
  question: "'인터넷이 안 된다'는 말을 어떤 순서로 좁혀 갈까?",
  scenes: [
    {
      label: "범위",
      title: "먼저 누가 언제부터인지 묻습니다",
      subtitle: "장비를 만지기 전에 하는 일입니다",
      diagram: grow(O_NODES, O_EDGES, 2, { highlight: ["scope"] }),
      takeaway: "**범위**부터 정합니다: 누가·언제부터 안 되나",
      narration: "첫 칸은 범위입니다. 한 사람인지 여럿인지, 누가·언제부터 안 되는지를 먼저 묻고 그다음 칸인 물리로 내려갑니다.",
      mentions: ["범위", "누가·언제부터", "물리"],
    },
    {
      label: "물리",
      title: "선이 살아 있는지 봅니다",
      subtitle: "가장 아래층부터 확인합니다",
      diagram: grow(O_NODES, O_EDGES, 2),
      takeaway: "범위를 좁힌 뒤 **링크 불·케이블**을 봅니다",
      narration: "범위를 좁힌 뒤에는 물리를 봅니다. 링크 불·케이블처럼 눈으로 확인되는 것이 먼저입니다.",
      mentions: ["범위", "좁힌 뒤", "물리", "링크 불·케이블"],
    },
    {
      label: "주소",
      title: "주소와 이웃을 봅니다",
      subtitle: "선이 살아도 주소가 없으면 말을 못 겁니다",
      diagram: grow(O_NODES, O_EDGES, 3),
      takeaway: "링크 있음 → **IP·VLAN·ARP**: 주소를 받았고 이웃 MAC을 아나",
      narration: "링크 있음을 확인했으면 IP·VLAN·ARP 칸입니다. 내 주소가 있는지, 같은 망 이웃 MAC을 알아냈는지 봅니다.",
      mentions: ["링크 있음", "IP·VLAN·ARP", "이웃 MAC"],
    },
    {
      label: "경로",
      title: "밖으로 나가는 문을 봅니다",
      subtitle: "같은 망 밖은 모두 이 문을 지납니다",
      diagram: grow(O_NODES, O_EDGES, 4),
      takeaway: "주소 있음 → **게이트웨이**에 닿고 밖으로 가는 경로가 있나",
      narration: "주소 있음을 확인했으면 게이트웨이 칸입니다. 게이트웨이에 닿는지, 밖으로 가는 경로가 표에 있는지 봅니다.",
      mentions: ["주소 있음", "게이트웨이", "밖으로 가는 경로"],
    },
    {
      label: "경계",
      title: "경계 장비가 통과시키는지 봅니다",
      subtitle: "경로가 있어도 여기서 버려질 수 있습니다",
      diagram: grow(O_NODES, O_EDGES, 5),
      takeaway: "경로 다음은 **방화벽·NAT**: 통과와 주소 변환",
      narration: "게이트웨이 너머에는 방화벽·NAT가 있습니다. 정책이 통과시키는지, 나갈 때 주소 변환이 되는지 봅니다.",
      mentions: ["게이트웨이", "방화벽·NAT", "주소 변환"],
    },
    {
      label: "이름과 앱",
      title: "마지막이 이름과 앱입니다",
      subtitle: "아래 칸이 모두 통과한 뒤에 봅니다",
      diagram: grow(O_NODES, O_EDGES, 6),
      takeaway: "통과 → **DNS·앱**: 이름·포트·응답",
      narration: "방화벽·NAT 통과를 확인했으면 DNS·앱 칸입니다. 이름이 주소로 바뀌는지, 포트가 열려 있는지, 응답이 오는지 봅니다.",
      mentions: ["방화벽·NAT", "통과", "DNS·앱", "이름·포트·응답"],
    },
    {
      label: "멈춘 칸",
      title: "처음 실패한 칸에서 멈춥니다",
      subtitle: "그 위 칸의 실패는 대부분 따라온 증상입니다",
      diagram: grow(O_NODES, O_EDGES, 6, {
        marks: [
          { x: 222, y: 28, text: "처음 실패한 칸", tone: "accent", anchor: "middle" },
          { x: 222, y: 50, text: "= 원인이 있는 곳", tone: "accent", anchor: "middle" },
        ],
        highlight: ["l2"],
      }),
      takeaway: "**처음 실패한 칸**이 원인이 있는 곳입니다",
      narration: "여섯 칸을 아래에서 위로 올라가다 처음 실패한 칸에서 멈춥니다. 예를 들어 IP·VLAN·ARP에서 막혔다면 그 위의 DNS·앱 실패는 따라온 증상입니다.",
      mentions: ["처음 실패한 칸", "IP·VLAN·ARP", "DNS·앱"],
    },
  ],
};

// ── a. 범위 ─────────────────────────────────────────────────────
const SC_NODES: readonly ShortNode[] = [
  { id: "one", label: "한 사람만", role: "PC·케이블·포트", x: C[0], y: R[0] },
  { id: "floor", label: "한 층 전부", role: "층 스위치·VLAN", x: C[0], y: R[1] },
  { id: "all", label: "전체", role: "게이트웨이·회선", x: C[0], y: R[2], tone: "warn" },
  { id: "when", label: "언제부터", role: "시각을 적음", x: C[1], y: R[0] },
  { id: "chg", label: "변경 기록", role: "직전 작업 찾기", x: C[1], y: R[1], tone: "store" },
];
const SC_EDGES: readonly ShortEdge[] = [
  { from: "one", to: "floor", label: "더 넓으면" },
  { from: "floor", to: "all", label: "더 넓으면" },
  { from: "when", to: "chg" },
];

export const SCOPE_SHORT: ShortExplainerSpec = {
  id: "netfault-scope",
  tag: "a · 범위부터",
  question: "신고의 범위가 볼 장비를 어떻게 정할까?",
  scenes: [
    {
      label: "한 사람",
      title: "한 사람이면 그 사람 가까이를 봅니다",
      subtitle: "옆자리는 되는지부터 묻습니다",
      diagram: grow(SC_NODES, SC_EDGES, 2, { highlight: ["one"] }),
      takeaway: "한 사람만 안 되면 **PC·케이블·포트**",
      narration: "한 사람만 안 되면 그 사람의 PC·케이블·포트를 봅니다. 옆자리까지 안 된다면 한 층 전부인지로 넓혀 묻습니다.",
      mentions: ["한 사람만", "PC·케이블·포트", "한 층 전부"],
    },
    {
      label: "한 층",
      title: "여럿이면 함께 쓰는 장비를 봅니다",
      subtitle: "공통으로 지나는 곳이 후보입니다",
      diagram: grow(SC_NODES, SC_EDGES, 2),
      takeaway: "한 층 전부면 **층 스위치·VLAN**",
      narration: "한 층 전부가 안 되면 그 층이 함께 쓰는 층 스위치·VLAN이 후보입니다. 한 사람만 볼 때의 PC는 후보에서 빠집니다.",
      mentions: ["한 층 전부", "층 스위치·VLAN", "한 사람만"],
    },
    {
      label: "전체",
      title: "모두면 가장 위의 공용 장비입니다",
      subtitle: "범위가 넓을수록 위에서부터 봅니다",
      diagram: grow(SC_NODES, SC_EDGES, 3),
      takeaway: "전체가 안 되면 **게이트웨이·회선**부터",
      narration: "전체가 안 되면 모두가 지나는 게이트웨이·회선부터 봅니다. 범위가 넓을수록 공용 장비에서 시작합니다.",
      mentions: ["전체", "게이트웨이·회선"],
    },
    {
      label: "시각",
      title: "언제부터인지 시각을 적습니다",
      subtitle: "'아까부터'를 몇 시 몇 분으로 바꿉니다",
      diagram: grow(SC_NODES, SC_EDGES, 4),
      takeaway: "**언제부터**인지 시각을 적어야 로그와 맞춰 볼 수 있습니다",
      narration: "두 번째 질문은 언제부터 안 됐느냐입니다. 시각을 적어 두어야 장비 로그와 그래프에서 같은 순간을 찾습니다.",
      mentions: ["언제부터", "시각을"],
    },
    {
      label: "바뀐 것",
      title: "그 시각 직전에 바뀐 것을 찾습니다",
      subtitle: "고장의 상당수는 변경 직후에 납니다",
      diagram: grow(SC_NODES, SC_EDGES, 5),
      takeaway: "**변경 기록**에서 직전 작업 찾기가 가장 빠른 단서입니다",
      narration: "그 시각 바로 앞의 변경 기록을 봅니다. 직전 작업 찾기에서 설정 변경이나 케이블 작업이 나오면 그것부터 의심합니다.",
      mentions: ["변경 기록", "직전 작업 찾기"],
    },
  ],
};

// ── b. 어디까지 되는가 ───────────────────────────────────────────
const SP_NODES: readonly ShortNode[] = [
  { id: "host", label: "내 서버", role: "10.0.10.25", x: C[0], y: R[0] },
  { id: "gw", label: "게이트웨이", role: "10.0.10.1", x: C[0], y: R[1] },
  { id: "nat", label: "방화벽·NAT", role: "정책·주소 변환", x: C[0], y: R[2] },
  { id: "up", label: "상위 회선", role: "기본 경로", x: C[0], y: R[3] },
  { id: "ext", label: "외부 IP", role: "203.0.113.10", x: C[1], y: R[3], tone: "accent" },
  { id: "dns", label: "해석기", role: "이름 → IP", x: C[1], y: R[1], tone: "store" },
  { id: "alt", label: "다른 해석기", role: "dig @로 비교", x: C[1], y: R[2], tone: "muted" },
];
const SP_EDGES: readonly ShortEdge[] = [
  { from: "host", to: "gw", label: "ping 됨" },
  { from: "gw", to: "nat" },
  { from: "nat", to: "up" },
  { from: "up", to: "ext" },
  { from: "host", to: "dns" },
  { from: "dns", to: "alt", dir: "none", dashed: true },
];

export const SPLIT_SHORT: ShortExplainerSpec = {
  id: "netfault-reach-split",
  tag: "b · 어디까지 되는가",
  question: "게이트웨이까지만 될 때와 이름만 안 될 때, 남은 후보는 무엇일까?",
  scenes: [
    {
      label: "첫 구간",
      title: "게이트웨이까지 되면 내 구간은 정상입니다",
      subtitle: "선, 주소, 이웃 찾기가 모두 통과했다는 뜻",
      diagram: grow(SP_NODES, SP_EDGES, 2, {
        pulses: [
          { from: "host", to: "gw", kind: "request" },
          { from: "gw", to: "host", kind: "payload", delay: 0.8 },
        ],
      }),
      takeaway: "게이트웨이에 **ping 됨** = 내 서버 쪽 세 칸은 통과",
      narration: "내 서버에서 게이트웨이로 ping이 된다면 선, 주소, 이웃 찾기는 통과입니다. 남은 것은 게이트웨이 너머입니다.",
      mentions: ["내 서버", "게이트웨이", "ping 됨"],
    },
    {
      label: "경계",
      title: "첫 후보는 경계 장비입니다",
      subtitle: "나가는 정책이 없거나 주소를 바꿔 주지 않거나",
      diagram: grow(SP_NODES, SP_EDGES, 3),
      takeaway: "후보 하나: **방화벽·NAT**의 정책·주소 변환",
      narration: "게이트웨이 다음은 방화벽·NAT입니다. 나가는 정책이 없거나 사설 주소의 주소 변환이 빠지면 밖에서 답이 돌아오지 못합니다.",
      mentions: ["게이트웨이", "방화벽·NAT", "주소 변환"],
    },
    {
      label: "기본 경로",
      title: "둘째 후보는 그 너머의 경로입니다",
      subtitle: "게이트웨이가 밖으로 가는 길을 잃었을 수 있습니다",
      diagram: grow(SP_NODES, SP_EDGES, 4),
      takeaway: "후보 둘: **상위 회선**과 기본 경로",
      narration: "방화벽·NAT가 통과시켜도 상위 회선이 죽었거나 기본 경로가 사라졌으면 나가지 못합니다. 몇 번째 장비에서 멈추는지를 봅니다.",
      mentions: ["방화벽·NAT", "상위 회선", "기본 경로"],
    },
    {
      label: "TCP로도",
      title: "외부 IP는 TCP로도 두드립니다",
      subtitle: "밖의 장비가 ping에만 답하지 않을 수 있습니다",
      diagram: grow(SP_NODES, SP_EDGES, 5, {
        pulses: [{ from: "up", to: "ext", kind: "request" }],
      }),
      takeaway: "**외부 IP** 203.0.113.10은 ping과 TCP 연결 둘 다로 확인합니다",
      narration: "외부 IP 203.0.113.10에 ping이 안 되어도 TCP 연결은 될 수 있습니다. 둘 다 안 될 때 상위 회선까지의 후보를 의심합니다.",
      mentions: ["외부 IP", "203.0.113.10", "상위 회선"],
    },
    {
      label: "이름만 실패",
      title: "IP는 되고 이름만 안 되면 해석기입니다",
      subtitle: "길은 멀쩡하고 주소록이 문제입니다",
      diagram: grow(SP_NODES, SP_EDGES, 6, {
        pulses: [
          { from: "host", to: "dns", kind: "request" },
          { from: "dns", to: "host", kind: "payload", delay: 0.9 },
        ],
      }),
      takeaway: "외부 IP는 되는데 이름이 안 되면 **해석기** 쪽입니다",
      narration: "외부 IP로는 되는데 이름으로 안 되면 경로가 아니라 해석기 문제입니다. 내 서버가 해석기에 닿는지, 답이 맞는지를 봅니다.",
      mentions: ["외부 IP", "해석기", "내 서버"],
    },
    {
      label: "견주기",
      title: "다른 해석기에 같은 이름을 묻습니다",
      subtitle: "해석기가 문제인지 기록이 문제인지 가릅니다",
      diagram: grow(SP_NODES, SP_EDGES, 7),
      takeaway: "**다른 해석기**만 맞으면 내 해석기, 둘 다 틀리면 기록 문제",
      narration: "다른 해석기에 dig @로 같은 이름을 물어 답을 견줍니다. 그쪽만 맞으면 내 해석기가, 둘 다 틀리면 등록된 기록이 문제입니다.",
      mentions: ["다른 해석기", "dig @", "해석기"],
    },
  ],
};

// ── c. ping이 말하지 않는 것 ─────────────────────────────────────
const PG_NODES: readonly ShortNode[] = [
  { id: "ping", label: "ping 성공", role: "작은 ICMP 왕복", x: C[0], y: R[0], tone: "store" },
  { id: "tcp", label: "TCP 443", role: "포트가 열렸나", x: C[0], y: R[1] },
  { id: "big", label: "큰 패킷", role: "경로 MTU가 맞나", x: C[0], y: R[2] },
  { id: "slow", label: "늦은 답", role: "장비가 뒤로 미룸", x: C[1], y: R[0], tone: "muted" },
  { id: "one", label: "묶음 선 하나", role: "일부 흐름만 실패", x: C[1], y: R[1], tone: "warn" },
  { id: "loss", label: "손실 1%", role: "전송이 느려짐", x: C[1], y: R[2], tone: "warn" },
];
const PG_EDGES: readonly ShortEdge[] = [
  { from: "ping", to: "tcp", dashed: true, dir: "none" },
  { from: "tcp", to: "big", dashed: true, dir: "none" },
  { from: "ping", to: "slow", dashed: true, dir: "none" },
  { from: "slow", to: "one", dashed: true, dir: "none" },
  { from: "one", to: "loss", dashed: true, dir: "none" },
];

export const PING_SHORT: ShortExplainerSpec = {
  id: "netfault-ping-limits",
  tag: "c · ping 성공이 말하지 않는 것",
  question: "ping이 된다는 사실은 어디까지 확인해 줄까?",
  scenes: [
    {
      label: "확인한 것",
      title: "ping은 작은 패킷의 왕복만 봅니다",
      subtitle: "서비스가 쓰는 포트는 지나가 보지 않았습니다",
      diagram: grow(PG_NODES, PG_EDGES, 2),
      takeaway: "ping 성공은 **작은 ICMP 왕복**일 뿐, TCP 443은 모릅니다",
      narration: "ping 성공은 작은 ICMP 왕복이 됐다는 뜻입니다. TCP 443 포트가 열렸나는 따로 확인해야 합니다.",
      mentions: ["ping 성공", "작은 ICMP 왕복", "TCP 443", "포트가 열렸나"],
    },
    {
      label: "크기",
      title: "큰 패킷은 다른 운명일 수 있습니다",
      subtitle: "기본 ping은 수십 바이트입니다",
      diagram: grow(PG_NODES, PG_EDGES, 3),
      takeaway: "**큰 패킷**이 지나는지는 경로 MTU가 맞나에 달렸습니다",
      narration: "ping 성공은 큰 패킷에 대해서는 아무 말도 하지 않습니다. 경로 MTU가 맞나를 보려면 크기를 정해서 보내야 합니다.",
      mentions: ["ping 성공", "큰 패킷", "경로 MTU가 맞나"],
    },
    {
      label: "늦은 답",
      title: "장비의 ping 응답은 뒷순위입니다",
      subtitle: "지나가는 패킷을 먼저 처리합니다",
      diagram: grow(PG_NODES, PG_EDGES, 4),
      takeaway: "**늦은 답**은 장비가 뒤로 미룬 것일 뿐 고장이 아닐 수 있습니다",
      narration: "장비에 직접 보낸 ping에 늦은 답이 와도 놀랄 일은 아닙니다. 장비가 뒤로 미룬 응답일 뿐이고, 지나가는 패킷은 제 속도로 갑니다.",
      mentions: ["늦은 답", "장비가 뒤로"],
    },
    {
      label: "일부 경로",
      title: "길이 여러 갈래면 한 갈래만 볼 수 있습니다",
      subtitle: "ping은 그중 한 선만 탑니다",
      diagram: grow(PG_NODES, PG_EDGES, 5),
      takeaway: "**묶음 선 하나**가 고장이면 일부 흐름만 실패합니다",
      narration: "여러 선을 묶어 쓰는 구간에서 묶음 선 하나만 고장 나면 일부 흐름만 실패합니다. ping 성공은 멀쩡한 선을 탔다는 뜻일 수 있습니다.",
      mentions: ["묶음 선 하나", "일부 흐름만 실패", "ping 성공"],
    },
    {
      label: "작은 손실",
      title: "작은 손실도 서비스에는 큽니다",
      subtitle: "열 번 보내 열 번 온 것으로는 알 수 없습니다",
      diagram: grow(PG_NODES, PG_EDGES, 6),
      takeaway: "**손실 1%**는 ping에는 거의 안 보이지만 전송을 느리게 만듭니다",
      narration: "손실 1%는 ping 몇 번으로는 보이지 않습니다. 하지만 TCP는 잃을 때마다 속도를 줄이므로 전송이 느려집니다.",
      mentions: ["손실 1%", "전송이"],
    },
  ],
};

// ── d. 포트는 Up인데 ─────────────────────────────────────────────
const PU_NODES: readonly ShortNode[] = [
  { id: "up", label: "링크 Up", role: "전기 신호만", x: C[0], y: R[0] },
  { id: "vlan", label: "VLAN", role: "맞는 번호인가", x: C[0], y: R[1] },
  { id: "mac", label: "MAC 테이블", role: "서버 MAC 배움", x: C[0], y: R[2] },
  { id: "arp", label: "ARP", role: "게이트웨이 MAC", x: C[0], y: R[3] },
  { id: "stp", label: "STP", role: "막힘 상태인가", x: C[1], y: R[3] },
  { id: "acl", label: "ACL·포트 보안", role: "버리는 중인가", x: C[1], y: R[2], tone: "warn" },
  { id: "err", label: "CRC·duplex", role: "오류 카운터", x: C[1], y: R[1], tone: "warn" },
];
const PU_EDGES: readonly ShortEdge[] = [
  { from: "up", to: "vlan" },
  { from: "vlan", to: "mac" },
  { from: "mac", to: "arp" },
  { from: "arp", to: "stp" },
  { from: "stp", to: "acl" },
  { from: "acl", to: "err" },
];

export const PORTUP_SHORT: ShortExplainerSpec = {
  id: "netfault-port-up",
  tag: "d · 포트는 Up인데 통신이 안 될 때",
  question: "링크 불은 켜졌는데 아무와도 통신이 안 되면 무엇을 차례로 볼까?",
  scenes: [
    {
      label: "링크 불",
      title: "링크 불은 신호가 왔다는 뜻뿐입니다",
      subtitle: "그 위의 것은 하나도 확인되지 않았습니다",
      diagram: grow(PU_NODES, PU_EDGES, 2, { highlight: ["up"] }),
      takeaway: "링크 Up은 **전기 신호만** 말합니다",
      narration: "링크 Up은 전기 신호만 오간다는 뜻입니다. 그다음에 볼 것은 이 포트의 VLAN입니다.",
      mentions: ["링크 Up", "전기 신호만", "VLAN"],
    },
    {
      label: "VLAN",
      title: "포트가 맞는 망에 들어 있나",
      subtitle: "번호 하나가 다르면 다른 방에 있는 것입니다",
      diagram: grow(PU_NODES, PU_EDGES, 2),
      takeaway: "**VLAN**이 맞는 번호인가부터 봅니다",
      narration: "포트의 VLAN이 맞는 번호인가를 봅니다. 다른 번호에 들어 있으면 링크 Up이어도 게이트웨이와 같은 망이 아닙니다.",
      mentions: ["VLAN", "맞는 번호인가", "링크 Up"],
    },
    {
      label: "MAC",
      title: "스위치가 서버를 배웠나",
      subtitle: "서버가 프레임을 하나라도 보냈다면 적혀 있습니다",
      diagram: grow(PU_NODES, PU_EDGES, 3),
      takeaway: "**MAC 테이블**에 서버 MAC이 이 포트로 보이나",
      narration: "MAC 테이블에 서버 MAC이 이 포트로 적혀 있는지 봅니다. 없으면 서버가 아무것도 보내지 못했거나 들어오자마자 버려진 것입니다.",
      mentions: ["MAC 테이블", "서버 MAC"],
    },
    {
      label: "ARP",
      title: "서버가 문의 주소를 알아냈나",
      subtitle: "이것이 없으면 망 밖으로 한 발도 못 나갑니다",
      diagram: grow(PU_NODES, PU_EDGES, 4),
      takeaway: "**ARP**로 게이트웨이 MAC을 알아냈나",
      narration: "서버 쪽에서는 ARP로 게이트웨이 MAC을 알아냈는지 봅니다. 답이 없다면 VLAN이나 그다음 칸들이 막고 있는 것입니다.",
      mentions: ["ARP", "게이트웨이 MAC", "VLAN"],
    },
    {
      label: "STP",
      title: "고리 방지가 포트를 막고 있나",
      subtitle: "링크는 Up인데 전달만 멈춘 상태가 있습니다",
      diagram: grow(PU_NODES, PU_EDGES, 5),
      takeaway: "**STP**가 포트를 막힘 상태로 두었나",
      narration: "STP는 고리를 막으려고 일부 포트의 전달을 멈춥니다. 이 포트가 막힘 상태인가를 봅니다.",
      mentions: ["STP", "막힘 상태인가"],
    },
    {
      label: "필터",
      title: "포트에 걸린 필터가 버리고 있나",
      subtitle: "포트는 Up인 채 프레임만 사라집니다",
      diagram: grow(PU_NODES, PU_EDGES, 6),
      takeaway: "**ACL·포트 보안**이 버리는 중인가: 위반 카운터를 봅니다",
      narration: "ACL·포트 보안이 이 서버의 프레임을 버리는 중인가를 봅니다. 포트 보안이 조용히 버리는 방식이면 위반 카운터만 오릅니다.",
      mentions: ["ACL·포트 보안", "버리는 중인가"],
    },
    {
      label: "오류",
      title: "프레임이 깨져서 오고 있나",
      subtitle: "되긴 되는데 매우 느린 경우도 여기입니다",
      diagram: grow(PU_NODES, PU_EDGES, 7),
      takeaway: "**CRC·duplex**: 오류 카운터가 오르면 케이블·모듈·협상입니다",
      narration: "마지막으로 CRC·duplex를 봅니다. 오류 카운터가 오르면 케이블이나 광 모듈, 또는 양쪽의 속도·duplex 협상이 어긋난 것입니다.",
      mentions: ["CRC·duplex", "오류 카운터"],
    },
  ],
};
