import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 2권 요청과 수신 › 연결과 스트림 › 여러 스트림 · 도입 뒤 2.1 Yamux → 2.2 QUIC 연결
const diagram = pieceDiagram([
  { label: "Yamux", before: "한 TCP 연결", after: "1번과 3번", payload: true },
  { label: "QUIC 연결", before: "밥의 주소", after: "인증된 연결" },
], {
  path: ["2권 요청과 수신", "연결과 스트림", "여러 스트림"],
  origin: { x: 222, y: 99 },
});

export const P2P_STREAMS_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-streams",
  tag: "2장 여러 스트림",
  question: "한 연결에서 두 일을 할 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "큰 블록을 받으며 짧은 답을 보낸다",
      subtitle: "본문의 예시로 보는 여러 스트림",
      diagram: diagram(0, "두 종류의 자료", [
        "같은 연결", "첫 자료", "200 KiB 블록", "둘째 자료", "확인 메시지",
      ]),
      takeaway: "**200 KiB 블록**을 다 받기 전에 확인 메시지를 보낼 수 있을까?",
      narration: "한 연결에서 큰 조각과 짧은 확인 메시지가 오가는 모습을 TCP와 QUIC 경로에서 각각 살핀다.",
      mentions: ["200 KiB 블록"],
    },
    {
      label: "Yamux",
      title: "큰 조각과 짧은 답이 오간다",
      subtitle: "2.1 · Yamux",
      diagram: diagram(1, "자료를 나눈다", [
        "같은 연결에서", "1번 스트림", "200 KiB 블록", "3번 스트림", "짧은 확인 메시지",
      ]),
      takeaway: "**1번 스트림**에서 조각을 받으며 3번으로 확인 메시지를 보낸다.",
      narration: "Yamux가 보호된 TCP 연결을 여러 스트림으로 나눈다. 한 스트림이 기다리는 동안 다른 스트림은 진행할 수 있다. 두 스트림 모두 같은 연결을 쓰므로 연결 자체가 멈추면 함께 멈춘다.",
      mentions: ["1번 스트림"],
    },
    {
      label: "QUIC 연결",
      title: "QUIC에서 요청을 보낸다",
      subtitle: "2.2 · QUIC 연결",
      diagram: diagram(2, "스트림을 연다", [
        "QUIC 연결 뒤", "라이브러리", "상대 ID 확인", "애플리케이션", "CID A 대조",
      ]),
      takeaway: "스트림을 열어도 받은 내용은 **CID A**와 다시 대조한다.",
      narration: "QUIC 라이브러리가 인증한 피어의 식별자를 주소에서 기대한 밥과 맞춘다. 정한 프로토콜로 요청을 보낸 뒤에는 돌아온 자료가 요청했던 블록인지 확인한다.",
      mentions: ["CID A"],
    },
  ],
};
