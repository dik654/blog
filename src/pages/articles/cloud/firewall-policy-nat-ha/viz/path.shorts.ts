import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(요청 한 건의 길) → black-box(세 가지 일) → rule-order(규칙 순서).
 * 공유 숫자: 클라이언트 198.51.100.7 → 공개 주소 203.0.113.10:443 → 안쪽 서버 10.0.0.5:8443(모두 문서용 주소, 가정).
 * 분홍 원은 첫 패킷·조회 같은 제어, 하늘색 네모는 실제로 오가는 응답 데이터다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

// ── 1. 요청 한 건의 길 ───────────────────────────────────────────
// 왼쪽 칸을 내려가며 판단·변환을 하고, 오른쪽 칸에 그때 쓰는 표와 경로를 둔다.
const CL = N("cl", "클라이언트", "198.51.100.7", 0, 0);
const POL = N("pol", "정책 확인", "허용·거부 판단", 0, 1);
const SES = N("ses", "세션 표", "연결을 기억", 1, 1, "store");
const NAT = N("nat", "주소 변환", "10.0.0.5:8443", 0, 2);
const RT = N("rt", "경로 선택", "나갈 선 고르기", 1, 2);
const SRV = N("srv", "안쪽 서버", "8443에서 대기", 0, 3);
const TLS = N("tls", "TLS 확인", "인증서·이름·시간", 1, 3);
const SYN_EDGE = { from: "cl", to: "pol", label: "SYN" } as const;

export const FW_PATH_SHORT: ShortExplainerSpec = {
  id: "fw-request-path",
  tag: "방화벽 · 요청 한 건의 길",
  question: "443 요청 하나는 방화벽에서 무엇을 거쳐 서버에 닿을까?",
  scenes: [
    {
      label: "요청 도착",
      title: "첫 패킷이 방화벽에 닿습니다",
      subtitle: "공개 주소 203.0.113.10의 443으로",
      diagram: {
        nodes: [CL, POL],
        edges: [SYN_EDGE],
        pulses: [{ from: "cl", to: "pol", kind: "request" }],
        highlight: ["pol"],
      },
      takeaway: "첫 패킷 **SYN**은 먼저 **정책 확인**을 받습니다",
      narration: "클라이언트가 공개 주소의 443으로 첫 패킷 SYN을 보냅니다. 방화벽은 이 패킷을 규칙과 맞춰 보는 정책 확인부터 합니다.",
      mentions: ["클라이언트", "SYN", "정책 확인"],
    },
    {
      label: "기억",
      title: "허용한 연결을 적어 둡니다",
      subtitle: "응답을 알아보기 위한 한 줄",
      diagram: {
        nodes: [CL, POL, SES],
        edges: [SYN_EDGE, { from: "pol", to: "ses" }],
        pulses: [{ from: "pol", to: "ses", kind: "request" }],
        highlight: ["ses"],
      },
      takeaway: "허용된 연결은 **세션 표**에 한 줄로 남습니다",
      narration: "정책 확인에서 허용되면 방화벽은 이 연결을 세션 표에 한 줄로 적어 연결을 기억합니다. 뒤에 오는 패킷은 이 줄과 맞춰 봅니다.",
      mentions: ["정책 확인", "세션 표", "연결을 기억"],
    },
    {
      label: "주소 변환",
      title: "목적지를 안쪽 주소로 바꿉니다",
      subtitle: "허용과는 따로 만든 규칙",
      diagram: {
        nodes: [CL, POL, SES, NAT],
        edges: [SYN_EDGE, { from: "pol", to: "ses" }, { from: "pol", to: "nat" }],
        pulses: [{ from: "pol", to: "nat", kind: "request" }],
        highlight: ["nat"],
      },
      takeaway: "**주소 변환**이 목적지를 **10.0.0.5:8443**으로 바꿉니다",
      footnote: "정책 확인과 주소 변환 중 무엇을 먼저 하는지는 장비마다 다릅니다.",
      narration: "주소 변환은 목적지를 공개 주소에서 10.0.0.5:8443으로 바꿉니다. 통과를 정하는 정책 확인과는 따로 만든 규칙입니다.",
      mentions: ["주소 변환", "10.0.0.5:8443", "정책 확인"],
    },
    {
      label: "경로",
      title: "바뀐 주소로 나갈 선을 고릅니다",
      subtitle: "응답이 돌아올 길도 여기서 갈립니다",
      diagram: {
        nodes: [CL, POL, SES, NAT, RT],
        edges: [SYN_EDGE, { from: "pol", to: "ses" }, { from: "pol", to: "nat" }, { from: "nat", to: "rt" }],
        pulses: [{ from: "nat", to: "rt", kind: "request" }],
        highlight: ["rt"],
      },
      takeaway: "바뀐 주소로 **경로 선택**을 해 나갈 선을 고릅니다",
      narration: "주소 변환이 끝나면 방화벽은 바뀐 목적지로 경로 선택을 해 나갈 선 고르기를 마칩니다.",
      mentions: ["주소 변환", "경로 선택", "나갈 선 고르기"],
    },
    {
      label: "서버",
      title: "서버가 그 포트를 듣고 있어야 합니다",
      subtitle: "방화벽을 통과해도 여기서 막힐 수 있습니다",
      diagram: {
        nodes: [CL, POL, SES, NAT, RT, SRV],
        edges: [SYN_EDGE, { from: "pol", to: "ses" }, { from: "pol", to: "nat" }, { from: "nat", to: "rt" }, { from: "rt", to: "srv" }],
        pulses: [{ from: "rt", to: "srv", kind: "request" }],
        highlight: ["srv"],
      },
      takeaway: "**안쪽 서버**가 **8443에서 대기**해야 연결이 맺어집니다",
      narration: "경로 선택을 지난 패킷은 안쪽 서버에 닿습니다. 프로그램이 8443에서 대기하고 있지 않으면 방화벽을 통과하고도 연결은 거절됩니다.",
      mentions: ["경로 선택", "안쪽 서버", "8443에서 대기"],
    },
    {
      label: "TLS",
      title: "연결 뒤에야 TLS가 시작됩니다",
      subtitle: "네트워크는 통했는데 실패하는 마지막 칸",
      diagram: {
        nodes: [CL, POL, SES, NAT, RT, SRV, TLS],
        edges: [
          SYN_EDGE,
          { from: "pol", to: "ses" },
          { from: "pol", to: "nat" },
          { from: "nat", to: "rt" },
          { from: "rt", to: "srv" },
          { from: "srv", to: "tls" },
        ],
        pulses: [{ from: "srv", to: "tls", kind: "payload" }],
        highlight: ["tls"],
      },
      takeaway: "연결이 맺어진 뒤 **TLS 확인**이 인증서·이름·시간을 봅니다",
      narration: "안쪽 서버와 연결이 맺어진 뒤에 TLS 확인이 시작됩니다. 인증서·이름·시간 가운데 하나만 틀려도 여기서 끊깁니다.",
      mentions: ["안쪽 서버", "TLS 확인", "인증서·이름·시간"],
    },
    {
      label: "응답",
      title: "응답은 기억을 보고 돌아갑니다",
      subtitle: "응답용 규칙을 따로 만들지 않습니다",
      diagram: {
        nodes: [CL, POL, SES, NAT, RT, SRV, TLS],
        edges: [
          { from: "cl", to: "pol", dir: "both" },
          { from: "pol", to: "ses", dir: "both" },
          { from: "pol", to: "nat", dir: "both" },
          { from: "nat", to: "rt", dir: "both" },
          { from: "rt", to: "srv", dir: "both" },
          { from: "srv", to: "tls" },
        ],
        pulses: [
          { from: "srv", to: "rt", kind: "payload" },
          { from: "rt", to: "nat", kind: "payload", delay: 0.5 },
          { from: "pol", to: "ses", kind: "request", delay: 0.9 },
          { from: "pol", to: "cl", kind: "payload", delay: 1.3, label: "응답" },
        ],
        highlight: ["ses"],
      },
      takeaway: "**응답**은 **세션 표**의 기억으로 같은 길을 되돌아갑니다",
      narration: "안쪽 서버의 응답은 같은 방화벽으로 돌아와야 합니다. 방화벽은 세션 표에서 이 연결을 찾아 주소를 되돌리고 클라이언트에게 보냅니다.",
      mentions: ["안쪽 서버", "응답", "세션 표", "클라이언트"],
    },
  ],
};

// ── 2. 세 가지 일 ────────────────────────────────────────────────
const PKT = N("pkt", "들어온 패킷", "목적지 :443", 0, 0);
const J1 = N("j1", "통과 판단", "규칙과 맞춰 봄", 0, 1);
const J2 = N("j2", "연결 기억", "응답을 알아봄", 1, 1, "store");
const J3 = N("j3", "주소 바꾸기", "안쪽 주소로", 0, 2);
const OUT = N("out", "서버로 전달", "10.0.0.5:8443", 1, 2);

export const FW_JOBS_SHORT: ShortExplainerSpec = {
  id: "fw-three-jobs",
  tag: "방화벽 · 세 가지 일",
  question: "방화벽은 패킷 하나에 어떤 일을 따로따로 할까?",
  scenes: [
    {
      label: "통과 판단",
      title: "첫째, 보낼지 말지 정합니다",
      subtitle: "적어 둔 규칙과 맞춰 보는 일",
      diagram: {
        nodes: [PKT, J1],
        edges: [{ from: "pkt", to: "j1" }],
        pulses: [{ from: "pkt", to: "j1", kind: "request" }],
        highlight: ["j1"],
      },
      takeaway: "첫째 일은 **통과 판단**: 규칙과 맞춰 봅니다",
      narration: "들어온 패킷에 방화벽이 하는 첫째 일은 통과 판단입니다. 누가 어디로 무엇을 보내는지를 적어 둔 규칙과 맞춰 봄으로써 정합니다.",
      mentions: ["들어온 패킷", "통과 판단", "규칙과 맞춰 봄"],
    },
    {
      label: "연결 기억",
      title: "둘째, 지나간 연결을 기억합니다",
      subtitle: "돌아오는 패킷을 알아보려고",
      diagram: {
        nodes: [PKT, J1, J2],
        edges: [{ from: "pkt", to: "j1" }, { from: "j1", to: "j2" }],
        pulses: [{ from: "j1", to: "j2", kind: "request" }],
        highlight: ["j2"],
      },
      takeaway: "둘째 일은 **연결 기억**: 응답을 알아봅니다",
      narration: "둘째 일은 연결 기억입니다. 통과 판단을 지난 연결을 적어 두었다가 돌아오는 패킷이 그 연결의 응답인지 알아봅니다.",
      mentions: ["연결 기억", "통과 판단"],
    },
    {
      label: "주소 바꾸기",
      title: "셋째, 주소를 바꿔 씁니다",
      subtitle: "밖에서 아는 주소와 안쪽 주소가 다를 때",
      diagram: {
        nodes: [PKT, J1, J2, J3],
        edges: [{ from: "pkt", to: "j1" }, { from: "j1", to: "j2" }, { from: "j1", to: "j3" }],
        pulses: [{ from: "j1", to: "j3", kind: "request" }],
        highlight: ["j3"],
      },
      takeaway: "셋째 일은 **주소 바꾸기**: 안쪽 주소로 고쳐 씁니다",
      narration: "셋째 일은 주소 바꾸기입니다. 밖에서 아는 공개 주소를 안쪽 주소로 고쳐 씁니다. 통과 판단과는 다른 표에 적힌 다른 규칙입니다.",
      mentions: ["주소 바꾸기", "안쪽 주소로", "통과 판단"],
    },
    {
      label: "셋 다 맞아야",
      title: "셋은 서로를 대신하지 않습니다",
      subtitle: "하나만 빠져도 서버에 닿지 않습니다",
      diagram: {
        nodes: [PKT, J1, J2, J3, OUT],
        edges: [{ from: "pkt", to: "j1" }, { from: "j1", to: "j2" }, { from: "j1", to: "j3" }, { from: "j3", to: "out" }],
        pulses: [{ from: "j3", to: "out", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "셋 다 맞아야 닿습니다", tone: "accent" }],
        highlight: ["out"],
      },
      takeaway: "통과 판단과 주소 바꾸기가 **둘 다** 맞아야 서버로 전달됩니다",
      narration: "주소 바꾸기만 만들고 통과 판단을 빼면 막히고, 반대로 하면 엉뚱한 주소로 갑니다. 셋 다 맞아야 닿습니다. 그때 10.0.0.5:8443인 서버로 전달됩니다.",
      mentions: ["주소 바꾸기", "통과 판단", "셋 다 맞아야 닿습니다", "서버로 전달", "10.0.0.5:8443"],
    },
  ],
};

// ── 3. 규칙 순서 ─────────────────────────────────────────────────
// 왼쪽 칸은 위에서 아래로 읽는 규칙 목록, 오른쪽 칸은 들어온 패킷과 그 결과다.
const RULE = (id: string, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortTone) => N(id, label, role, 0, row, tone);
const R1 = RULE("r1", 0, "1번 규칙", "내부 → 전체 허용");
const R2 = RULE("r2", 1, "2번 규칙", "내부 → DB 거부");
const R3 = RULE("r3", 2, "3번 규칙", "외부 → 웹 443");
const DEF = RULE("def", 3, "기본 정책", "나머지는 거부", "muted");
const IN_PKT = N("in", "들어온 패킷", "내부 → DB 5432", 1, 0, "accent");

export const FW_RULE_ORDER_SHORT: ShortExplainerSpec = {
  id: "fw-rule-order",
  tag: "방화벽 · 규칙 순서",
  question: "규칙 세 줄 가운데 어느 줄이 이 패킷을 처리할까?",
  scenes: [
    {
      label: "규칙 목록",
      title: "규칙은 위에서 아래로 적혀 있습니다",
      subtitle: "끝까지 안 맞으면 기본 정책",
      diagram: {
        nodes: [R1, R2, R3, DEF],
        edges: [{ from: "r1", to: "r2" }, { from: "r2", to: "r3" }, { from: "r3", to: "def" }],
        highlight: ["r1"],
      },
      takeaway: "**1번 규칙**부터 맞춰 보고 끝까지 안 맞으면 **기본 정책**",
      narration: "방화벽은 1번 규칙부터 차례로 맞춰 보고, 2번 규칙과 3번 규칙까지 맞지 않으면 기본 정책을 씁니다. 기본 정책은 보통 나머지는 거부입니다.",
      mentions: ["1번 규칙", "2번 규칙", "3번 규칙", "기본 정책", "나머지는 거부"],
    },
    {
      label: "패킷 도착",
      title: "내부에서 DB로 가는 패킷이 옵니다",
      subtitle: "막으려던 바로 그 접속",
      diagram: {
        nodes: [R1, R2, R3, DEF, IN_PKT],
        edges: [{ from: "r1", to: "r2" }, { from: "r2", to: "r3" }, { from: "r3", to: "def" }, { from: "in", to: "r1" }],
        pulses: [{ from: "in", to: "r1", kind: "request" }],
        highlight: ["in"],
      },
      takeaway: "**들어온 패킷**은 내부에서 DB의 5432로 갑니다",
      narration: "들어온 패킷은 내부에서 DB의 5432 포트로 갑니다. 2번 규칙이 막으려던 접속이지만 방화벽은 1번 규칙부터 봅니다.",
      mentions: ["들어온 패킷", "2번 규칙", "1번 규칙"],
    },
    {
      label: "처음 맞은 줄",
      title: "처음 맞은 줄에서 끝납니다",
      subtitle: "아래 규칙은 읽지 않습니다",
      diagram: {
        nodes: [R1, R2, R3, DEF, IN_PKT, N("res", "허용됨", "2번은 안 읽음", 1, 1, "warn")],
        edges: [{ from: "r1", to: "r2", dashed: true }, { from: "r2", to: "r3", dashed: true }, { from: "r3", to: "def", dashed: true }, { from: "in", to: "r1" }, { from: "r1", to: "res" }],
        pulses: [{ from: "r1", to: "res", kind: "payload" }],
        highlight: ["res"],
      },
      takeaway: "넓은 **1번 규칙**이 먼저 맞아 **허용됨**: 2번은 안 읽음",
      narration: "내부에서 오는 것은 전체 허용이라는 1번 규칙이 먼저 맞아 허용됨으로 끝납니다. 좁은 거부인 2번 규칙은 가려져 영영 쓰이지 않습니다. 2번은 안 읽음입니다.",
      mentions: ["1번 규칙", "허용됨", "2번 규칙", "2번은 안 읽음"],
    },
    {
      label: "순서 바꿈",
      title: "좁은 거부를 위로 올립니다",
      subtitle: "같은 두 줄, 순서만 반대",
      diagram: {
        nodes: [
          RULE("r1", 0, "1번 규칙", "내부 → DB 거부", "accent"),
          RULE("r2", 1, "2번 규칙", "내부 → 전체 허용"),
          R3,
          DEF,
          IN_PKT,
          N("res", "거부됨", "의도한 결과", 1, 1, "store"),
        ],
        edges: [{ from: "r1", to: "r2", dashed: true }, { from: "r2", to: "r3", dashed: true }, { from: "r3", to: "def", dashed: true }, { from: "in", to: "r1" }, { from: "r1", to: "res" }],
        pulses: [{ from: "r1", to: "res", kind: "payload" }],
        highlight: ["r1"],
      },
      takeaway: "좁은 거부가 **1번 규칙**이 되면 같은 패킷이 **거부됨**",
      narration: "두 줄의 순서만 바꿔 좁은 거부를 1번 규칙으로 올리면 같은 패킷이 거부됨으로 끝납니다. 의도한 결과입니다. 규칙의 내용만큼 순서가 결과를 정합니다.",
      mentions: ["1번 규칙", "거부됨", "의도한 결과"],
    },
    {
      label: "any-any",
      title: "전부 허용이 맨 위에 있다면",
      subtitle: "임시로 넣고 잊기 쉬운 줄",
      diagram: {
        nodes: [
          RULE("r1", 0, "1번 규칙", "any → any 허용", "warn"),
          RULE("r2", 1, "2번 규칙", "내부 → DB 거부", "muted"),
          RULE("r3", 2, "3번 규칙", "외부 → 웹 443", "muted"),
          DEF,
          N("in", "들어온 패킷", "외부 → DB 5432", 1, 0, "accent"),
          N("res", "전부 허용", "경계가 사라짐", 1, 1, "warn"),
        ],
        edges: [{ from: "r1", to: "r2", dashed: true }, { from: "r2", to: "r3", dashed: true }, { from: "r3", to: "def", dashed: true }, { from: "in", to: "r1" }, { from: "r1", to: "res" }],
        pulses: [{ from: "r1", to: "res", kind: "payload" }],
        highlight: ["r1", "res"],
      },
      takeaway: "**any → any 허용**이 위에 있으면 아래 규칙이 모두 가려집니다",
      narration: "1번 규칙이 any → any 허용이면 외부에서 DB로 가는 패킷까지 전부 허용입니다. 2번 규칙과 3번 규칙, 기본 정책은 남아 있어도 읽히지 않아 경계가 사라짐과 같습니다.",
      mentions: ["1번 규칙", "any → any 허용", "전부 허용", "2번 규칙", "3번 규칙", "기본 정책", "경계가 사라짐"],
    },
  ],
};
