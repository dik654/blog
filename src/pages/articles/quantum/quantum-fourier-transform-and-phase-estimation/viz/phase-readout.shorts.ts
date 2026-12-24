import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: phase-estimation(위상 추정) → precision. U = T 게이트(1에 45도, 1/8바퀴), 세는 큐비트 3개.
 * 세는 큐비트 j는 U^(2^j)를 제어하므로 위상 되차기로 φ·2^j 바퀴(1/8, 1/4, 1/2)를 얻는다. 이는 QFT가 x=1에 만드는 패턴과 같아 역 QFT가 001로 읽는다.
 * φ=1/16, 3비트이면 000과 001이 각 0.411(계산).
 */

const COUNT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "count", label: "세는 큐비트", role, x: C[0], y: R[0], tone });
const TARGET = (tone?: ShortNode["tone"]): ShortNode => ({ id: "target", label: "대상 상태", role: "T 게이트의 1", x: C[1], y: R[0], tone: tone ?? "store" });
const ANGLE: ShortNode = { id: "angle", label: "읽을 각도", role: "φ = 1/8", x: C[0], y: R[1], tone: "accent" };
const POWERS: ShortNode = { id: "powers", label: "T, T², T⁴", role: "큐비트마다 하나", x: C[1], y: R[1] };
const TURNS: ShortNode = { id: "turns", label: "되차인 위상", role: "1/8·1/4·1/2", x: C[0], y: R[2], tone: "accent" };
const INV: ShortNode = { id: "inv", label: "역 QFT", role: "비트로 바꿈", x: C[1], y: R[2], tone: "accent" };
const BITS: ShortNode = { id: "bits", label: "측정 001", role: "0.001 = 1/8", x: C[0], y: R[3], tone: "store" };
const OFF: ShortNode = { id: "off", label: "φ=1/16", role: "눈금 한가운데", x: C[1], y: R[3], tone: "warn" };

export const PHASE_READOUT_SHORT: ShortExplainerSpec = {
  id: "phase-estimation-readout",
  tag: "위상 추정 · T 게이트 예",
  question: "게이트가 돌린 각도를 어떻게 비트열로 읽을까?",
  scenes: [
    {
      label: "준비",
      title: "세는 큐비트 셋과 대상 상태를 둡니다",
      subtitle: "T는 1에 1/8바퀴(45도)를 줍니다",
      diagram: {
        nodes: [COUNT("셋 모두 H"), TARGET(), ANGLE],
        edges: [{ from: "count", to: "target", label: "제어" }],
        pulses: [{ from: "count", to: "target", kind: "request" }],
        highlight: ["count", "target"],
      },
      takeaway: "읽을 각도는 T 게이트의 **1/8바퀴**입니다",
      narration: "세는 큐비트 셋을 모두 중첩으로 만들고 아래에 대상 상태 1을 둡니다. T 게이트는 이 상태에 8분의 1바퀴를 돌려 주므로 읽을 각도 φ는 8분의 1입니다.",
      mentions: ["세는 큐비트", "대상 상태", "읽을 각도"],
    },
    {
      label: "거듭제곱",
      title: "큐비트 j가 T를 2의 j제곱 번 겁니다",
      subtitle: "T, T², T⁴",
      diagram: {
        nodes: [COUNT("셋 모두 H", "muted"), TARGET(), ANGLE, POWERS],
        edges: [{ from: "count", to: "powers" }, { from: "powers", to: "target", label: "적용" }],
        pulses: [{ from: "count", to: "powers", kind: "request" }, { from: "powers", to: "target", kind: "payload", delay: 0.8 }],
        highlight: ["powers"],
      },
      takeaway: "큐비트마다 **T, T², T⁴**를 제어로 겁니다",
      narration: "첫 큐비트는 T를 한 번, 둘째는 두 번, 셋째는 네 번 겁니다. T, T², T⁴는 각각 T, S, Z와 같아서 돌리는 각도가 45도, 90도, 180도로 두 배씩 커집니다.",
      mentions: ["T, T², T⁴"],
    },
    {
      label: "되차기",
      title: "돌린 각도가 세는 큐비트의 위상으로 옮겨 옵니다",
      subtitle: "1/8, 1/4, 1/2바퀴",
      diagram: {
        nodes: [COUNT("위상이 실림"), TARGET(), ANGLE, POWERS, TURNS],
        edges: [{ from: "powers", to: "turns" }, { from: "powers", to: "target", dir: "none" }, { from: "count", to: "powers", dir: "none" }],
        pulses: [{ from: "powers", to: "turns", kind: "payload" }],
        highlight: ["turns"],
      },
      takeaway: "각도가 **되차인 위상**으로 위에 남습니다",
      narration: "대상 상태는 그대로이고 돌린 각도만 제어 쪽으로 옮겨 옵니다. 세는 큐비트 셋은 되차인 위상으로 각각 8분의 1, 4분의 1, 2분의 1바퀴를 갖게 됩니다.",
      mentions: ["되차인 위상", "세는 큐비트"],
    },
    {
      label: "읽기",
      title: "역 QFT가 그 위상 패턴을 비트열로 바꿉니다",
      subtitle: "QFT가 숫자 1에 만드는 패턴과 같습니다",
      diagram: {
        nodes: [COUNT("위상이 실림", "muted"), ANGLE, TURNS, INV, BITS],
        edges: [{ from: "turns", to: "inv", label: "넣기" }, { from: "inv", to: "bits" }],
        pulses: [{ from: "turns", to: "inv", kind: "payload" }, { from: "inv", to: "bits", kind: "payload", delay: 0.8 }],
        highlight: ["inv", "bits"],
      },
      takeaway: "역 QFT를 거치면 항상 **001**이 나옵니다",
      narration: "세 위상 1/8, 1/4, 1/2바퀴는 QFT가 숫자 1에 만드는 패턴입니다. 역 QFT를 걸고 재면 항상 측정 001이 나오고, 이는 이진 소수 0.001, 곧 8분의 1입니다.",
      mentions: ["역 QFT", "측정 001"],
    },
    {
      label: "어긋남",
      title: "φ가 눈금 사이에 있으면 가까운 둘로 갈립니다",
      subtitle: "φ=1/16, 3비트",
      diagram: {
        nodes: [ANGLE, TURNS, INV, BITS, OFF],
        edges: [{ from: "turns", to: "inv", dir: "none" }, { from: "inv", to: "bits", dir: "none" }, { from: "off", to: "bits", label: "갈림", dashed: true }],
        pulses: [{ from: "off", to: "bits", kind: "payload" }],
        highlight: ["off"],
      },
      takeaway: "**φ=1/16**은 000과 001이 각각 0.41입니다",
      narration: "읽을 각도가 3비트 눈금 사이 한가운데인 φ=1/16이면 가장 가까운 000과 001이 각각 약 0.41의 확률로 나옵니다. 나머지 약 0.18은 다른 값에 흩어집니다.",
      mentions: ["φ=1/16"],
    },
    {
      label: "정밀도",
      title: "세는 큐비트를 더하면 눈금이 촘촘해집니다",
      subtitle: "대신 가장 높은 자리가 T를 두 배 더 겁니다",
      diagram: {
        nodes: [{ ...COUNT("한 개 더", "accent") }, ANGLE, TURNS, INV, BITS, OFF],
        edges: [{ from: "turns", to: "inv", dir: "none" }, { from: "inv", to: "bits", dir: "none" }],
        pulses: [{ from: "inv", to: "bits", kind: "payload" }],
        highlight: ["count"],
      },
      takeaway: "**세는 큐비트**를 한 개 늘리면 눈금이 절반입니다",
      narration: "세는 큐비트를 한 개 늘릴 때마다 눈금 간격이 절반이 되고, 몇 개를 더 두면 성공 확률도 올라갑니다. 대신 가장 높은 자리가 T를 두 배 더 많이 걸어야 합니다.",
      mentions: ["세는 큐비트"],
    },
  ],
};
