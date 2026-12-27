import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { pieceDiagram } from "./piece-diagram.ts";

// 1권 발견과 연결 › 경로와 소식 › 연결과 전송 · 도입 뒤 3.1 경로 선택 → 3.2 TLS 연결 → 3.3 QUIC 전송
const diagram = pieceDiagram([
  { label: "경로 선택", before: "외부 관측 주소", after: "왕복 확인" },
  { label: "TLS 연결", before: "상대의 인증 정보", after: "보호된 통신" },
  { label: "QUIC 전송", before: "0번에 빈 구간", after: "4번 먼저 전달", payload: true },
], {
  path: ["1권 발견과 연결", "경로와 소식", "연결과 전송"],
  origin: { x: 222, y: 25 },
});

export const P2P_LINK_FLOW_SHORT: ShortExplainerSpec = {
  id: "pp-link",
  tag: "3장 연결과 전송",
  question: "어느 길로 조각을 받을까?",
  scenes: [
    {
      label: "출발",
      title: "앨리스와 밥이 주소를 나눈다",
      subtitle: "본문의 예시로 보는 연결과 전송",
      diagram: diagram(0, "경로를 찾는다", [
        "주소와 응답", "주소를 교환", "시도할 후보", "응답이 오면", "경로 확인",
      ]),
      takeaway: "**주소를 교환**한 두 사람이 실제로 서로에게 닿을까?",
      narration: "어느 경로로 상대에게 닿는지 확인하고, 연결을 보호한 뒤 여러 스트림에서 자료를 받는 과정을 본다.",
      mentions: ["주소를 교환"],
    },
    {
      label: "경로 선택",
      title: "밖에서 보인 주소가 있다",
      subtitle: "3.1 · 경로 선택",
      diagram: diagram(1, "어디로 보낼까", [
        "주소와 경로", "관측 결과", "주소 후보", "응답 확인", "선택할 경로",
      ]),
      takeaway: "**주소 후보**를 받은 뒤 두 피어 사이에서 응답이 오는지 본다.",
      narration: "외부에서 관찰한 주소는 경로 후보를 찾는 단서다. 정상적인 연결 절차에서는 두 피어가 서로 도달할 수 있는 경로를 확인하고, 직접 연결과 중계 중 쓸 수 있는 경로를 고른다.",
      mentions: ["주소 후보"],
    },
    {
      label: "TLS 연결",
      title: "연결을 보호할 준비를 한다",
      subtitle: "3.2 · TLS 연결",
      diagram: diagram(2, "상대를 확인한다", [
        "TLS 1.3", "연결할 때", "상대 확인", "자료를 보낼 때", "통신 보호",
      ]),
      takeaway: "**TLS 1.3**으로 연결한 뒤 자료를 주고받는다.",
      narration: "본문의 예에서 TLS 라이브러리는 서버의 인증 정보를 확인하고 연결을 보호한다. 어떤 파일을 요청해도 되는지, 받은 조각이 기대한 내용과 맞는지는 애플리케이션이 따로 확인한다.",
      mentions: ["TLS 1.3"],
    },
    {
      label: "QUIC 전송",
      title: "다른 스트림은 이어진다",
      subtitle: "3.3 · QUIC 전송",
      diagram: diagram(3, "빈 곳을 기다린다", [
        "패킷 18이 빠졌을 때", "0번 스트림", "100~199 대기", "4번 스트림", "미리보기 전달",
      ]),
      takeaway: "**4번 스트림**은 0번에서 빠진 구간을 기다릴 필요가 없다.",
      narration: "패킷 18이 오지 않아 0번 스트림의 100부터 199까지가 비었다. 4번에서는 이미 이어진 미리보기를 전달할 수 있다. 패킷 25로 빈 구간을 채우면 0번도 이어진다.",
      mentions: ["4번 스트림"],
    },
  ],
};
