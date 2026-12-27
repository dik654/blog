import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 2권 요청과 수신 › 연결과 스트림 › 상대 확인 · 도입 뒤 1.1 연결 관리 → 1.2 Noise → 1.3 TCP 준비
const diagram = pieceDiagram([
  { label: "연결 관리", before: "밥의 주소", after: "응답 확인" },
  { label: "Noise", before: "TCP 연결", after: "관측한 상대 ID" },
  { label: "TCP 준비", before: "소켓 28.4ms", after: "준비 49.4ms" },
], {
  path: ["2권 요청과 수신", "연결과 스트림", "상대 확인"],
  origin: { x: 222, y: 25 },
});

export const P2P_PEER_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-peer",
  tag: "1장 상대 확인",
  question: "연결한 상대가 정말 밥일까?",
  scenes: [
    {
      label: "출발",
      title: "앨리스는 밥에게 묻고 싶다",
      subtitle: "본문의 예시로 보는 상대 확인",
      diagram: diagram(0, "답을 기다린다", [
        "한 요청", "기대한 상대", "밥", "확인할 상대", "연결된 피어",
      ]),
      takeaway: "앨리스가 **기대한 상대**와 답을 보낸 피어를 대조한다.",
      narration: "앨리스가 밥의 주소를 보고 연결할 때 라이브러리가 확인한 상대와 애초에 기대한 상대를 대조한다.",
      mentions: ["기대한 상대"],
    },
    {
      label: "연결 관리",
      title: "밥에게 보낸 신호가 돌아온다",
      subtitle: "1.1 · 연결 관리",
      diagram: diagram(1, "신호를 보낸다", [
        "연결 42", "요청", "핑 번호 7", "응답", "같은 번호 7",
      ]),
      takeaway: "**연결 42**에서 보낸 핑과 돌아온 답을 번호로 맞춘다.",
      narration: "앨리스가 밥에게 핑을 보낸다. 연결별 처리기는 42번 연결에서 요청을 보내고 응답을 받는다. 상위 모듈은 응답한 피어와 결과를 애플리케이션에 전달한다.",
      mentions: ["연결 42"],
    },
    {
      label: "Noise",
      title: "Noise가 확인한 상대를 본다",
      subtitle: "1.2 · Noise",
      diagram: diagram(2, "밥과 맞을까", [
        "서로 대조할 이름", "연결 전", "기대한 밥의 ID", "인증 뒤", "관측한 상대 ID",
      ]),
      takeaway: "**관측한 상대 ID**를 원래 기대한 밥의 ID와 대조한다.",
      narration: "라이브러리의 Noise 연결이 정상적으로 끝나면 확인한 상대의 식별자와 보호된 통신 경로를 얻는다. 상위 연결 관리자는 그 식별자가 애초에 요청한 밥의 것인지 확인한다.",
      mentions: ["관측한 상대 ID"],
    },
    {
      label: "TCP 준비",
      title: "소켓이 열린 다음에도 할 일",
      subtitle: "1.3 · TCP 준비 (가정)",
      diagram: diagram(3, "소요 시간을 잰다", [
        "설명용 누적 시간", "TCP 연결", "28.4ms", "사용 준비", "49.4ms",
      ]),
      takeaway: "**TCP 연결** 뒤에 상대 확인과 스트림 준비가 이어진다.",
      narration: "주소와 소켓을 준비하는 데 0.4밀리초, TCP 연결에 28밀리초가 걸린다고 하자. Noise에 17밀리초, Yamux에 4밀리초를 더하면 49.4밀리초다. 원문의 설명용 시간이다.",
      mentions: ["TCP 연결"],
    },
  ],
};
