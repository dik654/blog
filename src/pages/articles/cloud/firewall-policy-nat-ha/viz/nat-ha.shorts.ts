import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: nat(세 가지 변환과 포트 한도) → triage(443 허용인데 안 될 때) → ha(이중화 전환과 split brain).
 * 숫자: 203.0.113.10:443 → 10.0.0.5:8443, 나갈 때 10.0.0.5:40001 → 192.0.2.1:61001(가정),
 *       포트 65,536 − 1,024 = 64,512개, 알림 1초·우선순위 100일 때 3 × 1초 + 0.609초 ≈ 3.6초(RFC 9568 계산식).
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

// ── 7. 세 가지 주소 변환 ─────────────────────────────────────────
const IN = N("in", "밖에서 온 패킷", "203.0.113.10:443", 0, 0);
const DN = N("dn", "DNAT", "목적지를 바꿈", 1, 0, "accent");
const S5 = N("s5", "안쪽 서버", "10.0.0.5:8443", 1, 1);
const POL = N("pol", "허용 정책", "따로 있어야 통과", 0, 1, "warn");
const O1 = N("o1", "나가는 패킷", "10.0.0.5:40001", 0, 2);
const SN = N("sn", "SNAT + PAT", "출발지·포트 바꿈", 1, 2, "accent");
const PUB = N("pub", "공인 주소 하나", "192.0.2.1:61001", 1, 3, "store");
const CAP = N("cap", "포트 한도", "64,512개", 0, 3, "warn");
const DNAT_EDGES = [{ from: "in", to: "dn" }, { from: "dn", to: "s5" }] as const;
const POL_EDGE = { from: "in", to: "pol", label: "허용도 필요" } as const;

export const FW_NAT_SHORT: ShortExplainerSpec = {
  id: "fw-nat-three-kinds",
  tag: "NAT · 무엇을 바꾸나",
  question: "DNAT, SNAT, PAT는 각각 패킷의 어느 칸을 바꿀까?",
  scenes: [
    {
      label: "DNAT",
      title: "들어올 때는 목적지를 바꿉니다",
      subtitle: "공개 주소를 안쪽 서버로",
      diagram: {
        nodes: [IN, DN, S5],
        edges: [...DNAT_EDGES],
        pulses: [
          { from: "in", to: "dn", kind: "request" },
          { from: "dn", to: "s5", kind: "request", delay: 0.5 },
        ],
        highlight: ["dn"],
      },
      takeaway: "**DNAT**는 목적지 203.0.113.10:443을 10.0.0.5:8443으로 바꿉니다",
      narration: "밖에서 온 패킷의 목적지는 203.0.113.10:443입니다. DNAT는 목적지를 바꿈으로써 이 패킷을 안쪽 서버 10.0.0.5:8443으로 보냅니다.",
      mentions: ["밖에서 온 패킷", "203.0.113.10:443", "DNAT", "목적지를 바꿈", "안쪽 서버", "10.0.0.5:8443"],
    },
    {
      label: "정책은 별개",
      title: "주소를 바꿨다고 열린 것은 아닙니다",
      subtitle: "통과는 다른 표가 정합니다",
      diagram: {
        nodes: [IN, DN, S5, POL],
        edges: [...DNAT_EDGES, POL_EDGE],
        pulses: [{ from: "in", to: "pol", kind: "request" }],
        highlight: ["pol"],
      },
      takeaway: "DNAT를 만들어도 **허용 정책**이 없으면 막힙니다",
      narration: "DNAT는 주소만 바꿀 뿐 통과를 허락하지 않습니다. 허용 정책이 따로 있어야 통과합니다. 변환 규칙과 정책, 두 줄이 다 있어야 허용도 필요 조건까지 채워집니다.",
      mentions: ["DNAT", "허용 정책", "따로 있어야 통과", "허용도 필요"],
    },
    {
      label: "SNAT·PAT",
      title: "나갈 때는 출발지와 포트를 바꿉니다",
      subtitle: "사설 주소는 인터넷에서 돌아올 수 없으므로",
      diagram: {
        nodes: [IN, DN, S5, POL, O1, SN],
        edges: [...DNAT_EDGES, POL_EDGE, { from: "o1", to: "sn" }],
        pulses: [{ from: "o1", to: "sn", kind: "request" }],
        highlight: ["sn"],
      },
      takeaway: "**SNAT + PAT**는 나가는 패킷의 출발지와 포트를 바꿉니다",
      narration: "나가는 패킷의 출발지는 사설 주소 10.0.0.5:40001입니다. SNAT + PAT는 출발지·포트 바꿈으로써 응답이 돌아올 수 있는 주소를 대신 적습니다.",
      mentions: ["나가는 패킷", "10.0.0.5:40001", "SNAT + PAT", "출발지·포트 바꿈"],
    },
    {
      label: "주소 하나",
      title: "여러 서버가 공인 주소 하나를 나눠 씁니다",
      subtitle: "구분은 바꿔 쓴 포트 번호로",
      diagram: {
        nodes: [IN, DN, S5, POL, O1, SN, PUB],
        edges: [...DNAT_EDGES, POL_EDGE, { from: "o1", to: "sn" }, { from: "sn", to: "pub" }],
        pulses: [{ from: "sn", to: "pub", kind: "request" }],
        highlight: ["pub"],
      },
      takeaway: "밖에서는 **192.0.2.1:61001** 하나로 보입니다",
      narration: "바뀐 뒤의 출발지는 공인 주소 하나, 192.0.2.1:61001입니다. 안쪽 서버가 여럿이어도 밖에서는 같은 주소로 보이고, 방화벽은 포트 번호로 주인을 구분합니다.",
      mentions: ["공인 주소 하나", "192.0.2.1:61001", "안쪽 서버"],
    },
    {
      label: "포트 한도",
      title: "나눠 쓸 포트에는 끝이 있습니다",
      subtitle: "한 목적지로 가는 동시 연결의 상한",
      diagram: {
        nodes: [IN, DN, S5, POL, O1, SN, PUB, CAP],
        edges: [...DNAT_EDGES, POL_EDGE, { from: "o1", to: "sn" }, { from: "sn", to: "pub" }, { from: "pub", to: "cap" }],
        marks: [{ x: 2, y: 210, text: "65,536 − 1,024", tone: "warn", anchor: "start" }],
        highlight: ["cap"],
      },
      takeaway: "65,536 − 1,024 = **64,512개**가 한 목적지의 동시 연결 상한입니다",
      narration: "공인 주소 하나가 쓸 수 있는 포트는 65,536 − 1,024, 곧 64,512개입니다. 같은 목적지로 가는 동시 연결이 이 포트 한도를 넘으면 새 연결이 실패합니다.",
      mentions: ["공인 주소 하나", "65,536 − 1,024", "64,512개", "포트 한도"],
    },
  ],
};

// ── 8. 443 허용인데 안 될 때 ─────────────────────────────────────
// 첫 칸에서 오른쪽으로 건너가 오른쪽 칸을 내려간다. 왼쪽 칸은 그 칸에서 얻는 판단이다.
const S1 = N("s1", "1 방화벽 기록", "맞은 규칙은?", 0, 0, "accent");
const E1 = N("e1", "기록에 없음", "앞 장비·다른 규칙", 0, 1, "warn");
const S2 = N("s2", "2 주소 변환", "바뀐 주소·포트", 1, 0);
const S3 = N("s3", "3 돌아오는 길", "같은 방화벽으로?", 1, 1);
const S4 = N("s4", "4 서버 listen", "ss -ltnp", 1, 2);
const S5T = N("s5", "5 TLS", "이름·체인·시간", 1, 3, "store");
const E2 = N("e2", "두 곳에서 캡처", "어디서 사라지나", 0, 2);
const T_E1 = { from: "s1", to: "e1", label: "없으면" } as const;
const T_12 = { from: "s1", to: "s2" } as const;
const T_23 = { from: "s2", to: "s3", label: "변환 맞음", labelSide: "flip" } as const;
const T_34 = { from: "s3", to: "s4", label: "길 맞음", labelSide: "flip" } as const;
const T_45 = { from: "s4", to: "s5", label: "듣고 있음", labelSide: "flip" } as const;

export const FW_TRIAGE_SHORT: ShortExplainerSpec = {
  id: "fw-allowed-but-fails",
  tag: "좁히기 · 열었는데 안 될 때",
  question: "443 허용 규칙이 있는데 연결이 안 된다. 어떤 순서로 볼까?",
  scenes: [
    {
      label: "기록",
      title: "방화벽 기록에서 그 연결을 찾습니다",
      subtitle: "출발지·목적지·시각으로 한 줄을 찾기",
      diagram: {
        nodes: [S1, E1],
        edges: [T_E1],
        highlight: ["s1"],
      },
      takeaway: "먼저 **방화벽 기록**: 이 연결이 어느 규칙에 맞았나",
      narration: "첫 칸은 1 방화벽 기록입니다. 맞은 규칙은 무엇인지 봅니다. 기록에 없음이면 패킷이 여기까지 오지 않았거나, 앞 장비·다른 규칙에서 이미 막힌 것입니다.",
      mentions: ["1 방화벽 기록", "기록에 없음", "앞 장비·다른 규칙"],
    },
    {
      label: "변환",
      title: "허용 기록이 있으면 변환을 봅니다",
      subtitle: "바뀐 뒤 주소와 포트가 맞는가",
      diagram: {
        nodes: [S1, E1, S2],
        edges: [T_E1, T_12],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        highlight: ["s2"],
      },
      takeaway: "둘째 칸 **주소 변환**: 10.0.0.5:8443으로 바뀌었나",
      narration: "허용 기록이 있으면 2 주소 변환으로 넘어갑니다. 바뀐 주소·포트가 의도한 10.0.0.5:8443인지 봅니다. 포트를 443 그대로 두는 실수가 흔합니다.",
      mentions: ["2 주소 변환", "바뀐 주소·포트"],
    },
    {
      label: "돌아오는 길",
      title: "응답이 같은 방화벽으로 돌아오나",
      subtitle: "가는 길만 맞으면 SYN만 반복됩니다",
      diagram: {
        nodes: [S1, E1, S2, S3],
        edges: [T_E1, T_12, T_23],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        highlight: ["s3"],
      },
      takeaway: "셋째 칸 **돌아오는 길**: 응답이 같은 방화벽으로 오나",
      narration: "변환 맞음이면 3 돌아오는 길을 봅니다. 서버의 기본 경로가 다른 장비를 향하면 응답이 같은 방화벽으로 오지 않아 연결이 맺어지지 않습니다.",
      mentions: ["변환 맞음", "3 돌아오는 길", "같은 방화벽으로"],
    },
    {
      label: "listen",
      title: "서버가 그 포트를 듣고 있나",
      subtitle: "주소 0.0.0.0과 127.0.0.1의 차이",
      diagram: {
        nodes: [S1, E1, S2, S3, S4],
        edges: [T_E1, T_12, T_23, T_34],
        pulses: [{ from: "s3", to: "s4", kind: "request" }],
        highlight: ["s4"],
      },
      takeaway: "넷째 칸 **서버 listen**: ss -ltnp로 듣는 주소와 포트",
      narration: "길 맞음이면 4 서버 listen입니다. ss -ltnp로 프로그램이 8443을 듣는지, 듣는 주소가 127.0.0.1에 묶여 있지 않은지 확인합니다.",
      mentions: ["길 맞음", "4 서버 listen", "ss -ltnp"],
    },
    {
      label: "TLS",
      title: "연결은 되는데 끊긴다면 TLS",
      subtitle: "네트워크 문제가 아닌 마지막 칸",
      diagram: {
        nodes: [S1, E1, S2, S3, S4, S5T],
        edges: [T_E1, T_12, T_23, T_34, T_45],
        pulses: [{ from: "s4", to: "s5", kind: "payload" }],
        highlight: ["s5"],
      },
      takeaway: "다섯째 칸 **TLS**: 인증서의 이름·체인·시간",
      narration: "듣고 있음까지 확인됐다면 5 TLS만 남습니다. 인증서의 이름·체인·시간 가운데 무엇이 틀렸는지 봅니다. 여기부터는 방화벽 규칙을 고쳐도 낫지 않습니다.",
      mentions: ["듣고 있음", "5 TLS", "이름·체인·시간"],
    },
    {
      label: "캡처",
      title: "칸 사이가 애매하면 양쪽에서 잡습니다",
      subtitle: "방화벽 바깥쪽과 서버 쪽",
      diagram: {
        nodes: [S1, E1, S2, S3, S4, S5T, E2],
        edges: [T_E1, T_12, T_23, T_34, T_45],
        highlight: ["e2"],
      },
      takeaway: "**두 곳에서 캡처**하면 패킷이 사라진 칸이 드러납니다",
      narration: "어느 칸인지 애매하면 두 곳에서 캡처합니다. 같은 패킷이 한쪽에만 보이면 그 사이가 어디서 사라지나의 답입니다.",
      mentions: ["두 곳에서 캡처", "어디서 사라지나"],
    },
  ],
};

// ── 9. 이중화 전환과 split brain ─────────────────────────────────
const VIP: ShortNode = { id: "vip", label: "공유 주소", role: "가상 IP·MAC", x: 80, y: R[0], tone: "store" };
const A = (label: string, role: string, tone?: ShortTone) => N("a", label, role, 0, 1, tone);
const B = (label: string, role: string, tone?: ShortTone) => N("b", label, role, 1, 1, tone);
const HB = (role: string, tone?: ShortTone) => N("hb", "하트비트", role, 0, 2, tone);
const SYNC = N("sync", "세션 동기화", "A의 표를 받아 둠", 1, 2, "store");
const HB_EDGES = [{ from: "a", to: "hb", dir: "both" }, { from: "b", to: "hb", dir: "both" }] as const;

export const FW_HA_SHORT: ShortExplainerSpec = {
  id: "fw-ha-failover",
  tag: "이중화 · 전환",
  question: "active가 죽으면 standby는 무엇을 넘겨받고, 열린 연결은 어떻게 될까?",
  scenes: [
    {
      label: "평소",
      title: "한 대가 일하고 한 대는 기다립니다",
      subtitle: "이웃 장비는 공유 주소만 압니다",
      diagram: {
        nodes: [VIP, A("A (active)", "트래픽 처리"), B("B (standby)", "대기")],
        edges: [{ from: "vip", to: "a" }],
        pulses: [{ from: "vip", to: "a", kind: "payload" }],
        highlight: ["a"],
      },
      takeaway: "평소에는 **A (active)**가 공유 주소로 온 트래픽을 처리합니다",
      narration: "이웃 장비는 공유 주소, 곧 가상 IP·MAC만 압니다. 평소에는 A (active)가 그 주소로 온 트래픽 처리를 맡고 B (standby)는 대기합니다.",
      mentions: ["공유 주소", "가상 IP·MAC", "A (active)", "트래픽 처리", "B (standby)"],
    },
    {
      label: "하트비트",
      title: "둘은 서로 살아 있는지 확인합니다",
      subtitle: "전용 선으로 짧은 신호를 주고받기",
      diagram: {
        nodes: [VIP, A("A (active)", "트래픽 처리"), B("B (standby)", "대기"), HB("1초마다 확인")],
        edges: [{ from: "vip", to: "a" }, ...HB_EDGES],
        pulses: [
          { from: "a", to: "hb", kind: "request" },
          { from: "b", to: "hb", kind: "request", delay: 0.5 },
        ],
        highlight: ["hb"],
      },
      takeaway: "**하트비트**로 1초마다 상대의 생존을 확인합니다",
      narration: "두 장비는 하트비트를 주고받습니다. 예시에서는 1초마다 확인하고, 이 신호가 끊기는 것이 전환의 유일한 신호입니다.",
      mentions: ["하트비트", "1초마다 확인"],
    },
    {
      label: "감지",
      title: "A의 신호가 끊깁니다",
      subtitle: "한 번 놓쳤다고 바로 넘기지는 않습니다",
      diagram: {
        nodes: [VIP, A("A (active)", "응답 없음", "warn"), B("B (standby)", "대기"), HB("3번 놓침 ≈ 3.6초", "warn")],
        edges: [{ from: "vip", to: "a", dashed: true }, { from: "a", to: "hb", dir: "none", dashed: true }, { from: "b", to: "hb", dir: "both" }],
        pulses: [{ from: "b", to: "hb", kind: "request" }],
        highlight: ["hb"],
      },
      takeaway: "하트비트 **3번 놓침 ≈ 3.6초** 뒤에 A가 죽었다고 판단합니다",
      footnote: "알림 1초, 우선순위 100일 때 3 × 1초 + 0.609초(RFC 9568의 계산식).",
      narration: "A (active)가 응답 없음이 됩니다. B (standby)는 하트비트를 한 번 놓쳤다고 넘겨받지 않고, 3번 놓침 ≈ 3.6초를 기다린 뒤에 판단합니다.",
      mentions: ["A (active)", "응답 없음", "B (standby)", "하트비트", "3번 놓침 ≈ 3.6초"],
    },
    {
      label: "전환",
      title: "B가 공유 주소를 넘겨받습니다",
      subtitle: "이웃에게 새 위치를 알립니다",
      diagram: {
        nodes: [VIP, A("A (고장)", "응답 없음", "warn"), B("B (active)", "주소를 넘겨받음", "accent"), HB("3번 놓침 ≈ 3.6초", "warn")],
        edges: [{ from: "vip", to: "b" }, { from: "a", to: "hb", dir: "none", dashed: true }, { from: "b", to: "hb", dir: "both" }],
        pulses: [{ from: "vip", to: "b", kind: "payload" }],
        highlight: ["b"],
      },
      takeaway: "**B (active)**가 공유 주소를 넘겨받고 이웃에게 알립니다",
      narration: "B (active)는 공유 주소를 갖고 주소를 넘겨받음을 이웃에게 알립니다. 스위치와 이웃 장비가 새 위치를 배우면 트래픽이 B로 흐릅니다.",
      mentions: ["B (active)", "공유 주소", "주소를 넘겨받음"],
    },
    {
      label: "열린 연결",
      title: "이미 열린 연결은 세션 표에 달렸습니다",
      subtitle: "평소에 복사해 두었는가",
      diagram: {
        nodes: [VIP, A("A (고장)", "응답 없음", "warn"), B("B (active)", "주소를 넘겨받음", "accent"), HB("3번 놓침 ≈ 3.6초", "warn"), SYNC],
        edges: [{ from: "vip", to: "b" }, { from: "a", to: "hb", dir: "none", dashed: true }, { from: "b", to: "hb", dir: "both" }, { from: "b", to: "sync", dir: "both" }],
        pulses: [{ from: "sync", to: "b", kind: "payload" }],
        highlight: ["sync"],
      },
      takeaway: "**세션 동기화**가 있으면 이어지고, 없으면 다시 연결합니다",
      narration: "세션 동기화로 A의 표를 받아 둠 상태였다면 B (active)는 열린 연결을 그대로 이어 줍니다. 없었다면 B가 모르는 연결이라 버려지고 사용자가 다시 연결합니다.",
      mentions: ["세션 동기화", "A의 표를 받아 둠", "B (active)"],
    },
    {
      label: "split brain",
      title: "선만 끊기고 둘 다 살아 있다면",
      subtitle: "각자 상대가 죽었다고 봅니다",
      diagram: {
        nodes: [
          VIP,
          A("A (active)", "살아 있음", "warn"),
          B("B (active)", "주소를 넘겨받음", "warn"),
          HB("선만 끊김", "warn"),
          SYNC,
          WIDE("sb", "split brain", "같은 주소가 두 곳에서 응답", 3, "warn"),
        ],
        edges: [
          { from: "vip", to: "a" },
          { from: "vip", to: "b" },
          { from: "a", to: "hb", dir: "none", dashed: true },
          { from: "b", to: "hb", dir: "none", dashed: true },
          { from: "b", to: "sync", dir: "both" },
        ],
        highlight: ["sb"],
      },
      takeaway: "하트비트 선만 끊기면 **둘 다 active**: split brain",
      narration: "하트비트가 선만 끊김 상태이고 두 장비가 다 살아 있음이면 A (active)와 B (active)가 함께 공유 주소를 차지합니다. 이것이 split brain이고, 같은 주소가 두 곳에서 응답해 연결이 무작위로 끊깁니다.",
      mentions: ["하트비트", "선만 끊김", "살아 있음", "A (active)", "B (active)", "공유 주소", "split brain", "같은 주소가 두 곳에서 응답"],
    },
    {
      label: "막기",
      title: "하트비트 길을 하나만 두지 않습니다",
      subtitle: "판단 근거도 하나 더",
      diagram: {
        nodes: [
          VIP,
          A("A (active)", "트래픽 처리"),
          B("B (standby)", "대기"),
          HB("선 두 갈래", "store"),
          SYNC,
          WIDE("sb", "제3의 기준", "감시 주소에 닿는 쪽만 active", 3, "store"),
        ],
        edges: [{ from: "vip", to: "a" }, ...HB_EDGES, { from: "b", to: "sync", dir: "both" }],
        highlight: ["hb", "sb"],
      },
      takeaway: "하트비트 **선 두 갈래**와 **제3의 기준**으로 막습니다",
      narration: "하트비트를 선 두 갈래 이상으로 두면 선 하나가 끊겨도 서로를 봅니다. 여기에 제3의 기준을 더해 감시 주소에 닿는 쪽만 active가 되게 합니다.",
      mentions: ["하트비트", "선 두 갈래", "제3의 기준", "감시 주소에 닿는 쪽만 active"],
    },
  ],
};
