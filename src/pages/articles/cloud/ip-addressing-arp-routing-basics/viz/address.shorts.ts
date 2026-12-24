import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: subnet-calc(/26·/27·/31) → mask-gateway(오설정 증상) → arp-spoofing → ndp.
 * 공유 숫자(가정): 10.0.1.0/24 → /25 둘(128개씩) → /26 넷(64개씩, 경계 0·64·128·192), 10.0.1.64/26 = .64~.127, 쓸 수 있는 62개,
 *           /27 = 32개 → 30대, /30 = 4개 → 2대, /31 = 2개 → 2대.
 *           오설정 사례: 새 서버 10.0.1.70, 맞는 마스크 /26, 게이트웨이 10.0.1.65, 같은 망 이웃 10.0.1.100, 다른 망 10.0.1.130.
 *           IPv6: 2001:db8:1::a → 2001:db8:1::b, 묻는 그룹 ff02::1:ff00:b.
 */

const WIDE = 284;

// ── 서브넷 나누기 ────────────────────────────────────────────────
const N24: ShortNode = { id: "n24", label: "10.0.1.0/24", role: "주소 256개 (.0 ~ .255)", x: 2, y: R[0], w: WIDE };
const N25A: ShortNode = { id: "n25a", label: "10.0.1.0/25", role: "128개", x: C[0], y: R[1] };
const N25B: ShortNode = { id: "n25b", label: "10.0.1.128/25", role: "128개", x: C[1], y: R[1] };
const N26A: ShortNode = { id: "n26a", label: "10.0.1.0/26", role: "64개 · 서버 62대", x: C[0], y: R[2] };
const N26B: ShortNode = { id: "n26b", label: "10.0.1.64/26", role: "64개 · 서버 62대", x: C[0], y: R[3], tone: "accent" };
const N26C: ShortNode = { id: "n26c", label: "10.0.1.128/26", role: "64개 · 서버 62대", x: C[1], y: R[2] };
const N26D: ShortNode = { id: "n26d", label: "10.0.1.192/26", role: "64개 · 서버 62대", x: C[1], y: R[3] };
const SPLIT25 = [{ from: "n24", to: "n25a", dir: "none" }, { from: "n24", to: "n25b", dir: "none" }] as const;
const SPLIT26L = [{ from: "n25a", to: "n26a", dir: "none" }, { from: "n26a", to: "n26b", dir: "none", label: "+64" }] as const;
const SPLIT26R = [{ from: "n25b", to: "n26c", dir: "none" }, { from: "n26c", to: "n26d", dir: "none", label: "+64", labelSide: "flip" }] as const;
// 확대: 10.0.1.64/26 한 조각
const Z_NET: ShortNode = { id: "znet", label: "10.0.1.64/26", role: "주소 64개 (.64 ~ .127)", x: 2, y: R[0], w: WIDE, tone: "accent" };
const Z_FIRST: ShortNode = { id: "zfirst", label: "망 주소", role: "10.0.1.64", x: C[0], y: R[1], tone: "muted" };
const Z_LAST: ShortNode = { id: "zlast", label: "브로드캐스트", role: "10.0.1.127", x: C[1], y: R[1], tone: "muted" };
const Z_GW: ShortNode = { id: "zgw", label: "게이트웨이", role: "10.0.1.65", x: C[0], y: R[2] };
const Z_HOSTS: ShortNode = { id: "zhosts", label: "서버들", role: ".66 ~ .126", x: C[1], y: R[2] };
// 비교: 접두 길이별
const K26: ShortNode = { id: "k26", label: "/26", role: "64개 → 62대", x: C[0], y: R[0] };
const K27: ShortNode = { id: "k27", label: "/27", role: "32개 → 30대", x: C[1], y: R[0] };
const K30: ShortNode = { id: "k30", label: "/30", role: "4개 → 2대", x: C[0], y: R[1] };
const K31: ShortNode = { id: "k31", label: "/31", role: "2개 → 2대", x: C[1], y: R[1], tone: "accent" };

export const SUBNET_SPLIT_SHORT: ShortExplainerSpec = {
  id: "subnet-split",
  tag: "주소와 라우팅 · 서브넷 계산",
  question: "10.0.1.0/24를 /26으로 나누면 망이 몇 개이고 서버를 몇 대 둘 수 있을까?",
  scenes: [
    {
      label: "/24",
      title: "접두 길이는 망 부분의 비트 수입니다",
      subtitle: "32비트 가운데 나머지가 호스트 부분입니다",
      diagram: {
        nodes: [N24],
        marks: [{ x: 144, y: 66, text: "앞 24비트 = 망", anchor: "middle" }, { x: 144, y: 88, text: "뒤 8비트 = 호스트 → 2⁸ = 256개", tone: "accent", anchor: "middle" }],
        highlight: ["n24"],
      },
      takeaway: "10.0.1.0/24는 뒤 8비트가 호스트라 **주소 256개**입니다",
      narration: "10.0.1.0/24에서 앞 24비트는 망을, 뒤 8비트는 호스트를 가리킵니다. 8비트로 만들 수 있는 주소는 256개입니다.",
      mentions: ["10.0.1.0/24", "24비트", "8비트", "256개"],
    },
    {
      label: "/25",
      title: "접두가 1 늘면 망이 반으로 쪼개집니다",
      subtitle: "호스트 비트 하나를 망 쪽으로 넘긴 것입니다",
      diagram: {
        nodes: [N24, N25A, N25B],
        edges: [...SPLIT25],
        highlight: ["n25a", "n25b"],
      },
      takeaway: "/25는 **128개씩 2개**입니다",
      narration: "접두 길이를 25로 늘리면 256개가 128개씩 둘로 나뉩니다. 10.0.1.0/25와 10.0.1.128/25입니다.",
      mentions: ["256개", "128개", "10.0.1.0/25", "10.0.1.128/25"],
    },
    {
      label: "앞쪽 /26",
      title: "한 번 더 반으로 나눕니다",
      subtitle: "경계가 64 간격으로 떨어집니다",
      diagram: {
        nodes: [N24, N25A, N25B, N26A, N26B],
        edges: [...SPLIT25, ...SPLIT26L],
        highlight: ["n26a", "n26b"],
      },
      takeaway: "앞쪽 절반이 **10.0.1.0/26과 10.0.1.64/26**으로 나뉩니다",
      narration: "10.0.1.0/25를 다시 반으로 나누면 64개씩 둘, 10.0.1.0/26과 10.0.1.64/26입니다. 시작 주소가 +64만큼 떨어집니다.",
      mentions: ["10.0.1.0/25", "64개", "10.0.1.0/26", "10.0.1.64/26", "+64"],
    },
    {
      label: "뒤쪽 /26",
      title: "/24 하나가 /26 네 조각이 됩니다",
      subtitle: "시작 주소는 0, 64, 128, 192입니다",
      diagram: {
        nodes: [N24, N25A, N25B, N26A, N26B, N26C, N26D],
        edges: [...SPLIT25, ...SPLIT26L, ...SPLIT26R],
        highlight: ["n26c", "n26d"],
      },
      takeaway: "/26은 **64개씩 4개**이고 조각마다 서버 62대입니다",
      narration: "뒤쪽 절반도 10.0.1.128/26과 10.0.1.192/26으로 나뉩니다. 조각 네 개, 조각마다 64개이고 서버 62대를 둘 수 있습니다.",
      mentions: ["10.0.1.128/26", "10.0.1.192/26", "64개", "서버 62대"],
    },
    {
      label: "한 조각",
      title: "조각마다 처음과 끝 주소는 못 씁니다",
      subtitle: "10.0.1.64/26 한 조각을 펼친 모습입니다",
      diagram: {
        nodes: [Z_NET, Z_FIRST, Z_LAST, Z_GW, Z_HOSTS],
        edges: [{ from: "znet", to: "zfirst", dir: "none" }, { from: "znet", to: "zlast", dir: "none" }, { from: "zfirst", to: "zgw", dir: "none" }, { from: "zlast", to: "zhosts", dir: "none" }],
        marks: [{ x: 144, y: 228, text: "64 − 2 = 62개를 쓸 수 있음", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "게이트웨이도 그중 하나", anchor: "middle" }],
        highlight: ["zfirst", "zlast"],
        zoom: { path: ["10.0.1.0/24", "10.0.1.64/26"], origin: { x: 66, y: 247 } },
      },
      takeaway: "64개에서 망 주소와 브로드캐스트를 빼 **62개**를 씁니다",
      narration: "10.0.1.64/26은 .64부터 .127까지입니다. 첫 주소 10.0.1.64는 망 주소, 끝 주소 10.0.1.127은 브로드캐스트라 빼고 62개를 씁니다. 게이트웨이 10.0.1.65도 그중 하나이고, 나머지가 서버들의 몫입니다.",
      mentions: ["10.0.1.64/26", "망 주소", "10.0.1.64", "브로드캐스트", "10.0.1.127", "62개", "게이트웨이", "10.0.1.65", "서버들"],
    },
    {
      label: "/27과 /31",
      title: "같은 계산을 다른 길이에 넣습니다",
      subtitle: "점대점 선의 /31만 두 주소를 모두 씁니다",
      diagram: {
        nodes: [K26, K27, K30, K31],
        marks: [{ x: 144, y: 140, text: "/31: 두 장비만 잇는 선", tone: "accent", anchor: "middle" }, { x: 144, y: 160, text: "브로드캐스트 주소가 필요 없음", anchor: "middle" }],
        highlight: ["k27", "k31"],
      },
      takeaway: "/27은 30대, 점대점 선의 **/31은 주소 2개를 모두** 씁니다",
      narration: "/27은 32개에서 둘을 빼 30대입니다. /30은 4개 가운데 2대만 쓰지만, 두 장비만 잇는 선에 쓰는 /31은 브로드캐스트 주소가 필요 없어 2개를 모두 씁니다. 앞에서 본 /26은 64개에 62대였습니다.",
      mentions: ["/27", "32개", "30대", "/30", "4개", "/31", "두 장비만 잇는 선", "브로드캐스트 주소가 필요 없", "/26", "62대"],
    },
  ],
};

// ── 마스크·게이트웨이 오설정 ─────────────────────────────────────
const W_X: ShortNode = { id: "x", label: "새 서버", role: "10.0.1.70/26", x: C[0], y: R[0] };
const W_GW: ShortNode = { id: "gw", label: "게이트웨이", role: "10.0.1.65", x: C[1], y: R[0] };
const W_N: ShortNode = { id: "n", label: "같은 망 이웃", role: "10.0.1.100", x: C[0], y: R[1] };
const W_FAR: ShortNode = { id: "far", label: "다른 망 서버", role: "10.0.1.130", x: C[1], y: R[1] };
const W_OK = [{ from: "x", to: "n", dir: "both" }, { from: "x", to: "gw", dir: "both" }, { from: "gw", to: "far", dir: "both" }] as const;

export const WRONG_MASK_SHORT: ShortExplainerSpec = {
  id: "wrong-mask",
  tag: "주소와 라우팅 · 오설정 증상",
  question: "마스크나 게이트웨이를 잘못 넣으면 무엇이 되고 무엇이 안 될까?",
  scenes: [
    {
      label: "맞는 값",
      title: "맞는 설정부터 적어 둡니다",
      subtitle: "이 망은 10.0.1.64/26이고 문은 10.0.1.65입니다",
      diagram: {
        nodes: [W_X, W_GW],
        edges: [{ from: "x", to: "gw", dir: "both" }],
        marks: [{ x: 144, y: 66, text: "/26: .64 ~ .127이 내 망", anchor: "middle" }, { x: 144, y: 88, text: "그 밖은 게이트웨이로", anchor: "middle" }],
      },
      takeaway: "새 서버의 맞는 값은 **/26**과 게이트웨이 10.0.1.65입니다",
      narration: "새 서버의 맞는 설정은 10.0.1.70/26, 게이트웨이 10.0.1.65입니다. .64부터 .127까지가 내 망이고 그 밖은 게이트웨이로 보냅니다.",
      mentions: ["새 서버", "10.0.1.70/26", "게이트웨이", "10.0.1.65", ".64", ".127"],
    },
    {
      label: "정상 경로",
      title: "같은 망은 직접, 다른 망은 문을 거칩니다",
      subtitle: "두 목적지가 서로 다른 길을 탑니다",
      diagram: {
        nodes: [W_X, W_GW, W_N, W_FAR],
        edges: [...W_OK],
        pulses: [{ from: "x", to: "n", kind: "payload" }, { from: "x", to: "gw", kind: "payload", delay: 0.4 }, { from: "gw", to: "far", kind: "payload", delay: 0.8 }],
        highlight: ["n", "far"],
      },
      takeaway: "10.0.1.100은 직접, 10.0.1.130은 **게이트웨이를 거쳐** 갑니다",
      narration: "같은 망 이웃 10.0.1.100에게는 직접 보냅니다. 다른 망 서버 10.0.1.130은 .127 밖이라 게이트웨이를 거칩니다.",
      mentions: ["같은 망 이웃", "10.0.1.100", "다른 망 서버", "10.0.1.130", "게이트웨이"],
    },
    {
      label: "넓은 마스크",
      title: "마스크를 넓게 넣으면 남의 망을 직접 찾습니다",
      subtitle: "/24로 넣으면 .0부터 .255까지를 내 망으로 여깁니다",
      diagram: {
        nodes: [{ ...W_X, role: "/24로 잘못 넣음", tone: "warn" }, W_GW, W_N, W_FAR],
        edges: [{ from: "x", to: "n", dir: "both" }, { from: "x", to: "far", dashed: true }],
        pulses: [{ from: "x", to: "far", kind: "request" }],
        marks: [{ x: 144, y: 140, text: "10.0.1.130을 같은 망으로 여김", tone: "warn", anchor: "middle" }, { x: 144, y: 160, text: "직접 ARP → 답이 없음", tone: "warn", anchor: "middle" }],
        highlight: ["far"],
      },
      takeaway: "마스크가 넓으면 남의 망을 **직접 ARP로 찾다가** 실패합니다",
      narration: "새 서버에 /24로 잘못 넣음 상태입니다. 다른 망 서버 10.0.1.130을 같은 망으로 여김에 따라 게이트웨이를 거치지 않고 직접 ARP로 찾고, 답이 없어 그쪽만 안 됩니다.",
      mentions: ["새 서버", "/24로 잘못 넣음", "다른 망 서버", "10.0.1.130", "같은 망으로 여김", "게이트웨이", "직접 ARP"],
    },
    {
      label: "좁은 마스크",
      title: "마스크를 좁게 넣으면 이웃을 남으로 여깁니다",
      subtitle: "/27로 넣으면 .64부터 .95까지만 내 망입니다",
      diagram: {
        nodes: [{ ...W_X, role: "/27로 잘못 넣음", tone: "warn" }, W_GW, W_N, W_FAR],
        edges: [{ from: "x", to: "gw" }, { from: "gw", to: "n" }, { from: "gw", to: "far", dir: "both" }],
        pulses: [{ from: "x", to: "gw", kind: "payload" }, { from: "gw", to: "n", kind: "payload", delay: 0.5 }],
        marks: [{ x: 144, y: 140, text: "10.0.1.100을 남으로 여김", tone: "warn", anchor: "middle" }, { x: 144, y: 160, text: "게이트웨이로 돌아서 감", anchor: "middle" }],
        highlight: ["n"],
      },
      takeaway: "마스크가 좁으면 이웃에게 갈 것을 **게이트웨이로 돌려** 보냅니다",
      narration: "이번에는 /27로 잘못 넣음 상태입니다. 같은 망 이웃 10.0.1.100을 남으로 여김에 따라 게이트웨이로 돌아서 감이 됩니다. 되기는 하지만 길이 엉뚱합니다.",
      mentions: ["/27로 잘못 넣음", "같은 망 이웃", "10.0.1.100", "남으로 여김", "게이트웨이로 돌아서 감"],
    },
    {
      label: "문이 틀림",
      title: "게이트웨이가 틀리면 망 밖이 모두 안 됩니다",
      subtitle: "같은 망 안은 게이트웨이를 쓰지 않아 멀쩡합니다",
      diagram: {
        nodes: [W_X, { ...W_GW, role: "틀린 주소 입력", tone: "warn" }, W_N, W_FAR],
        edges: [{ from: "x", to: "n", dir: "both" }, { from: "x", to: "gw", dashed: true }, { from: "gw", to: "far", dashed: true, dir: "none" }],
        pulses: [{ from: "x", to: "n", kind: "payload" }, { from: "x", to: "gw", kind: "request", delay: 0.4 }],
        marks: [{ x: 144, y: 140, text: "같은 망: 됨", anchor: "middle" }, { x: 144, y: 160, text: "망 밖: 전부 안 됨", tone: "warn", anchor: "middle" }],
        highlight: ["gw"],
      },
      takeaway: "게이트웨이가 틀리면 **같은 망만 되고** 망 밖은 전부 안 됩니다",
      narration: "게이트웨이 칸에 틀린 주소 입력이 있으면 그 주소의 MAC을 물어도 답이 없습니다. 같은 망 이웃은 되고, 다른 망 서버를 포함한 망 밖은 전부 안 됩니다.",
      mentions: ["게이트웨이", "틀린 주소 입력", "같은 망 이웃", "다른 망 서버", "망 밖"],
    },
    {
      label: "확인",
      title: "안 되는 목적지 하나로 바로 확인합니다",
      subtitle: "Linux 서버에서 치는 세 명령입니다",
      diagram: {
        nodes: [W_X, W_GW, W_N, W_FAR],
        edges: [...W_OK],
        marks: [
          { x: 144, y: 140, text: "ip -br addr → 주소와 접두 길이", anchor: "middle" },
          { x: 144, y: 160, text: "ip route → default via", anchor: "middle" },
          { x: 144, y: 180, text: "ip route get 10.0.1.130", tone: "accent", anchor: "middle" },
        ],
        highlight: ["x"],
      },
      takeaway: "**ip route get**이 실제로 고른 다음 장비를 보여 줍니다",
      narration: "새 서버에서 ip -br addr로 접두 길이를, ip route로 default via를 봅니다. 그리고 ip route get 10.0.1.130처럼 안 되는 목적지를 넣으면 게이트웨이를 거치는지 직접 찾는지가 바로 나옵니다.",
      mentions: ["새 서버", "ip -br addr", "접두 길이", "ip route", "default via", "ip route get 10.0.1.130", "게이트웨이"],
    },
  ],
};

// ── ARP 스푸핑과 주소 충돌 ───────────────────────────────────────
const F_V: ShortNode = { id: "v", label: "서버 A", role: "문은 …01로 앎", x: C[0], y: R[0] };
const F_V_BAD: ShortNode = { ...F_V, role: "문은 …EE로 앎", tone: "warn" };
const F_GW: ShortNode = { id: "gw", label: "게이트웨이", role: "10.0.1.1 · …01", x: C[1], y: R[0] };
const F_ATT: ShortNode = { id: "att", label: "공격자", role: "MAC …EE", x: C[0], y: R[1], tone: "warn" };
const F_SW: ShortNode = { id: "sw", label: "스위치", role: "ARP 응답 검사", x: C[1], y: R[1], tone: "accent" };
const F_D1: ShortNode = { id: "d1", label: "서버 B", role: "10.0.1.20 · …0B", x: C[1], y: R[0] };
const F_D2: ShortNode = { id: "d2", label: "서버 C", role: "10.0.1.20 · …0C", x: C[1], y: R[1], tone: "warn" };

export const ARP_SPOOF_SHORT: ShortExplainerSpec = {
  id: "arp-spoof",
  tag: "주소와 라우팅 · ARP 스푸핑",
  question: "누군가 게이트웨이인 척 ARP 응답을 보내면 어떻게 될까?",
  scenes: [
    {
      label: "평소",
      title: "평소에는 표에 적힌 MAC으로 보냅니다",
      subtitle: "서버 A의 ARP 테이블에 게이트웨이가 적혀 있습니다",
      diagram: {
        nodes: [F_V, F_GW],
        edges: [{ from: "v", to: "gw" }],
        pulses: [{ from: "v", to: "gw", kind: "payload" }],
        marks: [{ x: 144, y: 66, text: "서버 A의 ARP 테이블", anchor: "middle" }, { x: 144, y: 88, text: "10.0.1.1 → …01", tone: "accent", anchor: "middle" }],
      },
      takeaway: "ARP 테이블의 **10.0.1.1 → …01**로 게이트웨이에 보냅니다",
      narration: "서버 A의 ARP 테이블에는 10.0.1.1 → …01이 적혀 있습니다. 망 밖으로 갈 프레임은 이 MAC, 곧 게이트웨이로 갑니다.",
      mentions: ["서버 A", "ARP 테이블", "10.0.1.1 → …01", "게이트웨이"],
    },
    {
      label: "가짜 응답",
      title: "묻지도 않은 응답이 도착합니다",
      subtitle: "ARP에는 응답이 진짜인지 확인하는 장치가 없습니다",
      diagram: {
        nodes: [F_V, F_GW, F_ATT],
        edges: [{ from: "v", to: "gw" }, { from: "att", to: "v", label: "10.0.1.1은 …EE" }],
        pulses: [{ from: "att", to: "v", kind: "request" }],
        highlight: ["att"],
      },
      takeaway: "공격자가 **10.0.1.1은 …EE**라는 가짜 응답을 보냅니다",
      narration: "공격자가 서버 A에게 10.0.1.1은 …EE라는 ARP 응답을 보냅니다. 받는 쪽은 이 응답이 진짜 게이트웨이의 것인지 확인할 방법이 없습니다.",
      mentions: ["공격자", "서버 A", "10.0.1.1은 …EE", "게이트웨이"],
    },
    {
      label: "가로채기",
      title: "표가 덮어써지고 프레임이 엉뚱한 곳으로 갑니다",
      subtitle: "공격자가 내용을 보고 진짜 게이트웨이로 넘기면 티가 나지 않습니다",
      diagram: {
        nodes: [F_V_BAD, F_GW, F_ATT],
        edges: [{ from: "v", to: "att" }, { from: "att", to: "gw", dashed: true }],
        pulses: [{ from: "v", to: "att", kind: "payload" }, { from: "att", to: "gw", kind: "payload", delay: 0.6 }],
        highlight: ["v"],
      },
      takeaway: "서버 A는 게이트웨이로 갈 프레임을 **공격자에게** 보냅니다",
      narration: "서버 A의 표가 문은 …EE로 앎 상태로 바뀝니다. 게이트웨이로 가야 할 프레임이 공격자에게 가고, 공격자는 그것을 읽은 뒤 진짜 게이트웨이로 넘깁니다.",
      mentions: ["서버 A", "문은 …EE로 앎", "게이트웨이", "공격자"],
    },
    {
      label: "막기",
      title: "스위치가 응답을 검사해 버립니다",
      subtitle: "주소를 나눠 줄 때 기억해 둔 짝과 비교합니다",
      diagram: {
        nodes: [F_V, F_GW, F_ATT, F_SW],
        edges: [{ from: "v", to: "gw" }, { from: "att", to: "sw" }, { from: "sw", to: "v", dashed: true, dir: "none" }],
        pulses: [{ from: "att", to: "sw", kind: "request" }],
        marks: [{ x: 144, y: 140, text: "기억한 IP와 MAC 짝과 비교", anchor: "middle" }, { x: 144, y: 160, text: "맞지 않는 응답은 버림", tone: "accent", anchor: "middle" }],
        highlight: ["sw"],
      },
      takeaway: "스위치가 **IP와 MAC 짝**이 맞지 않는 ARP 응답을 버립니다",
      footnote: "일부 장비의 dynamic ARP inspection. 기능 이름은 계열마다 다릅니다",
      narration: "스위치가 ARP 응답 검사를 하면 공격자의 응답은 서버 A에 닿기 전에 버려집니다. 스위치는 주소를 나눠 줄 때 기억한 IP와 MAC 짝과 비교합니다. 게이트웨이로 가는 길은 그대로입니다.",
      mentions: ["스위치", "ARP 응답 검사", "공격자", "서버 A", "IP와 MAC 짝", "게이트웨이"],
    },
    {
      label: "주소 충돌",
      title: "같은 IP가 두 대에 있어도 비슷한 일이 생깁니다",
      subtitle: "악의가 없어도 설정 실수로 흔히 일어납니다",
      diagram: {
        nodes: [{ ...F_V, role: "표가 번갈아 바뀜", tone: "warn" }, F_D1, F_D2],
        edges: [{ from: "v", to: "d1", dir: "both" }, { from: "v", to: "d2", dir: "both", dashed: true }],
        pulses: [{ from: "d1", to: "v", kind: "request" }, { from: "d2", to: "v", kind: "request", delay: 0.5 }],
        marks: [{ x: 144, y: 140, text: "arping: 답하는 MAC이 둘", tone: "accent", anchor: "middle" }],
        highlight: ["d2"],
      },
      takeaway: "같은 IP에 **답하는 MAC이 둘**이면 연결이 끊겼다 이어집니다",
      narration: "서버 B와 서버 C가 둘 다 10.0.1.20을 쓰면 서버 A의 표가 번갈아 바뀜 상태가 되어 연결이 끊겼다 이어집니다. arping으로 물었을 때 답하는 MAC이 둘이면 충돌입니다.",
      mentions: ["서버 B", "서버 C", "10.0.1.20", "서버 A", "표가 번갈아 바뀜", "arping", "답하는 MAC이 둘"],
    },
  ],
};

// ── IPv6 NDP ─────────────────────────────────────────────────────
const D_A: ShortNode = { id: "a", label: "서버 A", role: "2001:db8:1::a", x: C[0], y: R[0] };
const D_GROUP: ShortNode = { id: "group", label: "멀티캐스트", role: "ff02::1:ff00:b", x: C[1], y: R[0], tone: "accent" };
const D_B: ShortNode = { id: "b", label: "서버 B", role: "2001:db8:1::b", x: C[1], y: R[1] };
const D_C: ShortNode = { id: "c", label: "다른 기기", role: "그룹 밖", x: C[0], y: R[1], tone: "muted" };
const D_LL: ShortNode = { id: "ll", label: "링크 로컬", role: "fe80::/10", x: C[0], y: R[2] };
const D_RT: ShortNode = { id: "rt", label: "라우터", role: "RA: 접두 /64 알림", x: C[1], y: R[2] };
const D_ASK = [{ from: "a", to: "group" }, { from: "group", to: "b" }] as const;

export const NDP_NEIGHBOR_SHORT: ShortExplainerSpec = {
  id: "ndp-neighbor",
  tag: "주소와 라우팅 · IPv6 NDP",
  question: "IPv6에는 ARP가 없는데 MAC은 누가 찾을까?",
  scenes: [
    {
      label: "묻기",
      title: "NDP가 ARP의 일을 합니다",
      subtitle: "묻는 메시지를 모두에게가 아니라 한 그룹에 보냅니다",
      diagram: {
        nodes: [D_A, D_GROUP, D_B],
        edges: [...D_ASK],
        pulses: [{ from: "a", to: "group", kind: "request" }, { from: "group", to: "b", kind: "request", delay: 0.5 }],
        marks: [{ x: 66, y: 89, text: "묻기 = NS", anchor: "middle" }, { x: 66, y: 109, text: "(ICMPv6 메시지)", anchor: "middle" }],
        highlight: ["group"],
      },
      takeaway: "묻기(**NS**)는 브로드캐스트가 아니라 멀티캐스트 그룹으로 갑니다",
      narration: "서버 A가 서버 B의 MAC을 묻습니다. 이 묻기를 NS라 부르고, ICMPv6 메시지로 멀티캐스트 그룹 주소에 보냅니다.",
      mentions: ["서버 A", "서버 B", "NS", "ICMPv6 메시지", "멀티캐스트"],
    },
    {
      label: "그룹 주소",
      title: "그룹 주소는 대상 주소에서 계산합니다",
      subtitle: "정해진 앞부분에 대상 주소의 끝 24비트를 붙입니다",
      diagram: {
        nodes: [D_A, D_GROUP, D_B],
        edges: [...D_ASK],
        marks: [{ x: 144, y: 140, text: "ff02::1:ff + 대상의 끝 24비트", anchor: "middle" }, { x: 144, y: 160, text: "…::b의 끝 24비트 = 00:000b", tone: "accent", anchor: "middle" }],
        highlight: ["group"],
      },
      takeaway: "대상의 **끝 24비트**로 그룹 ff02::1:ff00:b가 정해집니다",
      narration: "서버 B의 주소 끝 24비트는 00:000b입니다. 정해진 앞부분 ff02::1:ff에 이것을 붙이면 멀티캐스트 그룹 ff02::1:ff00:b가 됩니다.",
      mentions: ["서버 B", "끝 24비트", "00:000b", "ff02::1:ff", "멀티캐스트", "ff02::1:ff00:b"],
    },
    {
      label: "안 깨움",
      title: "그룹에 없는 기기는 받지 않습니다",
      subtitle: "ARP 브로드캐스트와 달라지는 점입니다",
      diagram: {
        nodes: [D_A, D_GROUP, D_B, D_C],
        edges: [...D_ASK, { from: "group", to: "c", dashed: true, dir: "none" }],
        pulses: [{ from: "group", to: "b", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "끝 24비트가 다른 기기는 **그룹 밖**이라 깨우지 않습니다",
      narration: "다른 기기는 주소 끝이 달라 이 멀티캐스트 그룹 밖입니다. 그래서 서버 B만 묻기를 받고 나머지는 방해받지 않습니다.",
      mentions: ["다른 기기", "멀티캐스트", "그룹 밖", "서버 B"],
    },
    {
      label: "답하기",
      title: "주인이 자기 MAC을 답합니다",
      subtitle: "결과는 이웃 표에 저장됩니다",
      diagram: {
        nodes: [D_A, D_GROUP, D_B, D_C],
        edges: [...D_ASK, { from: "b", to: "a" }],
        pulses: [{ from: "b", to: "a", kind: "payload" }],
        marks: [{ x: 144, y: 140, text: "답 = NA", tone: "accent", anchor: "middle" }, { x: 144, y: 160, text: "ip -6 neigh로 이웃 표 확인", anchor: "middle" }],
        highlight: ["a"],
      },
      takeaway: "서버 B의 답(**NA**)이 서버 A의 이웃 표에 저장됩니다",
      narration: "서버 B가 자기 MAC을 담은 답, NA를 서버 A에게 보냅니다. 서버 A는 이것을 이웃 표에 저장하고, ip -6 neigh로 볼 수 있습니다.",
      mentions: ["서버 B", "NA", "서버 A", "이웃 표", "ip -6 neigh"],
    },
    {
      label: "링크 로컬",
      title: "인터페이스마다 주소가 여러 개 붙습니다",
      subtitle: "그 선 안에서만 쓰는 주소가 늘 하나 있습니다",
      diagram: {
        nodes: [D_A, D_GROUP, D_B, D_C, D_LL],
        edges: [...D_ASK],
        marks: [{ x: 222, y: 163, text: "같은 선 안에서만", anchor: "middle" }, { x: 222, y: 183, text: "라우터를 못 넘음", anchor: "middle" }],
        highlight: ["ll"],
      },
      takeaway: "**링크 로컬 주소 fe80::/10**은 설정하지 않아도 늘 붙습니다",
      narration: "IPv6 인터페이스에는 fe80::/10 범위의 링크 로컬 주소가 늘 붙습니다. 같은 선 안에서만 쓰이고 라우터를 못 넘음이 특징입니다. 밖으로 나가는 주소는 따로 붙습니다.",
      mentions: ["fe80::/10", "링크 로컬", "같은 선 안에서만", "라우터를 못 넘음"],
    },
    {
      label: "RA",
      title: "라우터가 접두와 기본 경로를 알립니다",
      subtitle: "서버는 받은 접두 뒤 64비트를 스스로 채웁니다",
      diagram: {
        nodes: [D_A, D_GROUP, D_B, D_C, D_LL, D_RT],
        edges: [...D_ASK, { from: "rt", to: "b" }],
        pulses: [{ from: "rt", to: "b", kind: "payload" }],
        marks: [{ x: 144, y: 236, text: "ICMPv6를 막으면 끊김", tone: "warn", anchor: "middle" }],
        highlight: ["rt"],
      },
      takeaway: "라우터의 **RA**가 /64 접두와 기본 경로를 알려 줍니다",
      narration: "라우터는 RA로 이 망의 접두 /64 알림을 보내고 자신이 기본 경로임을 알립니다. 묻기, 답하기, RA가 모두 ICMPv6라서, 방화벽에서 ICMPv6를 막으면 끊김이 생깁니다.",
      mentions: ["라우터", "RA", "접두 /64 알림", "ICMPv6를 막으면 끊김"],
    },
  ],
};
