import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 4장 수출과 세금 · economic-history/africa-slave-trades-colonial-tax-and-commodity-dependence → economic-history/mena-land-debt-oil-and-diversification → economic-history/latin-america-exports-import-substitution-and-debt
const draw = recordPath([
  ["아프리카 농가", "세금과 수입"],
  ["산유국의 수입", "석유 판매액"],
  ["외채 이자", "남은 외화"],
], { path: ["역사", "3권 경제사", "수출과 세금"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_EXPORTS_SHORT: ShortExplainerSpec = {
  id: "hist-c-exports",
  tag: "4장 수출과 세금",
  question: "수출 가격이 떨어지면 어느 장부가 먼저 비게 될까?",
  scenes: [
    {
      label: "출발",
      title: "가격이 떨어져도 남는 약속",
      subtitle: "4장 수출과 세금",
      diagram: draw(0, "수출 대금", ["판매 대금", "가격 하락"], ["내야 할 돈", "세금과 이자"]),
      takeaway: "**판매 대금**이 줄 때 세금과 이자는 얼마나 남을까?",
      narration: "수출 가격 하락으로 판매 대금이 줄어들었다. 농가가 내야 할 세금과 정부가 갚을 빚이 그대로라면 어느 쪽에 얼마나 모자랄까?",
      mentions: ["판매 대금", "세금과 이자"],
    },
    {
      label: "아프리카 농가",
      title: "농가가 작물을 팔아 세금을 내고 나면",
      subtitle: "4.1 · 아프리카 농가 (가정)",
      diagram: draw(1, "손에 쥔 6", ["현금작물", "판매액 20"], ["비용 4", "세금 10"]),
      takeaway: "**판매액 20**에서 14를 치른 농가에는 6이 남는다",
      narration: "(가정) 아프리카의 한 농가가 현금작물을 판다. 판매액 20에서 운송과 중개에 드는 비용 4와 세금 10을 뺀다. 가격이 반으로 떨어지면 10을 받아서는 둘 다 내기 어렵다.",
      mentions: ["판매액 20", "비용 4", "세금 10"],
    },
    {
      label: "산유국의 수입",
      title: "석유를 판 돈에서 정부 몫을 다시 센다",
      subtitle: "4.2 · 산유국의 수입 (가정)",
      diagram: draw(2, "정부 몫 30", ["석유 판매액", "100 → 70"], ["정부 가용액", "60 → 30"]),
      takeaway: "**석유 판매액**이 30 줄면 정부가 쓸 돈은 절반이 된다",
      narration: "(가정) 중동·북아프리카 산유국 사례에서 석유 판매액 100 중 생산 비용과 기업 몫으로 30, 빚을 갚는 데 10이 든다. 이 지출이 같고 판매액이 70이면 정부 가용액은 60에서 30으로 준다.",
      mentions: ["석유 판매액", "정부 가용액", "30"],
    },
    {
      label: "외채 이자",
      title: "수출액이 줄고 이자까지 늘면",
      subtitle: "4.3 · 외채 이자 (가정)",
      diagram: draw(3, "외화 부족 18", ["수출액", "100 → 80"], ["이자", "10 → 18"]),
      takeaway: "**수출액**과 이자가 반대로 움직여 외화 18이 모자란다",
      narration: "(가정) 라틴아메리카의 외화 장부에서 수출액 100으로 수입 대금 80과 이자 10을 내면 10이 남는다. 수출액이 80으로 줄고 이자가 18로 오르면 수입 대금만 치러도 외화가 바닥난다.",
      mentions: ["수출액", "이자", "18"],
    },
  ],
};
