import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// P2P › 2권 요청과 수신 › 연결과 스트림 · 도입 뒤 1장 상대 확인 → 2장 여러 스트림
const diagram = pieceDiagram([
  { label: "상대 확인", before: "밥의 주소", after: "상대 ID 확인" },
  { label: "여러 스트림", before: "보호된 연결", after: "서로 다른 스트림" },
], {
  path: ["P2P", "2권 요청과 수신", "연결과 스트림"],
  origin: { x: 222, y: 25 },
});

export const P2P_STACK_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-stack",
  tag: "1부 연결과 스트림",
  question: "한 연결에 무엇을 실을까?",
  scenes: [
    {
      label: "출발",
      title: "앨리스가 밥에게 자료를 요청한다",
      subtitle: "파일 한 조각으로 보는 연결과 스트림",
      diagram: diagram(0, "요청 한 건", [
        "두 피어", "앨리스", "요청을 보냄", "밥", "조각을 건넴",
      ]),
      takeaway: "**앨리스**가 기대한 상대가 실제로 연결된 밥일까?",
      narration: "앨리스가 알던 주소로 통신을 시작한다. 연결 뒤 상대의 식별자를 확인하고 요청과 응답에 쓸 스트림을 연다.",
      mentions: ["앨리스"],
    },
    {
      label: "1장",
      title: "주소에서 연결까지 걸린 시간",
      subtitle: "1장 · 상대 확인",
      diagram: diagram(1, "상대가 맞을까", [
        "설명용 시간", "소켓 연결", "28.4ms", "사용 준비", "49.4ms",
      ]),
      takeaway: "**소켓 연결** 뒤에 밥을 확인하고 스트림을 준비한다.",
      narration: "주소와 TCP 소켓을 준비한 뒤 Noise로 상대를 확인하고 Yamux로 스트림을 쓸 수 있게 한다. 본문이 가정한 시간으로 28.4밀리초에 17밀리초와 4밀리초를 더한다.",
      mentions: ["소켓 연결"],
    },
    {
      label: "2장",
      title: "긴 자료와 짧은 응답",
      subtitle: "2장 · 여러 스트림",
      diagram: diagram(2, "스트림을 나눈다", [
        "Yamux 예", "1번 스트림", "200 KiB 수신", "3번 스트림", "확인 메시지",
      ]),
      takeaway: "블록을 받는 중에도 **3번 스트림**으로 답을 보낸다.",
      narration: "Yamux 사례에서는 두 스트림이 TCP 연결 하나를 함께 쓴다. QUIC 사례에서는 라이브러리가 스트림을 바로 제공한다.",
      mentions: ["3번 스트림"],
    },
  ],
};
