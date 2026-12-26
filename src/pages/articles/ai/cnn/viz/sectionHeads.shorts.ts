import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 1개: 본문 절 4개 가운데 3절 shared-kernel(같은 kernel 재사용)만 h2 바로 아래에 절 전체를 보이는 그림이 없어 새로 만들었다.
 * 1절(CnnOperatorViz)·2절(LocalProductViz)·4절(OutputGeometryViz)은 h2 바로 아래에 이미 절 전체를 보이는 장면형 Viz가 있어 그대로 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더하는 틀이고, 장면은 3개다.
 * 값은 모두 본문에 있는 것이다: 3×3 kernel, 입력 channel 3, 출력 channel 32, weight 864개, 32×32와 224×224.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const SHARED_KERNEL_HEAD_SHORT: ShortExplainerSpec = { id: "cnn-head-shared", ...head("kernel 공유", "위치가 늘어도 weight는 왜 늘지 않을까?", [
  ["kernel 하나", "3×3 · 3 → 32"],
  ["같은 kernel", "위치마다 재사용"],
  ["시작 위치", "오른쪽·아래로 이동"],
  ["weight 864", "3×3×3×32"],
  ["큰 이미지", "224×224도 864"],
], [
  [3, "재사용", "kernel 하나를 모든 시작 위치에 그대로 쓴다", "3절 · 위치별 weight 없음", "**kernel 하나**를 모든 **시작 위치**에 **같은 kernel**로 재사용한다", "입력 channel 3개에서 출력 channel 32개를 만드는 3×3 kernel 하나를 만든다. 시작 위치마다 새 weight를 두지 않고 같은 kernel을 오른쪽과 아래로 옮겨 쓴다."],
  [4, "개수", "weight는 3×3×3×32 = 864개다", "3절 · bias를 뺀 weight 수", "**weight 864**는 세로 3·가로 3·입력 channel 3·출력 channel 32의 곱이다", "bias를 뺀 weight 수는 3×3×3×32 = 864개다. 같은 kernel을 재사용하므로 이 수는 시작 위치가 몇 개인지와 상관이 없다."],
  [5, "해상도", "32×32와 224×224는 같은 864개를 쓴다", "3절 · 늘어나는 것은 계산량", "**큰 이미지**도 weight는 864개이고 activation과 FLOPs만 커진다", "32×32와 224×224 이미지는 같은 864개의 weight를 쓴다. 큰 이미지는 처리할 window가 더 많아 activation과 FLOPs가 커진다."],
]) };
