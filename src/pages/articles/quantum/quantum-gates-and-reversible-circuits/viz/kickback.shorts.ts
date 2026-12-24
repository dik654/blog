import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: phase-kickback(판정 회로와 위상 되차기).
 * 숫자는 ../../quantum-gates-and-reversible-circuits.tsx 머리 주석의 공유 숫자와 같다.
 * 보조 줄은 (0.71, −0.71) = 마이너스 상태. 판정 회로가 "f(x)=1이면 보조 줄 뒤집기"를 걸면 보조 줄 전체에 −1이 곱해지고,
 * 보조 줄은 그 −1을 자기 것으로 구분할 수 없어 입력 쪽 진폭의 부호로 읽힌다.
 * 상자는 처음부터 네 개를 모두 두고 장면마다 색과 선만 바꾼다(그림이 움직이지 않게).
 */

const IN = (tone: ShortNode["tone"]): ShortNode => ({ id: "in", label: "입력 줄", role: "모든 x의 중첩", x: C[0], y: R[0], tone });
const ORA = (tone: ShortNode["tone"]): ShortNode => ({ id: "ora", label: "판정 회로 f", role: "f(x)=1이면 뒤집기", x: C[0], y: R[1], tone });
const AUX = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "aux", label: "보조 줄", role, x: C[1], y: R[1], tone });
const RES = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "res", label: "표시된 입력", role, x: C[0], y: R[2], tone });

export const PHASE_KICKBACK_SHORT: ShortExplainerSpec = {
  id: "quantum-phase-kickback",
  tag: "게이트와 회로 · 위상 되차기",
  question: "답을 적지 않고 입력에 표시만 하려면 어떻게 할까?",
  scenes: [
    {
      label: "줄 둘",
      title: "입력 줄과 보조 줄을 둡니다",
      subtitle: "입력은 모든 x를 한꺼번에 담습니다",
      diagram: {
        nodes: [IN("accent"), ORA("muted"), AUX("0으로 시작", "accent"), RES("표시가 남을 곳", "muted")],
        marks: [{ x: 222, y: 40, text: "큐비트 줄 둘", tone: "muted", anchor: "middle" }],
        highlight: ["in", "aux"],
      },
      takeaway: "**입력 줄**과 보조 줄 둘로 시작합니다",
      narration: "큐비트 줄이 둘 있습니다. 입력 줄에는 가능한 x 값이 모두 중첩으로 들어 있고, 보조 줄은 0으로 시작합니다.",
      mentions: ["입력 줄", "보조 줄"],
    },
    {
      label: "마이너스",
      title: "보조 줄을 마이너스 상태로 준비합니다",
      subtitle: "두 진폭이 0.71과 −0.71",
      diagram: {
        nodes: [IN("muted"), ORA("muted"), AUX("마이너스 상태", "accent"), RES("표시가 남을 곳", "muted")],
        marks: [{ x: 222, y: 40, text: "(0.71, −0.71)", tone: "accent", anchor: "middle" }],
        highlight: ["aux"],
      },
      takeaway: "보조 줄을 **마이너스 상태**로 둡니다",
      narration: "보조 줄에 X 다음 H를 걸어 두 진폭이 0.71과 −0.71인 마이너스 상태로 만듭니다. 뒤집으면 전체에 −1이 곱해진다는 점이 이 준비의 이유입니다.",
      mentions: ["보조 줄", "마이너스 상태"],
    },
    {
      label: "판정",
      title: "판정 회로가 f(x)=1이면 보조 줄을 뒤집습니다",
      subtitle: "겉으로는 보조 줄에 답을 적는 회로입니다",
      diagram: {
        nodes: [IN("base"), ORA("accent"), AUX("마이너스 상태", "base"), RES("표시가 남을 곳", "muted")],
        edges: [
          { from: "in", to: "ora", label: "x 넣기" },
          { from: "ora", to: "aux" },
        ],
        pulses: [
          { from: "in", to: "ora", kind: "request" },
          { from: "ora", to: "aux", kind: "request", delay: 0.8 },
        ],
        highlight: ["ora"],
      },
      takeaway: "**판정 회로**가 조건이 맞을 때만 뒤집습니다",
      narration: "입력 줄의 x가 판정 회로로 들어가고, 판정 회로는 f(x)가 1일 때만 보조 줄을 뒤집습니다. 겉으로는 보조 줄에 답을 적는 회로입니다.",
      mentions: ["판정 회로", "보조 줄", "입력 줄"],
    },
    {
      label: "되차기",
      title: "뒤집힌 보조 줄은 원래의 −1배입니다",
      subtitle: "그 −1이 입력 쪽 부호로 읽힙니다",
      diagram: {
        nodes: [IN("muted"), ORA("muted"), AUX("(−0.71, 0.71)", "warn"), RES("정답 x만 −", "accent")],
        edges: [
          { from: "in", to: "ora", dir: "none" },
          { from: "ora", to: "aux", dir: "none" },
          { from: "ora", to: "res", label: "−1 이동" },
        ],
        pulses: [{ from: "ora", to: "res", kind: "payload" }],
        marks: [{ x: 222, y: 40, text: "원래의 −1배", tone: "warn", anchor: "middle" }],
        highlight: ["res"],
      },
      takeaway: "뒤집힌 상태는 −1배이고 −1은 **입력**에 남습니다",
      narration: "(−0.71, 0.71)은 원래 상태에 −1을 곱한 것과 같습니다. 보조 줄은 이 −1을 자기 것으로 구별하지 못해 −1 이동이 일어나고, 표시된 입력의 부호로 남습니다.",
      mentions: ["표시된 입력", "−1 이동"],
    },
    {
      label: "표시만",
      title: "보조 줄은 그대로이고 입력에 표시만 남습니다",
      subtitle: "답을 적지 않고 표시만 합니다",
      diagram: {
        nodes: [IN("muted"), ORA("muted"), AUX("처음 그대로", "store"), RES("정답만 −, 나머지 +", "accent")],
        edges: [
          { from: "in", to: "ora", dir: "none" },
          { from: "ora", to: "aux", dir: "none" },
          { from: "ora", to: "res", dir: "none" },
        ],
        marks: [{ x: 222, y: 40, text: "답은 안 적힘", tone: "store", anchor: "middle" }],
        highlight: ["aux", "res"],
      },
      takeaway: "보조 줄은 **그대로**, 정답 x만 부호가 바뀝니다",
      narration: "보조 줄은 처음 상태로 남아 있어 답이 적혀 있지 않습니다. 표시된 입력에서 정답 x의 진폭만 부호가 바뀌고, 이것이 Grover가 쓰는 표시입니다.",
      mentions: ["보조 줄", "표시된 입력"],
    },
  ],
};
