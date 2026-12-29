// 장면 1 overview, 장면 2 risk-model-input, 장면 3 proportional-controls, 장면 4 rba-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawHanulPriority = recordPath([
  ["비교 기준", "담당자", "두 상황"],
  ["위험 추정", "관찰 기록", "처음 값"],
  ["대책 효과", "처음 값", "남은 값"],
  ["우선순위", "남은 값", "점검 순서"],
], {
  path: ["2권 거래 검토", "6장 위험 평가", "위험 평가"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hanul-priority", tag: "위험 평가", question: "처음 위험이 같았다면 어느 쪽부터 다시 살펴볼까?",
  scenes: [
    {
      label: "비교 기준", title: "담당자에게 두 가지 상황이 올라왔다",
      subtitle: "한울무역의 고객 정보와 거래 경로를 비교한다",
      diagram: drawHanulPriority(1, ["점검 대상", "첫째", "소유 관계", "둘째", "거래 경로"]),
      takeaway: "**거래 경로**가 달라진 곳과 회사의 소유 관계를 확인한다.",
      narration: "담당자는 회사를 실제로 지배하는 사람이 누구인지, 새로 쓰는 거래 경로에 어떤 정보가 남는지 확인하려 한다. 먼저 두 상황을 같은 기간에 놓고 비교한다.",
      mentions: ["거래 경로"],
    },
    {
      label: "위험 추정", title: "두 상황 모두 처음 값이 10이다",
      subtitle: "발생 가능성과 영향을 같은 기준으로 놓는다",
      diagram: drawHanulPriority(2, ["처음 추정한 값", "첫째", "10", "둘째", "10"]),
      takeaway: "두 상황의 **처음 값**은 같아도 추정한 확률과 영향은 다르다.",
      narration: "예시로 첫째 상황의 발생 가능성을 십 퍼센트, 영향을 백으로 놓는다. 둘째는 오 퍼센트와 이백이다. 각각 곱하면 두 값이 모두 십이다.",
      mentions: ["처음 값"],
    },
    {
      label: "대책 효과", title: "첫째에서는 4, 둘째에서는 7.5가 남았다",
      subtitle: "대책의 효과를 뺀 뒤 다시 비교한다",
      diagram: drawHanulPriority(3, ["줄어든 비율", "첫째", "60퍼센트", "둘째", "25퍼센트"]),
      takeaway: "같은 처음 값에서 **둘째**가 덜 줄었다.",
      narration: "첫째는 십에서 여섯을 줄여 사가 남았다. 둘째는 십에서 이 점 오를 줄여 칠 점 오가 남았다. 두 경우에 현행 대책의 효과가 달랐다.",
      mentions: ["둘째"],
    },
    {
      label: "우선순위", title: "먼저 살펴볼 곳을 정한다",
      subtitle: "추정의 근거와 필요한 인력을 함께 검토한다",
      diagram: drawHanulPriority(4, ["후속 검토", "첫째", "4", "둘째", "7.5"]),
      takeaway: "**점검 순서**를 정할 때 추정이 얼마나 믿을 만한지도 본다.",
      narration: "둘째 상황에서 위험이 더 남았다. 어떤 자료로 효과를 추정했는지 확인하고 추가 점검을 맡을 인력이 있는지도 함께 살핀다.",
      mentions: ["점검 순서"],
    },
  ],
};
