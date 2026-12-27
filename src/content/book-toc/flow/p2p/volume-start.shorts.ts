import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P › 1권 발견과 연결 · 도입 뒤 1부 피어 후보 → 2부 경로와 소식
const diagram = pieceDiagram([
  { label: "피어 후보", before: "거리 40부터", after: "거리 3까지" },
  { label: "경로와 소식", before: "응답한 주소", after: "연결 확인" },
], {
  path: ["P2P", "1권 발견과 연결"],
  origin: { x: 222, y: 25 },
});

export const P2P_START_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-start",
  tag: "1권 발견과 연결",
  question: "어느 피어가 응답할까?",
  scenes: [
    {
      label: "출발",
      title: "첫 연락처 세 곳을 모은다",
      subtitle: "파일 한 조각으로 보는 발견과 연결",
      diagram: diagram(0, "거리순 후보", [
        "목표와의 거리", "피어 A", "40", "피어 B와 C", "52와 77",
      ]),
      takeaway: "**피어 A**에 물으면 더 가까운 후보를 알 수 있을까?",
      narration: "중앙에 모든 주소가 모여 있지 않아도 아는 이웃이 새 연락처를 알려 줄 수 있다. 피어의 식별자와 지금 접속할 수 있는 주소는 구분해야 한다.",
      mentions: ["피어 A"],
    },
    {
      label: "1부",
      title: "가까운 후보를 다시 묻는다",
      subtitle: "1부 · 피어 후보",
      diagram: diagram(1, "목록을 고친다", [
        "탐색 예시", "먼저 알게 된 곳", "거리 11", "다음 답", "거리 3",
      ]),
      takeaway: "거리 40인 피어의 답에서 **거리 11**인 피어를 찾는다.",
      narration: "가까운 이웃에게 물어 새 연락처를 얻는다. 거리 11인 피어가 거리 3인 피어를 알려 준다. 여기서 거리는 응답이 오는 데 걸린 시간이 아니다.",
      mentions: ["거리 11"],
    },
    {
      label: "2부",
      title: "주소를 알아도 남은 확인",
      subtitle: "2부 · 경로와 소식",
      diagram: diagram(2, "통신을 시작한다", [
        "다음에 필요한 것", "연결할 때", "상대 확인", "요청할 때", "내용의 이름",
      ]),
      takeaway: "**상대 확인**을 마치고 필요한 조각의 이름을 보낸다.",
      narration: "서로 통신할 경로를 찾고 라이브러리로 연결된 상대를 확인한다. 그 뒤에야 소식에서 본 자료가 무엇인지 가려서 해당 조각을 요청할 수 있다.",
      mentions: ["상대 확인"],
    },
  ],
};
