import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P › 2권 요청과 수신 › 파일 조각 · 도입 뒤 3장 공지와 요청 → 4장 수신과 검증
const diagram = pieceDiagram([
  { label: "공지와 요청", before: "보고서 공지", after: "A·B·C 수신" },
  { label: "수신과 검증", before: "첫 블록 도착", after: "조각 확인", payload: true },
], {
  path: ["P2P", "2권 요청과 수신", "파일 조각"],
  origin: { x: 222, y: 99 },
});

export const P2P_DATA_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-data",
  tag: "2부 파일 조각",
  question: "받은 조각을 바로 읽어도 될까?",
  scenes: [
    {
      label: "출발",
      title: "앨리스가 준비한 보고서를 찾는다",
      subtitle: "파일 한 조각으로 보는 파일 조각",
      diagram: diagram(0, "보고서를 기다린다", [
        "밥의 저장소", "보이는 것", "새 버전 공지", "없는 것", "요청한 블록",
      ]),
      takeaway: "**새 버전 공지**를 받아도 아직 블록은 없다.",
      narration: "밥은 공지를 확인하고 블록을 요청한다. 실제 전송 뒤 필요한 내용을 다 받았는지 확인하는 단위는 전송 방식에 따라 다르다.",
      mentions: ["새 버전 공지"],
    },
    {
      label: "3장",
      title: "블록 A에 두 링크가 있다",
      subtitle: "3장 · 공지와 요청",
      diagram: diagram(1, "이름을 따라간다", [
        "A를 확인한 뒤", "첫 링크", "B 요청", "둘째 링크", "C 요청",
      ]),
      takeaway: "A에 적힌 두 링크를 읽어 **B**와 C도 요청한다.",
      narration: "밥은 보고서의 첫 블록 A에 적힌 이름을 확인한다. 연결된 B와 C를 받은 뒤 각각이 요청한 내용인지 확인하고 함께 보존한다.",
      mentions: ["B"],
    },
    {
      label: "4장",
      title: "BitTorrent의 첫 조각",
      subtitle: "4장 · 수신과 검증",
      diagram: diagram(2, "읽을 수 있는가", [
        "256 KiB 한 조각", "블록 한 개", "16 KiB", "필요한 블록", "16개",
      ]),
      takeaway: "**16개**를 모아 한 조각을 확인한 뒤 읽는다.",
      narration: "본문의 BitTorrent 사례는 16 KiB씩 요청해 첫 256 KiB 조각을 채운다. 패킷을 받았다는 사실만으로 그 파일 조각이 맞는지 알 수 없다.",
      mentions: ["16개"],
    },
  ],
};
