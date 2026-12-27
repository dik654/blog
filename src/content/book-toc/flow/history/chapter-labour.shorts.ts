import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 7장 토지와 노동 · economic-history/north-america-land-slavery-railroads-and-mass-production → economic-history/europe-serfdom-states-industrialization-and-integration
const draw = recordPath([
  ["북아메리카", "임금의 유무"],
  ["유럽의 농가", "생산과 잔여"],
], { path: ["역사", "3권 경제사", "토지와 노동"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_LABOUR_SHORT: ShortExplainerSpec = {
  id: "hist-c-labour",
  tag: "7장 토지와 노동",
  question: "생산액에서 토지와 노동의 권리까지 읽을 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "같은 100에 서로 다른 노동이 들어 있다",
      subtitle: "7장 토지와 노동 (가정)",
      diagram: draw(0, "판매액 100", ["강제 노동", "판매액 100"], ["임금 노동", "판매액 100"], "compare"),
      takeaway: "**판매액 100**만 보면 어떤 대가를 받았는지 모른다",
      narration: "(가정) 강제 노동과 임금 노동으로 만든 상품이 각각 판매액 100을 올렸다. 누가 그 돈을 받아 쓸 권리를 가졌는지 알려면 서로 다른 두 장부가 필요하다.",
      mentions: ["판매액 100", "강제 노동", "임금 노동"],
    },
    {
      label: "북아메리카",
      title: "소유주에게 남은 70을 임금으로 볼 수 있을까",
      subtitle: "7.1 · 북아메리카 (가정)",
      diagram: draw(1, "소유주의 몫", ["강제 노동", "소유주 몫 70"], ["임금 35 지급", "소유주 몫 35"], "compare"),
      takeaway: "**강제 노동**의 대가와 소유주 몫을 구분한다",
      narration: "(가정) 북아메리카의 두 장부에서 판매액 100 중 같은 비용 30을 뺀다. 강제 노동 장부에서는 소유주 몫 70이 남고 임금 35를 따로 지급하면 35가 남는다. 먹을 것과 거처를 줬다는 사실로 자유로운 계약을 대신할 수는 없다.",
      mentions: ["북아메리카", "강제 노동", "소유주 몫 70"],
    },
    {
      label: "유럽의 농가",
      title: "생산이 늘어도 현금으로 낼 돈이 더 크면",
      subtitle: "7.2 · 유럽의 농가 (가정)",
      diagram: draw(2, "잔여 20 → 15", ["생산 100", "남는 몫 20"], ["생산 110", "남는 몫 15"], "compare"),
      takeaway: "**유럽의 농가**가 의무를 치르고 남긴 몫을 비교한다",
      narration: "(가정) 유럽의 농가가 생산 100에서 영주에게 30, 세금으로 10, 종자와 생계에 40을 쓰면 20이 남는다. 다른 장부에서는 생산 110에서 임대료 25와 세금 15, 투입비 20, 생계비 35를 빼면 15다.",
      mentions: ["유럽의 농가", "생산 100", "생산 110"],
    },
  ],
};
