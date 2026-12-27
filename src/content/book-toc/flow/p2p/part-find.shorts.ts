import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P › 1권 발견과 연결 › 피어 후보 · 도입 뒤 1장 거리와 신뢰 → 2장 주소 확인
const diagram = pieceDiagram([
  { label: "거리와 신뢰", before: "거리표", after: "가까운 후보" },
  { label: "주소 확인", before: "응답 목록", after: "접속 후보 16개" },
], {
  path: ["P2P", "1권 발견과 연결", "피어 후보"],
  origin: { x: 222, y: 25 },
});

export const P2P_FIND_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-find",
  tag: "1부 피어 후보",
  question: "주소록이 비어 있는 자리는 어떻게 채울까?",
  scenes: [
    {
      label: "출발",
      title: "연락처를 이웃과 나눠 가진다",
      subtitle: "파일 한 조각으로 보는 피어 후보",
      diagram: diagram(0, "이웃에게 묻는다", [
        "한 피어가 아는 정보", "처음 아는 곳", "일부 이웃", "그다음 후보", "이웃이 아는 곳",
      ]),
      takeaway: "**일부 이웃**만 알아도 새 연락처를 물을 수 있다.",
      narration: "찾으려는 대상에 가까운 연락처를 골라 묻는다. 받은 이름과 주소에 대해서도 각각 확인할 일이 있다.",
      mentions: ["일부 이웃"],
    },
    {
      label: "1장",
      title: "13과 2 중 누가 더 가까울까?",
      subtitle: "1장 · 거리와 신뢰",
      diagram: diagram(1, "번호를 비교한다", [
        "식별자로 잰 거리", "P1", "13", "P2", "2",
      ]),
      takeaway: "이 거리표에서는 **P2**가 P1보다 가깝다.",
      narration: "두 피어의 식별자를 비교한 거리다. 거리가 2인 연락처가 13인 연락처보다 가깝다. 여럿을 알고 있어도 신뢰할 근거를 함께 살핀다.",
      mentions: ["P2"],
    },
    {
      label: "2장",
      title: "두 번에 걸쳐 온 답",
      subtitle: "2장 · 주소 확인",
      diagram: diagram(2, "주소를 확인한다", [
        "discv4 본문 사례", "첫 응답", "12개", "다음 응답", "4개",
      ]),
      takeaway: "**12개**와 4개의 연락처를 합쳐 16개를 얻는다.",
      narration: "기다린 응답에서 주소를 모았다. 이 주소들은 다음에 연락할 후보이고 자료를 보내 달라고 할 연결을 열려면 상대를 별도로 확인해야 한다.",
      mentions: ["12개"],
    },
  ],
};
