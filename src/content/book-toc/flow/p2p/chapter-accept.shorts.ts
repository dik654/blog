import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 2권 요청과 수신 › 파일 조각 › 수신과 검증 · 도입 뒤 4.1 조각 검증 → 4.2 구간 읽기 → 4.3 Iroh
const diagram = pieceDiagram([
  { label: "조각 검증", before: "16 KiB씩 수신", after: "256 KiB 확인", payload: true },
  { label: "구간 읽기", before: "400 KiB부터", after: "조각 1과 2", payload: true },
  { label: "Iroh", before: "상대와 해시 H", after: "확인 뒤 공개", payload: true },
], {
  path: ["2권 요청과 수신", "파일 조각", "수신과 검증"],
  origin: { x: 222, y: 99 },
});

export const P2P_ACCEPT_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-accept",
  tag: "4장 수신과 검증",
  question: "조각을 언제 읽어도 될까?",
  scenes: [
    {
      label: "출발",
      title: "700 KiB 파일의 첫 조각",
      subtitle: "본문의 예시로 보는 수신과 검증",
      diagram: diagram(0, "첫 블록이 왔다", [
        "요청과 확인", "요청 단위", "16 KiB", "첫 조각", "256 KiB",
      ]),
      takeaway: "**16 KiB**가 도착했다. 첫 조각을 다 받았다고 해도 될까?",
      narration: "블록을 모아 조각을 확인하는 BitTorrent와 요청 권한과 수신 내용을 별도로 확인하는 Iroh 사례를 비교한다.",
      mentions: ["16 KiB"],
    },
    {
      label: "조각 검증",
      title: "열여섯 블록이 모였다",
      subtitle: "4.1 · 조각 검증",
      diagram: diagram(1, "한 조각을 모은다", [
        "700 KiB 배포 자료", "요청 한 번", "16 KiB", "첫 조각", "256 KiB",
      ]),
      takeaway: "**16 KiB**씩 열여섯 번 받아 첫 조각 전체를 확인한다.",
      narration: "700 KiB를 256 KiB씩 나누면 마지막 조각은 더 짧다. 첫 조각에 속한 블록 16개를 제자리에 모은 다음 기대한 내용과 일치하는지 라이브러리로 확인한다. 그 뒤에야 이 조각을 가진 것으로 표시한다.",
      mentions: ["16 KiB"],
    },
    {
      label: "구간 읽기",
      title: "한 구간이 두 조각에 걸친다",
      subtitle: "4.2 · 구간 읽기",
      diagram: diagram(2, "읽기를 기다린다", [
        "200 KiB 읽기", "첫 부분", "조각 1", "나머지", "조각 2",
      ]),
      takeaway: "**조각 1**과 조각 2가 각각 확인돼야 필요한 부분을 읽을 수 있다.",
      narration: "조각 번호를 0부터 센다. 400 KiB 지점에서 200 KiB를 읽으면 중간에 경계를 지난다. rqbit는 해당 조각의 내용이 확인돼야 그 부분을 기다리던 읽기 작업을 이어 간다.",
      mentions: ["조각 1"],
    },
    {
      label: "Iroh",
      title: "밥에게서 받은 파일이 맞을까?",
      subtitle: "4.3 · Iroh",
      diagram: diagram(3, "마지막 대조", [
        "Iroh와 응용 프로그램", "연결에서 확인", "밥과 통신 규약", "받은 뒤 확인", "예상 해시 H",
      ]),
      takeaway: "상대를 확인하고도 자료를 **예상 해시 H**와 대조해야 한다.",
      narration: "앨리스가 밥의 식별자와 예상 해시를 이미 알고 있다. Iroh가 상대를 인증하고 프로토콜을 합의한다. 응용 프로그램이 요청자의 권한을 확인해 자료를 보내고, 앨리스는 받은 내용이 예상 해시와 일치할 때 공개한다.",
      mentions: ["예상 해시 H"],
    },
  ],
};
