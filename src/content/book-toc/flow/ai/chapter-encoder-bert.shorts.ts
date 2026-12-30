import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 3부 11장 ‘양쪽을 다 보는 인코더’ 흐름. 3부 그림의 이 장 칸은 C0·R1이고, zoom.origin이 그 상자 가운데(66, 99)이며 경로는 "1권 이론 › 트랜스포머 › 인코더와 BERT"이다.
 * 장면 i ↔ 본문 절: 11.1 bert, 11.2 bert-input-packing, 11.3 bert-mlm-corruption (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 11.1은 길이 5 문장에서 위치 2가 0…4를 보고 PAD가 둘이면 0…2만 남는 것, 11.2는 같은 길이의 네 tensor,
 * 11.3은 선택 가능한 token 10,000개에서 15%인 1,500개와 MASK 1,200·random 150·unchanged 150.
 * 주인공 ‘토큰 줄’은 앞 장에서 이어받은 분홍 원 점이고, 인코더에 넣을 문장을 나타낸다.
 * 무대 틀: 상자 4개를 시계 방향 한 길로 모두 처음부터 놓는다(토큰 줄 C0·R0 → BERT C1·R0 → 입력 포장 C1·R1 → MLM C0·R1).
 * 장면은 도입 1 + 글 3 = 4개로 장 그림 한도 9 안이고, 장면마다 켜지는 칸은 하나라 이전 칸은 흐리게 남고 이어진 선만 늘어난다.
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 66, y: 99 } } as const;

const SLOTS = [
  { id: "bundle", label: "토큰 줄", x: C[0], y: R[0] },
  { id: "bert", label: "BERT", x: C[1], y: R[0] },
  { id: "packing", label: "입력 포장", x: C[1], y: R[1] },
  { id: "mlm", label: "MLM", x: C[0], y: R[1] },
] as const;

const ROLES = ["양쪽 읽기", "네 줄 맞춤", "가려 맞히기"];

/** index번째 칸을 켠다(0이면 도입). */
function scene(index: number, bundleRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: bundleRole, tone: "base" };
    if (index === 3 && slot.id === "packing") return { ...slot, role: "네 줄 정렬", tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = index === 3
    ? [{ from: "bundle", to: "packing" }, { from: "packing", to: "mlm" }]
    : index ? [{ from: "bundle", to: SLOTS[index].id }] : [];
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const ENCODER_BERT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-encoder",
  tag: "11장 인코더",
  question: "베끼지 않고 양쪽을 읽게 하려면?",
  scenes: [
    {
      label: "토큰 줄",
      title: "토큰 줄이 인코더에서 양쪽 문맥이 반영된 상태로 바뀐다",
      subtitle: "장의 흐름: 양방향 읽기에서 가려 맞히기까지",
      diagram: scene(0, "문장 전체"),
      takeaway: "인코더는 **토큰 줄**의 양쪽 문맥을 읽고 가려진 토큰을 맞힌다",
      narration: "앞 장에서 만든 트랜스포머 블록을 이번에는 문장 이해에 쓴다. BERT는 이미 주어진 입력의 모든 위치를 양쪽 문맥으로 다시 표현하고, 입력 포장이 그 입력을 같은 길이의 네 줄로 맞추며, MLM이 일부를 가려 놓고 맞히게 한다.",
      mentions: ["BERT", "MLM"],
    },
    {
      label: "BERT",
      title: "길이 5에서 위치 2는 0~4를 읽고, PAD 둘이면 0~2만 읽는다",
      subtitle: "11.1절 · 실제 토큰은 양쪽 모두 열고 PAD만 닫기",
      diagram: scene(1, "문장 5토큰", "위치 2는 0…4"),
      takeaway: "**BERT**의 양방향은 입력이 모두 주어진 인코더의 볼 수 있는 범위다",
      narration: "‘은행에서 대출을 받았다’에서 ‘대출’ 위치는 왼쪽 ‘은행’과 오른쪽 ‘받았다’를 모두 읽는다. 길이 5인 문장에서 위치 2는 0…4가 열려 있고, 마지막 두 칸이 PAD이면 0부터 2까지만 남는다. 양방향은 두 방향으로 문장을 생성한다는 뜻이 아니라, 이미 주어진 입력의 실제 위치를 모두 읽는다는 뜻이다.",
      mentions: ["BERT", "0…4"],
    },
    {
      label: "입력 포장",
      title: "[CLS] A [SEP] B [SEP] [PAD] 한 줄에 네 tensor를 같은 길이로 맞춘다",
      subtitle: "11.2절 · 같은 칸을 네 가지 뜻으로 설명하기",
      diagram: scene(2, "여섯 칸", "네 줄·네 tensor"),
      takeaway: "**입력 포장**은 토큰 줄 하나를 같은 길이의 네 줄로 늘린다",
      narration: "문장 쌍은 [CLS] A [SEP] B [SEP]로 이어 붙이고 길이를 맞추는 빈 칸으로 [PAD]를 채운다. 칸마다 네 tensor가 붙는다. 토큰 번호, 위치 번호, 어느 문장 소속인지, 실제 내용인지 PAD인지를 한 줄씩 나타낸다. 세 줄은 벡터로 바꿔 더하고, 마지막 줄은 PAD 칸을 attention에서 지우는 데 쓴다.",
      mentions: ["입력 포장", "네 tensor"],
    },
    {
      label: "MLM",
      title: "10,000개 중 1,500개를 골라 MASK 1,200·무작위 150·유지 150",
      subtitle: "11.3절 · 정답은 보존하고 모델이 보는 입력만 오염시키기",
      diagram: scene(3, "토큰 10,000개", "1,500개 선택"),
      takeaway: "**MLM**은 선택한 위치의 원래 토큰을 오염된 전체 문맥에서 복원한다",
      narration: "양쪽을 볼 수 있는 인코더가 정답 토큰을 그대로 보면 베끼기만 하면 된다. 그래서 선택 가능한 토큰 10,000개에서 15%인 1,500개를 먼저 고르고, 그 안에서 MASK 1,200개, 무작위 토큰 150개, 그대로 150개로 입력만 바꾼다. 손실은 선택한 위치에서만 원래 토큰의 확률로 계산한다.",
      mentions: ["MLM", "1,500"],
    },
  ].map(withBranches("encoder-bert")),
};
