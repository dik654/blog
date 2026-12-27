import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 법 › 2권 형벌과 분쟁 › 사건의 두 갈래 · 도입 뒤 1장 형벌과 증명 → 2장 합의와 재판
const diagram = civicDiagram("사건 한 건", [
  { label: "형벌과 증명", before: "출입 기록", after: "증거와 반론" },
  { label: "합의와 재판", before: "주인 M의 청구", after: "서로의 재판 전망" },
], {
  path: ["법", "2권 형벌과 분쟁", "사건의 두 갈래"],
  origin: { x: 222, y: 25 },
});

export const LAW_SHOP_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-shop",
  tag: "1부 사건의 두 갈래",
  question: "같은 사건의 두 질문은 무엇일까?",
  scenes: [
    {
      label: "출발",
      title: "가게에서 물건이 사라졌다",
      subtitle: "(가정) 가게 주인 M의 주장",
      diagram: diagram(0, "두 질문이 남는다", [
        "가게 주인 M", "카드 기록", "누가 썼을까", "경보기 계약", "업체 V의 책임",
      ]),
      takeaway: "**카드 기록**과 경보기 계약은 서로 다른 질문에 답한다.",
      narration: "가게에 H의 카드 기록이 남았다. 가게 주인 M은 경보기 업체 V가 계약대로 알람을 보내지 않았다고 주장한다. 누가 물건을 가져갔는지와 업체가 손해를 키웠는지를 나눠 보자.",
      mentions: ["카드 기록", "경보기 계약"],
    },
    {
      label: "1장",
      title: "누가 카드를 썼을까?",
      subtitle: "1장 · 형벌과 증명 (가정)",
      diagram: diagram(1, "H를 의심한다", [
        "H의 반론", "출입 카드", "다른 사람이 씀", "보관함", "여럿이 씀",
      ]),
      takeaway: "H는 **다른 사람**이 카드를 썼다고 주장한다.",
      narration: "H가 쓰는 보관함에서 물건을 찾았지만 H는 다른 사람과 보관함을 함께 쓴다고 말한다. 허용되는 증거를 종합해도 남는 의심이 무엇인지 따져야 한다.",
      mentions: ["다른 사람", "보관함"],
    },
    {
      label: "2장",
      title: "얼마라면 합의할 수 있을까?",
      subtitle: "2장 · 합의와 재판 (가정)",
      diagram: diagram(2, "업체 V와 다툰다", [
        "재판을 하면", "주인 M", "얼마가 남을까", "업체 V", "얼마를 쓸까",
      ]),
      takeaway: "**주인 M**과 업체 V가 각자 재판에서 기대할 금액을 따진다.",
      narration: "주인 M은 업체 V에 1,200만 원을 요구했다. M은 재판을 하면 얼마가 남을지, V는 재판을 피하면 얼마를 아낄지 따져 본다. 서로 받아들일 만한 금액이 겹칠까?",
      mentions: ["주인 M", "업체 V"],
    },
  ],
};
