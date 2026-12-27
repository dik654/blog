import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 10장 통계 속 몫 · economic-history/pay-as-you-go-pensions-demography-and-fiscal-balance → economic-history/regional-gdp-household-income-and-within-country-inequality → economic-history/gross-exports-domestic-value-added-and-supply-chain-rewiring
const draw = recordPath([
  ["연금 분모", "가입자 수"],
  ["주민의 소득", "생산과 분배"],
  ["수출의 몫", "국내 부가가치"],
], { path: ["역사", "3권 경제사", "통계 속 몫"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_MEASURES_SHORT: ShortExplainerSpec = {
  id: "hist-c-measures",
  tag: "10장 통계 속 몫",
  question: "연금과 소득, 수출액에서 누구 몫을 세었을까?",
  scenes: [
    {
      label: "출발",
      title: "합계를 누구 수로 나눠야 할까",
      subtitle: "10장 통계 속 몫",
      diagram: draw(0, "통계의 분모", ["같은 총액", "누구에게"], ["한 사람의 몫", "몇 명으로 나눌까"]),
      takeaway: "**같은 총액**도 나눠 받는 사람이 늘면 한 사람의 몫은 준다",
      narration: "같은 총액을 보험료로 걷어도 급여를 받는 사람이 늘면 한 사람의 몫은 준다. 세대가 바뀌면서 내는 사람의 수도 달라지면 어떻게 될까?",
      mentions: ["같은 총액", "한 사람의 몫"],
    },
    {
      label: "연금 분모",
      title: "80명이 내고 32명이 받아도 48을 주려면",
      subtitle: "10.1 · 연금 분모 (가정)",
      diagram: draw(1, "급여 48 유지", ["가입자와 수급자", "100:25 → 80:32"], ["보험료율", "12% → 19.2%"]),
      takeaway: "**급여 48**을 지키려면 보험료율이 19.2%로 오른다",
      narration: "(가정) 임금 100에 보험료율 12%로 100명이 내고 25명이 받으면 급여는 48이다. 운영비와 다른 급여가 없을 때 80명이 내서 32명에게 급여 48을 주려면 임금 총액 8,000 중 1,536이 필요하다. 이 비율이 19.2%다.",
      mentions: ["급여 48", "보험료율", "19.2%"],
    },
    {
      label: "주민의 소득",
      title: "생산이 세 배면 주민 소득도 세 배일까",
      subtitle: "10.2 · 주민의 소득 (가정)",
      diagram: draw(2, "두 지역 비교", ["1인당 생산", "3배"], ["처분가능소득", "약 1.33배"], "compare"),
      takeaway: "**1인당 생산** 격차와 주민이 쓸 수 있는 돈의 격차를 나눈다",
      narration: "(가정) 도시와 다른 지역의 1인당 생산은 1.8과 0.6으로 3배 차이다. 통근으로 번 돈과 재산소득, 세금과 이전을 반영한 1인당 처분가능소득은 1.2와 0.9로 약 1.33배 차이다.",
      mentions: ["1인당 생산", "3배", "약 1.33배"],
    },
    {
      label: "수출의 몫",
      title: "수출액 100 중 국내에서 더한 값은 얼마일까",
      subtitle: "10.3 · 수출의 몫 (가정)",
      diagram: draw(3, "국내 몫 60", ["총수출 100", "외국 부품 40"], ["국내 부가가치", "20 + 40"]),
      takeaway: "**총수출 100** 중 국내에서 더한 부가가치는 60이다",
      narration: "(가정) 총수출 100에는 외국 부품 40이 들어 있다. 국내 조립 20과 국내 부품·서비스 40이 국내 부가가치다. 수입 부품 10을 국내에서 대신 만들면 총수출은 그대로여도 국내 몫은 70이 된다.",
      mentions: ["총수출 100", "외국 부품 40", "국내 부가가치"],
    },
  ],
};
