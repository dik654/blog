import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2장 임금과 분배 · labor/wage-floor-natural-experiment → labor/measuring-the-spread
const draw = choicePath([
  ["추가 임금", "시급 하한"],
  ["분배 곡선", "같은 총액"],
], { path: ["경제학", "2권 기업과 가게", "임금과 분배"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_WAGES_SHORT: ShortExplainerSpec = {
  id: "econ-c-wages",
  tag: "2장 임금과 분배",
  question: "전체 임금이 늘면 한 시간 더 쓸 때의 부담도 꼭 늘까?",
  scenes: [
    {
      label: "출발",
      title: "네 번째 시간에 얼마를 더 낼까",
      subtitle: "2장 임금과 분배 (가정)",
      diagram: draw(0, "하루의 대안", ["3시간", "6달러씩 지급"], ["4시간", "7달러씩 지급"], "compare"),
      takeaway: "시급이 함께 오르면 **앞 세 시간**에도 더 준다",
      narration: "(가정) 3시간에 시급 6달러를 주면 합계 18달러다. 4시간을 쓰려면 전부 7달러씩 지급해 합계 28달러가 된다.",
      mentions: ["3시간", "7달러씩 지급"],
    },
    {
      label: "추가 임금",
      title: "시급 하한을 두고 두 계획을 다시 비교한다",
      subtitle: "2.1 · 추가 임금 (가정)",
      diagram: draw(1, "3시간과 4시간", ["하한이 없을 때", "18에서 28달러"], ["하한 9달러", "27에서 36달러"], "compare"),
      takeaway: "임금 합계는 오르지만 **더 낼 돈**은 10달러에서 9달러로 준다",
      narration: "(가정) 시급 하한이 없을 때 4시간을 쓰려면 10달러를 더 내야 했다. 하한 9달러를 두면 3시간에 27달러, 4시간에 36달러다. 실제 고용 변화는 따로 비교해야 한다.",
      mentions: ["하한 9달러", "36달러"],
    },
    {
      label: "분배 곡선",
      title: "열 사람이 100달러를 나눈 두 가지 방법",
      subtitle: "2.2 · 분배 곡선",
      diagram: draw(2, "로렌츠의 예", ["첫째 분배", "최저 6달러"], ["둘째 분배", "최저 8달러"], "compare"),
      takeaway: "두 곡선이 **엇갈리면** 한쪽이 모두에게 낫다고 말하기 어렵다",
      narration: "로렌츠의 예에서 최저 몫은 첫째 분배가 6달러, 둘째 분배가 8달러다. 적게 받는 사람부터 몫을 쌓으면 두 곡선이 엇갈려 어느 구간을 보느냐에 따라 순서가 바뀐다.",
      mentions: ["첫째 분배", "둘째 분배"],
    },
  ],
};
