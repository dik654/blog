// 장면 1 overview, 장면 2 theoretical, 장면 3 effective, 장면 4 dilation
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/cnn-receptive-fields(1권 6부 27장 27.2절). 장 층(chapter:vision)의 "수용 영역" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "이미지 격자"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 층마다 쌓인 feature다.
 * 시계 방향으로 굽는 같은 길(C1·R0, C1·R1)에 절마다 그 절의 상자가 놓인다.
 * 숫자는 모두 글에 있는 값이다: stride 1인 3×3 층 세 개의 한 축 범위 3→5→7, k=3·dilation=2의 span 5·tap 3개·읽는 좌표 0·2·4·건너뛰는 1·3.
 * 질문은 장 계약의 "위쪽 feature 한 칸은 원본의 몇 칸을 읽나?"이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 222, y: 99 } } as const;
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
  id: "art-cnn-rf",
  tag: "수용 영역",
  question: "한 칸은 원본을 얼마나 읽을까?",
  scenes: [
    scene(
      "연결",
      "연결 범위와 실제 영향은 따로 잰다",
      "1절 · 두 범위를 한 이름으로 부르지 않기",
      [B("쌓인 feature", "accent"), N("p", "계산선", "위에서 아래로", "accent"), N("q", "연결 범위", "원본 주소", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**계산선**을 거꾸로 따라 닿은 곳이 **연결 범위**다",
      "이미지 격자의 위쪽 feature 한 칸에서 계산선을 아래로 따라가면 원본 입력의 연결 범위가 나온다. 이 범위는 실제로 어디가 output을 크게 바꾸는지와 다르므로 둘을 따로 재야 한다.",
    ),
    scene(
      "누적",
      "stride 1인 3×3 층 세 개는 3→5→7칸을 읽는다",
      "2절 · 층마다 (k−1)×j = 2칸 추가",
      [B("층 1 · 2 · 3", "accent"), N("p", "점화식", "j와 r을 갱신", "accent"), N("q", "한 축 범위", "3 → 5 → 7", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**점화식**을 층마다 적용하면 **한 축 범위**가 3→5→7이다",
      "이미지 격자에 3×3 층을 하나 더 쌓을 때마다 jump j와 이전 범위 r을 점화식으로 갱신한다. stride 1이면 j가 1로 남아 한 축 범위가 층마다 2칸씩 늘어 3, 5, 7이 된다.",
    ),
    scene(
      "영향",
      "연결된 칸 전부가 같은 세기로 쓰이지는 않는다",
      "3절 · gradient와 perturbation으로 측정",
      [B("고정 checkpoint", "accent"), N("p", "gradient", "|∂y/∂x|", "accent"), N("q", "영향 분포", "여러 image로 보고", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**gradient**로 잰 **영향 분포**는 sample마다 다르다",
      "고정한 checkpoint에서 output scalar y를 고르고 pixel마다 |∂y/∂x|나 perturbation을 잰다. 실제 영향은 sample·output class·nonlinearity에 따라 달라지므로 여러 image와 위치에서 영향 분포로 보고한다.",
    ),
    scene(
      "간격",
      "dilation 2는 span 5를 만들지만 1·3은 건너뛴다",
      "4절 · 범위만 넓히는 tap 간격",
      [B("k=3 · d=2", "accent"), N("p", "읽는 좌표", "0 · 2 · 4", "accent"), N("q", "건너뜀", "1 · 3", "warn")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**읽는 좌표**는 0·2·4이고 **건너뜀**은 1·3이다",
      "이미지 격자에서 tap이 세 개인 k=3 kernel의 간격을 d=2로 벌리면 span이 2×(3−1)+1 = 5칸이 된다. 학습하는 tap은 그대로 세 개라 0·2·4만 읽고 1·3은 이 층에서 건너뛰므로 연속 다섯 좌표를 읽는 dense kernel은 아니다.",
    ),
  ],
};
