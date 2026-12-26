// 장면 1 overview, 장면 2 mask-shape, 장면 3 removal-unit, 장면 4 handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/pruning(4권 7부 28장). 장 그림의 "가지치기" 칸(C1·R2)을 확대한 그림이다.
 * 주인공 "가중치"는 weight 10개이며 4개를 남기는 설명용 가정 값이다. 어느 자리를 남길지 고르는 방법은 글 범위 밖이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "가지치기"], origin: { x: 222, y: 173 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]];
const BOXES: readonly Box[] = [
  ["제거 대상", "0을 써도 계산", C[0], R[1]],
  ["0/1 mask", "density 0.4", C[0], R[2]],
  ["제거 단위", "개별·2:4·channel", C[0], R[3]],
  ["다음 소비자", "형식·kernel", C[1], R[3], "store"],
];

/** 가중치 상자(C0·R0)에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number, role: string) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role, x: C[0], y: R[0], tone: "accent" }];
  BOXES.slice(0, count).forEach(([label, sub, x, y, tone], i) => nodes.push({ id: `s${i + 1}`, label, role: sub, x, y, tone: tone ?? (i === count - 1 ? "accent" : "base") }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [count ? `s${count}` : "w"] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pruning",
  tag: "가지치기",
  question: "어떤 연결을 지우나?",
  scenes: [
    {
      label: "개요",
      title: "0을 쓰는 것과 계산을 없애는 것은 다르다",
      subtitle: "1절 · 제거 대상 확정",
      diagram: scene(1, "weight 10개"),
      takeaway: "**제거 대상**을 정해도 dense kernel은 그 자리를 계산할 수 있다",
      narration: "가중치 10개 가운데 지울 곳을 정하는 것이 제거 대상이다. 그 자리에 0을 써 두기만 하면 dense kernel은 그대로 계산할 수 있다.",
      mentions: ["제거 대상"],
    },
    {
      label: "mask",
      title: "0/1 표를 곱해 남는 연결을 정한다",
      subtitle: "2절 · 10개 중 4개",
      diagram: scene(2, "4개 남김"),
      takeaway: "**0/1 mask**의 density는 0.4, sparsity는 0.6이다",
      narration: "가중치와 모양이 같은 0/1 mask를 자리끼리 곱한다. 10개 중 4개를 남기면 density 0.4, sparsity 0.6이다.",
      mentions: ["가중치", "0/1 mask"],
    },
    {
      label: "단위",
      title: "무엇을 한 덩어리로 지울지 고른다",
      subtitle: "3절 · 낱개·2:4·channel",
      diagram: scene(3, "지울 단위"),
      takeaway: "**제거 단위**가 남는 모양을 정한다",
      narration: "제거 단위는 낱개, 네 자리마다 두 자리를 남기는 2:4, channel 전체 가운데 하나다. channel을 지우면 다음 층의 입력 폭도 함께 줄어든다.",
      mentions: ["제거 단위", "channel"],
    },
    {
      label: "넘기기",
      title: "받아 쓸 형식과 kernel까지 적는다",
      subtitle: "4절 · receipt",
      diagram: scene(4, "기록과 함께"),
      takeaway: "**다음 소비자**가 정해져야 sparsity에 뜻이 생긴다",
      narration: "mask와 분모, 저장 형식과 다음 소비자를 함께 적는다. 이 기록이 없으면 sparsity 비율은 저장에도 실행에도 뜻 없는 숫자가 될 수 있다.",
      mentions: ["mask", "다음 소비자"],
    },
  ],
};
