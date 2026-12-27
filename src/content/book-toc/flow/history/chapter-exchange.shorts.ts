import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1장 곡물과 교역 · economic-history/agrarian-surplus-and-state → economic-history/trade-credit-and-long-distance-networks → economic-history/colonial-plantations-slavery-and-extraction
const draw = recordPath([
  ["곡물 배분", "재고와 권리"],
  ["대출과 상환", "상환 기한"],
  ["설탕 판매액", "강제 노동"],
], { path: ["역사", "3권 경제사", "곡물과 교역"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_EXCHANGE_SHORT: ShortExplainerSpec = {
  id: "hist-c-exchange",
  tag: "1장 곡물과 교역",
  question: "장부에 적힌 몫은 실제로 누구에게 돌아갈까?",
  scenes: [
    {
      label: "출발",
      title: "곡물을 모으자 나눌 일이 생겼다",
      subtitle: "1장 곡물과 교역 (가정)",
      diagram: draw(0, "창고의 곡물", ["100가구", "12자루씩"], ["공동 창고", "1,200자루"]),
      takeaway: "**1,200자루** 가운데 다음 해에 쓸 몫은 얼마일까?",
      narration: "(가정) 100가구가 공동 창고에 곡물을 12자루씩 냈다. 1,200자루를 세고 나면 누가 언제 곡물을 꺼낼지 정해야 한다.",
      mentions: ["100가구", "12자루씩", "1,200자루"],
    },
    {
      label: "곡물 배분",
      title: "창고에 있어도 쓸 곳이 정해진 곡물이 있다",
      subtitle: "1.1 · 곡물 배분 (가정)",
      diagram: draw(1, "미배정 50자루", ["재고", "1,200자루"], ["이미 정한 몫", "1,150자루"]),
      takeaway: "**재고**에서 배정한 몫을 빼면 50자루가 남는다",
      narration: "(가정) 재고 1,200자루 중 종자 100자루와 가뭄 대비 50자루를 남기고 일하는 사람들에게 1,000자루를 배정한다. 이미 정한 몫 1,150자루를 빼면 50자루다.",
      mentions: ["재고", "1,150자루", "50자루"],
    },
    {
      label: "대출과 상환",
      title: "점토판의 은 6미나는 언제 갚을 돈일까",
      subtitle: "1.2 · 대출과 상환",
      diagram: draw(2, "두 번에 상환", ["은 6미나", "첫 몫 3분의 1"], ["수확 때 2", "뒤에 4미나"]),
      takeaway: "**은 6미나**의 채무를 두 시점으로 나눠 읽는다",
      narration: "카네시 출토로 추정되는 점토판에는 은 6미나를 빚지고 그중 3분의 1을 다음 수확 때 갚기로 한 약속이 남아 있다. 수확 때 2미나, 그 뒤에 4미나다.",
      mentions: ["은 6미나", "수확 때 2", "4미나"],
    },
    {
      label: "설탕 판매액",
      title: "판매액 100을 다 나누고도 빠지는 대가",
      subtitle: "1.3 · 설탕 판매액 (가정)",
      diagram: draw(3, "장부 밖 노동", ["판매액 100", "비용과 세금 55"], ["소유주 몫", "45"]),
      takeaway: "**소유주 몫**을 계산해도 강제 노동의 피해는 남는다",
      narration: "(가정) 설탕 판매액 100에서 운송과 정제, 보험에 35를 쓰고 도구와 식량에 10, 세금에 10을 쓴다. 소유주 몫은 45지만 강제로 일한 사람이 잃은 자유를 이 장부로는 셀 수 없다.",
      mentions: ["판매액 100", "소유주 몫", "45"],
    },
  ],
};
