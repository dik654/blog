import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: capture(tcpdump 위치) → traceroute(TTL과 중간 손실 읽기) → incident-record(장애 기록 틀).
 * 근거: tcpdump(1), traceroute(8), RFC 792(Time Exceeded), Google SRE 책 사후 검토 장.
 * 분홍 원은 SYN, 탐색 패킷, 시간 초과 ICMP 같은 제어 패킷이다(이 파일의 묶음에는 데이터 패킷이 나오지 않는다).
 */

// ── g. 캡처 위치 ────────────────────────────────────────────────
const CP_NODES: readonly ShortNode[] = [
  { id: "cl", label: "클라이언트", role: "캡처: 보냄", x: C[0], y: R[0] },
  { id: "sv", label: "서버", role: "캡처: 받음?", x: C[0], y: R[3] },
  { id: "in", label: "서버 안", role: "대기열·로컬 필터", x: C[1], y: R[3], tone: "accent" },
  { id: "fa", label: "방화벽 앞", role: "캡처: 있음", x: C[0], y: R[1] },
  { id: "fb", label: "방화벽 뒤", role: "캡처: 없음", x: C[0], y: R[2], tone: "warn" },
  { id: "lost", label: "여기서 사라짐", role: "이 장비의 기록", x: C[1], y: R[2], tone: "warn" },
  { id: "filt", label: "필터", role: "주소·포트, -n", x: C[1], y: R[0], tone: "muted" },
];
const CP_ENDS: readonly ShortEdge[] = [{ from: "cl", to: "sv" }];
const CP_CHAIN: readonly ShortEdge[] = [
  { from: "cl", to: "fa" },
  { from: "fa", to: "fb" },
  { from: "fb", to: "sv" },
  { from: "sv", to: "in" },
  { from: "fb", to: "lost" },
  { from: "cl", to: "filt" },
];

export const CAPTURE_SHORT: ShortExplainerSpec = {
  id: "netfault-capture-points",
  tag: "g · tcpdump를 거는 자리",
  question: "보냈다는 쪽과 못 받았다는 쪽이 엇갈릴 때 어디에서 잡아야 할까?",
  scenes: [
    {
      label: "양 끝",
      title: "양 끝에서 동시에 잡습니다",
      subtitle: "한쪽만 보면 반쪽 이야기입니다",
      diagram: grow(CP_NODES, CP_ENDS, 2, {
        pulses: [{ from: "cl", to: "sv", kind: "request", label: "SYN" }],
        highlight: ["cl", "sv"],
      }),
      takeaway: "클라이언트와 서버 **양쪽에서** 같은 SYN을 찾습니다",
      narration: "클라이언트에서는 SYN이 나갔는지, 서버에서는 그 SYN이 들어왔는지를 같은 시각에 캡처합니다.",
      mentions: ["클라이언트", "서버", "SYN", "캡처"],
    },
    {
      label: "보이면",
      title: "서버 캡처에 보이면 서버 안입니다",
      subtitle: "길은 끝까지 살아 있다는 뜻",
      diagram: grow(CP_NODES, [...CP_ENDS, { from: "sv", to: "in" }], 3, {
        swap: { sv: { role: "캡처: 받음" } },
      }),
      takeaway: "서버 캡처가 **받음**인데 답이 없으면 서버 안",
      narration: "서버 캡처에 받음이 찍히는데 답이 나가지 않으면 문제는 서버 안입니다. 대기열·로컬 필터를 봅니다.",
      mentions: ["서버", "캡처", "받음", "서버 안", "대기열·로컬 필터"],
    },
    {
      label: "안 보이면",
      title: "안 보이면 중간에서 다시 잡습니다",
      subtitle: "경로를 반으로 가릅니다",
      diagram: grow(CP_NODES, CP_CHAIN, 5, {
        swap: { sv: { role: "캡처: 없음" } },
        edges: [
          { from: "cl", to: "fa" },
          { from: "fa", to: "fb" },
          { from: "fb", to: "sv" },
        ],
        highlight: ["fa", "fb"],
      }),
      takeaway: "서버에 없으면 **방화벽 앞**과 **방화벽 뒤**에서 잡습니다",
      narration: "서버 캡처에 없으면 길 중간의 장비를 고릅니다. 방화벽 앞과 방화벽 뒤 두 곳에서 같은 패킷을 찾습니다.",
      mentions: ["서버", "캡처", "방화벽 앞", "방화벽 뒤"],
    },
    {
      label: "사라진 곳",
      title: "앞에 있고 뒤에 없으면 그 장비입니다",
      subtitle: "이제 볼 장비가 하나로 줄었습니다",
      diagram: grow(CP_NODES, CP_CHAIN, 6, {
        swap: { sv: { role: "캡처: 없음" } },
        edges: [
          { from: "cl", to: "fa" },
          { from: "fa", to: "fb" },
          { from: "fb", to: "sv" },
          { from: "fb", to: "lost" },
        ],
      }),
      takeaway: "방화벽 앞 **있음**, 방화벽 뒤 **없음** = 여기서 사라짐",
      narration: "방화벽 앞 캡처에는 있음, 방화벽 뒤 캡처에는 없음이라면 패킷은 그 사이에서 없어진 것입니다. 이 장비의 기록에서 버린 이유를 찾습니다.",
      mentions: ["방화벽 앞", "있음", "방화벽 뒤", "없음", "여기서 사라짐", "이 장비의 기록"],
    },
    {
      label: "좁히기",
      title: "잡을 때는 조건으로 좁힙니다",
      subtitle: "전부 잡으면 찾을 수 없고 서버도 힘듭니다",
      diagram: grow(CP_NODES, CP_CHAIN, 7, {
        swap: { sv: { role: "캡처: 없음" } },
        edges: [
          { from: "cl", to: "fa" },
          { from: "fa", to: "fb" },
          { from: "fb", to: "sv" },
          { from: "fb", to: "lost" },
          { from: "cl", to: "filt" },
        ],
      }),
      takeaway: "**필터**는 주소·포트로 좁히고 **-n**으로 이름 해석을 끕니다",
      narration: "캡처마다 필터를 겁니다. 주소·포트로 좁히고, -n을 붙여 캡처 도구가 이름을 풀려고 DNS 질문을 만들지 않게 합니다.",
      mentions: ["캡처", "필터", "주소·포트", "-n"],
    },
  ],
};

// ── h. traceroute ───────────────────────────────────────────────
const TR_NODES: readonly ShortNode[] = [
  { id: "src", label: "출발지", role: "TTL 1, 2, 3…", x: C[0], y: R[0] },
  { id: "h1", label: "1번째 장비", role: "TTL 1 → 0", x: C[0], y: R[1] },
  { id: "te", label: "시간 초과", role: "ICMP로 돌려보냄", x: C[1], y: R[1], tone: "accent" },
  { id: "h2", label: "2번째 장비", role: "TTL 2 → 0", x: C[0], y: R[2] },
  { id: "dst", label: "목적지", role: "도착했다고 답함", x: C[0], y: R[3] },
  { id: "lo", label: "답만 늦음", role: "뒷순위 응답", x: C[1], y: R[2], tone: "muted" },
  { id: "real", label: "진짜 손실", role: "끝까지 이어짐", x: C[1], y: R[3], tone: "warn" },
];
const TR_EDGES: readonly ShortEdge[] = [
  { from: "src", to: "h1" },
  { from: "h1", to: "te" },
  { from: "h1", to: "h2" },
  { from: "h2", to: "dst" },
  { from: "h2", to: "lo", dir: "none", dashed: true },
  { from: "dst", to: "real", dir: "none", dashed: true },
];
const LOSS_VIEW = { h2: { role: "손실 60%로 보임" }, dst: { role: "손실 0%" } } as const;

export const TRACE_SHORT: ShortExplainerSpec = {
  id: "netfault-traceroute-ttl",
  tag: "h · traceroute와 mtr 읽기",
  question: "traceroute는 길 위의 장비를 어떻게 하나씩 찾아낼까?",
  scenes: [
    {
      label: "TTL 1",
      title: "일부러 한 칸만 가는 패킷을 보냅니다",
      subtitle: "TTL은 장비를 지날 때마다 1씩 줄어듭니다",
      diagram: grow(TR_NODES, TR_EDGES, 2, {
        pulses: [{ from: "src", to: "h1", kind: "request", label: "TTL 1" }],
      }),
      takeaway: "TTL 1짜리 패킷은 **1번째 장비**에서 0이 됩니다",
      footnote: "TTL: Time To Live, 패킷이 지날 수 있는 장비 수의 남은 값",
      narration: "출발지가 TTL 1짜리 패킷을 보냅니다. 1번째 장비에서 TTL 1 → 0이 되어 더 가지 못합니다.",
      mentions: ["출발지", "TTL 1", "1번째 장비", "TTL 1 → 0"],
    },
    {
      label: "시간 초과",
      title: "0이 된 장비가 자기 주소로 답합니다",
      subtitle: "이 답의 보낸 주소가 경로의 한 줄입니다",
      diagram: grow(TR_NODES, TR_EDGES, 3, {
        pulses: [
          { from: "h1", to: "te", kind: "request" },
          { from: "h1", to: "src", kind: "request", label: "시간 초과", delay: 0.8 },
        ],
      }),
      takeaway: "1번째 장비가 **시간 초과**를 ICMP로 돌려보냅니다",
      narration: "1번째 장비는 패킷을 버리면서 시간 초과를 ICMP로 돌려보내 출발지에 알립니다. 출발지는 그 답의 주소를 첫 줄에 적습니다.",
      mentions: ["1번째 장비", "시간 초과", "ICMP로", "출발지"],
    },
    {
      label: "한 칸씩",
      title: "TTL을 하나씩 늘려 끝까지 갑니다",
      subtitle: "줄 하나가 장비 하나입니다",
      diagram: grow(TR_NODES, TR_EDGES, 5, {
        pulses: [
          { from: "src", to: "h1", kind: "request" },
          { from: "h1", to: "h2", kind: "request", delay: 0.6 },
          { from: "h2", to: "dst", kind: "request", delay: 1.2 },
        ],
        highlight: ["h2", "dst"],
      }),
      takeaway: "TTL 2는 **2번째 장비**, TTL 3은 **목적지**를 드러냅니다",
      narration: "TTL 2 → 0이 되는 곳이 2번째 장비이고, 그다음 TTL에서 목적지가 도착했다고 답하면 추적이 끝납니다.",
      mentions: ["TTL 2 → 0", "2번째 장비", "목적지", "도착했다고"],
    },
    {
      label: "중간 손실",
      title: "중간 한 줄의 손실은 그대로 믿지 않습니다",
      subtitle: "mtr이 반복해 센 줄별 손실",
      diagram: grow(TR_NODES, TR_EDGES, 6, { swap: LOSS_VIEW }),
      takeaway: "2번째 장비만 손실이고 목적지가 **손실 0%**면 답만 늦은 것입니다",
      narration: "2번째 장비 줄이 손실 60%로 보여도 목적지가 손실 0%라면 패킷은 잘 지나간 것입니다. 그 장비의 뒷순위 응답 때문에 답만 늦었을 뿐입니다.",
      mentions: ["2번째 장비", "손실 60%로", "목적지", "손실 0%", "뒷순위 응답", "답만"],
    },
    {
      label: "진짜 손실",
      title: "진짜 손실은 그 줄부터 끝까지 갑니다",
      subtitle: "마지막 줄이 판정 기준입니다",
      diagram: grow(TR_NODES, TR_EDGES, 7, {
        swap: { h2: { role: "손실 20%" }, dst: { role: "손실 20%" } },
      }),
      takeaway: "**진짜 손실**은 그 줄부터 목적지까지 끝까지 이어집니다",
      narration: "2번째 장비부터 목적지까지 모두 손실 20%라면 진짜 손실입니다. 손실이 시작된 줄과 그 앞 줄 사이를 의심합니다.",
      mentions: ["2번째 장비", "목적지", "손실 20%", "진짜 손실"],
    },
  ],
};

// ── i. 장애 기록 틀 ─────────────────────────────────────────────
const RC_NODES: readonly ShortNode[] = [
  { id: "st", label: "상황", role: "시각·증상", x: C[0], y: R[0] },
  { id: "im", label: "영향", role: "누가·얼마 동안", x: C[0], y: R[1] },
  { id: "an", label: "분석", role: "본 것·배제한 것", x: C[0], y: R[2] },
  { id: "ca", label: "원인", role: "근거와 함께", x: C[0], y: R[3], tone: "accent" },
  { id: "ac", label: "조치", role: "무엇을 바꿨나", x: C[1], y: R[3] },
  { id: "re", label: "결과", role: "복구 확인 방법", x: C[1], y: R[2] },
  { id: "pv", label: "예방", role: "담당·기한", x: C[1], y: R[1], tone: "store" },
];
const RC_EDGES: readonly ShortEdge[] = [
  { from: "st", to: "im" },
  { from: "im", to: "an" },
  { from: "an", to: "ca" },
  { from: "ca", to: "ac" },
  { from: "ac", to: "re" },
  { from: "re", to: "pv" },
];

export const RECORD_SHORT: ShortExplainerSpec = {
  id: "netfault-incident-record",
  tag: "i · 장애 기록 틀",
  question: "고친 뒤의 기록에는 무엇이 어떤 순서로 들어갈까?",
  scenes: [
    {
      label: "무슨 일",
      title: "무슨 일이 누구에게 있었나",
      subtitle: "읽는 사람이 30초 안에 크기를 알게 합니다",
      diagram: grow(RC_NODES, RC_EDGES, 2, { highlight: ["st", "im"] }),
      takeaway: "**상황**은 시각·증상, **영향**은 누가·얼마 동안",
      narration: "상황에는 시각·증상을 적습니다. 영향에는 누가·얼마 동안 무엇을 못 했는지를 숫자로 적습니다.",
      mentions: ["상황", "시각·증상", "영향", "누가·얼마 동안"],
    },
    {
      label: "왜",
      title: "어떻게 좁혔고 무엇이었나",
      subtitle: "틀린 가설도 남깁니다",
      diagram: grow(RC_NODES, RC_EDGES, 4, { highlight: ["an", "ca"] }),
      takeaway: "**분석**은 본 것·배제한 것, **원인**은 근거와 함께",
      narration: "분석에는 본 것·배제한 것을 순서대로 적습니다. 원인은 근거와 함께 적어, 다음 사람이 같은 길을 다시 걷지 않게 합니다.",
      mentions: ["분석", "본 것·배제한 것", "원인", "근거와 함께"],
    },
    {
      label: "고침",
      title: "무엇을 바꿨고 어떻게 확인했나",
      subtitle: "되돌릴 수 있게 바꾼 줄까지 적습니다",
      diagram: grow(RC_NODES, RC_EDGES, 6, { highlight: ["ac", "re"] }),
      takeaway: "**조치**는 무엇을 바꿨나, **결과**는 복구 확인 방법",
      narration: "조치에는 무엇을 바꿨나를 명령과 설정 줄까지 적습니다. 결과에는 복구 확인 방법, 곧 어떤 숫자가 돌아온 것으로 끝났다고 봤는지를 적습니다.",
      mentions: ["조치", "무엇을 바꿨나", "결과", "복구 확인 방법"],
    },
    {
      label: "다음",
      title: "다시 안 생기게 할 일을 남깁니다",
      subtitle: "이름과 날짜가 없으면 하지 않게 됩니다",
      diagram: grow(RC_NODES, RC_EDGES, 7),
      takeaway: "**예방**에는 할 일마다 담당·기한을 붙입니다",
      narration: "마지막 칸은 예방입니다. 같은 원인이 다시 생기지 않게 할 일을 적고, 하나마다 담당·기한을 붙입니다.",
      mentions: ["예방", "원인", "담당·기한"],
    },
  ],
};
