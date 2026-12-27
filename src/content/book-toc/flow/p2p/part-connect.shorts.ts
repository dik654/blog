import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P › 1권 발견과 연결 › 경로와 소식 · 도입 뒤 3장 연결과 전송 → 4장 소식과 내용
const diagram = pieceDiagram([
  { label: "연결과 전송", before: "경로 후보", after: "응답을 확인" },
  { label: "소식과 내용", before: "소식 m42", after: "내용의 이름" },
], {
  path: ["P2P", "1권 발견과 연결", "경로와 소식"],
  origin: { x: 222, y: 99 },
});

export const P2P_CONNECT_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-connect",
  tag: "2부 경로와 소식",
  question: "주소와 내용의 이름은 무엇이 다를까?",
  scenes: [
    {
      label: "출발",
      title: "도착할 곳과 받을 것을 가른다",
      subtitle: "파일 한 조각으로 보는 경로와 소식",
      diagram: diagram(0, "두 가지 질문", [
        "한 블록", "어디로 갈까", "상대 주소", "무엇을 받을까", "내용의 이름",
      ]),
      takeaway: "**상대 주소**만으로는 어떤 블록을 요청할지 알 수 없다.",
      narration: "응답이 올 수 있는 경로에서 상대와 통신을 시작한다. 받은 소식이 어떤 블록을 가리키는지 읽고 요청할 내용을 정한다.",
      mentions: ["상대 주소"],
    },
    {
      label: "3장",
      title: "한 스트림의 자료가 늦어진다",
      subtitle: "3장 · 연결과 전송",
      diagram: diagram(1, "자료를 받는다", [
        "QUIC 스트림", "0번", "빈 부분 대기", "4번", "미리보기 전달",
      ]),
      takeaway: "**4번**의 미리보기는 0번의 빈 부분을 기다리지 않는다.",
      narration: "두 피어가 통신할 수 있는 경로를 정하고 보호된 연결을 맺었다. QUIC에서는 한 스트림의 누락 구간을 채우는 중에도 다른 스트림에서 순서대로 도착한 내용을 전달할 수 있다.",
      mentions: ["4번"],
    },
    {
      label: "4장",
      title: "소식은 받았는데 파일은 없다",
      subtitle: "4장 · 소식과 내용",
      diagram: diagram(2, "요청 대상을 정한다", [
        "두 가지 확인", "소식 번호", "중복인가", "내용 주소", "무엇을 찾나",
      ]),
      takeaway: "**소식 번호**로 이미 받은 소식인지 판단한다.",
      narration: "소식 번호로 중복을 거른다. 파일을 따로 요청하는 경우에는 실제로 받아야 할 내용을 가리키는 이름을 읽는다. 둘이 알려 주는 정보가 다르다.",
      mentions: ["소식 번호"],
    },
  ],
};
