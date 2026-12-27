import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P › 2권 요청과 수신 · 도입 뒤 1부 연결과 스트림 → 2부 파일 조각
const diagram = pieceDiagram([
  { label: "연결과 스트림", before: "밥의 주소", after: "보호된 스트림" },
  { label: "파일 조각", before: "받은 블록", after: "내용 확인", payload: true },
], {
  path: ["P2P", "2권 요청과 수신"],
  origin: { x: 222, y: 99 },
});

export const P2P_GET_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-get",
  tag: "2권 요청과 수신",
  question: "연결 성공과 수신 완료는 어떻게 다를까?",
  scenes: [
    {
      label: "출발",
      title: "밥에게서 한 조각을 받으려 한다",
      subtitle: "파일 한 조각으로 보는 요청과 수신",
      diagram: diagram(0, "두 번의 확인", [
        "앨리스의 요청", "연결할 때", "밥의 ID 확인", "받고 나서", "내용이 맞는가",
      ]),
      takeaway: "**밥의 ID**를 확인한 뒤에도 받은 내용과 요청한 내용을 대조한다.",
      narration: "앨리스는 밥의 식별자를 알고 있다. 연결을 담당하는 라이브러리와 자료를 처리하는 응용 프로그램은 각자 무엇을 확인할까?",
      mentions: ["밥의 ID"],
    },
    {
      label: "1부",
      title: "짧은 답과 긴 자료가 오간다",
      subtitle: "1부 · 연결과 스트림",
      diagram: diagram(1, "통신을 준비한다", [
        "한 연결의 두 스트림", "1번", "200 KiB 블록", "3번", "확인 메시지",
      ]),
      takeaway: "**1번**과 3번에서 서로 다른 일을 한다.",
      narration: "상대를 확인하고 보호된 연결 위에 여러 스트림을 연 예다. 하나는 블록을 받고 하나는 짧은 확인 메시지를 주고받는다.",
      mentions: ["1번"],
    },
    {
      label: "2부",
      title: "통신이 끝난 뒤 한 번 더 본다",
      subtitle: "2부 · 파일 조각",
      diagram: diagram(2, "읽기 전에", [
        "애플리케이션의 대조", "예상한 것", "해시 H", "받은 자료", "해시를 대조",
      ]),
      takeaway: "응용 프로그램은 받은 자료를 **해시 H**와 대조한다.",
      narration: "Iroh 사례에서 앨리스는 밥의 식별자와 예상 해시을 안다. 밥의 응용 프로그램은 앨리스의 요청 권한을 확인하고 앨리스는 받은 자료가 요청한 내용과 일치하는지 확인한다.",
      mentions: ["해시 H"],
    },
  ],
};
