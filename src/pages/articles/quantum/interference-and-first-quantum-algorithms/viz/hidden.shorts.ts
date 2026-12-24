import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hidden-string(숨은 비트열 한 번에 읽기). 숨은 비트열 s = 101, 상자는 x와 s의 겹치는 자리 수가 홀수면 1을 돌려준다.
 * 판정 상자는 앞 글(게이트와 회로)의 위상 되차기로 "답이 1인 x의 부호만 −"로 바꾼다.
 * 8칸 부호 무늬(000부터 111까지)는 + − + − − + − +, 둘째 H 줄 뒤에는 101 칸 하나만 진폭 1이 남는다.
 * 상자는 처음부터 다섯 개를 모두 두고 장면마다 색과 선만 바꾼다.
 */

const ASK = (tone: ShortNode["tone"]): ShortNode => ({ id: "ask", label: "고전 방식", role: "100, 010, 001", x: C[1], y: R[0], tone });
const H1 = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "h1", label: "H 줄", role, x: C[0], y: R[0], tone });
const BOX = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "box", label: "숨은 상자", role, x: C[0], y: R[1], tone });
const H2 = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "h2", label: "H 줄 다시", role, x: C[0], y: R[2], tone });
const METER = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "meter", label: "측정", role, x: C[1], y: R[2], tone });

export const HIDDEN_STRING_SHORT: ShortExplainerSpec = {
  id: "quantum-hidden-bitstring",
  tag: "간섭 · 숨은 비트열",
  question: "상자에 한 번만 물어 숨은 비트열을 어떻게 알아낼까?",
  scenes: [
    {
      label: "고전",
      title: "고전은 비트마다 한 번씩 묻습니다",
      subtitle: "3비트면 3번",
      diagram: {
        nodes: [ASK("accent"), H1("아직", "muted"), BOX("아직", "muted"), H2("아직", "muted"), METER("아직", "muted")],
        highlight: ["ask"],
      },
      takeaway: "**고전 방식**은 비트 수만큼 묻습니다",
      narration: "고전 방식은 100, 010, 001을 차례로 넣어 비트마다 하나씩 알아냅니다. 한 번의 질문이 알려 주는 것이 한 비트뿐이라 세 번이 필요합니다.",
      mentions: ["고전 방식"],
    },
    {
      label: "H 줄",
      title: "양자는 큐비트 셋에 H를 겁니다",
      subtitle: "같은 진폭 8칸",
      diagram: {
        nodes: [ASK("muted"), H1("같은 진폭 8칸", "accent"), BOX("아직", "muted"), H2("아직", "muted"), METER("아직", "muted")],
        edges: [],
        highlight: ["h1"],
      },
      takeaway: "**H 줄**이 여덟 칸을 모두 똑같이 채웁니다",
      narration: "000에서 시작한 큐비트 셋에 H를 하나씩 걸면 같은 진폭 8칸을 가집니다. 숨은 상자에 넣을 모든 x가 한 상태에 들어 있습니다.",
      mentions: ["H 줄"],
    },
    {
      label: "상자",
      title: "숨은 상자를 한 번만 부릅니다",
      subtitle: "답이 1인 칸의 부호만 바뀝니다",
      diagram: {
        nodes: [ASK("muted"), H1("같은 진폭 8칸", "muted"), BOX("한 번만 부름", "accent"), H2("아직", "muted"), METER("아직", "muted")],
        edges: [{ from: "h1", to: "box", label: "한 번" }],
        pulses: [{ from: "h1", to: "box", kind: "request" }],
        marks: [{ x: 222, y: 112, text: "+ − + − − + − +", tone: "accent", anchor: "middle" }],
        highlight: ["box"],
      },
      takeaway: "**숨은 상자**를 한 번 부르면 무늬가 새겨집니다",
      narration: "위상 되차기로 상자의 답이 1인 칸만 부호가 바뀌어 여덟 칸에 플러스와 마이너스 무늬가 새겨집니다. 이 무늬가 s에 대한 정보 전부를 담고 있습니다.",
      mentions: ["숨은 상자"],
    },
    {
      label: "다시 H",
      title: "H를 다시 걸면 무늬가 한 칸으로 모입니다",
      subtitle: "틀린 칸은 상쇄되고 101 칸만 남습니다",
      diagram: {
        nodes: [ASK("muted"), H1("같은 진폭 8칸", "muted"), BOX("한 번만 부름", "muted"), H2("101 칸만 남음", "accent"), METER("아직", "muted")],
        edges: [{ from: "box", to: "h2", label: "무늬" }],
        pulses: [{ from: "box", to: "h2", kind: "payload" }],
        marks: [{ x: 222, y: 100, text: "나머지 7칸은 0", tone: "muted", anchor: "middle" }],
        highlight: ["h2"],
      },
      takeaway: "**H 줄 다시**가 무늬를 한 칸으로 모읍니다",
      narration: "H 줄 다시는 새겨진 무늬를 풀어서 101 칸만 남고 나머지 일곱 칸은 상쇄됩니다.",
      mentions: ["H 줄 다시", "101 칸"],
    },
    {
      label: "측정",
      title: "측정값이 곧 숨은 비트열입니다",
      subtitle: "질문은 한 번이었습니다",
      diagram: {
        nodes: [ASK("muted"), H1("같은 진폭 8칸", "muted"), BOX("한 번만 부름", "muted"), H2("101 칸만 남음", "muted"), METER("101 = s", "accent")],
        edges: [{ from: "h2", to: "meter", label: "읽기" }],
        pulses: [{ from: "h2", to: "meter", kind: "payload" }],
        highlight: ["meter"],
      },
      takeaway: "**측정**하면 101이 항상 나옵니다",
      narration: "남은 칸이 하나라 측정은 항상 101을 돌려줍니다. 고전은 세 번 물어야 했던 s를 숨은 상자에 한 번만 묻고 얻었습니다.",
      mentions: ["측정"],
    },
  ],
};
