import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 1권 3부 ‘트랜스포머를 뜯어 본다’ 흐름. 권 층 3부 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로가 "1권 이론 › 트랜스포머"이다.
 * 본문 대응: 책 목차 원장 3부의 세 장(attention-transformer → block-parts → encoder-bert)과 장 요약. 10·11장은 장 요약만 근거로 짧게 쓴다.
 * 무대 틀: 주인공 ‘숫자 묶음’은 첫 칸(C0·R0)이고, 장 상자는 시계 방향 한 길(C1·R0, C1·R1, C0·R1)에 놓는다.
 * 9장 칸의 가운데는 (222, 25), 10장은 (222, 99), 11장은 (66, 99)이다. 장 그림의 zoom.origin이 이 좌표를 쓴다.
 */
const ZOOM = { path: ["1권 이론", "트랜스포머"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "bundle", label: "숫자 묶음", x: C[0], y: R[0] },
  { id: "attn", label: "어텐션", x: C[1], y: R[0] },
  { id: "parts", label: "블록의 부품", x: C[1], y: R[1] },
  { id: "enc", label: "인코더", x: C[0], y: R[1] },
] as const;
const ROLES = ["", "볼 위치를 고름", "위치·게이트·잔차", "양쪽을 다 봄"];

/** index번째 칸을 켠다(0이면 도입). 앞 칸은 흐리게 남고 이어진 선만 늘어난다. */
function focus(index: number, bundleRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: bundleRole, tone: index === 0 ? "accent" : "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i], tone: i === index ? "accent" : "muted" };
  });
  const edges = SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes, edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const THEORY_TRANSFORMER_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-theory-transformer",
  tag: "3부 구조",
  question: "숫자 묶음은 트랜스포머에서 어떻게 바뀔까?",
  scenes: [
    {
      label: "숫자 묶음",
      title: "토큰마다 가진 숫자 묶음에서 트랜스포머를 뜯어 보기 시작한다",
      subtitle: "부의 흐름: 어텐션, 블록의 부품, 인코더",
      diagram: focus(0, "토큰의 값"),
      takeaway: "**숫자 묶음**이 어텐션, 부품, 인코더를 차례로 지난다",
      narration: "3부는 2부에서 배운 계산 위에서 트랜스포머를 뜯어 본다. 토큰마다 가진 숫자 묶음에서 시작해 어텐션 한 층을 본 뒤, 블록을 이루는 부품을 하나씩 보고, 같은 블록을 문장 이해에 쓰는 인코더로 마친다.",
      mentions: ["숫자 묶음", "어텐션", "인코더"],
    },
    {
      label: "9장",
      title: "각 토큰이 다른 토큰을 얼마나 볼지 정하고 그 계산을 쌓는다",
      subtitle: "9장 · 어텐션 이론과 트랜스포머 구조",
      diagram: focus(1, "비중으로 섞기"),
      takeaway: "**어텐션**은 토큰 사이의 비중을 정해 숫자 묶음을 섞는다",
      narration: "9장은 어텐션 한 번에서 시작한다. 토큰마다 다른 토큰을 얼마나 볼지 비중을 정해 값을 섞고, 그 계산을 쌓은 트랜스포머 구조까지 이어 간다. 절은 어텐션 이론, 트랜스포머 구조 순서다.",
      mentions: ["어텐션", "숫자 묶음"],
    },
    {
      label: "10장",
      title: "순서를 알리는 위치 정보, 게이트 활성화, 층을 건너는 신호 길을 본다",
      subtitle: "10장 · 블록의 부품: 위치, 게이트, 잔차",
      diagram: focus(2, "위치·게이트·잔차"),
      takeaway: "**블록의 부품**은 위치 정보, 게이트 활성화, 잔차 길이다",
      narration: "10장은 블록 안의 부품을 하나씩 뜯는다. 토큰의 순서를 알리는 위치 정보, 게이트가 달린 활성화 함수, 층을 건너 신호를 옮기는 잔차 길을 차례로 본다.",
      mentions: ["잔차"],
    },
    {
      label: "11장",
      title: "같은 블록을 문장 이해에 쓰고 가려 놓고 맞히며 학습한다",
      subtitle: "11장 · 양쪽을 다 보는 인코더",
      diagram: focus(3, "양쪽을 봄"),
      takeaway: "**인코더**는 양쪽을 다 보고 가려진 토큰을 맞히며 배운다",
      narration: "11장은 앞의 블록을 문장 이해에 쓰는 BERT 인코더를 본다. 한 토큰이 앞뒤 양쪽을 다 볼 수 있고, 일부를 가려 놓고 맞히는 학습으로 문맥을 담은 값을 만든다.",
      mentions: ["인코더"],
    },
  ],
};
