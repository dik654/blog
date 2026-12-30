// 장면 1 latent-patches, 장면 2 conditioned-block, 장면 3 multimodal-streams, 장면 4 runtime-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/diffusion-transformer-architecture(1권 6부 25장 25.4절). 장 층(chapter:diffusion)의 "복원기 구조" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. 25.3 latent-diffusion-guidance가 넘긴 줄인 격자와 조건을 이어받는다.
 * 무대 틀: 주인공 "잡음 낀 그림"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 절마다 그 절의 상자가 같은 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓인다.
 * 첫 장면은 장 층의 해당 장면 상태("복원기 구조" 칸이 켜지고 "2×2 patch")와 같은 구체물에서 시작한다.
 * 숫자는 모두 글에 있는 값이다: 64×64 latent를 2×2 patch로 자르면 32×32=1024 token, 4×4면 256 token,
 * patch 한 변을 절반으로 줄이면 token 4배·dense attention 쌍 16배, 어텐션 비용 ∝ N²d, AdaLN-Zero는 게이트를 0 가깝게 초기화.
 * 질문 하나: 격자를 Transformer가 읽으려면 무엇을 token으로 삼고 시간·조건은 어디에 넣나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "디퓨전과 이미지 생성 모델"], origin: { x: 222, y: 247 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 두 패치 크기와 세 결합 방식은 각각 대안이다. 호출당 시간과 호출 수는 따로 계산한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "patches" | "time" | "streams" | "runtime" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges: { from: string; to: string }[] = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  let last: string = SLOTS[steps.length - 1].id;
  if (layout === "patches" || layout === "runtime") {
    edges = [
      { from: "req", to: "s1" }, { from: "s1", to: "s2" },
      { from: "req", to: "s3" }, { from: "s3", to: "s4" },
    ];
    if (layout === "runtime") {
      nodes.push({ id: "total", label: "DiT 시간", role: "0.6 × 4 = 2.4", x: C[1], y: R[2], tone: "accent" });
      edges.push({ from: "s2", to: "total" }, { from: "s4", to: "total" });
      last = "total";
    }
  } else if (layout === "time") {
    edges = [
      { from: "req", to: "s1" }, { from: "s1", to: "s3" },
      { from: "s2", to: "s3" }, { from: "s2", to: "s4" },
    ];
  } else if (layout === "streams") {
    nodes[3].y = R[2];
    nodes[4].x = C[1];
    nodes.push({ id: "join", label: "결합 방식", role: "세 가지 예", x: C[0], y: R[1] });
    edges = [
      { from: "req", to: "join" }, { from: "s1", to: "join" },
      { from: "join", to: "s2" }, { from: "join", to: "s3" }, { from: "join", to: "s4" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ from, to }) => to === last || (layout === "patches" && to === "s2") || (layout === "streams" && from === "join")).map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: layout === "patches" ? ["s2", "s4"] : layout === "streams" ? ["s2", "s3", "s4"] : [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dit-arch",
  tag: "복원기 구조",
  question: "격자를 어떤 token으로 읽을까?",
  scenes: [
    scene(
      "격자 자르기",
      "64×64 격자를 patch로 잘라 token 열로 읽는다",
      "1절 · patch가 token 수를 정한다",
      "작은 격자",
      [["2×2 patch", "한 변이 2칸"], ["token 1024개", "32×32", "accent"], ["4×4 patch", "한 변이 4칸"], ["token 256개", "16×16"]],
      "**patch** 크기가 token 수와 attention 비용을 정한다",
      "64×64 latent를 2×2 patch로 자르면 32×32, 곧 1024개 token이 된다. 4×4 patch로 키우면 token은 256개로 줄지만 token 하나가 더 넓은 공간을 뭉친다. patch 한 변을 절반으로 줄이면 token은 4배, dense attention 쌍은 16배가 된다(dense global attention 가정).",
      ["2×2 patch", "token 1024개", "4×4 patch", "token 256개"],
      "patches",
    ),
    scene(
      "시간 조건",
      "시간 임베딩이 블록의 크기·이동과 게이트를 바꾼다",
      "2절 · 블록 계산을 조절한다",
      "token 1024개",
      [["token 열", "블록 입력", "muted"], ["시간 임베딩", "잡음 시각 t"], ["크기·이동", "scale·shift"], ["게이트", "0 가깝게 시작"]],
      "**시간 임베딩**은 token을 늘리지 않고 블록의 계산을 바꾼다",
      "같은 latent 무늬라도 잡음이 거의 없는 마지막 step과 순수한 잡음에 가까운 첫 step에서는 필요한 갱신이 다르다. 시간 임베딩이 블록마다 scale·shift와 residual 게이트를 조절하고, AdaLN-Zero는 게이트를 0에 가깝게 초기화해 학습 초기의 급한 변화를 막는다. 긴 prompt의 token별 의미는 이 식 하나로 풀리지 않는다.",
      ["시간 임베딩", "크기·이동", "게이트"],
      "time",
    ),
    scene(
      "글과 그림",
      "글 token과 그림 token이 만나는 자리를 구조마다 다르게 잡는다",
      "3절 · stream 설계",
      "token 1024개",
      [["글 token", "prompt", "muted"], ["교차 어텐션", "글→그림 한 방향"], ["이중 stream", "weight 따로"], ["단일 stream", "공통 블록"]],
      "**stream** 설계는 weight 공유와 정보 교환을 따로 고른다",
      "긴 prompt의 token별 의미를 읽으려면 cross-attention이나 글·그림 token이 만나는 joint stream이 필요하다. 이중 stream은 modality별 weight로 먼저 처리한 뒤 attention에서 정보를 주고받고, 단일 stream은 한 열과 공통 블록으로 구현을 단순하게 만든다. Krea 2의 단일 stream 선택은 다른 데이터·규모의 결과라 MMDiT의 상위호환이라는 근거가 되지 않는다.",
      ["글 token", "교차 어텐션", "이중 stream", "단일 stream"],
      "streams",
    ),
    scene(
      "호출 비용",
      "블록 한 번이 빨라져도 여러 번 부르는 비용은 따로 남는다",
      "4절 · 한 번의 시간과 호출 횟수",
      "같은 모양의 예측",
      [["한 번 빠르게", "커널 최적화"], ["DiT 한 번", "1 → 0.6단위"], ["호출 줄이기", "풀이기·증류"], ["NFE", "8 → 4회", "base"]],
      "**DiT 시간**은 한 번의 시간에 호출 횟수를 곱해 구한다",
      "복원기는 매번 잡음 낀 토큰 전체를 읽어 이전 접두사의 K/V를 그대로 쓰기 어렵다. FlashAttention·GQA·커널 결합으로 DiT 한 번을 빠르게 하고, 증류와 풀이기 선택으로 NFE를 줄일 수 있다. 예시에서 두 개선을 합친 DiT 시간은 0.6 × 4 = 2.4단위다. 전체 지연은 따로 잰다.",
      ["DiT 한 번", "NFE", "한 번 빠르게", "호출 줄이기", "DiT 시간"],
      "runtime",
    ),
  ],
};
