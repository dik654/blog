import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 2권 요청과 수신 › 파일 조각 › 공지와 요청 · 도입 뒤 3.1 공지 확인 → 3.2 블록 수신
const diagram = pieceDiagram([
  { label: "공지 확인", before: "새 버전 공지", after: "필요한 CID" },
  { label: "블록 수신", before: "루트 CID A", after: "A·B·C 보존", payload: true },
], {
  path: ["2권 요청과 수신", "파일 조각", "공지와 요청"],
  origin: { x: 222, y: 25 },
});

export const P2P_FETCH_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-fetch",
  tag: "3장 공지와 요청",
  question: "보고서가 준비됐다는 소식이 왔다면?",
  scenes: [
    {
      label: "출발",
      title: "밥이 보고서 이름을 받았다",
      subtitle: "본문의 예시로 보는 공지와 요청",
      diagram: diagram(0, "내 저장소 확인", [
        "루트 블록 A", "알고 있는 것", "A의 CID", "없는 것", "A의 실제 내용",
      ]),
      takeaway: "**A의 CID**를 알지만 아직 밥의 저장소에는 A가 없다.",
      narration: "앨리스가 보고서의 새 버전을 알리자 밥은 공지를 확인하고 필요한 블록을 따로 요청한다.",
      mentions: ["A의 CID"],
    },
    {
      label: "공지 확인",
      title: "보고서의 새 버전을 알린다",
      subtitle: "3.1 · 공지 확인",
      diagram: diagram(1, "무엇이 바뀌었나", [
        "앨리스가 밥에게", "공지에 든 것", "버전과 CID", "별도로 받을 것", "실제 블록",
      ]),
      takeaway: "**버전과 CID**를 받아도 파일 조각은 따로 요청한다.",
      narration: "앨리스가 보고서의 새 버전과 내용을 가리키는 이름을 공지한다. 밥은 공지의 출처와 내용을 확인하고 해당 블록을 별도로 요청한다. 공지를 보낸 사실만으로 모든 구독자의 수신 여부를 알 수는 없다.",
      mentions: ["버전과 CID"],
    },
    {
      label: "블록 수신",
      title: "A를 받고 B와 C도 찾는다",
      subtitle: "3.2 · 블록 수신",
      diagram: diagram(2, "링크를 따른다", [
        "후보 두 곳", "P1", "응답 없음", "P2", "A를 보냄",
      ]),
      takeaway: "**P2**에서 A를 받은 뒤 A가 가리키는 B와 C도 확인한다.",
      narration: "밥의 저장소에 A가 없다. 첫 후보는 응답하지 않고 두 번째 후보인 앨리스가 A를 보낸다. 밥은 A에서 찾은 링크를 따라 B와 C도 요청한다. 확인을 마치면 세 블록을 함께 보존하도록 설정한다.",
      mentions: ["P2"],
    },
  ],
};
