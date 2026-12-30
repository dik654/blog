// 장면 1 overview, 장면 2 handshake, 장면 3 local-submission, 장면 4 channel-quota, 장면 5 bob-receipt, 장면 6 failure-boundaries, 장면 7 evidence, 장면 8 self-check, 장면 9 return-map
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Stage = readonly [label: string, value: string];

// 맨 위는 연결 상대를 보여 준다. 아래 두 칸에서 이번에 확인한 값과 그 결과를 읽는다.
function trace(stage: Stage, result: Stage, connected = true): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "from", label: "새 연결", role: "Alice와 Bob", x: C[0], y: R[0], tone: "accent" },
    { id: "peer", label: "확인한 상대", role: connected ? "보낸 쪽 Alice" : "연결 없음", x: C[1], y: R[0], tone: "base" },
    { id: "step", label: stage[0], role: stage[1], x: C[1], y: R[1], tone: "base" },
    { id: "out", label: result[0], role: result[1], x: C[0], y: R[1], tone: "store" },
  ];
  const edges = [
    { from: "from", to: "peer" }, { from: "peer", to: "step" }, { from: "step", to: "out" },
  ];
  return {
    nodes, edges, highlight: ["out"],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.2 })),
    zoom: { path: ["1권 합의", "3부 구현 대조", "6장 원문 전파"], origin: { x: 222, y: 99 } },
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cw-p2p-receipt", tag: "상대 확인", question: "Bob이 m7을 받았다는 기록은 어디에 남을까?",
  scenes: [
    {
      label: "메시지 한 건", title: "Alice의 접수와 Bob의 수신을 나눠 읽는다", subtitle: "7번 채널을 통해 보낸 m7",
      diagram: trace(["7번 채널", "m7 전송 요청"], ["Alice 쪽 접수", "수신 여부 모름"]),
      takeaway: "**Alice 쪽 접수**만으로 Bob이 받았는지 알 수 없다",
      narration: "Alice와 Bob이 새 연결을 연다. Alice가 7번 채널로 메시지 한 건을 보낸다. 이 메시지를 m7이라고 하자. Alice 쪽에서 전송 요청을 받아도 Bob의 프로그램이 읽었는지는 아직 모른다.",
      mentions: ["Alice와 Bob", "새 연결", "7번 채널", "Alice 쪽 접수"],
    },
    {
      label: "연결", title: "연결할 상대를 양쪽에서 확인한다", subtitle: "마지막 확인까지 마치면 무엇이 준비될까?",
      diagram: trace(["상대 확인", "Syn · SynAck"], ["마지막 응답", "Ack"]),
      takeaway: "**Ack**는 연결을 열 때 주고받는 확인이다",
      narration: "Alice가 Syn을 보내고 Bob이 SynAck로 답한다. Bob이 마지막 응답인 Ack까지 확인하면 양쪽이 메시지를 주고받을 준비가 된다. m7은 아직 보내지 않았다.",
      mentions: ["Syn", "SynAck", "마지막 응답", "Ack"],
    },
    {
      label: "접수", title: "Alice가 보낸 m7은 우선 자기 노드에 들어간다", subtitle: "전송 함수가 돌려준 결과의 범위",
      diagram: trace(["전송 한도", "Bob 몫 확인"], ["전송 대기열", "m7 접수"]),
      takeaway: "전송 대기열에 들어간 뒤에도 중계가 남아 있다",
      narration: "라우터가 동작 중이라고 하자. Alice 쪽에서 크기와 Bob에게 보낼 수 있는 전송 한도를 확인한다. 전송 대기열에 넣은 m7을 중계하려면 Bob과 연결된 통로를 찾아야 한다.",
      mentions: ["전송 한도", "전송 대기열", "m7"],
    },
    {
      label: "용량", title: "두 상대에게 두 건씩 허용하면 네 칸이다", subtitle: "7번 채널에서 아무도 꺼내지 않았다면?",
      diagram: trace(["공유 수신함", "2 × 2 = 4"], ["다섯 번째", "새 도착 거절"]),
      takeaway: "**다섯 번째**가 들어오지 못해도 앞의 네 건은 남는다",
      narration: "Bob은 같은 채널로 오는 메시지를 공유 수신함 하나로 받는다. 두 상대가 한꺼번에 두 건씩 보낼 수 있는 예에서 네 칸이 찼다. 이때 다섯 번째가 오면 새로 온 한 건만 버린다.",
      mentions: ["공유 수신함", "다섯 번째"],
    },
    {
      label: "수신", title: "Bob이 꺼낸 값은 보낸 사람과 메시지다", subtitle: "수신함에 m7이 들어간 경우",
      diagram: trace(["수신 함수", "Receiver"], ["반환한 한 쌍", "공개 키와 m7"]),
      takeaway: "**반환한 한 쌍**을 보고 Bob 쪽 수신을 확인한다",
      narration: "이번에는 m7이 수신함에 들어갔다. 수신 함수가 반환한 한 쌍은 Alice의 공개 키와 m7이다. 이때 Bob의 프로그램이 메시지를 받았다고 말할 수 있다.",
      mentions: ["수신 함수", "반환한 한 쌍", "공개 키와 m7"],
    },
    {
      label: "전달 중단", title: "전달 도중 멈춘 곳을 찾는다", subtitle: "Alice가 접수한 뒤 연결이 끊겼다면?",
      diagram: trace(["중계할 때", "Bob 연결 없음"], ["Bob 쪽 기록", "m7 미수신"], false),
      takeaway: "중계할 때 연결이 없으면 m7은 Bob에게 가지 않는다",
      narration: "전송 요청은 접수됐지만 중계할 때 Bob과 연결이 끊긴 경우다. 이때는 Bob 쪽 기록에 m7이 없다. 이 결과를 Alice의 전송 함수가 수신 확인으로 돌려주지는 않는다.",
      mentions: ["중계할 때", "Bob 쪽 기록", "m7"],
    },
    {
      label: "코드", title: "어느 코드가 어떤 결과를 돌려줄까?", subtitle: "Commonware v2026.9.0",
      diagram: trace(["보내는 쪽", "Feedback"], ["받는 쪽", "Receiver"]),
      takeaway: "**Feedback**과 Receiver가 돌려주는 값은 다르다",
      narration: "보내는 쪽의 Feedback은 자기 노드의 처리 결과를 나타낸다. 받는 쪽의 Receiver는 발신자의 공개 키와 데이터를 돌려준다. 어느 쪽도 디스크 저장을 보장하지 않는다.",
      mentions: ["보내는 쪽", "Feedback", "받는 쪽", "Receiver"],
    },
    {
      label: "복습", title: "한 단어로 된 성공 기록을 다시 읽는다", subtitle: "라우터가 시작되기 전에 Ok가 나오면?",
      diagram: trace(["시작 전 요청", "라우터 대기"], ["Ok 반환", "전송한 건 없음"], false),
      takeaway: "**Ok 반환**만으로 실제 전송을 확인할 수 없다",
      narration: "시작 전 요청을 받으면 라우터에 연결된 상대가 아직 없다. 이 경우 Ok를 돌려줘도 실제로 보낼 데이터를 만들거나 대기열에 넣지 않는다.",
      mentions: ["시작 전 요청", "Ok 반환"],
    },
    {
      label: "수신 이후", title: "보낸 쪽에도 확인이 필요하다면?", subtitle: "Bob이 m7을 읽은 다음에 남는 일",
      diagram: trace(["Bob의 수신", "m7을 꺼냄"], ["별도 응답", "작업 번호 사용"]),
      takeaway: "**Bob의 수신**을 Alice가 알려면 별도 응답이 필요하다",
      narration: "Alice가 응답을 원하면 프로그램이 작업 번호로 요청과 답을 연결한다. 별도 응답도 같은 통신 경로를 거치므로 중복 처리와 시간 초과를 따로 다룬다.",
      mentions: ["Bob의 수신", "별도 응답", "작업 번호"],
    },
  ],
};
