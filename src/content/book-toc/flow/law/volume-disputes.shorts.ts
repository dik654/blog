import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 법 › 2권 형벌과 분쟁 · 도입 뒤 1부 사건의 두 갈래
const diagram = civicDiagram("사건 한 건", [
  { label: "사건의 두 갈래", before: "H와 가게 주인", after: "형사와 민사" },
  { label: "두 가지 판단", before: "H의 책임", after: "업체의 책임" },
], {
  path: ["법", "2권 형벌과 분쟁"],
  origin: { x: 222, y: 99 },
});

export const LAW_DISPUTES_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-disputes",
  tag: "2권 형벌과 분쟁",
  question: "한 사건에서 누가 누구와 다툴까?",
  scenes: [
    {
      label: "출발",
      title: "닫힌 가게에서 생긴 일",
      subtitle: "(가정) 사라진 물건과 출입 기록",
      diagram: diagram(0, "누가 가져갔나", [
        "출입 기록", "H의 카드", "사용자 불명", "영상", "흐린 얼굴",
      ]),
      takeaway: "문 닫은 가게에서 **H의 카드**를 쓴 기록이 나왔다.",
      narration: "물건이 사라진 가게에 H의 카드로 출입한 기록이 남았다. 영상 속 얼굴은 흐릿하다. H는 다른 사람이 카드를 썼다고 한다. 무엇을 더 확인해야 할까?",
      mentions: ["H의 카드", "영상"],
    },
    {
      label: "1부",
      title: "주인이 업체에 손해를 청구한다",
      subtitle: "1부 · 사건의 두 갈래 (가정)",
      diagram: diagram(1, "책임을 나눈다", [
        "가게의 손해", "주인 M", "계약 위반 주장", "업체 V", "책임 다툼",
      ]),
      takeaway: "주인 M은 **업체 V**가 계약을 어겼다고 본다.",
      narration: "H가 가져갔는지 따지는 동안 가게 주인 M이 경보기 업체 V에 책임을 묻는다. 계약대로 알람을 보내지 않아 손해가 커졌다는 주장이다. 업체는 책임이 확실하지 않다고 맞선다.",
      mentions: ["업체 V", "주인 M"],
    },
    {
      label: "정리",
      title: "손해액을 정하면 끝날까?",
      subtitle: "정리 · 두 가지 판단 (가정)",
      diagram: diagram(2, "따질 일이 다르다", [
        "두 판단", "H의 유죄", "증거를 본다", "M의 청구", "1,200만 원",
      ]),
      takeaway: "**1,200만 원**을 청구했다. H의 유죄도 따로 따진다.",
      narration: "가게 주인은 1,200만 원을 청구했다. 재판에서 이길 가능성과 시간, 비용을 양쪽이 어떻게 보느냐에 따라 합의할 만한 금액도 달라진다. 그 계산만으로 H의 유죄를 가릴 수는 없다.",
      mentions: ["1,200만 원", "H"],
    },
  ],
};
