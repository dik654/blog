import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: ecmp-split, two-layers, forwarding, fast-path, limits.
 * overview는 internals.shorts.ts, maglev-table은 fill.shorts.ts가 맡는다.
 * 숫자는 ../../software-l4-balancer-internals.tsx 머리 주석의 공유 숫자와 본문 값이고, 서버·해시 값은 설명용이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

export const LB_ECMP_SHORT: ShortExplainerSpec = {
  id: "lb-ecmp",
  tag: "ECMP",
  question: "3대가 4대가 되면?",
  scenes: [
    {
      label: "3대",
      title: "라우터는 해시를 3으로 나눠 분산기를 고른다",
      subtitle: "해시 0~11(가정)",
      diagram: {
        nodes: [N("h", "해시 11", "연결 하나", 0, 0), N("r", "앞단 라우터", "mod 3", 1, 0, "accent"), N("l2", "분산기 2", "11 mod 3 = 2", 1, 1)],
        edges: [{ from: "h", to: "r" }, { from: "r", to: "l2" }],
        pulses: [{ from: "r", to: "l2", kind: "request" }],
        highlight: ["r"],
      },
      takeaway: "**해시 11**은 3대일 때 분산기 2로 간다",
      narration: "앞단 라우터가 해시를 3으로 나눈 나머지로 고른다고 가정하면 해시 11은 분산기 2에 간다.",
      mentions: ["해시 11", "앞단 라우터", "분산기 2"],
    },
    {
      label: "4대",
      title: "한 대를 더하면 같은 해시가 다른 곳으로 간다",
      subtitle: "나누는 수가 4로 바뀐다",
      diagram: {
        nodes: [N("h", "해시 11", "같은 연결", 0, 0), N("r", "앞단 라우터", "mod 4", 1, 0, "warn"), N("l2", "분산기 2", "연결 기록 있음", 1, 1, "muted"), N("l3", "분산기 3", "기록이 없다", 0, 1, "warn")],
        edges: [{ from: "h", to: "r" }, { from: "r", to: "l3" }],
        pulses: [{ from: "r", to: "l3", kind: "request" }],
        highlight: ["l3"],
      },
      takeaway: "**분산기 3**에는 이 연결의 기록이 없다",
      narration: "4대가 되면 해시 11의 나머지는 3이라 분산기 3으로 간다. 분산기 3은 이 연결을 처음 본다.",
      mentions: ["해시 11", "분산기 3"],
    },
    {
      label: "9개",
      title: "열두 개 가운데 아홉 개가 옮겨 간다",
      subtitle: "그대로인 것은 0·1·2뿐",
      diagram: {
        nodes: [N("h", "그대로 3개", "해시 0·1·2", 0, 0), N("r", "이동 9개", "75퍼센트", 1, 0, "warn"), N("l3", "같은 답 규칙", "상태 공유 없이", 1, 1, "accent")],
        edges: [{ from: "r", to: "l3" }],
        highlight: ["l3"],
      },
      takeaway: "**이동 9개**를 받으려면 **같은 답 규칙**이 필요하다",
      narration: "해시 0~11 가운데 그대로 3개, 이동 9개다. 분산기끼리 연결표를 공유하는 대신, 혼자 계산해도 같은 답이 나오는 규칙을 쓴다.",
      mentions: ["그대로 3개", "이동 9개", "같은 답 규칙"],
    },
  ],
};

export const LB_LAYERS_SHORT: ShortExplainerSpec = {
  id: "lb-layers",
  tag: "두 겹",
  question: "어느 표를 먼저 보나?",
  scenes: [
    {
      label: "첫 패킷",
      title: "연결표에 없으면 해시 표에서 서버를 고른다",
      subtitle: "해시 13은 7로 나누면 6",
      diagram: {
        nodes: [N("p", "패킷", "해시 13", 0, 0), N("c", "연결표", "기록 없음", 0, 1, "store"), N("t", "해시 표", "칸 6 = A", 1, 1, "accent"), N("a", "서버 A", "선택됨", 0, 2)],
        edges: [{ from: "p", to: "c" }, { from: "c", to: "t" }],
        pulses: [{ from: "c", to: "t", kind: "request" }],
        highlight: ["t"],
      },
      takeaway: "**해시 표**의 칸 6이 서버를 A로 정한다",
      narration: "패킷의 해시 13을 7로 나눈 나머지는 6이다. 연결표에 없으니 해시 표의 칸 6에서 서버 A를 고른다.",
      mentions: ["패킷", "해시 13", "연결표", "해시 표"],
    },
    {
      label: "기록",
      title: "고른 서버를 연결표에 적는다",
      subtitle: "다음 패킷부터는 표만 본다",
      diagram: {
        nodes: [N("p", "패킷", "해시 13", 0, 0), N("c", "연결표", "13 → 서버 A", 0, 1, "accent"), N("t", "해시 표", "칸 6 = A", 1, 1, "muted"), N("a", "서버 A", "연결을 받음", 0, 2)],
        edges: [{ from: "p", to: "c" }, { from: "c", to: "a" }],
        pulses: [{ from: "c", to: "a", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "같은 연결은 **연결표**를 보고 **서버 A**로 간다",
      narration: "분산기는 고른 선택을 연결표에 적는다. 다음 패킷은 연결표의 기록대로 서버 A로 간다.",
      mentions: ["연결표", "서버 A"],
    },
    {
      label: "B 제거",
      title: "B를 빼도 연결표의 연결은 A로 남는다",
      subtitle: "칸 6이 C로 바뀌어도",
      diagram: {
        nodes: [N("p", "패킷", "해시 13", 0, 0), N("c", "연결표", "13 → 서버 A", 0, 1, "accent"), N("t", "해시 표", "칸 6 = C", 1, 1, "warn"), N("a", "서버 A", "계속 받음", 0, 2)],
        edges: [{ from: "p", to: "c" }, { from: "c", to: "a" }],
        pulses: [{ from: "c", to: "a", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**연결표**가 표 변경을 막아 준다",
      narration: "서버 B를 빼면 해시 표의 칸 6이 C로 바뀌지만, 연결표에 기록이 있는 패킷은 계속 서버 A로 간다.",
      mentions: ["연결표", "해시 표", "서버 A"],
    },
    {
      label: "분산기 교체",
      title: "연결표 없는 분산기로 오면 C로 가서 끊긴다",
      subtitle: "두 겹의 한계",
      diagram: {
        nodes: [N("p", "패킷", "해시 13", 0, 0), N("c", "분산기 2", "연결표에 없음", 1, 0, "warn"), N("t", "해시 표", "칸 6 = C", 1, 1, "warn"), N("s", "서버 C", "처음 보는 연결", 1, 2, "warn")],
        edges: [{ from: "p", to: "c" }, { from: "c", to: "t" }, { from: "t", to: "s" }],
        pulses: [{ from: "t", to: "s", kind: "request" }],
        highlight: ["s"],
      },
      takeaway: "**분산기 2**와 바뀐 칸이 겹치면 연결이 끊긴다",
      narration: "해시 13의 연결이 분산기 2로 오면 연결표에 없어 해시 표를 본다. 칸 6은 이미 C라서 서버 C로 가고 연결은 끊긴다.",
      mentions: ["해시 13", "분산기 2", "해시 표", "서버 C"],
    },
  ],
};

export const LB_FORWARD_SHORT: ShortExplainerSpec = {
  id: "lb-forward",
  tag: "GRE와 DSR",
  question: "응답은 어디로 가나?",
  scenes: [
    {
      label: "감싸기",
      title: "원래 패킷 바깥에 IP 머리를 하나 더 붙인다",
      subtitle: "Maglev는 GRE를 쓴다",
      diagram: {
        nodes: [N("c", "클라이언트", "VIP로 보냄", 0, 0), N("lb", "분산기", "GRE로 감쌈", 1, 0, "accent"), N("h", "바깥 머리", "서버가 목적지", 1, 1), N("s", "서버 A", "받을 쪽", 0, 2)],
        edges: [{ from: "c", to: "lb" }, { from: "lb", to: "h" }],
        pulses: [{ from: "c", to: "lb", kind: "payload" }],
        highlight: ["lb"],
      },
      takeaway: "**분산기**는 원래 패킷을 그대로 두고 **GRE**로 감싼다",
      narration: "클라이언트가 VIP로 보낸 패킷을 분산기가 받아 GRE로 감싸면서 서버를 목적지로 하는 바깥 머리를 붙인다.",
      mentions: ["클라이언트", "분산기", "GRE"],
    },
    {
      label: "벗기기",
      title: "서버가 바깥 머리를 벗겨 처리한다",
      subtitle: "다른 망에 있어도 된다",
      diagram: {
        nodes: [N("c", "클라이언트", "VIP로 보냄", 0, 0, "muted"), N("lb", "분산기", "GRE로 감쌈", 1, 0), N("r", "라우터", "바깥 머리를 봄", 1, 1), N("s", "서버 A", "벗겨 처리", 1, 2, "accent")],
        edges: [{ from: "lb", to: "r" }, { from: "r", to: "s" }],
        pulses: [{ from: "lb", to: "r", kind: "payload" }, { from: "r", to: "s", kind: "payload", delay: 0.5 }],
        highlight: ["s"],
      },
      takeaway: "**라우터**는 바깥 머리만 보고 **서버 A**로 넘긴다",
      narration: "라우터는 바깥 머리를 보고 전달하므로 서버 A가 다른 망에 있어도 닿는다. 서버 A는 머리를 벗겨 처리한다.",
      mentions: ["라우터", "서버 A"],
    },
    {
      label: "직접 응답",
      title: "응답은 분산기를 거치지 않는다",
      subtitle: "출발지를 VIP로 적는다",
      diagram: {
        nodes: [N("c", "클라이언트", "응답을 받음", 0, 0, "accent"), N("lb", "분산기", "요청만 지남", 1, 0, "muted"), N("s", "서버 A", "출발지 = VIP", 0, 2)],
        edges: [{ from: "s", to: "c" }],
        pulses: [{ from: "s", to: "c", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**서버 A**의 응답이 곧바로 **클라이언트**에 간다",
      narration: "서버 A는 출발지를 VIP로 적어 클라이언트에게 직접 응답한다. 이것이 DSR이다.",
      mentions: ["서버 A", "클라이언트", "VIP"],
    },
    {
      label: "MTU",
      title: "바깥 머리만큼 패킷이 커진다",
      subtitle: "경로의 MTU를 맞춰야 한다(해석)",
      diagram: {
        nodes: [N("lb", "분산기", "GRE로 감쌈", 1, 0), N("m", "바깥 머리", "패킷이 커짐", 1, 1, "warn"), N("s", "서버 경로", "MTU 확인", 1, 2, "warn")],
        edges: [{ from: "lb", to: "m" }, { from: "m", to: "s" }],
        highlight: ["s"],
      },
      takeaway: "감싸기의 비용은 **서버 경로**의 MTU다",
      narration: "바깥 머리가 붙으면 패킷이 커지므로 서버 경로의 최대 전송 단위를 맞춰야 한다. 이 비용은 해석이다.",
      mentions: ["바깥 머리", "서버 경로"],
    },
  ],
};

export const LB_FAST_SHORT: ShortExplainerSpec = {
  id: "lb-fast",
  tag: "선로 속도",
  question: "패킷 하나에 몇 나노초?",
  scenes: [
    {
      label: "개수",
      title: "100바이트 패킷은 초당 약 9.06Mpps다",
      subtitle: "10Gbps, 38바이트 덧붙임",
      diagram: {
        nodes: [N("w", "10Gbps", "링크", 0, 0), N("p", "100바이트", "1,104비트", 1, 0, "accent"), N("r", "9.06Mpps", "초당 패킷", 1, 1)],
        edges: [{ from: "w", to: "p" }, { from: "p", to: "r" }],
        highlight: ["r"],
      },
      takeaway: "작은 패킷이 몰리면 **9.06Mpps**를 처리해야 한다",
      narration: "10Gbps 링크에서 100바이트 패킷은 프레임까지 1,104비트라 초당 약 9.06Mpps가 온다.",
      mentions: ["10Gbps", "100바이트", "9.06Mpps"],
    },
    {
      label: "시간",
      title: "패킷 하나에 약 110나노초뿐이다",
      subtitle: "표를 읽고 감싸야 한다",
      diagram: {
        nodes: [N("w", "10Gbps", "링크", 0, 0, "muted"), N("p", "100바이트", "1,104비트", 1, 0, "muted"), N("r", "9.06Mpps", "초당 패킷", 1, 1), N("t", "110나노초", "조회와 감싸기", 0, 1, "warn")],
        edges: [{ from: "r", to: "t" }],
        highlight: ["t"],
      },
      takeaway: "**110나노초** 안에 표를 읽고 머리를 붙인다",
      narration: "1초를 9.06Mpps로 나누면 패킷 하나에 약 110나노초다. 연결 관리 같은 커널 기능은 필요 없다.",
      mentions: ["110나노초", "9.06Mpps"],
    },
    {
      label: "우회",
      title: "커널의 일반 경로를 건너뛴다",
      subtitle: "커널 스택은 30퍼센트 미만",
      diagram: {
        nodes: [N("w", "NIC", "패킷 수신", 0, 0), N("p", "커널 스택", "30퍼센트 미만", 1, 0, "warn"), N("r", "Maglev", "패킷 풀 공유", 0, 1, "accent"), N("t", "XDP", "드라이버 수신 앞", 1, 1, "accent")],
        edges: [{ from: "w", to: "r" }, { from: "w", to: "t" }],
        highlight: ["r", "t"],
      },
      takeaway: "**Maglev**는 사용자 공간에서, **XDP**는 드라이버에서 처리한다",
      narration: "논문의 저자 평가에서 일반 커널 스택은 커널 우회의 30퍼센트 미만이었다. Maglev는 NIC와 패킷 풀을 나누고, XDP는 skb 할당 전에 돈다.",
      mentions: ["커널 스택", "Maglev", "XDP", "NIC"],
    },
    {
      label: "판정",
      title: "분산기에는 받은 NIC로 되돌리는 판정이 맞다",
      subtitle: "XDP_TX",
      diagram: {
        nodes: [N("w", "NIC", "패킷 수신", 0, 0), N("p", "XDP", "머리를 붙임", 1, 0), N("t", "XDP_TX", "같은 NIC로", 1, 1, "accent"), N("r", "다른 판정", "DROP·PASS 등", 0, 1, "muted")],
        edges: [{ from: "w", to: "p" }, { from: "p", to: "t" }],
        pulses: [{ from: "p", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**XDP_TX**는 커널의 나머지 경로를 거치지 않는다",
      narration: "XDP 프로그램은 바깥 머리를 붙인 패킷을 XDP_TX로 같은 NIC에 돌려보낸다. 버리거나 커널로 올리는 판정도 있다.",
      mentions: ["XDP_TX", "NIC"],
    },
  ],
};

export const LB_LIMITS_SHORT: ShortExplainerSpec = {
  id: "sl4-limits",
  tag: "정할 값",
  question: "운영자는 무엇을 정하나?",
  scenes: [
    {
      label: "두 값",
      title: "해시 표 크기와 연결표 크기를 정한다",
      subtitle: "작으면 오차, 크면 메모리",
      diagram: {
        nodes: [N("a", "해시 표", "VIP마다 하나", 0, 0, "store"), N("b", "연결표", "고정 크기", 1, 0, "store"), N("c", "운영자", "크기를 정함", 1, 1), N("d", "메모리", "VIP마다 사용", 0, 2, "muted")],
        edges: [{ from: "c", to: "b" }],
        highlight: ["a", "b"],
      },
      takeaway: "**해시 표**와 **연결표**의 크기가 정할 값이다",
      narration: "해시 표가 작으면 칸 수 오차가 커지고 크면 VIP마다 메모리가 든다. 연결표는 고정 크기다.",
      mentions: ["해시 표", "연결표", "VIP"],
    },
    {
      label: "가득 참",
      title: "연결표가 차면 보호받는 연결이 줄어든다",
      subtitle: "해시 표가 받쳐 준다",
      diagram: {
        nodes: [N("a", "해시 표", "받쳐 줌", 0, 0, "accent"), N("b", "연결표", "가득 참", 1, 0, "warn"), N("c", "서버 변경", "보호 감소", 1, 1, "warn")],
        edges: [{ from: "b", to: "c" }],
        highlight: ["c"],
      },
      takeaway: "**연결표**가 가득 차면 **서버 변경**에 약해진다",
      narration: "연결표가 가득 차도 해시 표가 서버를 고른다. 다만 그때부터는 서버 변경 때 보호받는 연결이 줄어든다.",
      mentions: ["연결표", "해시 표", "서버 변경"],
    },
    {
      label: "비우기",
      title: "긴 연결은 새 연결부터 막고 비운 뒤 뺀다",
      subtitle: "그냥 빼면 끊긴다",
      diagram: {
        nodes: [N("a", "뺄 서버", "긴 연결 진행", 0, 0, "warn"), N("b", "새 연결 차단", "기존은 유지", 1, 0, "accent"), N("c", "서버 제거", "끝난 뒤", 1, 1)],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        highlight: ["b"],
      },
      takeaway: "**새 연결 차단** 뒤에 **서버 제거**를 한다",
      narration: "뺄 서버는 먼저 새 연결 차단을 하고, 기존 연결이 끝난 뒤에 서버 제거를 한다(해석).",
      mentions: ["뺄 서버", "새 연결 차단", "서버 제거"],
    },
    {
      label: "L4 한계",
      title: "연결 하나에 요청이 겹치면 부하가 쏠린다",
      subtitle: "HTTP/2·gRPC",
      diagram: {
        nodes: [N("a", "연결 하나", "HTTP/2·gRPC", 0, 0), N("b", "L4 분산", "연결 단위", 1, 0, "warn"), N("c", "L7 분산", "요청 단위", 1, 1, "accent")],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        highlight: ["c"],
      },
      takeaway: "요청이 쏠리면 **L7 분산**이 필요하다",
      narration: "L4 분산은 연결 하나를 통째로 한 서버에 보낸다. 요청이 겹쳐 흐르는 연결에는 앞 글이 말한 L7 분산이 필요하다.",
      mentions: ["연결 하나", "L4 분산", "L7 분산"],
    },
  ],
};
