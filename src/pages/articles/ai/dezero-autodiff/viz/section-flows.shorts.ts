import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** dezero-autodiff의 절 머리 흐름 그림. 숫자는 글의 고정 예제(x = 3)다. */

export const DZ_FORWARD: ShortExplainerSpec = {
  id: "dz-forward",
  tag: "순전파",
  question: "순전파는 무엇을 남길까?",
  scenes: [
    {
      label: "읽기",
      title: "같은 입력이 두 제곱에 들어간다",
      subtitle: "x = 3",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "3 · 세대 0", x: C[0], y: R[0], tone: "base" },
          { id: "sq", label: "제곱 두 번", role: "9 · 9", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "x", to: "sq" }],
        pulses: [{ from: "x", to: "sq", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "갈라지는 입력", anchor: "middle", tone: "muted" }],
        highlight: ["sq"],
      },
      takeaway: "**제곱 두 번**이 같은 x를 읽는다",
      narration: "입력 x의 값 3을 두 제곱 연산이 각각 읽어 9를 만든다. 입력은 하나인데 쓰는 곳이 둘이다.",
      mentions: ["입력 x", "제곱 두 번"],
    },
    {
      label: "계산",
      title: "두 결과를 더해 출력을 만든다",
      subtitle: "9 + 9 = 18",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "3 · 세대 0", x: C[0], y: R[0], tone: "base" },
          { id: "sq", label: "제곱 두 번", role: "9 · 9", x: C[1], y: R[0], tone: "base" },
          { id: "add", label: "Add", role: "y = 18", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "sq" }, { from: "sq", to: "add" }],
        pulses: [{ from: "sq", to: "add", kind: "request" }],
        highlight: ["add"],
      },
      takeaway: "**Add**가 9와 9를 받아 18을 낸다",
      narration: "Add는 두 제곱의 결과를 더해 y = 18을 만든다. 여기까지는 보통 수치 계산과 다르지 않다.",
      mentions: ["Add"],
    },
    {
      label: "기록",
      title: "출력마다 만든 연산과 세대를 남긴다",
      subtitle: "역전파를 켠 경우",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "3 · 세대 0", x: C[0], y: R[0], tone: "base" },
          { id: "sq", label: "제곱 두 번", role: "9 · 9", x: C[1], y: R[0], tone: "base" },
          { id: "add", label: "Add", role: "y = 18", x: C[1], y: R[1], tone: "base" },
          { id: "rec", label: "creator 기록", role: "세대 0·1·2", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "sq" }, { from: "sq", to: "add" }, { from: "add", to: "rec" }],
        pulses: [{ from: "add", to: "rec", kind: "request" }],
        highlight: ["rec"],
      },
      takeaway: "**creator 기록**과 세대가 거꾸로 갈 길이다",
      narration: "backpropagation이 켜져 있으면 각 출력에 creator 기록이 붙고, 세대는 입력보다 하나 크게 매겨진다. 그래서 y의 세대는 2이고 Add를 먼저 되짚게 된다.",
      mentions: ["creator 기록"],
    },
  ],
};

export const DZ_MEMORY: ShortExplainerSpec = {
  id: "dz-memory",
  tag: "소유권",
  question: "버린 그래프는 언제 풀릴까?",
  scenes: [
    {
      label: "공유",
      title: "한 노드를 여러 곳이 함께 가리킨다",
      subtitle: "Rc · RefCell",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "Rc로 공유", x: C[0], y: R[0], tone: "base" },
          { id: "f", label: "연산 f", role: "입력을 강하게", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "x", to: "f" }],
        pulses: [{ from: "x", to: "f", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "Rc는 참조를 셈", anchor: "middle", tone: "muted" }],
        highlight: ["f"],
      },
      takeaway: "**입력 x**는 backward에 필요하니 강하게 잡는다",
      narration: "입력 x는 Rc로 여러 연산이 공유한다. 연산 f는 backward에서 다시 읽어야 하므로 입력을 강하게 붙잡는다.",
      mentions: ["입력 x", "연산 f"],
    },
    {
      label: "순환",
      title: "출력도 강하게 잡으면 서로 놓지 못한다",
      subtitle: "참조 수가 0이 안 된다",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "Rc로 공유", x: C[0], y: R[0], tone: "base" },
          { id: "f", label: "연산 f", role: "입력을 강하게", x: C[1], y: R[0], tone: "accent" },
          { id: "y", label: "출력 y", role: "creator로 f", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "f" }, { from: "f", to: "y", dir: "both", label: "강-강" }],
        pulses: [{ from: "f", to: "y", kind: "request" }],
        highlight: ["f", "y"],
      },
      takeaway: "**출력 y**와 **연산 f**가 서로를 붙든다",
      narration: "출력 y는 creator로 연산 f를 잡고, f도 y를 강하게 잡으면 사용자가 y를 버려도 참조 수가 0이 되지 않는다.",
      mentions: ["출력 y", "연산 f"],
    },
    {
      label: "끊기",
      title: "f에서 y로는 Weak만 둔다",
      subtitle: "버리면 함께 해제",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "Rc로 공유", x: C[0], y: R[0], tone: "base" },
          { id: "f", label: "연산 f", role: "입력을 강하게", x: C[1], y: R[0], tone: "base" },
          { id: "y", label: "출력 y", role: "creator로 f", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "f" }, { from: "f", to: "y", dashed: true, label: "Weak" }],
        pulses: [{ from: "f", to: "y", kind: "request" }],
        highlight: ["y"],
      },
      takeaway: "**Weak** 한 변이 순환을 끊는다",
      narration: "연산에서 출력 y로 가는 참조를 Weak으로 바꾸면 참조 수에 들어가지 않는다. 사용자가 y를 버리면 y와 f가 차례로 해제된다.",
      mentions: ["Weak", "출력 y"],
    },
    {
      label: "복원",
      title: "끈 기록 모드는 원래 값으로 되돌린다",
      subtitle: "no_grad 중첩",
      diagram: {
        nodes: [
          { id: "x", label: "입력 x", role: "Rc로 공유", x: C[0], y: R[0], tone: "base" },
          { id: "f", label: "연산 f", role: "입력을 강하게", x: C[1], y: R[0], tone: "base" },
          { id: "y", label: "출력 y", role: "creator로 f", x: C[1], y: R[1], tone: "base" },
          { id: "g", label: "guard", role: "이전 값 복원", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "f" }, { from: "f", to: "y", dashed: true, label: "Weak" }, { from: "y", to: "g" }],
        pulses: [{ from: "y", to: "g", kind: "request" }],
        highlight: ["g"],
      },
      takeaway: "**guard**가 들어갈 때 값을 기억했다가 되돌린다",
      narration: "no_grad가 겹쳐도 guard는 들어갈 때의 값을 기억해 스코프를 벗어날 때 그대로 되돌린다. panic으로 빠져나가도 같다.",
      mentions: ["guard"],
    },
  ],
};
