import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: eight-cells(8칸 손계산) → offset(밀어도 봉우리는 그대로).
 * 입력은 8칸 중 0·2·4·6번에 진폭 1/2씩(주기 2). 출력 y번 칸의 합은 (1/√8)·(1/2)·Σ ω^(x·y), 바늘 x는 x·y/8 바퀴.
 * y=4면 바늘이 0·1·2·3바퀴라 모두 같은 방향이고 합 1/√2, 확률 1/2. y=1이면 0·1/4·1/2·3/4바퀴라 상쇄한다.
 */

const INPUT = (tone?: ShortNode["tone"]): ShortNode => ({ id: "input", label: "입력 8칸", role: "짝수 칸에 ½", x: C[0], y: R[0], tone });
const QFT: ShortNode = { id: "qft", label: "QFT", role: "변환", x: C[1], y: R[0], tone: "accent" };
const MEASURE: ShortNode = { id: "measure", label: "측정", role: "한 칸이 나옴", x: C[1], y: R[1], tone: "store" };
const HANDS: ShortNode = { id: "hands", label: "시곗바늘", role: "칸마다 하나", x: C[0], y: R[1] };
const OUT4: ShortNode = { id: "out4", label: "4번 칸", role: "바늘이 겹침", x: C[0], y: R[2], tone: "accent" };
const OUT1: ShortNode = { id: "out1", label: "1번 칸", role: "바늘이 상쇄", x: C[1], y: R[2], tone: "muted" };
const PEAK: ShortNode = { id: "peak", label: "봉우리", role: "0번과 4번", x: C[0], y: R[3], tone: "store" };

export const PERIOD_PEAKS_SHORT: ShortExplainerSpec = {
  id: "qft-period-peaks",
  tag: "푸리에 변환 · 8칸 손계산",
  question: "간격 2로 반복되는 입력이 왜 두 봉우리가 될까?",
  scenes: [
    {
      label: "입력",
      title: "8칸 중 짝수 칸에만 진폭이 있습니다",
      subtitle: "0·2·4·6번에 1/2씩, 주기 2",
      diagram: {
        nodes: [INPUT(), QFT, MEASURE],
        edges: [{ from: "input", to: "qft" }, { from: "qft", to: "measure", label: "출력" }],
        pulses: [{ from: "input", to: "qft", kind: "payload" }],
        highlight: ["input"],
      },
      takeaway: "주기 2인 **입력 8칸**을 QFT에 넣습니다",
      narration: "여덟 칸 중 0, 2, 4, 6번에만 진폭 2분의 1이 있고 나머지는 0입니다. 간격 2로 반복되는 입력 8칸을 QFT에 넣고 마지막에 측정합니다.",
      mentions: ["입력 8칸", "QFT", "측정"],
    },
    {
      label: "바늘",
      title: "입력 칸마다 시곗바늘이 하나씩 돕니다",
      subtitle: "출력 y번 칸에서 칸 x의 바늘은 x·y/8 바퀴",
      diagram: {
        nodes: [INPUT("muted"), QFT, MEASURE, HANDS],
        edges: [{ from: "input", to: "qft", dir: "none" }, { from: "qft", to: "measure", dir: "none" }, { from: "input", to: "hands", label: "칸마다" }],
        pulses: [{ from: "input", to: "hands", kind: "payload" }],
        highlight: ["hands"],
      },
      takeaway: "출력 칸 하나는 **시곗바늘** 넷의 합입니다",
      narration: "출력 y번 칸의 진폭은 입력 칸마다 하나씩 있는 시곗바늘을 더한 값입니다. 칸 x의 바늘은 x 곱하기 y를 8로 나눈 만큼의 바퀴를 돌아 있습니다.",
      mentions: ["시곗바늘"],
    },
    {
      label: "4번",
      title: "4번 칸에서는 바늘이 전부 같은 쪽을 봅니다",
      subtitle: "0·1·2·3바퀴라 다 같은 방향",
      diagram: {
        nodes: [INPUT("muted"), HANDS, OUT4],
        edges: [{ from: "input", to: "hands", dir: "none" }, { from: "hands", to: "out4", label: "더함" }],
        pulses: [{ from: "hands", to: "out4", kind: "payload" }],
        highlight: ["out4"],
      },
      takeaway: "**4번 칸**은 바늘이 겹쳐 1/√2가 됩니다",
      narration: "4번 칸에서 입력 칸 0, 2, 4, 6의 바늘은 0, 1, 2, 3바퀴 돌아 모두 같은 방향입니다. 4번 칸에서 네 바늘이 겹쳐 진폭이 2분의 1의 네 배를 √8로 나눈 값, 곧 √2분의 1이 됩니다.",
      mentions: ["4번 칸"],
    },
    {
      label: "1번",
      title: "1번 칸에서는 바늘이 서로 지웁니다",
      subtitle: "0·1/4·1/2·3/4바퀴",
      diagram: {
        nodes: [HANDS, OUT4, OUT1],
        edges: [{ from: "hands", to: "out4", dir: "none" }, { from: "hands", to: "out1" }],
        pulses: [{ from: "hands", to: "out1", kind: "payload" }],
        highlight: ["out1"],
      },
      takeaway: "**1번 칸**은 바늘이 사방을 봐서 0이 됩니다",
      narration: "1번 칸에서는 네 바늘이 0, 4분의 1, 2분의 1, 4분의 3바퀴라 오른쪽, 위, 왼쪽, 아래를 봅니다. 합이 0이라 1번 칸은 결과로 나오지 않습니다.",
      mentions: ["1번 칸"],
    },
    {
      label: "봉우리",
      title: "남는 것은 0번과 4번, 8 ÷ 2의 배수입니다",
      subtitle: "칸 수 ÷ 주기",
      diagram: {
        nodes: [HANDS, OUT4, OUT1, PEAK],
        edges: [{ from: "hands", to: "out4", dir: "none" }, { from: "hands", to: "out1", dir: "none" }, { from: "out4", to: "peak", label: "남음" }],
        pulses: [{ from: "out4", to: "peak", kind: "payload" }],
        highlight: ["peak"],
      },
      takeaway: "**봉우리**는 칸 수 ÷ 주기의 배수에 섭니다",
      narration: "살아남는 출력은 0번과 4번이고 각각 확률이 2분의 1입니다. 칸 수 8을 주기 2로 나눈 4의 배수 자리라서 이 봉우리 위치에서 거꾸로 주기를 읽을 수 있습니다.",
      mentions: ["봉우리"],
    },
    {
      label: "밀기",
      title: "한 칸 밀면 봉우리 자리는 같고 부호만 바뀝니다",
      subtitle: "측정은 부호를 못 봅니다",
      diagram: {
        nodes: [HANDS, { ...OUT4, role: "부호만 −" }, OUT1, PEAK, { id: "shift", label: "한 칸 밀기", role: "1·3·5·7번", x: C[1], y: R[3], tone: "warn" }],
        edges: [{ from: "hands", to: "out4", dir: "none" }, { from: "hands", to: "out1", dir: "none" }, { from: "out4", to: "peak", dir: "none" }, { from: "shift", to: "peak", label: "같음" }],
        pulses: [{ from: "shift", to: "peak", kind: "payload" }],
        highlight: ["shift", "out4"],
      },
      takeaway: "밀어도 **봉우리** 자리와 확률은 그대로입니다",
      narration: "한 칸 밀기로 입력을 1, 3, 5, 7번에 옮기면 4번 칸의 진폭 부호만 마이너스가 됩니다. 제곱하면 확률은 각각 2분의 1로 같아서 봉우리는 그대로 0번과 4번입니다.",
      mentions: ["한 칸 밀기", "4번 칸", "봉우리"],
    },
  ],
};
