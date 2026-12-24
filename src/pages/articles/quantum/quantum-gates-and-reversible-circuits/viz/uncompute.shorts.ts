import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: reversible(쓰레기와 역계산). 고전 AND 한 번을 가역 회로로 옮길 때의 보조 줄.
 * 숫자는 ../../quantum-gates-and-reversible-circuits.tsx 머리 주석의 공유 숫자와 같다(보조 줄 하나, 게이트 셋 중 둘이 계산·역계산).
 * 상자는 처음부터 다섯 개를 모두 두고 장면마다 색과 선만 바꾼다.
 */

const CALC = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "calc", label: "계산 상자", role, x: C[0], y: R[0], tone });
const JUNK = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "junk", label: "보조 줄", role, x: C[1], y: R[0], tone });
const OUT = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "out", label: "결과 줄", role, x: C[1], y: R[1], tone });
const UNDO = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "undo", label: "계산 거꾸로", role, x: C[0], y: R[1], tone });
const IN = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "in", label: "입력 줄", role, x: C[0], y: R[2], tone });

export const UNCOMPUTE_SHORT: ShortExplainerSpec = {
  id: "quantum-uncompute-garbage",
  tag: "게이트와 회로 · 역계산",
  question: "계산에 쓴 보조 큐비트를 왜 거꾸로 돌려 비울까?",
  scenes: [
    {
      label: "계산",
      title: "계산이 보조 줄에 중간값을 남깁니다",
      subtitle: "AND의 중간값 a·b",
      diagram: {
        nodes: [CALC("a·b를 계산", "accent"), JUNK("중간값 a·b", "warn"), OUT("아직 비어 있음", "muted"), UNDO("아직 안 함", "muted"), IN("a와 b", "base")],
        edges: [{ from: "calc", to: "junk" }],
        pulses: [{ from: "calc", to: "junk", kind: "payload" }],
        highlight: ["calc", "junk"],
      },
      takeaway: "계산하면 **보조 줄**에 중간값이 남습니다",
      narration: "계산 상자가 입력 줄의 a와 b로 a·b를 구해 보조 줄에 적습니다. 이 중간값은 답이 아니라 계산의 부산물입니다.",
      mentions: ["계산 상자", "보조 줄", "입력 줄"],
    },
    {
      label: "복사",
      title: "결과만 결과 줄에 복사합니다",
      subtitle: "CNOT 한 번",
      diagram: {
        nodes: [CALC("a·b를 계산", "muted"), JUNK("중간값 a·b", "warn"), OUT("복사된 답", "accent"), UNDO("아직 안 함", "muted"), IN("a와 b", "base")],
        edges: [{ from: "calc", to: "junk", dir: "none" }, { from: "junk", to: "out", label: "복사" }],
        pulses: [{ from: "junk", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "답은 **결과 줄**에 복사해 둡니다",
      narration: "보조 줄의 값을 CNOT으로 결과 줄에 한 번 복사합니다. 이제 답은 결과 줄에 있고 보조 줄에는 아직 중간값이 그대로 있습니다.",
      mentions: ["결과 줄", "보조 줄", "복사"],
    },
    {
      label: "거꾸로",
      title: "계산을 거꾸로 돌려 보조 줄을 0으로 되돌립니다",
      subtitle: "같은 게이트를 반대 순서로",
      diagram: {
        nodes: [CALC("a·b를 계산", "muted"), JUNK("다시 0", "store"), OUT("복사된 답", "base"), UNDO("a·b를 지움", "accent"), IN("a와 b", "base")],
        edges: [{ from: "calc", to: "junk", dir: "none" }, { from: "junk", to: "out", dir: "none" }, { from: "undo", to: "junk" }],
        pulses: [{ from: "undo", to: "junk", kind: "payload" }],
        highlight: ["undo", "junk"],
      },
      takeaway: "**계산 거꾸로**가 보조 줄을 0으로 비웁니다",
      narration: "계산 상자의 게이트를 반대 순서로 한 번 더 걸면 a·b가 지워져 보조 줄이 다시 0이 됩니다. 결과 줄에 복사된 답은 그대로 남습니다.",
      mentions: ["계산 거꾸로", "보조 줄", "결과 줄"],
    },
    {
      label: "비용",
      title: "게이트는 셋이고 둘이 계산과 역계산입니다",
      subtitle: "가역으로 만들면 대략 두 배",
      diagram: {
        nodes: [CALC("게이트 1개", "base"), JUNK("0에서 0으로", "store"), OUT("복사 1개", "base"), UNDO("게이트 1개", "base"), IN("a와 b", "base")],
        edges: [{ from: "calc", to: "junk", dir: "none" }, { from: "junk", to: "out", dir: "none" }, { from: "undo", to: "junk", dir: "none" }],
        highlight: ["calc", "undo"],
      },
      takeaway: "보조 줄은 **0에서 0으로**, 게이트는 대략 두 배입니다",
      narration: "보조 줄은 0에서 시작해 0으로 끝납니다. 게이트 셋 가운데 계산과 계산 거꾸로 둘이 비용의 대부분입니다.",
      mentions: ["보조 줄", "계산 거꾸로"],
    },
    {
      label: "안 지우면",
      title: "지우지 않으면 간섭이 깨집니다",
      subtitle: "보조 줄이 입력 줄의 갈래를 알아 버립니다",
      diagram: {
        nodes: [CALC("a·b를 계산", "muted"), JUNK("a·b가 남음", "warn"), OUT("0·1이 반반", "warn"), UNDO("건너뜀", "muted"), IN("H 두 번이 안 맞음", "warn")],
        edges: [{ from: "calc", to: "junk", dir: "none" }, { from: "junk", to: "out", dir: "none" }, { from: "undo", to: "in", label: "간섭" }],
        highlight: ["in", "junk"],
      },
      takeaway: "남은 **쓰레기**가 간섭을 깨뜨립니다",
      narration: "보조 줄에 a·b가 남으면 입력 줄의 두 갈래를 보조 줄이 구분하게 됩니다. 구분되는 갈래끼리는 간섭하지 못해 H 두 번이 원래대로 돌아오지 않습니다.",
      mentions: ["보조 줄", "입력 줄", "간섭"],
      textOnly: ["쓰레기"],
    },
  ],
};
