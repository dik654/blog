import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 1개: 2절 conditioned-block. 1절(latent-patches), 3절(multimodal-streams), 4절(runtime-boundary)은
 * h2 바로 아래에 이미 절 전체를 보이는 장면형 Viz가 있어 새로 만들지 않았다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 틀이고 장면은 3개다.
 * 본문 대응: #conditioned-block. 숫자는 쓰지 않는다. 시간 임베딩이 scale·shift와 residual 게이트를 조절하고,
 * AdaLN-Zero는 게이트를 0에 가깝게 초기화한다는 본문 내용만 옮겼다.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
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

export const CONDITIONED_BLOCK_HEAD_SHORT: ShortExplainerSpec = { id: "dit-head-cond", ...head("시간 조건", "같은 블록이 잡음 정도에 따라 다르게 계산하려면 무엇이 필요할까?", [
  ["시간 t", "잡음이 낀 정도"],
  ["시간 임베딩", "t를 벡터로"],
  ["크기·이동", "scale·shift"],
  ["게이트", "0 가깝게 시작"],
], [
  [3, "시간 입력", "같은 latent 무늬도 잡음 정도에 따라 필요한 갱신이 다르다", "2절 · 시간이 블록에 들어가는 길", "시간 t는 **시간 임베딩**을 거쳐 블록의 계산을 바꾼다", "잡음이 거의 없는 마지막 step과 순수한 잡음에 가까운 첫 step에서는 같은 latent 무늬라도 필요한 갱신이 다르다. 그래서 시간 t를 시간 임베딩 벡터로 바꾸고, 이 벡터가 블록 안 normalization의 크기·이동(scale·shift)을 만든다."],
  [4, "게이트", "AdaLN-Zero는 게이트를 0에 가깝게 초기화한다", "2절 · 학습 초기의 안정", "**게이트**가 0 가까이에서 시작해 갑작스러운 변화를 막는다", "residual 게이트는 branch가 더하는 크기를 정한다. AdaLN-Zero는 이 게이트를 0에 가깝게 초기화해 학습 초기에 branch가 갑자기 큰 변화를 만들지 않게 한다. 학습 뒤에도 게이트가 0이라는 뜻은 아니다."],
  [4, "글 조건", "긴 prompt의 token별 의미는 이 방식만으로 읽히지 않는다", "2절 · 시간 조절의 한계", "시간 조절은 token을 늘리지 않으므로 **게이트**와 크기·이동만으로 글 정렬은 풀리지 않는다", "시간 임베딩은 token을 새로 추가하지 않고 블록 전체의 처리 방식을 바꾼다. 하지만 긴 prompt의 token마다 다른 의미를 읽으려면 cross-attention이나 글·그림 token이 만나는 joint stream이 따로 필요하다. 시간 조절과 글-그림 상호작용은 같은 메커니즘이 아니다."],
]) };
