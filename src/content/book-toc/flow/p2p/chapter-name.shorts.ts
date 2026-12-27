import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 1권 발견과 연결 › 경로와 소식 › 소식과 내용 · 도입 뒤 4.1 소식 전파 → 4.2 내용 주소
const diagram = pieceDiagram([
  { label: "소식 전파", before: "소식 번호 m42", after: "빠진 소식 요청" },
  { label: "내용 주소", before: "hello", after: "CID와 대조" },
], {
  path: ["1권 발견과 연결", "경로와 소식", "소식과 내용"],
  origin: { x: 222, y: 99 },
});

export const P2P_NAME_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-name",
  tag: "4장 소식과 내용",
  question: "소식과 조각은 어떻게 구별할까?",
  scenes: [
    {
      label: "출발",
      title: "이웃에게서 m42가 왔다",
      subtitle: "본문의 예시로 보는 소식과 내용",
      diagram: diagram(0, "이름 두 가지", [
        "서로 다른 이름", "m42", "소식 번호", "CID", "내용의 이름",
      ]),
      takeaway: "**m42**와 CID로 각각 무엇을 확인할까?",
      narration: "이웃이 나눠 보낸 소식에 붙은 번호와 실제 파일 조각의 내용을 가리키는 이름을 구분한다.",
      mentions: ["m42"],
    },
    {
      label: "소식 전파",
      title: "이웃이 m42를 갖고 있다",
      subtitle: "4.1 · 소식 전파",
      diagram: diagram(1, "이미 봤을까", [
        "같은 소식 번호", "이미 받았다면", "중복으로 처리", "아직 없다면", "m42 요청",
      ]),
      takeaway: "번호만 알고 내용이 없다면 **m42**를 요청한다.",
      narration: "이웃이 공지한 소식 번호를 저장해 둔 목록과 비교한다. 없던 소식이라면 요청하고 내용을 확인한다. 소식이 퍼졌다는 사실과 그 소식에 든 파일을 받았다는 사실은 다르다.",
      mentions: ["m42"],
    },
    {
      label: "내용 주소",
      title: "느낌표 하나가 더 왔다",
      subtitle: "4.2 · 내용 주소",
      diagram: diagram(2, "받은 내용을 본다", [
        "원문은 hello", "hello 수신", "기대와 일치", "hello! 수신", "다른 내용",
      ]),
      takeaway: "**hello!**는 요청한 hello와 다른 내용이다.",
      narration: "원문의 hello는 다섯 바이트다. 같은 형식으로 내용을 식별하는 CID를 라이브러리로 확인하면 느낌표를 붙인 응답은 일치하지 않는다. 제공자의 위치와 받은 내용은 별개로 확인한다.",
      mentions: ["hello!"],
    },
  ],
};
