import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #boundaries — 표현 가능성(확인함)과 최적화·일반화(확인 안 함)는 서로 다른 질문이다.
 */
export const DLO_BOUNDS_SHORT: ShortExplainerSpec = {
  id: "dlo-bounds",
  tag: "딥러닝 출발점 · 확인 범위",
  question: "네 입력을 맞혔다는 사실로 무엇까지 말할 수 있을까?",
  scenes: [
    {
      label: "표현 가능",
      title: "숫자를 직접 넣어 네 입력을 맞혔다",
      subtitle: "표현 가능성만 확인",
      diagram: {
        nodes: [
          box("four", "네 입력", "모두 사용", 0, 0, "muted"),
          box("able", "표현 가능", "숫자를 직접 넣음", 1, 1, "accent"),
        ],
        edges: [{ from: "four", to: "able" }],
        highlight: ["able"],
      },
      takeaway: "맞힌 것은 **표현 가능성**이다",
      narration: "맞히는 숫자를 직접 넣었으므로 네 입력으로는 표현 가능성만 확인했다.",
      mentions: ["표현 가능", "네 입력"],
    },
    {
      label: "찾기",
      title: "그 숫자를 찾을 수 있는지는 다른 질문이다",
      subtitle: "제한된 계산 시간 안에서",
      diagram: {
        nodes: [
          box("four", "네 입력", "모두 사용", 0, 0, "muted"),
          box("able", "표현 가능", "확인함", 1, 0, "muted"),
          box("opt", "최적화", "숫자를 찾는가", 0, 1, "warn"),
        ],
        edges: [{ from: "able", to: "opt", dashed: true }],
        highlight: ["opt"],
      },
      takeaway: "숫자를 **찾는 일**은 따로 확인해야 한다",
      narration: "표현 가능성을 확인했어도 제한된 계산 시간 안에 그 숫자를 찾을 수 있는지는 최적화의 질문이다.",
      mentions: ["최적화", "표현 가능"],
    },
    {
      label: "새 입력",
      title: "처음 보는 입력에 맞는지도 따로 확인한다",
      subtitle: "가능한 입력을 모두 썼으므로 측정 불가",
      diagram: {
        nodes: [
          box("four", "네 입력", "모두 사용", 0, 0, "muted"),
          box("able", "표현 가능", "확인함", 1, 0, "muted"),
          box("opt", "최적화", "확인 안 함", 0, 1, "muted"),
          box("gen", "일반화", "새 입력에 맞나", 1, 1, "warn"),
        ],
        edges: [{ from: "opt", to: "gen", dashed: true }],
        highlight: ["gen"],
      },
      takeaway: "네 입력은 전부 썼으니 **새 데이터 성능은 모른다**",
      narration: "가능한 네 입력을 모두 사용했으므로 처음 보는 입력에서 맞는지는 측정하지 않았다. 표현 가능성만 확인했고 최적화도 확인하지 않았으며, 새 입력은 일반화의 질문이다.",
      mentions: ["일반화", "표현 가능", "최적화"],
    },
  ],
};
