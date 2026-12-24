import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(분산기 한 대) → ecmp-split(분산기가 바뀌면) → two-layers(연결표와 해시 표) → maglev-table(표가 바뀌는 칸) → forwarding(응답은 직접).
 * 숫자는 ../../software-l4-balancer-internals.tsx 머리 주석의 공유 숫자(표 7칸, 서버 A·B·C, 서버 B를 빼면 3칸 변경). 모두 설명용이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

const ROUTER = (role: string, tone?: ShortTone) => N("router", "앞단 라우터", role, 0, 0, tone);
const LB1 = (role: string, tone?: ShortTone) => N("lb1", "분산기 1", role, 0, 1, tone);
const LB2 = (role: string, tone?: ShortTone) => N("lb2", "분산기 2", role, 1, 1, tone);
const SA = (role: string, tone?: ShortTone) => N("a", "서버 A", role, 0, 2, tone);
const CLIENT = (role: string, tone?: ShortTone) => N("client", "클라이언트", role, 1, 0, tone);

export const SOFT_LB_SHORT: ShortExplainerSpec = {
  id: "software-l4-balancer-internals",
  tag: "소프트웨어 L4 분산기",
  question: "분산기가 여러 대일 때 같은 연결은 어떻게 같은 서버로 갈까?",
  scenes: [
    {
      label: "첫 패킷",
      title: "라우터가 연결의 첫 패킷을 분산기 하나에 보냅니다",
      subtitle: "분산기 앞에 라우터가 있습니다",
      diagram: {
        nodes: [ROUTER("해시로 나눔"), LB1("서버를 고름"), SA("연결을 받음"), CLIENT("VIP로 보냄"), LB2("대기 중", "muted")],
        edges: [{ from: "client", to: "router" }, { from: "router", to: "lb1", label: "첫 패킷" }, { from: "lb1", to: "a", label: "서버 A로" }],
        pulses: [{ from: "client", to: "router", kind: "payload" }, { from: "router", to: "lb1", kind: "payload", delay: 0.5 }],
        highlight: ["lb1"],
      },
      takeaway: "**앞단 라우터**가 첫 패킷을 분산기 1에 보냅니다",
      narration: "클라이언트가 VIP로 보낸 첫 패킷을 앞단 라우터가 해시로 분산기 1에 넘기고, 분산기 1이 서버 A를 고릅니다.",
      mentions: ["앞단 라우터", "분산기 1", "서버 A", "클라이언트"],
    },
    {
      label: "기록",
      title: "분산기 1이 연결표에 서버 A를 적어 둡니다",
      subtitle: "다음 패킷부터는 표만 보면 됩니다",
      diagram: {
        nodes: [ROUTER("해시로 나눔", "muted"), LB1("연결표에 기록", "store"), SA("연결을 받음"), CLIENT("VIP로 보냄", "muted"), LB2("대기 중", "muted")],
        edges: [{ from: "router", to: "lb1" }, { from: "lb1", to: "a", label: "서버 A로" }],
        pulses: [{ from: "lb1", to: "a", kind: "payload" }],
        highlight: ["lb1"],
      },
      takeaway: "분산기 1은 **연결표**에 이 연결을 적어 둡니다",
      narration: "분산기 1은 이 연결의 5-튜플과 서버 A를 연결표에 적습니다. 같은 분산기로 오는 다음 패킷은 표를 보고 서버 A로 보냅니다.",
      mentions: ["연결표", "분산기 1", "서버 A"],
      textOnly: ["5-튜플"],
    },
    {
      label: "바뀜",
      title: "분산기 목록이 바뀌면 같은 연결이 분산기 2로 갑니다",
      subtitle: "라우터는 연결을 기억하지 않습니다",
      diagram: {
        nodes: [ROUTER("나머지로 다시 나눔", "warn"), LB1("연결표에 기록", "muted"), SA("연결을 받음"), CLIENT("VIP로 보냄", "muted"), LB2("연결표에 없음", "warn")],
        edges: [{ from: "router", to: "lb2" }],
        pulses: [{ from: "router", to: "lb2", kind: "payload" }],
        highlight: ["lb2"],
      },
      takeaway: "**분산기 2**에는 이 연결의 기록이 없습니다",
      narration: "분산기가 늘거나 줄면 앞단 라우터가 해시를 다시 나눠 같은 연결의 패킷이 분산기 2로 갑니다. 분산기 2의 연결표에는 이 연결이 없습니다.",
      mentions: ["앞단 라우터", "분산기 2", "연결표"],
    },
    {
      label: "해시 표",
      title: "분산기 2도 같은 해시 표로 서버 A를 고릅니다",
      subtitle: "모든 분산기가 똑같이 계산합니다",
      diagram: {
        nodes: [ROUTER("나머지로 다시 나눔", "muted"), LB1("연결표에 기록", "muted"), SA("연결을 받음", "accent"), CLIENT("VIP로 보냄", "muted"), LB2("해시 표로 고름", "accent")],
        edges: [{ from: "router", to: "lb2" }, { from: "lb2", to: "a" }],
        pulses: [{ from: "lb2", to: "a", kind: "payload" }],
        highlight: ["lb2"],
      },
      takeaway: "같은 연결이 **해시 표**를 거쳐 서버 A로 갑니다",
      narration: "분산기 2는 연결표에 없으니 해시 표를 봅니다. 해시 표는 모든 분산기가 같은 규칙으로 만들어서 같은 5-튜플이면 서버 A가 나옵니다.",
      mentions: ["해시 표", "분산기 2", "서버 A"],
      textOnly: ["5-튜플"],
    },
    {
      label: "표 변경",
      title: "서버 B를 빼도 해시 표는 세 칸만 바뀝니다",
      subtitle: "일곱 칸 가운데",
      diagram: {
        nodes: [LB2("표 3칸 변경", "accent"), SA("연결은 유지"), N("b", "서버 B", "목록에서 뺌", 1, 2, "warn")],
        edges: [{ from: "lb2", to: "b", label: "제거" }, { from: "lb2", to: "a" }],
        pulses: [{ from: "lb2", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**서버 B**의 두 칸에 한 칸이 더 바뀝니다",
      narration: "서버 B를 빼면 B가 가진 두 칸은 다른 서버로 넘어가야 하고, 균형을 맞추느라 한 칸이 더 바뀌어 일곱 칸 중 세 칸이 변합니다. 서버 A가 받던 연결은 대부분 그대로입니다.",
      mentions: ["서버 B", "서버 A"],
    },
    {
      label: "응답",
      title: "서버는 응답을 분산기를 거치지 않고 보냅니다",
      subtitle: "VIP를 출발지로 적습니다",
      diagram: {
        nodes: [LB1("요청만 지남", "muted"), SA("VIP로 직접 응답", "accent"), N("client", "클라이언트", "응답을 받음", 1, 2)],
        edges: [{ from: "lb1", to: "a", label: "요청" }, { from: "a", to: "client" }],
        pulses: [{ from: "a", to: "client", kind: "payload" }],
        highlight: ["client"],
      },
      takeaway: "**서버 A**의 응답은 분산기를 건너뜁니다",
      narration: "서버 A는 응답의 출발지를 VIP로 적어 클라이언트에게 바로 보냅니다. 분산기는 요청만 처리하므로 부담이 줄어듭니다.",
      mentions: ["서버 A", "클라이언트", "VIP"],
      textOnly: ["VIP"],
    },
  ],
};
