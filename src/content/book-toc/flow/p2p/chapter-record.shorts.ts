import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 1권 발견과 연결 › 피어 후보 › 주소 확인 · 도입 뒤 2.1 discv4 → 2.2 discv5
const diagram = pieceDiagram([
  { label: "discv4", before: "연락처 16개", after: "12개와 4개" },
  { label: "discv5", before: "기록 16개", after: "분할 응답 확인" },
], {
  path: ["1권 발견과 연결", "피어 후보", "주소 확인"],
  origin: { x: 222, y: 99 },
});

export const P2P_RECORD_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-record",
  tag: "2장 주소 확인",
  question: "주소를 얻으면 연결도 된 걸까?",
  scenes: [
    {
      label: "출발",
      title: "밥이 이웃 16곳을 알려 준다",
      subtitle: "본문의 예시로 보는 주소 확인",
      diagram: diagram(0, "연락처 목록", [
        "피어 발견 결과", "얻은 것", "접속 후보", "남은 일", "실제 연결",
      ]),
      takeaway: "**접속 후보**가 16개지만 아직 조각을 받지는 않았다.",
      narration: "같은 연락처 16개를 발견 프로토콜 두 가지에서 어떻게 나눠 받는지 살핀다. 이 목록으로 얻은 것은 연결을 시도할 후보다.",
      mentions: ["접속 후보"],
    },
    {
      label: "discv4",
      title: "연락처는 두 번에 걸쳐 온다",
      subtitle: "2.1 · discv4",
      diagram: diagram(1, "응답을 모은다", [
        "본문의 discv4 예", "먼저", "12개", "나중에", "4개",
      ]),
      takeaway: "**12개와 4개**를 합쳐 연결을 시도할 후보를 얻는다.",
      narration: "본문의 구현은 한 응답에 연락처를 최대 12개 담는다. 밥이 알려 준 16개를 두 번에 나눠 받는다. 주소를 받았어도 파일을 요청할 연결은 아직 열지 않았다.",
      mentions: ["12개와 4개"],
    },
    {
      label: "discv5",
      title: "한 번에 다 들어갈까?",
      subtitle: "2.2 · discv5",
      diagram: diagram(2, "목록을 맞춘다", [
        "한 기록이 300 B일 때", "기록 16개", "4,800 B", "한 패킷 한도", "1,280 B",
      ]),
      takeaway: "기록만 **4,800 B**라면 응답이 여러 패킷으로 나뉜다.",
      narration: "노드 기록이 각각 최대 크기인 300바이트라고 하자. 16개를 담는 데 4,800바이트가 필요하다. 라이브러리가 같은 요청에 대한 응답을 모은 결과는 다음에 연락할 후보 목록이다.",
      mentions: ["4,800 B"],
    },
  ],
};
