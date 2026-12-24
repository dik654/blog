import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: stateful(응답이 나가는 이유) → session-table(줄이 지워지는 때와 가득 참) → asymmetric(가는 길 ≠ 오는 길).
 * 숫자: Linux conntrack 기본값 tcp established 432,000초(5일), udp 30초·오간 뒤 120초
 *       (kernel nf_conntrack-sysctl 문서). 출발 포트 51000은 가정.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});
const WIDE = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: 2,
  y: R[row],
  w: 284,
  ...(tone ? { tone } : {}),
});
const MID = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: 80,
  y: R[row],
  ...(tone ? { tone } : {}),
});

// ── 4. 응답이 나가는 이유 ────────────────────────────────────────
const CL = N("cl", "클라이언트", "포트 51000", 0, 0);
const FW = N("fw", "상태 기반", "세션 표를 봄", 0, 1);
const SRV = N("srv", "안쪽 서버", "포트 443", 0, 2);
const TBL = N("tbl", "세션 표", "51000 ↔ 443", 1, 1, "store");
const SL = N("sl", "비상태 규칙", "패킷마다 따로", 1, 2, "warn");
const REV = N("rev", "반대 방향 규칙", "1024-65535 열기", 1, 3, "warn");

export const FW_STATEFUL_SHORT: ShortExplainerSpec = {
  id: "fw-stateful-return",
  tag: "방화벽 · 연결 기억",
  question: "응답 규칙을 만들지 않았는데 응답은 어떻게 나갈까?",
  scenes: [
    {
      label: "첫 패킷",
      title: "들어오는 443만 허용했습니다",
      subtitle: "규칙은 한 방향 한 줄",
      diagram: {
        nodes: [CL, FW],
        edges: [{ from: "cl", to: "fw", label: "SYN" }],
        pulses: [{ from: "cl", to: "fw", kind: "request" }],
        highlight: ["fw"],
      },
      takeaway: "허용 규칙은 **들어오는 443** 한 줄뿐입니다",
      narration: "클라이언트가 포트 51000에서 첫 패킷 SYN을 보냅니다. 상태 기반 방화벽에 적은 규칙은 들어오는 443 허용 한 줄뿐입니다.",
      mentions: ["클라이언트", "포트 51000", "SYN", "상태 기반"],
    },
    {
      label: "기록",
      title: "허용하면서 한 줄을 적습니다",
      subtitle: "양쪽 주소와 포트의 짝",
      diagram: {
        nodes: [CL, FW, TBL],
        edges: [{ from: "cl", to: "fw", label: "SYN" }, { from: "fw", to: "tbl" }],
        pulses: [{ from: "fw", to: "tbl", kind: "request" }],
        highlight: ["tbl"],
      },
      takeaway: "**세션 표**에 51000 ↔ 443 짝이 한 줄로 남습니다",
      narration: "방화벽은 SYN을 허용하면서 세션 표에 51000 ↔ 443 짝을 한 줄로 적습니다. 이 줄이 이 연결의 기억입니다.",
      mentions: ["SYN", "세션 표", "51000 ↔ 443"],
    },
    {
      label: "응답 통과",
      title: "응답은 표의 줄과 맞아 통과합니다",
      subtitle: "나가는 방향 규칙이 없어도",
      diagram: {
        nodes: [CL, FW, TBL, SRV],
        edges: [{ from: "cl", to: "fw", dir: "both" }, { from: "fw", to: "tbl", dir: "both" }, { from: "fw", to: "srv", dir: "both" }],
        pulses: [
          { from: "srv", to: "fw", kind: "payload" },
          { from: "fw", to: "tbl", kind: "request", delay: 0.5 },
          { from: "fw", to: "cl", kind: "payload", delay: 1.0, label: "응답" },
        ],
        highlight: ["srv"],
      },
      takeaway: "**응답**은 세션 표의 줄과 맞으면 규칙 없이 통과합니다",
      narration: "안쪽 서버의 응답이 오면 방화벽은 세션 표에서 같은 짝을 찾습니다. 줄이 있으면 나가는 방향 규칙이 없어도 응답을 클라이언트로 통과시킵니다.",
      mentions: ["안쪽 서버", "응답", "세션 표", "클라이언트"],
    },
    {
      label: "비상태",
      title: "기억이 없는 규칙이라면",
      subtitle: "패킷 하나하나를 규칙과만 맞춥니다",
      diagram: {
        nodes: [CL, FW, TBL, SRV, SL],
        edges: [{ from: "cl", to: "fw", dir: "both" }, { from: "fw", to: "tbl", dir: "both" }, { from: "fw", to: "srv", dir: "both" }],
        highlight: ["sl"],
      },
      takeaway: "**비상태 규칙**은 응답을 처음 보는 패킷으로 취급합니다",
      narration: "비상태 규칙은 세션 표가 없어 패킷마다 따로 규칙과 맞춥니다. 안쪽 서버의 응답도 처음 보는 나가는 패킷일 뿐입니다.",
      mentions: ["비상태 규칙", "세션 표", "패킷마다 따로", "안쪽 서버"],
    },
    {
      label: "반대 방향",
      title: "응답 길을 직접 열어야 합니다",
      subtitle: "클라이언트의 임시 포트 범위까지",
      diagram: {
        nodes: [CL, FW, TBL, SRV, SL, REV],
        edges: [
          { from: "cl", to: "fw", dir: "both" },
          { from: "fw", to: "tbl", dir: "both" },
          { from: "fw", to: "srv", dir: "both" },
          { from: "sl", to: "rev", label: "응답용", labelSide: "flip" },
        ],
        highlight: ["rev"],
      },
      takeaway: "비상태 규칙에는 **반대 방향 규칙**을 따로 적습니다",
      footnote: "1024-65535는 예시 범위입니다. 실제 임시 포트 범위는 운영체제마다 다릅니다.",
      narration: "비상태 규칙을 쓰면 응답용으로 반대 방향 규칙을 따로 만듭니다. 클라이언트의 출발 포트가 매번 달라 1024-65535 열기처럼 넓은 범위를 엽니다.",
      mentions: ["비상태 규칙", "응답용", "반대 방향 규칙", "1024-65535 열기", "클라이언트"],
    },
  ],
};

// ── 5. 세션 표의 줄이 지워지는 때 ────────────────────────────────
const TCP = N("tcp", "TCP 연결", "FIN·RST로 끝남", 0, 0);
const UDP = N("udp", "UDP 흐름", "끝 표시가 없음", 1, 0);
const TABLE = WIDE("table", "세션 표", "줄마다 남은 시간이 붙습니다", 1, "store");
const T1 = N("t1", "TCP 유휴 상한", "432,000초 = 5일", 0, 2);
const T2 = N("t2", "UDP 유지 시간", "30초 또는 120초", 1, 2);
const FULL = WIDE("full", "표가 가득 참", "열린 연결은 유지, 새 연결만 버려짐", 3, "warn");
const LIFE_EDGES = [{ from: "tcp", to: "table" }, { from: "udp", to: "table" }] as const;

export const FW_SESSION_LIFE_SHORT: ShortExplainerSpec = {
  id: "fw-session-lifetime",
  tag: "방화벽 · 세션 표",
  question: "세션 표의 줄은 언제 지워지고, 가득 차면 무슨 일이 날까?",
  scenes: [
    {
      label: "두 종류",
      title: "TCP와 UDP가 같은 표에 줄을 만듭니다",
      subtitle: "끝을 아는 방법이 서로 다릅니다",
      diagram: {
        nodes: [TCP, UDP, TABLE],
        edges: [...LIFE_EDGES],
        pulses: [
          { from: "tcp", to: "table", kind: "request" },
          { from: "udp", to: "table", kind: "request", delay: 0.4 },
        ],
        highlight: ["table"],
      },
      takeaway: "**세션 표**의 줄마다 남은 시간이 붙습니다",
      narration: "TCP 연결도 UDP 흐름도 세션 표에 한 줄씩 만듭니다. 줄마다 남은 시간이 붙습니다. 그 시간이 0이 되면 줄이 지워집니다.",
      mentions: ["TCP 연결", "UDP 흐름", "세션 표", "줄마다 남은 시간이 붙습니다"],
    },
    {
      label: "TCP",
      title: "TCP는 끝 표시를 보고 지웁니다",
      subtitle: "조용한 연결은 유휴 상한까지 남습니다",
      diagram: {
        nodes: [TCP, UDP, TABLE, T1],
        edges: [...LIFE_EDGES, { from: "table", to: "t1" }],
        highlight: ["t1"],
      },
      takeaway: "조용한 TCP 줄은 Linux 기본값으로 **432,000초**까지 남습니다",
      footnote: "Linux conntrack 기본값(tcp_timeout_established). 장비마다 다릅니다.",
      narration: "TCP 연결은 FIN·RST로 끝남을 알려 주므로 그때 줄을 지웁니다. 끝 표시 없이 조용한 줄은 TCP 유휴 상한까지 남고, Linux 기본값은 432,000초 = 5일입니다.",
      mentions: ["TCP 연결", "FIN·RST로 끝남", "TCP 유휴 상한", "432,000초 = 5일"],
    },
    {
      label: "UDP",
      title: "UDP는 시간으로만 지웁니다",
      subtitle: "마지막 패킷 뒤로 정해진 시간",
      diagram: {
        nodes: [TCP, UDP, TABLE, T1, T2],
        edges: [...LIFE_EDGES, { from: "table", to: "t1" }, { from: "table", to: "t2" }],
        highlight: ["t2"],
      },
      takeaway: "UDP 줄은 마지막 패킷 뒤 **30초 또는 120초**면 사라집니다",
      footnote: "Linux 기본값: 응답 전 30초, 양쪽으로 오간 흐름은 120초.",
      narration: "UDP 흐름은 끝 표시가 없음이 특징이라 UDP 유지 시간으로만 지웁니다. Linux 기본값은 30초 또는 120초이고, 양쪽으로 오간 흐름에 긴 쪽을 씁니다.",
      mentions: ["UDP 흐름", "끝 표시가 없음", "UDP 유지 시간", "30초 또는 120초"],
    },
    {
      label: "가득 참",
      title: "줄 수가 상한에 닿으면",
      subtitle: "이미 열린 연결은 멀쩡해서 더 헷갈립니다",
      diagram: {
        nodes: [TCP, UDP, TABLE, T1, T2, FULL],
        edges: [...LIFE_EDGES, { from: "table", to: "t1" }, { from: "table", to: "t2" }, { from: "table", to: "full" }],
        highlight: ["full"],
      },
      takeaway: "**표가 가득 참**: 새 연결만 무작위로 버려집니다",
      narration: "줄이 지워지는 속도보다 빨리 쌓이면 표가 가득 참 상태가 됩니다. 열린 연결은 유지, 새 연결만 버려짐이라 일부 사용자만 접속이 안 되는 증상으로 보입니다.",
      mentions: ["표가 가득 참", "열린 연결은 유지, 새 연결만 버려짐"],
    },
  ],
};

// ── 6. 가는 길과 오는 길이 다를 때 ───────────────────────────────
const A_CL = MID("cl", "클라이언트", "SYN을 보냄", 0);
const A_SRV = MID("srv", "안쪽 서버", "SYN-ACK 보냄", 2);
const FA = (role: string, tone?: ShortTone) => N("fa", "방화벽 A", role, 0, 1, tone);
const FB = (role: string, tone?: ShortTone) => N("fb", "방화벽 B", role, 1, 1, tone);
const FIX1 = N("fix1", "길을 묶기", "같은 방화벽으로", 0, 3, "store");
const FIX2 = N("fix2", "세션 나눠 갖기", "A·B가 동기화", 1, 3, "store");

export const FW_ASYMMETRIC_SHORT: ShortExplainerSpec = {
  id: "fw-asymmetric-path",
  tag: "방화벽 · 비대칭 경로",
  question: "가는 길과 오는 길이 다른 방화벽을 지나면 왜 끊길까?",
  scenes: [
    {
      label: "가는 길",
      title: "SYN은 방화벽 A로 갑니다",
      subtitle: "A는 이 연결을 처음부터 봅니다",
      diagram: {
        nodes: [A_CL, FA("SYN을 봄")],
        edges: [{ from: "cl", to: "fa" }],
        pulses: [{ from: "cl", to: "fa", kind: "request" }],
        highlight: ["fa"],
      },
      takeaway: "첫 패킷 SYN은 **방화벽 A**를 지납니다",
      narration: "클라이언트가 SYN을 보냄으로써 연결을 시작합니다. 이 패킷은 방화벽 A를 지나고, A는 SYN을 봄으로써 이 연결을 알게 됩니다.",
      mentions: ["클라이언트", "SYN을 보냄", "방화벽 A", "SYN을 봄"],
    },
    {
      label: "A의 기억",
      title: "A만 세션을 적어 둡니다",
      subtitle: "서버는 SYN을 받고 답을 준비합니다",
      diagram: {
        nodes: [A_CL, FA("세션에 기록", "store"), A_SRV],
        edges: [{ from: "cl", to: "fa" }, { from: "fa", to: "srv" }],
        pulses: [{ from: "fa", to: "srv", kind: "request" }],
        highlight: ["srv"],
      },
      takeaway: "이 연결의 세션은 **방화벽 A**에만 있습니다",
      narration: "방화벽 A는 세션에 기록하고 SYN을 안쪽 서버로 넘깁니다. 이 연결을 아는 방화벽은 A 하나입니다.",
      mentions: ["방화벽 A", "세션에 기록", "안쪽 서버"],
    },
    {
      label: "오는 길",
      title: "답은 방화벽 B 쪽으로 나갑니다",
      subtitle: "서버의 경로 표가 다른 길을 골랐습니다",
      diagram: {
        nodes: [A_CL, FA("세션에 기록", "store"), A_SRV, FB("SYN을 못 봄", "warn")],
        edges: [{ from: "cl", to: "fa" }, { from: "fa", to: "srv" }, { from: "srv", to: "fb" }],
        pulses: [{ from: "srv", to: "fb", kind: "payload" }],
        highlight: ["fb"],
      },
      takeaway: "SYN-ACK는 SYN을 못 본 **방화벽 B**에 도착합니다",
      narration: "안쪽 서버는 SYN-ACK 보냄으로써 답하지만, 돌아가는 경로가 방화벽 B를 지납니다. B는 SYN을 못 봄 상태라 이 연결의 줄이 없습니다.",
      mentions: ["안쪽 서버", "SYN-ACK 보냄", "방화벽 B", "SYN을 못 봄"],
    },
    {
      label: "버림",
      title: "B는 모르는 연결의 중간 패킷을 버립니다",
      subtitle: "클라이언트는 SYN만 다시 보냅니다",
      diagram: {
        nodes: [A_CL, FA("세션에 기록", "store"), A_SRV, FB("세션 없음: 버림", "warn")],
        edges: [{ from: "cl", to: "fa" }, { from: "fa", to: "srv" }, { from: "srv", to: "fb" }, { from: "fb", to: "cl", dashed: true, dir: "none" }],
        pulses: [{ from: "srv", to: "fb", kind: "payload" }],
        highlight: ["fb"],
      },
      takeaway: "**방화벽 B**는 세션 없음으로 SYN-ACK를 버립니다",
      narration: "방화벽 B는 세션 없음: 버림으로 처리합니다. 클라이언트는 답을 못 받아 SYN만 되풀이하고, 방화벽 A의 기록에는 허용만 남아 원인이 가려집니다.",
      mentions: ["방화벽 B", "세션 없음: 버림", "클라이언트", "방화벽 A"],
    },
    {
      label: "고치기",
      title: "길을 묶거나 세션을 나눠 갖습니다",
      subtitle: "둘 중 하나는 있어야 합니다",
      diagram: {
        nodes: [A_CL, FA("세션에 기록", "store"), A_SRV, FB("세션 없음: 버림", "warn"), FIX1, FIX2],
        edges: [{ from: "cl", to: "fa" }, { from: "fa", to: "srv" }, { from: "srv", to: "fb" }, { from: "fb", to: "cl", dashed: true, dir: "none" }],
        highlight: ["fix1", "fix2"],
      },
      takeaway: "**길을 묶기** 아니면 **세션 나눠 갖기**로 풉니다",
      narration: "해결은 두 가지입니다. 길을 묶기는 오가는 패킷을 같은 방화벽으로 지나게 하는 것이고, 세션 나눠 갖기는 방화벽 A와 방화벽 B가 세션을 동기화하는 것입니다.",
      mentions: ["길을 묶기", "같은 방화벽으로", "세션 나눠 갖기", "방화벽 A", "방화벽 B"],
    },
  ],
};
