import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 법 · 도입 뒤 1권 규범과 권리 → 2권 형벌과 분쟁
const diagram = civicDiagram("사건 한 건", [
  { label: "1권 규범과 권리", before: "요구의 근거", after: "권한과 절차" },
  { label: "2권 형벌과 분쟁", before: "가게의 손해", after: "서로 다른 책임" },
]);

export const LAW_BOOK_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-book",
  tag: "법 책 전체",
  question: "사건이 생기면 무엇부터 짚을까?",
  scenes: [
    {
      label: "출발",
      title: "같은 10만 원을 요구한다",
      subtitle: "(가정) 민이 같은 날 받은 두 요구",
      diagram: diagram(0, "누가 요구했나", [
        "10만 원", "시청", "고지서", "담당자", "개인 문자",
      ]),
      takeaway: "**10만 원**을 내라는 고지서와 개인 문자는 어떻게 다를까?",
      narration: "시청이 민에게 10만 원을 부과했다. 담당자도 돈을 보내지 않으면 차를 가져가겠다고 개인 문자를 보냈다. 금액이 같아도 누가 어떤 권한으로 요구했는지는 따로 확인해야 한다.",
      mentions: ["10만 원", "개인 문자"],
    },
    {
      label: "1권",
      title: "규칙과 사건을 나란히 본다",
      subtitle: "1권 · 규범과 권리 (가정)",
      diagram: diagram(1, "어떤 규칙인가", [
        "A도로", "제한 속도", "시속 50km", "민의 운전", "시속 62km",
      ]),
      takeaway: "**시속 50km**를 넘었다는 사실만으로 충분할까?",
      narration: "가상 도시가 정한 A도로의 제한 속도는 시속 50km다. 민은 시행 뒤 시속 62km로 달렸다. 규칙을 만들고 적용한 권한과 절차를 확인하고, 당사자 사이의 약속이나 손해에도 어떤 근거로 책임을 묻는지 살핀다.",
      mentions: ["시속 50km", "시속 62km"],
    },
    {
      label: "2권",
      title: "가게에서 물건이 사라졌다",
      subtitle: "2권 · 형벌과 분쟁 (가정)",
      diagram: diagram(2, "어떤 절차인가", [
        "가게 주인 M", "H의 출입", "카드 사용 기록", "업체 V", "경보기 계약",
      ]),
      takeaway: "**H**의 행위와 업체 V의 책임은 따로 판단한다.",
      narration: "한 가게에서 물건이 사라졌다. H가 가져갔는지는 증거로 따진다. 가게 주인 M이 경보기 업체 V에 손해를 청구한 일에서는 계약 내용과 양쪽의 재판 전망도 살핀다.",
      mentions: ["H", "업체 V"],
    },
  ],
};
