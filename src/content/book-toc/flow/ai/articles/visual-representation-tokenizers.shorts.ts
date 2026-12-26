// 장면 1 objective, 장면 2 reconstruction, 장면 3 semantic, 장면 4 world-state
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/visual-representation-tokenizers. 25장 흐름(flow-diffusion)의 "잠재공간 생성" 칸(C0·R1)에서 갈라진다.
 * 주인공은 1024×1024 image 한 장이다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "디퓨전", "잠재공간 생성"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vis-rep",
  tag: "25장 곁가지",
  question: "줄이면 무엇이 남나?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "잠재공간 생성 칸에서 갈라져 무엇이 남는지 묻는다",
        subtitle: "1절 · 25장의 곁가지",
        add: [
          ["latent", "잠재공간 생성", "25장의 칸", 0, 0, "muted"],
          ["img", "image 한 장", "1024×1024", 1, 0],
          ["loss", "학습 loss", "남길 것 결정", 1, 1],
        ],
        link: [["img", "loss"]],
        focus: ["loss"],
        takeaway: "**학습 loss**가 무엇이 남을지 정한다",
        narration: "25장의 잠재공간 생성 칸에서 갈라진 곁가지다. image 한 장을 작은 숫자 표현으로 바꿀 때, 무엇이 남는지는 architecture 이름보다 어떤 학습 loss로 압축했는지에 달려 있다.",
      },
      {
        label: "복원",
        title: "복원 latent는 1024 image를 128 격자로 줄인다",
        subtitle: "2절 · 복원 상한",
        add: [["z", "복원 latent", "128×128×16", 0, 1, "store"]],
        link: [["loss", "z"]],
        focus: ["z"],
        takeaway: "**복원 latent**에 없는 detail은 되살리지 못한다",
        narration: "공간축을 8배씩 압축하면 복원 latent는 128×128 격자에 channel 16개가 된다. scalar가 약 314만에서 약 26만으로 줄지만 decoder는 여기에 남지 않은 정보를 되살리지 못한다.",
      },
      {
        label: "의미",
        title: "semantic feature는 다른 view를 가까이 모은다",
        subtitle: "3절 · 불변성의 대가",
        add: [["sem", "의미 feature", "view를 모음", 1, 2]],
        link: [["loss", "sem"]],
        focus: ["sem"],
        takeaway: "**의미 feature**는 일부 차이를 일부러 지운다",
        narration: "crop하거나 조명을 바꾼 두 view를 의미 feature는 가까이 둔다. 알아보기에는 좋지만 원래 조명과 pixel phase를 되살릴 단서는 사라질 수 있다.",
      },
      {
        label: "상태",
        title: "월드모델의 state는 행동 결과를 내다봐야 한다",
        subtitle: "4절 · 추가 검증",
        add: [["state", "world state", "행동 뒤 예측", 0, 2, "warn"]],
        link: [["z", "state", "dashed"], ["sem", "state", "dashed"]],
        focus: ["state"],
        takeaway: "**world state**는 두 표현 모두 다시 검증한다",
        narration: "복원 latent와 의미 feature 어느 쪽도 world state로 저절로 합격하지 않는다. action을 바꾸면 예측이 달라지고 무관한 texture에는 흔들리지 않는지 따로 확인한다.",
      },
    ],
    ZOOM,
  ),
};
