// 장면 1 overview, 장면 2 forward, 장면 3 backward, 장면 4 higher-order, 장면 5 memory
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["줄이고 짜기", "학습 엔진", "자동 미분"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dz-autodiff",
  tag: "자동 미분",
  question: "자동 미분으로 기울기를 구하려면 어떤 계산을 기록해야 할까?",
  scenes: [
    {
      label: "이력",
      title: "값과 함께 값을 만든 계산을 남긴다",
      subtitle: "1절 · y=x²+x², x = 3",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "x = 3", x: C[0], y: R[0], tone: "base" },
          { id: "hist", label: "계산 이력", role: "x² 두 갈래", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "w", to: "hist" }],
        pulses: [{ from: "w", to: "hist", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "먼저 순전파", anchor: "middle", tone: "muted" }],
        highlight: ["hist"],
        zoom: ZOOM,
      },
      takeaway: "**계산 이력**이 있어야 거꾸로 갈 수 있다",
      narration: "x = 3을 여기서는 바꿀 가중치 하나로 본다. 이 값이 두 갈래의 제곱으로 들어가고, 어떤 연산이 어떤 값을 만들었는지가 계산 이력으로 남는다.",
      mentions: ["가중치 하나", "계산 이력"],
    },
    {
      label: "순전파",
      title: "답을 내면서 만든 순서까지 적는다",
      subtitle: "2절 · 9 + 9 = 18",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "x = 3", x: C[0], y: R[0], tone: "base" },
          { id: "hist", label: "계산 이력", role: "x² 두 갈래", x: C[1], y: R[0], tone: "base" },
          { id: "y", label: "출력 y", role: "18 · 세대 2", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "hist" }, { from: "hist", to: "y" }],
        pulses: [{ from: "hist", to: "y", kind: "request" }],
        highlight: ["y"],
        zoom: ZOOM,
      },
      takeaway: "**출력 y** 18에는 만든 연산과 세대가 붙는다",
      narration: "두 제곱이 각각 9를 내고 더해져 출력 y는 18이 된다. 입력의 세대는 0, 제곱 결과는 1, y는 2라서 어느 연산을 먼저 되짚을지 정해진다.",
      mentions: ["출력 y"],
    },
    {
      label: "역전파",
      title: "갈라진 두 경로의 기울기를 합친다",
      subtitle: "3절 · 덮어쓰면 6",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "x = 3", x: C[0], y: R[0], tone: "base" },
          { id: "hist", label: "계산 이력", role: "x² 두 갈래", x: C[1], y: R[0], tone: "base" },
          { id: "y", label: "출력 y", role: "1에서 출발", x: C[1], y: R[1], tone: "base" },
          { id: "grad", label: "x의 기울기", role: "6+6 = 12", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "hist" }, { from: "hist", to: "y" }, { from: "y", to: "grad" }],
        pulses: [{ from: "y", to: "grad", kind: "request" }],
        highlight: ["grad"],
        zoom: ZOOM,
      },
      takeaway: "**x의 기울기**는 6+6=12이고 덮어쓰면 틀린다",
      narration: "y에서 1을 거꾸로 보내면 제곱 두 개가 6씩 돌려보낸다. 먼저 온 6에 다음 6을 더해야 x의 기울기가 12가 되며, 새 값으로 덮어쓰면 6만 남는다.",
      mentions: ["x의 기울기"],
    },
    {
      label: "2차",
      title: "기울기를 구한 과정까지 기록하면 한 번 더 미분할 수 있다",
      subtitle: "4절 · 예제는 y=x³, x=2",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "x = 2", x: C[0], y: R[0], tone: "base" },
          { id: "hist", label: "계산 이력", role: "y = x³", x: C[1], y: R[0], tone: "base" },
          { id: "y", label: "출력 y", role: "2³ = 8", x: C[1], y: R[1], tone: "base" },
          { id: "grad", label: "x의 기울기", role: "3x² = 12", x: C[0], y: R[1], tone: "base" },
          { id: "again", label: "다시 미분", role: "6x = 12", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "hist" }, { from: "hist", to: "y" }, { from: "y", to: "grad" }, { from: "grad", to: "again" }],
        pulses: [{ from: "grad", to: "again", kind: "request" }],
        highlight: ["again"],
        zoom: ZOOM,
      },
      takeaway: "**다시 미분**하려면 첫 기울기에도 creator가 필요하다",
      narration: "이번에는 x=2를 세제곱해 y=8을 얻는다. create_graph를 켜면 첫 기울기 3x²=12를 구한 연산도 기록한다. 이 식을 다시 미분하면 6x=12다. 값은 우연히 같지만 두 식은 다르다.",
      mentions: ["다시 미분"],
    },
    {
      label: "수명",
      title: "붙잡는 방향을 정해야 버린 그래프가 사라진다",
      subtitle: "5절 · Rc와 Weak",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "x = 3", x: C[0], y: R[0], tone: "base" },
          { id: "hist", label: "계산 이력", role: "x² 두 갈래", x: C[1], y: R[0], tone: "base" },
          { id: "y", label: "출력 y", role: "18", x: C[1], y: R[1], tone: "base" },
          { id: "grad", label: "x의 기울기", role: "6+6 = 12", x: C[0], y: R[1], tone: "base" },
          { id: "again", label: "다시 미분", role: "creator 기록", x: C[0], y: R[2], tone: "base" },
          { id: "weak", label: "Weak 출력", role: "버리면 해제", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "hist" }, { from: "hist", to: "y" }, { from: "y", to: "grad" }, { from: "grad", to: "again" }, { from: "again", to: "weak" }],
        pulses: [{ from: "again", to: "weak", kind: "request" }],
        highlight: ["weak"],
        zoom: ZOOM,
      },
      takeaway: "연산에서 출력으로는 **Weak 출력**만 둔다",
      narration: "두 제곱을 더해 y=18을 얻은 예로 돌아가자. 출력 변수와 연산이 서로를 강하게 참조하면 메모리에 남는다. 연산이 출력을 약하게 참조하면 사용자가 y를 버릴 때 계산 그래프도 함께 해제될 수 있다.",
      mentions: ["Weak 출력"],
    },
  ],
};
