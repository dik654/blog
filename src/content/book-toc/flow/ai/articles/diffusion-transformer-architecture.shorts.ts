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

/** 잡음 낀 그림(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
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
      [["64×64 격자", "잠재 격자 한 장", "muted"], ["2×2 patch", "한 변이 2칸"], ["token 1024개", "32×32"], ["4×4 patch", "token 256개"]],
      "**patch** 크기가 token 수와 attention 비용을 정한다",
      "64×64 latent를 2×2 patch로 자르면 32×32, 곧 1024개 token이 된다. 4×4 patch로 키우면 token은 256개로 줄지만 token 하나가 더 넓은 공간을 뭉친다. patch 한 변을 절반으로 줄이면 token은 4배, dense attention 쌍은 16배가 된다(dense global attention 가정).",
      ["64×64 격자", "2×2 patch", "token 1024개", "4×4 patch"],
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
    ),
    scene(
      "호출 비용",
      "블록 한 번이 빨라져도 여러 번 부르는 비용은 따로 남는다",
      "4절 · 한 번의 시간과 호출 횟수",
      "같은 모양의 예측",
      [["DiT 한 번", "forward 1회", "muted"], ["NFE", "호출 횟수"], ["한 번 빠르게", "kernel 최적화"], ["호출 줄이기", "solver·증류"]],
      "총 latency는 **한 번의 시간**과 **호출 횟수**의 곱이다",
      "복원기는 sampling step마다 잡음 낀 token 전체를 다시 읽으므로 LLM처럼 앞부분 K/V를 cache하는 구조가 기본이 아니다. FlashAttention·GQA·kernel fusion은 NFE 한 번의 시간을 줄이고, distillation과 solver 선택은 NFE 수를 줄인다. 두 축은 곱으로 만나지만 실패 원인이 달라 따로 기록한다.",
      ["DiT 한 번", "NFE", "한 번 빠르게", "호출 줄이기"],
    ),
  ],
};
