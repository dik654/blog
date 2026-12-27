import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P · 도입 뒤 1권 발견과 연결 → 2권 요청과 수신
const diagram = pieceDiagram([
  { label: "발견과 연결", before: "주소 후보", after: "상대와 연결" },
  { label: "요청과 수신", before: "필요한 블록", after: "A·B·C 확인", payload: true },
]);

export const P2P_BOOK_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-book",
  tag: "P2P 책 전체",
  question: "요청한 파일 조각이 맞을까?",
  scenes: [
    {
      label: "출발",
      title: "조각을 받을 상대부터 찾는다",
      subtitle: "파일 한 조각으로 보는 P2P",
      diagram: diagram(0, "처음엔 이름뿐", [
        "블록 A를 찾는 밥", "알고 있던 것", "A의 CID", "필요한 것", "블록 A의 내용",
      ]),
      takeaway: "밥은 **A의 CID**를 안다. 누가 내용을 보내 줄까?",
      narration: "밥은 보고서의 첫 블록을 가리키는 이름만 알 뿐 자기 저장소에는 그 내용이 없다. 누구에게 요청을 보낼 수 있고, 돌아온 자료를 언제 믿어도 될까?",
      mentions: ["A의 CID"],
    },
    {
      label: "1권",
      title: "같은 이름에 후보가 두 곳이다",
      subtitle: "1권 · 발견과 연결",
      diagram: diagram(1, "누가 응답할까", [
        "보유 소식을 알린 곳", "P1", "응답 없음", "P2", "앨리스가 응답",
      ]),
      takeaway: "첫 후보는 응답하지 않는다. **P2**에서 앨리스가 답했다.",
      narration: "밥은 블록을 갖고 있다는 기록에서 연락할 후보를 찾는다. 첫 후보는 응답하지 않는다. P2로 표시된 앨리스와 실제로 통신할 수 있는지 확인한다.",
      mentions: ["P2"],
    },
    {
      label: "2권",
      title: "앨리스가 보낸 A를 연다",
      subtitle: "2권 · 요청과 수신",
      diagram: diagram(2, "내용을 받는다", [
        "A에서 찾은 링크", "첫 번째", "블록 B", "두 번째", "블록 C",
      ]),
      takeaway: "**A·B·C**를 하나씩 받아 요청한 내용과 대조한다.",
      narration: "밥은 A의 내용을 확인한 뒤 그 안에서 가리킨 B와 C도 요청한다. 받은 블록이 각각의 이름에 맞는지 확인하고 세 블록을 저장소에 남긴다.",
      mentions: ["A·B·C"],
    },
  ],
};
