import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 9장 채무와 배분 · economic-history/war-finance-public-debt-and-welfare-state-capacity → economic-history/commercial-law-limited-liability-and-insolvency → economic-history/cooperatives-member-governance-and-surplus → economic-history/development-banks-mandates-credit-and-governance
const draw = recordPath([
  ["전쟁 재정", "전후 이자"],
  ["청산과 회생", "회수율"],
  ["조합의 배당", "잉여와 표결"],
  ["개발은행", "총대출"],
], { path: ["역사", "3권 경제사", "채무와 배분"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_CLAIMS_SHORT: ShortExplainerSpec = {
  id: "hist-c-claims",
  tag: "9장 채무와 배분",
  question: "누구의 청구가 먼저이고 누가 돈을 더 댈까?",
  scenes: [
    {
      label: "출발",
      title: "전쟁이 끝나도 갚을 돈은 남는다",
      subtitle: "9장 채무와 배분 (가정)",
      diagram: draw(0, "전쟁 비용", ["전시 조달", "100"], ["전후 예산", "다시 100"], "compare"),
      takeaway: "**전시 조달**과 전후 예산이 모두 100인 두 장부를 본다",
      narration: "(가정) 전시 조달 100과 전후 예산 100을 나란히 두면 빚으로 돈을 마련한 시점과 이자를 낸 시점이 갈린다. 두 장부에서 같은 100은 어디에 쓰일까?",
      mentions: ["전시 조달", "전후 예산", "100"],
    },
    {
      label: "전쟁 재정",
      title: "세금만으로 모자란 65를 어떻게 채웠을까",
      subtitle: "9.1 · 전쟁 재정 (가정)",
      diagram: draw(1, "남은 채무", ["전시 조달", "부채 55"], ["전후 예산", "이자 20"]),
      takeaway: "**부채 55**로 오늘을 넘겨도 내일 쓸 돈이 줄어든다",
      narration: "(가정) 전시 조달 100 중 세금이 35이고 국내외 부채 55와 화폐·신용 10이 나머지를 채운다. 전후 예산 100에서는 이자 20을 내면서 사회급여와 재건에 쓸 몫도 마련해야 한다.",
      mentions: ["부채 55", "전후 예산", "이자 20"],
    },
    {
      label: "청산과 회생",
      title: "회사에 빌려준 50을 얼마나 돌려받을까",
      subtitle: "9.2 · 청산과 회생 (가정)",
      diagram: draw(2, "회수율 차이", ["청산 65", "15 ÷ 50"], ["재조정 95", "35 ÷ 50"], "compare"),
      takeaway: "**청산** 때 30%, 재조정이 성공하면 70%를 돌려받는다",
      narration: "(가정) 청산 뒤 남은 65에서 담보채권과 우선청구 50을 먼저 주면 일반채권 50에 15가 돌아간다. 재조정으로 95를 확보하고 새 자금 10과 선순위 50을 갚으면 35를 돌려준다.",
      mentions: ["청산", "재조정", "50", "35"],
    },
    {
      label: "조합의 배당",
      title: "조합에 남은 30을 누가 나눌까",
      subtitle: "9.3 · 조합의 배당 (가정)",
      diagram: draw(3, "배당액 1.5", ["잉여 30", "배당 재원 15"], ["이용액 10%", "배당액 1.5"]),
      takeaway: "**배당 재원 15**를 조합원마다 이용한 비율대로 나눈다",
      narration: "(가정) 협동조합 총회가 잉여 30에서 적립금 12와 교육비 3을 빼고 배당 재원 15를 정한다. 조합원 전체 이용액 120 가운데 12만큼 쓴 사람의 배당액은 1.5다. 배당액이 표 수를 정하지는 않는다.",
      mentions: ["잉여 30", "배당 재원 15", "1.5"],
    },
    {
      label: "개발은행",
      title: "개발은행이 늘린 15가 모두 새 투자일까",
      subtitle: "9.4 · 개발은행 (가정)",
      diagram: draw(4, "총대출 감소", ["민간 대출", "100 → 75"], ["개발은행 대출", "30 → 45"], "compare"),
      takeaway: "**민간 대출**이 25 줄어 총대출은 10 감소했다",
      narration: "(가정) 민간 대출이 100에서 75로 줄고 개발은행 대출은 30에서 45로 늘면 합계는 130에서 120으로 준다. 대출처만 바꾼 기업도 있으므로 실제로 늘어난 투자는 따로 확인해야 한다.",
      mentions: ["민간 대출", "개발은행 대출", "75", "45"],
    },
  ],
};
