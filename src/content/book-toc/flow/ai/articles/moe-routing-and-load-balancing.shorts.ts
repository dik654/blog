// 장면 1 problem, 2 loss, 3 bias, 4 collapse, 5 sparsity, 6 evidence
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 16장 '전문가 여럿' 칸에서 갈라지는 곁가지. 주인공은 '토큰 하나'가 모인 slot이다. 숫자는 글의 예시 구성이다. */
// 벌점과 선택 편향은 쏠림에 대응하는 두 방식이다. 용량 초과도 같은 배정 수에서 계산한다.
function showChoices(spec: ReturnType<typeof chain>): ReturnType<typeof chain> {
  return {
    ...spec,
    scenes: spec.scenes.map((step) => {
      const { diagram } = step;
      const edges = (diagram.edges ?? []).map((edge) => {
        if (edge.to === "bias" || edge.to === "drop") return { ...edge, from: "skew" };
        if (edge.to === "ratio" || edge.to === "src") return { ...edge, dashed: true, dir: "none" as const };
        return edge;
      });
      const pulses = edges
        .filter((edge) => edge.dir !== "none" && diagram.highlight?.includes(edge.to))
        .map(({ from, to }) => ({ from, to, kind: "request" as const }));
      return { ...step, diagram: { ...diagram, edges, pulses } };
    }),
  };
}

export const ARTICLE_FLOW_SPEC = {
  id: "flow-moe-route",
  ...showChoices(chain({
    tag: "부하 균형",
    question: "쏠림을 어떻게 풀까?",
    zoom: { path: ["1권 이론", "늘리고 바꾸기", "전문가 여럿"], origin: { x: 222, y: 25 } },
    branch: true,
    nodes: [
      ["from", "전문가 여럿", "16장의 칸"],
      ["tok", "토큰 1,024개", "각각 Top-2"],
      ["skew", "쏠림", "614 slot"],
      ["loss", "벌점 항", "f×P 합"],
      ["bias", "선택 bias", "±0.001"],
      ["drop", "버림", "294 slot"],
      ["ratio", "활성 비율", "약 25%"],
      ["src", "근거", "논문 다섯"],
    ],
    scenes: [
      { label: "갈림", title: "토큰 1,024개가 둘씩 고르면 2,048건이 배정된다", subtitle: "16장 전문가 여럿 칸의 곁가지", show: 3, on: ["skew"],
        takeaway: "**쏠림**은 되먹임으로 스스로 커진다",
        narration: "16장의 전문가 여럿 칸에서 배정이 한곳에 몰리는 쏠림을 살펴본다. 토큰 1,024개가 각각 둘씩 고른다. 전문가 8개에 고르게 배정하면 256건씩인데 이 예에서 전문가 0은 614건을 받는다.", mentions: ["전문가 여럿", "쏠림", "토큰 1,024개"] },
      { label: "벌점", title: "배정 비율과 평균 확률을 곱해 더한다", subtitle: "2절 · load balancing loss", show: 4, on: ["loss"],
        takeaway: "이 예에서 **벌점 항**은 균등할 때 0.01, 쏠릴 때 약 0.0115다",
        narration: "배정 비율은 미분할 수 없으므로 전문가별로 미분할 수 있는 평균 확률과 곱한다. 둘 다 1/8이면 벌점 항은 0.01이다. 한 곳에 614건이 몰린 예에서는 나머지 확률을 일곱 곳에 고르게 나눴다고 가정한다.", mentions: ["벌점 항"] },
      { label: "bias", title: "평균보다 많이 받으면 선택 점수를 0.001 낮추고 적게 받으면 올린다", subtitle: "3절 · auxiliary-loss-free", show: 5, on: ["bias"],
        takeaway: "**선택 bias**로 전문가를 고른 뒤 원래 확률로 출력을 합친다",
        narration: "벌점 대신 선택 bias를 조절하는 방법도 있다. 배정량이 평균과 같으면 그대로 둔다. 이 예에서는 선택 점수가 0.252가 된 전문가 5의 출력을 합칠 때 원래 확률 0.249를 쓴다.", mentions: ["선택 bias"] },
      { label: "붕괴", title: "상한 320을 넘은 294 slot이 버려진다", subtitle: "4절 · collapse와 capacity", show: 6, on: ["drop"], set: { skew: "614건, 상한 320" },
        takeaway: "**버림**은 상한을 넘은 몫이 계산되지 않는 것이다",
        narration: "균형이 깨진 채 상한 320을 넘으면 버림이 생긴다. 예시에서는 614 중 294 slot, 약 48%다.", mentions: ["버림"] },
      { label: "비율", title: "저장한 것 중 실제로 쓰는 몫", subtitle: "5절 · sparsity ratio", show: 7, on: ["ratio"],
        takeaway: "공유 부분이 작으면 전문가 8개 중 2개를 고를 때 **활성 비율**이 약 25%다",
        narration: "active를 total로 나눈 활성 비율은 k를 그대로 두고 expert를 늘리면 낮아진다. 속도를 말해 주는 숫자는 아니다.", mentions: ["활성 비율"] },
      { label: "근거", title: "예시 숫자와 논문 값은 다르다", subtitle: "6절 · 다섯 논문", show: 8, on: ["src"],
        takeaway: "**근거**는 논문, 2,048·614는 이 글의 예시다",
        narration: "GShard·Switch·ST-MoE·Mixtral·DeepSeek-V3가 근거다. 2,048, 614, 320, 294는 논문 값이 아니라 본문의 예시 계산이다.", mentions: ["근거"] },
    ],
  })),
};
