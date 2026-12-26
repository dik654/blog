// 장면 1 overview, 장면 2 skip-connection, 장면 3 architecture, 장면 4 impact
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/resnet(1권 6부 27장 27.3절). 장 층(chapter:vision)의 "잔차 연결" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "이미지 격자"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 block 입력 x=5다.
 * 시계 방향으로 굽는 같은 길(C1·R0, C1·R1)에 절마다 그 절의 상자가 놓인다.
 * 숫자는 모두 글에 있는 값이다: x=5, residual F(x)=−1, y=4, upstream gradient 2와 J_F=0.25에서 2×(1+0.25)=2.5(DegradationViz 장면 2·3),
 * BasicBlock(ResNet-18·34)의 18C²와 Bottleneck(ResNet-50·101·152)의 2CB+9B².
 * 질문은 장 계약의 "깊은 CNN이 얕은 CNN보다 학습 오차까지 나빠질 때 입력을 보존하는 길은 무엇을 바꾸나?"이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 222, y: 173 } } as const;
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
  id: "art-resnet",
  tag: "잔차 연결",
  question: "깊어져 나빠지면 무엇을 바꿀까?",
  scenes: [
    scene(
      "잔차",
      "전체 H(x) 대신 입력에 더할 변화 F(x)만 배운다",
      "1절 · 깊어졌는데 학습 오차도 나빠진 뒤",
      [B("block 입력 x=5", "accent"), N("p", "잔차 F", "F(x)=−1", "accent"), N("q", "출력 y", "5−1=4", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**잔차 F**를 입력에 더한 **출력 y**가 4다",
      "원 ResNet 논문은 깊게 쌓은 plain CNN에서 test error뿐 아니라 training error까지 나빠지는 것을 관찰했다. 이미지 격자의 block 입력 x=5에서 목표 H(x)=4를 통째로 배우는 대신 F(x)=H(x)−x=−1만 배우면 y=5−1=4이고, F가 0이면 입력이 그대로 나간다.",
    ),
    scene(
      "두 경로",
      "입력 gradient는 shortcut 항과 residual 항의 합을 지난다",
      "2절 · 순전파와 역전파에 생기는 길",
      [B("upstream 2", "accent"), N("p", "두 경로", "I + J_F", "accent"), N("q", "입력 기울기", "2×1.25=2.5", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**두 경로**의 합 1+0.25를 지나면 **입력 기울기**가 2.5다",
      "block 출력에 도착한 upstream gradient 2는 shortcut의 I=1과 residual Jacobian J_F=0.25의 합 1.25를 지나 2.5가 된다. J_F가 작아도 I 항은 남지만 두 항이 상쇄될 수 있으므로 gradient가 절대 사라지지 않는다는 보장은 아니다.",
    ),
    scene(
      "block",
      "같은 x+F(x)를 3×3 두 개로, 또는 1×1·3×3·1×1로 구현한다",
      "3절 · ResNet-18·34와 ResNet-50·101·152",
      [B("block 입력", "accent"), N("p", "BasicBlock", "3×3 두 개", "accent"), N("q", "Bottleneck", "1×1·3×3·1×1", "accent")],
      ["bundle>p", "p>q~"],
      ["p", "q"],
      "**BasicBlock**은 18C², **Bottleneck**은 2CB+9B²를 쓴다",
      "이미지 격자가 stage를 지날 때 ResNet-18·34의 BasicBlock은 같은 width의 3×3 두 개로 18C²를, ResNet-50·101·152의 Bottleneck은 내부 width B에서 3×3을 하며 2CB+9B²를 쓴다. B가 C보다 충분히 작을 때만 싸므로 실제 shape로 계산한다.",
    ),
    scene(
      "쓰임",
      "잔차 연결은 널리 쓰이지만 그 이유는 하나가 아니다",
      "4절 · backbone으로 쓰고 평가하기",
      [B("backbone feature", "accent"), N("p", "여러 이유", "최적화·경로·지형", "accent"), N("q", "같은 예산", "baseline 비교", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**여러 이유**를 하나로 합치지 않고 **같은 예산** baseline과 비교한다",
      "이미지 격자는 detection·segmentation backbone feature로 이어진다. 최적화·path 전개·loss landscape는 증거 수준이 달라 어느 하나를 유일한 원리로 단정하지 않고, 새 block은 parameter·FLOPs와 training budget을 맞춘 baseline과 비교한다.",
    ),
  ],
};
