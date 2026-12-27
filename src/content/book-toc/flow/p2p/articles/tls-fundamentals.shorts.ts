// 장면 1 overview, 장면 2 handshake, 장면 3 key-schedule, 장면 4 record-protocol
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 발견과 연결", "연결과 전송", "TLS 연결"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-tls",
  tag: "TLS 연결",
  question: "통신 상대를 어떻게 확인할까?",
  scenes: [
    {
      label: "연결",
      title: "먼저 접속할 이름을 정한다",
      subtitle: "예시는 새 로그인 요청이다",
      diagram: trace(
        ["파일 한 조각", "상대 확인"], ["브라우저", "URL 읽기"],
        ["api.example", "기준 이름"], ["핸드셰이크", "상대 확인"],
        ["로그인 요청", "전송 준비"]),
      takeaway: "브라우저가 **api.example**을 기준으로 삼는다",
      narration: "파일을 주고받기 전과 마찬가지로 로그인 요청에서도 상대 확인이 먼저다. 브라우저는 URL에서 api.example을 얻고 핸드셰이크로 서버를 확인한다.",
      mentions: ["브라우저", "api.example", "핸드셰이크"],
    },
    {
      label: "확인",
      title: "주고받은 메시지를 대조한다",
      subtitle: "재시도와 사전 공유 키가 없는 예",
      diagram: trace(
        ["파일 한 조각", "서버 인증"], ["공개값", "X25519"],
        ["브라우저", "인증서 대조"], ["서명", "기록 검증"],
        ["Finished", "양쪽 확인"]),
      takeaway: "이름과 서명을 검증하고 **Finished**를 확인한다",
      narration: "양쪽은 X25519 공개값을 교환한다. 브라우저가 인증서의 이름과 서명을 확인하고 양쪽이 Finished로 협상 결과를 맞춰 본다.",
      mentions: ["공개값", "브라우저", "서명", "Finished"],
    },
    {
      label: "방향",
      title: "서버와 브라우저가 보낼 키를 나눈다",
      subtitle: "같은 협상 기록에서 두 방향으로",
      diagram: trace(
        ["파일 한 조각", "전송 준비"], ["공유 비밀값", "키 스케줄"],
        ["서버 전송", "s ap traffic"], ["브라우저 전송", "c ap traffic"],
        ["방향별 결과", "키와 IV"]),
      takeaway: "같은 기록에 **방향별 이름**을 붙인다",
      narration: "공유 비밀값에서 출발해 서버 전송에는 s ap traffic, 브라우저 전송에는 c ap traffic을 쓴다. 각 방향에 필요한 키와 IV를 따로 얻는다.",
      mentions: ["공유 비밀값", "서버 전송", "브라우저 전송"],
    },
    {
      label: "레코드",
      title: "여섯 번째 응답 레코드를 보호한다",
      subtitle: "서버가 같은 키로 순번 0부터 전송",
      diagram: trace(
        ["파일 한 조각", "응답 전송"], ["순번 5", "64비트"],
        ["왼쪽 0 채움", "12바이트"], ["서버 IV", "XOR"],
        ["논스", "여섯 번째"], ["AEAD", "내용과 태그"]),
      takeaway: "**순번 5**가 이 키의 여섯 번째 레코드다",
      narration: "서버는 순번 5를 12바이트로 늘려 서버 IV와 XOR한다. 이렇게 얻은 논스로 AEAD가 내용을 보호하고 헤더까지 인증한다.",
      mentions: ["순번 5", "서버 IV", "논스", "AEAD"],
    },
  ],
};
