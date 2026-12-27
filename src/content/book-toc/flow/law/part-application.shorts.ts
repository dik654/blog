import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 법 › 1권 규범과 권리 › 문장과 사건 · 도입 뒤 1장 효력과 해석 → 2장 사람 사이의 법
const diagram = civicDiagram("사건 한 건", [
  { label: "효력과 해석", before: "속도 제한", after: "현장의 사정" },
  { label: "사람 사이의 법", before: "사고 손해", after: "예방 비용과 손해" },
], {
  path: ["법", "1권 규범과 권리", "문장과 사건"],
  origin: { x: 222, y: 25 },
});

export const LAW_APPLICATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-application",
  tag: "1부 문장과 사건",
  question: "규칙을 사건에 어떻게 적용할까?",
  scenes: [
    {
      label: "출발",
      title: "빙판길에서 시속 95km",
      subtitle: "(가정) 같은 차에 두 문구를 적용한다",
      diagram: diagram(0, "안전한 속도", [
        "빙판길", "차량 속도", "시속 95km", "제한 속도", "시속 100km",
      ]),
      takeaway: "**시속 95km**가 안전한지는 무엇으로 판단할까?",
      narration: "빙판길을 시속 95km로 달린 차가 있다. 시속 100km를 넘지 말라는 문장과 안전한 속도로 달리라는 문장은 같은 사건에서 다른 사실을 확인하게 한다.",
      mentions: ["시속 95km", "시속 100km"],
    },
    {
      label: "1장",
      title: "숫자를 지키면 안전할까?",
      subtitle: "1장 · 효력과 해석 (가정)",
      diagram: diagram(1, "노면을 본다", [
        "적용할 문구", "시속 100km", "제한 이내", "안전한 속도", "노면과 시야",
      ]),
      takeaway: "제한은 지켰다. **안전한 속도**인지는 노면도 살핀다.",
      narration: "시속 100km를 넘지 않았으니 숫자로 정한 제한 안에 든다. 안전한 속도라는 기준을 적용하려면 빙판의 상태와 운전자의 시야도 확인해야 한다.",
      mentions: ["안전한 속도", "노면"],
    },
    {
      label: "2장",
      title: "사고를 막으려면 얼마가 들까?",
      subtitle: "2장 · 사람 사이의 법 (가정)",
      diagram: diagram(2, "사고를 막는다면", [
        "손해 1,000", "조치 전", "0 + 100 = 100", "기본 조치", "20 + 60 = 80",
      ]),
      takeaway: "예방에 **20**을 쓰면 기대 손해가 100에서 60으로 준다.",
      narration: "사고 한 번의 손해가 1,000일 때 기본 조치로 사고 확률이 10%에서 6%로 낮아진다고 하자. 예방 비용 20과 기대 손해 60을 더하면 합계는 80이다. 이 숫자만으로 책임이 정해지지는 않는다.",
      mentions: ["20", "60", "80"],
    },
  ],
};
