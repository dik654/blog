import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #test-time-compute. 4배와 14배는 Snell 외(2024)의 저자 자기보고 값이고 PaLM 2-S 계열·MATH benchmark 기준이다.
 * 격자: 왼쪽 열 [한 step | 연산 더 쓰기 | 배분], 오른쪽 열 [후보 하나 | 후보 여러 개 | 어려운 문제].
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const STEP = N("step", "한 step", "분포 하나 다룸", C[0], R[0], "muted");
const ONE = N("one", "후보 하나", "한 번만 뽑음", C[1], R[0], "muted");
const MANY = N("many", "후보 여러 개", "연산을 더 씀", C[1], R[1], "accent");
const SPLIT = N("split", "난이도별 배분", "쉬운 쪽에 얹음", C[0], R[2], "accent");
const HARD = N("hard", "어려운 문제", "학습 쪽이 유리", C[1], R[2], "warn");

export const TESTTIME_SHORT: ShortExplainerSpec = {
  id: "sampling-testtime",
  tag: "Test-time compute",
  question: "추론에서 연산을 더 쓰면 무엇이 달라질까?",
  scenes: [
    {
      label: "한 step",
      title: "지금까지의 규칙은 한 step의 분포 하나만 다룬다",
      subtitle: "세 규칙은 후보 하나를 뽑는 데서 끝난다",
      diagram: {
        nodes: [STEP, ONE],
        edges: [{ from: "step", to: "one" }],
        marks: [
          { x: 144, y: 112, text: "temperature·top-k·top-p", anchor: "middle" },
          { x: 144, y: 134, text: "모두 한 step 안의 선택", anchor: "middle" },
        ],
        pulses: [{ from: "step", to: "one", kind: "request" }],
        highlight: ["step", "one"],
      },
      takeaway: "한 **step**은 **후보 하나**를 뽑고 끝난다",
      narration: "앞의 세 규칙은 한 step의 분포를 다루고, 거기서 토큰 하나를 뽑는다. 이 절의 축은 여러 step이나 여러 후보에 걸친 연산 배분이라 이 선택과 따로 움직인다.",
      mentions: ["한 step", "후보 하나"],
    },
    {
      label: "여러 후보",
      title: "model parameter를 고정한 채 후보를 여러 개 만든다",
      subtitle: "추론 시점에 연산을 더 쓰는 한 가지 방법이다",
      diagram: {
        nodes: [STEP, ONE, MANY],
        edges: [{ from: "step", to: "one" }, { from: "one", to: "many", label: "늘림", dir: "none" }],
        pulses: [{ from: "one", to: "many", kind: "request" }],
        highlight: ["many"],
      },
      takeaway: "**후보 여러 개**는 학습 없이 추론 연산으로 만든다",
      narration: "같은 top-p=0.9 설정으로 후보 하나만 뽑을 수도, 여러 개 뽑아 그중 하나를 고를 수도 있다. 더 긴 reasoning이나 탐색도 같은 축에 든다.",
      mentions: ["후보 하나", "후보 여러 개"],
    },
    {
      label: "배분",
      title: "난이도별 배분은 고정 배분보다 최대 4배 효율적이다",
      subtitle: "쉽거나 중간인 문제는 14배 큰 model과 동등",
      diagram: {
        nodes: [STEP, ONE, MANY, SPLIT],
        edges: [{ from: "many", to: "split" }],
        pulses: [{ from: "many", to: "split", kind: "payload" }],
        highlight: ["split"],
      },
      takeaway: "**난이도별 배분**으로 효율이 높아졌다",
      narration: "Snell 외(2024)는 난이도에 맞춘 배분이 고정 배분보다 최대 4배 효율적이고 쉽거나 중간인 문제에서 14배 큰 model과 동등한 정확도를 냈다고 보고했다. 두 수치는 저자 자기보고이며 PaLM 2-S 계열과 MATH benchmark 기준이다.",
      mentions: ["난이도별 배분"],
      textOnly: ["14배 큰 model"], // 비교 대상 모델은 그림에 상자로 그리지 않고 글로만 부른다.
    },
    {
      label: "한계",
      title: "어려운 문제에서는 여전히 학습 쪽 투자가 유리했다",
      subtitle: "추론 연산이 학습을 대신하지는 못한다",
      diagram: {
        nodes: [MANY, SPLIT, HARD],
        edges: [{ from: "split", to: "hard", label: "한계", dashed: true }],
        pulses: [{ from: "split", to: "hard", kind: "request" }],
        highlight: ["hard"],
      },
      takeaway: "**어려운 문제**에서는 pretraining이 앞선다",
      narration: "같은 논문은 난이도별 배분을 해도 어려운 문제에서는 test-time compute를 늘려도 pretraining 투자를 대신하지 못하고 pretraining이 유리하다고 밝혔다. 후보를 만드는 방법과 고르는 방법은 여러 답을 비교하는 글에서 다룬다.",
      mentions: ["어려운 문제", "난이도별 배분"],
    },
  ],
};
