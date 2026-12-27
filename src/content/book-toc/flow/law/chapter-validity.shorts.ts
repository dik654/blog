import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 1권 규범과 권리 › 문장과 사건 › 효력과 해석 · 도입 뒤 1.1 법의 효력 → 1.2 규칙과 기준 → 1.3 판례 읽기
const diagram = civicDiagram("사건 한 건", [
  { label: "법의 효력", before: "10만 원 요구", after: "권한과 절차 확인" },
  { label: "규칙과 기준", before: "빙판길 95km/h", after: "노면과 시야 확인" },
  { label: "판례 읽기", before: "공원 차량 금지", after: "두 사건의 차이" },
], {
  path: ["1권 규범과 권리", "문장과 사건", "효력과 해석"],
  origin: { x: 222, y: 25 },
});

export const LAW_VALIDITY_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-validity",
  tag: "1장 효력과 해석",
  question: "법을 적용할 때 어떤 사실이 필요할까?",
  scenes: [
    {
      label: "출발",
      title: "고지서와 문자가 함께 왔다",
      subtitle: "(가정) 시청과 담당자의 두 요구",
      diagram: diagram(0, "민이 받은 요구", [
        "10만 원", "시청", "고지서", "담당자", "개인 문자",
      ]),
      takeaway: "**10만 원**을 내지 않으면 불이익이 있다는 말은 같다.",
      narration: "시청은 A도로에서 속도를 넘겼다며 10만 원을 부과한다. 담당자도 자기 계좌에 10만 원을 보내지 않으면 차를 가져가겠다고 한다. 두 요구를 금액이나 위협만으로 구분하기 어렵다.",
      mentions: ["10만 원", "시청"],
    },
    {
      label: "법의 효력",
      title: "2월 1일부터 적용한다면",
      subtitle: "1.1 · 법의 효력 (가정)",
      diagram: diagram(1, "누가 정했나", [
        "A도로", "2월 1일 시행", "시속 50km", "2월 10일", "시속 62km",
      ]),
      takeaway: "**2월 10일** 민의 운전과 공개된 규칙을 대조한다.",
      narration: "도시가 1월 1일에 규칙을 공개했다. 2월 1일부터 A도로에서 시속 50km를 넘으면 10만 원을 부과한다. 2월 10일 민은 시속 62km로 달렸다. 규칙을 만든 권한과 고지 절차에 근거가 있는지도 따진다.",
      mentions: ["2월 10일", "시속 62km"],
    },
    {
      label: "규칙과 기준",
      title: "제한 안에서 달린 차",
      subtitle: "1.2 · 규칙과 기준 (가정)",
      diagram: diagram(2, "기준이 달라진다", [
        "빙판길", "시속 95km", "제한 이내", "안전 기준", "노면과 시야",
      ]),
      takeaway: "**시속 95km**가 안전한지는 제한 속도만으로 알 수 없다.",
      narration: "다른 사례에서 빙판길을 시속 95km로 달리면 시속 100km를 넘지 않는다. 안전한 속도로 달리라는 기준을 적용할 때는 노면과 시야까지 살핀다.",
      mentions: ["시속 95km", "노면과 시야"],
    },
    {
      label: "판례 읽기",
      title: "구급차도 출입을 막을까?",
      subtitle: "1.3 · 판례 읽기 (가정)",
      diagram: diagram(3, "앞선 이유를 본다", [
        "공원 출입", "전동 킥보드", "금지 대상", "구급차", "환자 이송",
      ]),
      takeaway: "**구급차**와 전동 킥보드에 같은 이유를 적용할까?",
      narration: "공원의 차량 출입을 금지한 조항에 따라 전동 킥보드의 출입을 막은 판례가 있다. 구급차도 동력으로 움직이지만 환자를 태웠다. 앞선 판단에 꼭 필요했던 이유가 이번에도 들어맞는지 따진다.",
      mentions: ["구급차", "전동 킥보드"],
    },
  ],
};
