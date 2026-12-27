import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 법 › 1권 규범과 권리 · 도입 뒤 1부 문장과 사건
const diagram = civicDiagram("사건 한 건", [
  { label: "문장과 사건", before: "규칙의 문구", after: "적용할 근거" },
  { label: "권리와 책임", before: "약속한 상대", after: "제삼자와의 관계" },
], {
  path: ["법", "1권 규범과 권리"],
  origin: { x: 222, y: 25 },
});

export const LAW_RULES_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-rules",
  tag: "1권 규범과 권리",
  question: "요구에는 어떤 근거가 있을까?",
  scenes: [
    {
      label: "출발",
      title: "고지서는 왜 민에게 왔을까?",
      subtitle: "(가정) 2월 1일부터 시행한 규칙",
      diagram: diagram(0, "민의 운전", [
        "2월 1일 시행", "A도로 규칙", "시속 50km", "2월 10일", "시속 62km",
      ]),
      takeaway: "규칙은 **2월 1일**부터 시행됐다. 민은 언제 달렸을까?",
      narration: "한 도시가 1월 1일에 규칙을 공개하고 2월 1일부터 시행했다. A도로에서 시속 50km를 넘으면 10만 원을 부과한다. 민은 2월 10일에 시속 62km로 이 길을 달렸다.",
      mentions: ["2월 1일", "2월 10일"],
    },
    {
      label: "1부",
      title: "시청과 담당자의 요구를 가른다",
      subtitle: "1부 · 문장과 사건 (가정)",
      diagram: diagram(1, "돈을 낼 이유", [
        "10만 원", "시청 고지서", "속도 위반", "개인 문자", "자기 계좌",
      ]),
      takeaway: "**개인 문자**로 돈을 요구한 근거도 고지서와 같을까?",
      narration: "시청 명의의 고지서와 담당자가 자기 계좌로 보내라고 한 개인 문자가 왔다. 두 요구 모두 불이익을 내세운다. 어느 쪽에 근거가 있는지 알려면 규칙을 정한 권한과 부과 절차를 확인해야 한다.",
      mentions: ["개인 문자", "고지서"],
    },
    {
      label: "정리",
      title: "약속하지 않은 사람이라면",
      subtitle: "정리 · 권리와 책임 (가정)",
      diagram: diagram(2, "상대가 달라진다", [
        "물건 인도", "계약", "약속한 상대", "소유권", "제삼자",
      ]),
      takeaway: "**계약**에 없는 제삼자에게 소유권은 어떻게 미칠까?",
      narration: "물건을 넘기기로 약속한 사람에게 이행을 요구할 때는 계약을 본다. 그 물건을 다른 사람이 가져갔다면 소유권이 누구에게까지 미치는지도 따져야 한다.",
      mentions: ["계약", "소유권"],
    },
  ],
};
