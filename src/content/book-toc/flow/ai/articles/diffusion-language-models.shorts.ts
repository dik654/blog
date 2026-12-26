// 장면 1 ar-vs-diffusion, 장면 2 forward-objective, 장면 3 reverse-sampling, 장면 4 runtime-blocks, 장면 5 world-model-boundary
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/diffusion-language-models. 25장 흐름(flow-diffusion)의 "손상과 복원" 칸(C1·R0)에서 갈라진다.
 * 주인공은 응답 문장 하나다. 숫자는 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "디퓨전", "손상과 복원"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-diff-lm",
  tag: "25장 곁가지",
  question: "문장도 지워서 만들까?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "손상과 복원 칸에서 갈라져 문장을 다룬다",
        subtitle: "1절 · 25장의 곁가지",
        add: [
          ["base", "손상과 복원", "25장의 칸", 0, 0, "muted"],
          ["sent", "응답 문장", "빈칸에서 시작", 1, 1],
        ],
        link: [["base", "sent"]],
        focus: ["sent"],
        takeaway: "**응답 문장** 전체의 빈칸을 되풀이해 채운다",
        narration: "25장의 손상과 복원 칸에서 갈라진 곁가지다. 다음 token 하나를 내는 AR과 달리, 여기서는 응답 문장 전체를 가려 두고 여러 step에 걸쳐 채운다.",
      },
      {
        label: "가리기",
        title: "forward process는 token을 MASK로 바꾼다",
        subtitle: "2절 · 확률 t로 가린다",
        add: [["mask", "MASK 손상", "확률 t", 1, 0]],
        link: [["sent", "mask"]],
        focus: ["mask"],
        takeaway: "**MASK 손상**을 입힌 위치만 loss를 낸다",
        narration: "noise time t를 뽑고 각 위치를 확률 t로 가리는 MASK 손상을 입힌다. network는 가려진 위치의 원 token만 cross-entropy로 맞힌다.",
      },
      {
        label: "되돌리기",
        title: "채우고 다시 가리며 확정을 늘린다",
        subtitle: "3절 · reverse sampler",
        add: [["rev", "재마스킹", "못 믿을 곳", 0, 1]],
        link: [["mask", "rev"]],
        focus: ["rev"],
        takeaway: "**재마스킹**은 신뢰도 낮은 위치를 다시 연다",
        narration: "가려진 위치를 한 번에 예측한 뒤, 신뢰도가 낮은 곳은 재마스킹해 다음 step에서 문맥 전체를 보고 다시 고른다.",
      },
      {
        label: "비용",
        title: "토큰을 병렬로 내지만 문맥을 다시 읽는다",
        subtitle: "4절 · cache의 경계",
        add: [["cost", "cache 경계", "전체 재계산", 0, 2, "warn"]],
        link: [["rev", "cost"]],
        focus: ["cost"],
        takeaway: "**cache 경계**를 block으로 나눠 비용을 줄이기도 한다",
        narration: "상태가 여러 곳에서 바뀌니 ordinary KV cache를 그대로 쓰기 어렵다. block diffusion은 끝난 block을 고정해 cache 경계를 만든다.",
      },
      {
        label: "경계",
        title: "문장을 고치는 힘과 세계 예측은 다르다",
        subtitle: "5절 · world model이 아니다",
        add: [["world", "세계 예측", "따로 검증", 1, 2, "warn"]],
        link: [["cost", "world", "dashed"]],
        focus: ["world"],
        takeaway: "**세계 예측**은 state와 action 평가가 따로 필요하다",
        narration: "빈칸을 복원하는 능력이 세계 예측은 아니다. 그러려면 visual state와 time, action을 표현하고 closed-loop로 평가해야 한다.",
      },
    ],
    ZOOM,
  ),
};
