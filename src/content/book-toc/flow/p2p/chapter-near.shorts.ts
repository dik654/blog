import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 1권 발견과 연결 › 피어 후보 › 거리와 신뢰 · 도입 뒤 1.1 연락처 거리 → 1.2 후보 갱신 → 1.3 신뢰 점검
const diagram = pieceDiagram([
  { label: "연락처 거리", before: "거리 13", after: "구간 번호 4" },
  { label: "후보 갱신", before: "40·52·77", after: "3·11·18·40" },
  { label: "신뢰 점검", before: "서로 다른 ID", after: "독립성 확인" },
], {
  path: ["1권 발견과 연결", "피어 후보", "거리와 신뢰"],
  origin: { x: 222, y: 25 },
});

export const P2P_NEAR_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-near",
  tag: "1장 거리와 신뢰",
  question: "어느 피어에게 먼저 물을까?",
  scenes: [
    {
      label: "출발",
      title: "전체 주소록 없이 시작한다",
      subtitle: "본문의 예시로 보는 거리와 신뢰",
      diagram: diagram(0, "다음 후보", [
        "첫 연락처 세 곳", "가장 가까운 곳", "거리 40", "나머지 두 곳", "52와 77",
      ]),
      takeaway: "**거리 40**보다 가까운 연락처를 누구에게 물을까?",
      narration: "누가 파일을 갖고 있는지 모른다면 가까운 피어에게 다음 후보를 묻는다. 가까운 연락처들이 서로 독립적인지도 살핀다.",
      mentions: ["거리 40"],
    },
    {
      label: "연락처 거리",
      title: "거리 13을 어느 칸에 둘까?",
      subtitle: "1.1 · 연락처 거리",
      diagram: diagram(1, "가까움을 잰다", [
        "거리 13의 구간", "P1의 거리", "13", "P2의 거리", "2",
      ]),
      takeaway: "**거리 13**인 연락처를 구간 4에 넣는다.",
      narration: "카뎀리아는 두 식별자의 다른 비트를 기준으로 거리를 구한다. 이 예에서 P1의 거리는 13이다. 8 이상 16 미만이므로 구간 번호는 4다. 실제 통신 시간과 구분한다.",
      mentions: ["거리 13"],
    },
    {
      label: "후보 갱신",
      title: "새 답이 오면 순서를 바꾼다",
      subtitle: "1.2 · 후보 갱신",
      diagram: diagram(2, "후보를 모은다", [
        "남길 후보 네 곳", "처음 거리", "40·52·77", "나중 거리", "3·11·18·40",
      ]),
      takeaway: "가까운 순서로 네 곳을 남기니 **3·11·18·40**이다.",
      narration: "동시에 세 곳까지 묻는 예다. 거리 11과 18인 후보에 이어 거리 3인 후보도 알게 된다. 기존 목록과 합칠 때 중복을 빼고, 응답하지 않은 곳과 이미 확인한 곳도 구분한다.",
      mentions: ["3·11·18·40"],
    },
    {
      label: "신뢰 점검",
      title: "연락처는 여럿인데",
      subtitle: "1.3 · 신뢰 점검",
      diagram: diagram(3, "누가 운영할까", [
        "ID 40개", "서로 다른 이름", "40개", "운영자 수", "별도 확인",
      ]),
      takeaway: "**ID 40개**가 곧 운영자 40명을 뜻하지는 않는다.",
      narration: "가까운 연락처가 여럿이어도 각각 독립적으로 운영되는지는 알 수 없다. 신뢰할 수 있는 출처의 연락처를 유지하고 주소 분포와 응답 상태를 주기적으로 확인한다.",
      mentions: ["ID 40개"],
    },
  ],
};
