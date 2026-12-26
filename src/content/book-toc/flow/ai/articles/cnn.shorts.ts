// 장면 1 overview, 장면 2 local-operator, 장면 3 shared-kernel, 장면 4 output-geometry
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/cnn(1권 6부 27장 27.1절). 장 층(chapter:vision)의 "합성곱" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. paper-lenet은 output-geometry 안의 인용 블록이라 절이 아니다.
 * 무대 틀: 주인공 "이미지 격자"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 3×3 숫자 격자다.
 * 시계 방향으로 굽는 같은 길(C1·R0, C1·R1)에 절마다 그 절의 상자가 놓인다.
 * 숫자는 모두 글에 있는 값이다: NCHW [8,3,32,32], 2×2 patch [[1,2],[3,4]]와 kernel [[1,0],[0,−1]]의 첫 출력 1−4=−3,
 * 3×3 kernel·입력 channel 3·출력 channel 32의 weight 864개, H=7·K=3·P=1·S=2·D=1의 시작점 0·2·4·6과 출력 높이 4.
 * 질문은 장 계약의 "작은 숫자 창 하나가 어떻게 이미지 전체의 특징 지도가 되나?"이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 222, y: 25 } } as const;
type Slot = "bundle" | "p" | "q";
const POS: Record<Slot, readonly [number, number]> = { bundle: [C[0], R[0]], p: [C[1], R[0]], q: [C[1], R[1]] };
const N = (slot: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: slot, label, role, x: POS[slot][0], y: POS[slot][1], tone });
const B = (role: string, tone: ShortNode["tone"] = "base") => N("bundle", "이미지 격자", role, tone);
const E = (spec: string): ShortEdge => {
  const dashed = spec.endsWith("~");
  const [from, to] = spec.replace("~", "").split(">");
  return { from, to, ...(dashed ? { dashed: true } : {}) };
};
const norm = (value: string) => value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function scene(label: string, title: string, subtitle: string, nodes: readonly ShortNode[], edges: readonly string[], highlight: readonly Slot[], takeaway: string, narration: string): ShortScene {
  const list = edges.map(E);
  const last = list[list.length - 1];
  const text = norm(`${takeaway} ${narration}`);
  const mentions = nodes.map((node) => node.label).filter((name) => text.includes(norm(name)));
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: list,
      pulses: [{ from: list[0].from, to: list[0].to, kind: "request" }, ...(last && last !== list[0] ? [{ from: last.from, to: last.to, kind: "payload" as const }] : [])],
      zoom: ZOOM,
      highlight,
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cnn",
  tag: "합성곱",
  question: "작은 창이 어떻게 특징이 될까?",
  scenes: [
    scene(
      "좌표",
      "이미지는 channel과 위치가 있는 숫자 격자다",
      "1절 · 긴 숫자 줄이 아닌 측정 격자",
      [B("3×3 입력", "accent"), N("p", "축 순서", "[8,3,32,32]", "accent"), N("q", "작은 창", "2×2 patch", "accent")],
      ["bundle>p", "bundle>q"],
      ["p", "q"],
      "**이미지 격자**는 **축 순서**와 **작은 창**으로 읽는다",
      "이미지 격자의 한 값은 어느 channel의 어느 행·열인지가 정해져 있다. 8장의 RGB 32×32 이미지를 배치한 축 순서가 [8,3,32,32]이고, 연산은 이 격자에서 가까운 2×2 작은 창만 읽는다.",
    ),
    scene(
      "곱",
      "patch와 kernel의 같은 칸끼리 곱해 더하면 −3이다",
      "2절 · 첫 출력 한 칸",
      [B("왼쪽 위 2×2"), N("p", "kernel", "[[1,0],[0,−1]]", "accent"), N("q", "첫 출력", "1−4 = −3", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**kernel**과 같은 칸끼리 곱해 더한 **첫 출력**이 −3이다",
      "이미지 격자의 왼쪽 위 2×2는 [[1,2],[3,4]]이고 kernel은 [[1,0],[0,−1]]이다. 같은 칸끼리 곱하면 1, 0, 0, −4가 되어 합이 첫 출력인 1−4 = −3이다(bias 0은 가정).",
    ),
    scene(
      "재사용",
      "같은 kernel을 모든 위치에 쓰므로 weight는 864개다",
      "3절 · 해상도와 분리된 parameter",
      [B("모든 시작 위치"), N("p", "같은 kernel", "위치마다 재사용", "accent"), N("q", "weight 수", "3×3×3×32 = 864", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**같은 kernel**을 재사용하므로 **weight 수**가 해상도와 무관하다",
      "이미지 격자의 시작 위치마다 새 weight를 만들지 않고 같은 kernel을 쓴다. 입력 channel 3개와 출력 channel 32개의 3×3 kernel은 weight가 864개이며 32×32와 224×224에서 똑같고, 큰 이미지는 계산량만 늘어난다.",
    ),
    scene(
      "크기",
      "시작점 0, 2, 4, 6이 놓여 출력 높이가 4다",
      "4절 · padding과 stride가 정하는 output 크기",
      [B("H=7 · P=1 · S=2"), N("p", "시작점", "0 · 2 · 4 · 6", "accent"), N("q", "출력 높이", "floor(6/2)+1 = 4", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**시작점**을 센 수가 **출력 높이** 4다",
      "이미지 격자의 한 축 7칸에 padding 1칸씩을 붙이면 9칸이고 K=3, D=1이면 한 번에 3칸을 덮는다. stride 2로 놓을 수 있는 시작점이 0, 2, 4, 6이라 출력 높이는 4이며, 이 출력 좌표를 다음 글들이 이어 쓴다.",
    ),
  ],
};
