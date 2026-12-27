import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 5장 생계와 위험 · economic-history/land-rights-enclosure-rent-and-urbanization → economic-history/demography-family-economy-and-care → economic-history/firms-banks-insurance-and-institutional-investors → economic-history/labor-bargaining-social-insurance-and-welfare-state
const draw = recordPath([
  ["공동 이용권", "울타리 전후"],
  ["가족과 돌봄", "출생과 사망"],
  ["공장 화재", "보상 뒤 손실"],
  ["사회보험", "쓸 수 있는 돈"],
], { path: ["역사", "3권 경제사", "생계와 위험"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_RISK_SHORT: ShortExplainerSpec = {
  id: "hist-c-risk",
  tag: "5장 생계와 위험",
  question: "생산이 늘었는데 가구에 남는 몫은 왜 줄까?",
  scenes: [
    {
      label: "출발",
      title: "밭에서 20을 더 거두면 살림도 나아질까",
      subtitle: "5장 생계와 위험 (가정)",
      diagram: draw(0, "밭의 생산량", ["변경 전", "생산 100"], ["변경 뒤", "생산 120"]),
      takeaway: "**생산 120**에서 농가가 쓸 몫을 다시 센다",
      narration: "(가정) 변경 전 생산 100이던 밭에서 생산 120을 거둔다. 임대료와 공동 이용권도 바뀌었다면 가구가 가져갈 몫은 어떻게 될까?",
      mentions: ["생산 100", "생산 120"],
    },
    {
      label: "공동 이용권",
      title: "울타리 뒤로 가구 몫은 95에서 75로 준다",
      subtitle: "5.1 · 공동 이용권 (가정)",
      diagram: draw(1, "농가 몫 75", ["이용권 유지", "100−25+20"], ["이용권 상실", "120−35−10"]),
      takeaway: "**공동 이용권**을 잃으면 생산 증가분만 볼 수 없다",
      narration: "(가정) 생산 100에서 임대료 25를 빼고 공동 이용권의 가치 20을 보태면 95다. 울타리가 생겨 공동 이용권을 잃은 뒤에는 생산 120에서 임대료 35와 울타리·배수 비용 10을 내면 75가 남는다.",
      mentions: ["공동 이용권", "75"],
    },
    {
      label: "가족과 돌봄",
      title: "사망과 출생이 줄어드는 시차를 본다",
      subtitle: "5.2 · 가족과 돌봄 (가정)",
      diagram: draw(2, "세대별 부담", ["1,000명당", "출생 − 사망"], ["자연증가", "5 → 25 → 10"]),
      takeaway: "**자연증가**가 가장 큰 때와 출생이 많은 때를 구분한다",
      narration: "(가정) 이주가 없고 기준 인구가 같을 때 1,000명당 출생과 사망이 40과 35에서 40과 15로, 다시 18과 8로 바뀐다. 자연증가는 5명에서 25명으로 뛰었다가 10명으로 준다. 돌봄 몫은 세대별로 살펴야 한다.",
      mentions: ["1,000명당", "자연증가", "출생"],
    },
    {
      label: "공장 화재",
      title: "보험금을 받아도 빚은 그대로 남는다",
      subtitle: "5.3 · 공장 화재 (가정)",
      diagram: draw(3, "순손실 10", ["화재 손실 40", "보험금 30"], ["남은 자산 90", "대출 60 유지"]),
      takeaway: "**화재 손실 40**을 보험금 30이 일부 메운다",
      narration: "(가정) 자산 100이던 공장에 화재 손실 40이 생기고 보험금 30이 들어온다. 남은 자산 90에서 대출 60을 갚으면 주주 몫은 30이다. 이자와 세금 등은 뺀 계산이다.",
      mentions: ["화재 손실 40", "보험금 30", "대출 60"],
    },
    {
      label: "사회보험",
      title: "사고로 40을 잃어도 쓸 돈은 10 줄어든다",
      subtitle: "5.4 · 사회보험 (가정)",
      diagram: draw(4, "가처분액 85", ["평소 소득 100", "보험료 5"], ["사고 달 60", "급여 25"]),
      takeaway: "평소 **보험료 5**를 냈으므로 95와 85를 견준다",
      narration: "(가정) 평소 소득 100에서 보험료 5를 내면 95가 남는다. 사고가 난 달에는 보험료를 내지 않고 소득 60에 급여 25를 받으므로 쓸 돈은 85다. 소득 감소분 40에서 급여를 뺀 15와 구분해야 한다.",
      mentions: ["평소 소득 100", "보험료 5", "급여 25"],
    },
  ],
};
