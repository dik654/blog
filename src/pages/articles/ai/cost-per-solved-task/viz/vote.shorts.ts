import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: search(7절 여러 번 풀어 고르기). 시도가 서로 독립이고 오답이 한 곳으로 몰리지 않는다는 설명용 가정이다.
 *   5표 다수결(3표 이상이 정답): 한 번의 정답률 0.6 → 0.683, 0.4 → 0.317.
 *   값: 작은 모델 0.026달러 × 5 = 0.13달러 > 큰 모델 0.0475달러.
 */

export const COST_MAJORITY_VOTE_SHORT: ShortExplainerSpec = {
  id: "cost-majority-vote",
  tag: "과제당 비용 · 다수결",
  question: "작은 모델을 5번 돌려 다수결로 고르면 정확도와 값은 어떻게 될까?",
  scenes: [
    {
      label: "5표",
      title: "독립으로 5번 풀어 다수를 따릅니다",
      subtitle: "3표 이상이 정답이면 정답",
      diagram: {
        nodes: [
          { id: "try", label: "5번 호출", role: "시도는 서로 독립", x: C[0], y: R[0], tone: "store" },
          { id: "vote", label: "다수결", role: "3표 이상이면 정답", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "try", to: "vote" }],
        marks: [{ x: 144, y: R[1] + 24, text: "오답이 한 곳에 몰리지 않는다고 가정", tone: "warn", anchor: "middle" }],
        highlight: ["try", "vote"],
      },
      takeaway: "5번 풀어 **다수결**로 정답을 가립니다",
      narration: "풀 때마다 맞힐 확률이 같고 시도끼리 독립이라고 가정합니다. 5번 호출해서 3번 이상 맞힌 경우를 정답으로 칩니다.",
      mentions: ["5번 호출", "다수결"],
    },
    {
      label: "0.6",
      title: "한 번에 0.6이면 다수결이 올려 줍니다",
      subtitle: "절반을 넘는 문제",
      diagram: {
        nodes: [
          { id: "one", label: "한 번", role: "정답률 0.6", x: C[0], y: R[0], tone: "muted" },
          { id: "five", label: "5표 다수결", role: "정답률 0.683", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "one", to: "five" }],
        marks: [{ x: 144, y: R[1] + 24, text: "0.6 → 0.683", tone: "accent", anchor: "middle" }],
        highlight: ["five"],
      },
      takeaway: "절반을 넘으면 **0.683**으로 오릅니다",
      narration: "한 번의 정답률이 0.6이면 5표 다수결은 0.683까지 올라가서 호출을 늘린 보람이 있습니다.",
      mentions: ["5표 다수결", "0.683"],
    },
    {
      label: "0.4",
      title: "한 번에 0.4이면 오히려 내려갑니다",
      subtitle: "절반에 못 미치는 문제",
      diagram: {
        nodes: [
          { id: "one", label: "한 번", role: "정답률 0.4", x: C[0], y: R[0], tone: "muted" },
          { id: "five", label: "5표 다수결", role: "정답률 0.317", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "one", to: "five" }],
        marks: [{ x: 144, y: R[1] + 24, text: "0.4 → 0.317", tone: "warn", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "틀린 쪽이 다수가 되기 쉬움", tone: "muted", anchor: "middle" }],
        highlight: ["five"],
      },
      takeaway: "절반 아래면 **0.317**로 내려갑니다",
      narration: "한 번의 정답률이 0.4이면 틀린 답이 다수가 되기 쉬워서 5표 다수결은 0.317로 내려갑니다.",
      mentions: ["5표 다수결", "0.317"],
    },
    {
      label: "값",
      title: "호출 수만큼 값도 곱해집니다",
      subtitle: "작은 모델 5번 대 큰 모델 1번",
      diagram: {
        nodes: [
          { id: "small", label: "작은 모델", role: "5번 · 0.13달러", x: C[0], y: R[0], tone: "warn" },
          { id: "big", label: "큰 모델", role: "1번 · 0.0475달러", x: C[1], y: R[0], tone: "store" },
        ],
        marks: [{ x: 144, y: R[1] + 24, text: "검증기가 없다면", tone: "muted", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "값부터 의심", tone: "warn", anchor: "middle" }],
        highlight: ["small", "big"],
      },
      takeaway: "5번 돌린 작은 모델이 **큰 모델보다 비쌉니다**",
      narration: "작은 모델 한 건이 0.026달러이니 5번 돌리면 0.13달러로, 큰 모델 1번의 0.0475달러보다 비쌉니다.",
      mentions: ["작은 모델", "큰 모델"],
    },
  ],
};
