import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: boundary("배포와 종료도 같은 문제로 묶입니다") — 새 요청을 먼저 막고 진행 중인 것이 끝나기를 기다린 뒤 내린다.
 * 사례: 복제본 A를 내리는 배포. 숫자는 쓰지 않는다(본문에도 숫자가 없다).
 */

const REQ: ShortNode = { id: "req", label: "새 요청", role: "계속 들어옴", x: C[0], y: R[0] };
const GW: ShortNode = { id: "gw", label: "게이트웨이", role: "보낼 곳을 고름", x: C[1], y: R[0] };
const A = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "a", label: "복제본 A", role, x: C[0], y: R[1], tone });
const B = (role: string): ShortNode => ({ id: "b", label: "복제본 B", role, x: C[1], y: R[1] });
const STREAM = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "stream", label: "출력 중 stream", role, x: C[0], y: R[2], tone });
const STOP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "stop", label: "A 종료", role, x: C[1], y: R[2], tone });

export const DRAIN_SHORT: ShortExplainerSpec = {
  id: "failure-drain",
  tag: "장애 흡수 · 배포와 종료",
  question: "복제본을 내릴 때 출력 중인 요청은 어떻게 지킬까?",
  scenes: [
    {
      label: "평소",
      title: "두 복제본이 요청을 나눠 받습니다",
      subtitle: "A에는 출력 중인 stream이 있습니다",
      diagram: {
        nodes: [REQ, GW, A("stream 출력 중"), B("새 요청 처리")],
        edges: [{ from: "req", to: "gw" }, { from: "gw", to: "a" }, { from: "gw", to: "b" }],
        pulses: [{ from: "req", to: "gw", kind: "request" }],
        highlight: ["a", "b"],
      },
      takeaway: "**복제본 A**에는 이미 나가는 stream이 있습니다",
      narration: "게이트웨이가 새 요청을 복제본 A와 B에 나눠 보냅니다. A에는 출력 중인 stream이 하나 있습니다.",
      mentions: ["복제본 A", "새 요청", "게이트웨이"],
    },
    {
      label: "막기",
      title: "배포가 시작되면 A로 가는 새 요청부터 끊습니다",
      subtitle: "B만 새 요청을 받습니다",
      diagram: {
        nodes: [REQ, GW, A("새 요청 안 받음", "muted"), B("새 요청 처리"), STREAM("A에서 계속")],
        edges: [{ from: "req", to: "gw" }, { from: "gw", to: "a", dashed: true }, { from: "gw", to: "b" }, { from: "a", to: "stream", dir: "none" }],
        pulses: [{ from: "gw", to: "b", kind: "request" }],
        highlight: ["stream"],
      },
      takeaway: "먼저 **새 요청**의 길을 닫습니다",
      narration: "내리기로 한 복제본 A에는 새 요청을 보내지 않고 B가 받습니다. 출력 중 stream은 A 안에서 그대로 이어집니다.",
      mentions: ["새 요청", "복제본 A", "출력 중 stream"],
    },
    {
      label: "기다림",
      title: "진행 중인 stream이 끝나기를 기다립니다",
      subtitle: "끊지 않고 둡니다",
      diagram: {
        nodes: [REQ, GW, A("끝나길 기다림", "muted"), B("새 요청 처리"), STREAM("끝날 때까지 둠", "accent")],
        edges: [{ from: "gw", to: "a", dashed: true }, { from: "gw", to: "b" }, { from: "a", to: "stream", label: "출력" }],
        pulses: [{ from: "a", to: "stream", kind: "payload" }],
        highlight: ["stream"],
      },
      takeaway: "출력 중 **stream**은 끝날 때까지 둡니다",
      narration: "이미 나간 출력은 되돌릴 수 없으므로 복제본 A는 출력 중 stream이 끝날 때까지 살아 있습니다.",
      mentions: ["출력 중 stream", "복제본 A"],
    },
    {
      label: "내림",
      title: "끊길 요청이 없을 때 A를 내립니다",
      subtitle: "계획된 종료",
      diagram: {
        nodes: [REQ, GW, A("비어 있음", "muted"), B("새 요청 처리"), STREAM("끝남", "muted"), STOP("끊길 요청 없음", "accent")],
        edges: [{ from: "gw", to: "b" }, { from: "a", to: "stop" }],
        pulses: [{ from: "a", to: "stop", kind: "request" }],
        highlight: ["stop"],
      },
      takeaway: "끝난 뒤의 **A 종료**는 끊기는 요청이 없습니다",
      narration: "stream이 끝난 뒤의 A 종료는 끊기는 요청을 만들지 않습니다. 배포가 끊는 요청은 없는 셈입니다.",
      mentions: ["A 종료"],
    },
    {
      label: "갑작스럽게",
      title: "예고 없이 죽으면 stream이 끊깁니다",
      subtitle: "계획되지 않은 종료만 남습니다",
      diagram: {
        nodes: [REQ, GW, A("갑자기 죽음", "warn"), B("새 요청 처리"), STREAM("끊김", "warn"), STOP("막을 틈이 없음", "warn")],
        edges: [{ from: "gw", to: "b" }, { from: "a", to: "stream", dashed: true }, { from: "a", to: "stop", dir: "none" }],
        pulses: [{ from: "gw", to: "b", kind: "request" }],
        highlight: ["stream"],
      },
      takeaway: "예고 없이 죽으면 **출력 중 stream**이 끊깁니다",
      narration: "복제본 A가 예고 없이 죽으면 막을 틈이 없어 출력 중 stream이 끊깁니다. 장애 설계는 이런 경우의 수를 줄일 뿐입니다.",
      mentions: ["복제본 A", "출력 중 stream"],
    },
  ],
};
