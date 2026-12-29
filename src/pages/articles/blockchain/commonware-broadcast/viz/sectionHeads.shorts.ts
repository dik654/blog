import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const JOIN: ShortExplainerSpec = {
  id: "bc145-sjoin",
  tag: "요청 접수",
  question: "수신함이 요청을 받았을까?",
  scenes: [
    {
      label: "여유",
      title: "수신함 용량에 여유가 있다",
      subtitle: "Alice 노드에서 확인한 내용",
      diagram: trace([["전파 요청", "받는 사람과 항목"], ["수신함", "용량 안에 접수"], ["Ok", "처리 가능"], ["Bob의 수신", "아직 모름"]]),
      takeaway: "**Ok**가 알려 주는 것은 요청을 접수한 쪽의 상태다",
      narration: "전파 요청이 수신함에 들어가면 Ok를 반환한다. 로컬에서 수락한 사실은 확인했지만 Bob의 수신 여부는 알 수 없다.",
      mentions: ["전파 요청", "수신함", "Bob의 수신"],
    },
    {
      label: "초과",
      title: "용량을 넘긴 요청도 보관할 수 있다",
      subtitle: "초과분을 보관하는 규칙이 적용된 경우",
      diagram: trace([["용량 초과", "설정한 한도 초과"], ["초과분 처리", "요청 보관"], ["Backoff", "로컬 부하"], ["accepted()", "참"]]),
      takeaway: "**Backoff**도 초과분을 보관한 경우이므로 요청은 접수됐다",
      narration: "용량 초과 뒤에 초과분 처리 규칙이 이 요청을 보관했다. 이때 돌아오는 Backoff도 accepted()를 부르면 참이다.",
      mentions: ["용량 초과", "초과분 처리", "Backoff", "accepted()"],
    },
    {
      label: "종료",
      title: "수신함이 닫혔다면 더 처리할 수 없다",
      subtitle: "세 반환값 중 유일하게 접수하지 못하는 경우",
      diagram: trace([["전파 요청", "같은 명령"], ["수신함", "이미 종료"], ["Closed", "접수 실패"], ["accepted()", "거짓"]]),
      takeaway: "**Closed**는 보낼 요청을 로컬에서 처리할 수 없다는 뜻이다",
      narration: "이번 전파 요청은 수신함이 닫힌 뒤에 왔다. Closed를 받으면 accepted()는 거짓이다.",
      mentions: ["전파 요청", "수신함", "Closed", "accepted()"],
    },
  ],
};

export const ENGINE: ShortExplainerSpec = {
  id: "bc145-sengine",
  tag: "두 노드",
  question: "엔진에서 무슨 일이 생길까?",
  scenes: [
    {
      label: "입력",
      title: "하나의 반복문이 세 종류의 입력을 기다린다",
      subtitle: "매번 준비된 이벤트를 처리",
      diagram: trace([["엔진", "세 입력 대기"], ["로컬 수신함", "명령 꺼냄"], ["상대 목록", "변경 사항 수신"], ["네트워크", "프레임 수신"]]),
      takeaway: "**엔진**은 어느 입력이 들어왔는지 구분해 처리한다",
      narration: "상대 목록 갱신과 로컬 수신함의 명령, 네트워크로 받은 프레임은 같은 반복문의 서로 다른 입력이다. 엔진은 준비된 이벤트를 처리하므로 그림과 다른 순서로 들어와도 된다.",
      mentions: ["상대 목록", "로컬 수신함", "네트워크", "엔진"],
    },
    {
      label: "전송",
      title: "Alice의 수신함에서 명령을 꺼냈다",
      subtitle: "전파 요청을 처리하는 경우",
      diagram: trace([["전파 명령", "수신함에서 꺼냄"], ["요약값 d7", "로컬 캐시 처리"], ["send_ref", "전송 시도"], ["확인 응답", "따로 기다리지 않음"]]),
      takeaway: "**send_ref**를 호출해도 상대 앱이 받았다는 확인 응답은 기다리지 않는다",
      narration: "전파 명령을 꺼낸 뒤 요약값 d7에 해당하는 항목을 로컬 캐시 경로에 넣는다. 그 뒤에 send_ref로 전송을 시도한다.",
      mentions: ["전파 명령", "요약값 d7", "send_ref"],
    },
    {
      label: "수신",
      title: "Bob의 엔진에서 d7을 다시 구한다",
      subtitle: "프레임 해석에 성공한 경우",
      diagram: trace([["프레임", "상대 정보 포함"], ["Codec", "메시지 해석"], ["요약값 d7", "같은 대기자 찾기"], ["구독자", "항목 수신"]]),
      takeaway: "**구독자**는 이 단계에서 자료형에 맞는 항목을 받는다",
      narration: "프레임이 오면 Codec으로 메시지를 읽는다. 요약값 d7을 다시 구해 그 값을 기다리던 구독자에게 항목을 보낸다.",
      mentions: ["프레임", "Codec", "요약값 d7", "구독자"],
    },
  ],
};

export const SOURCE: ShortExplainerSpec = {
  id: "bc145-ssource",
  tag: "코드 근거",
  question: "어디에서 확인할까?",
  scenes: [
    {
      label: "접수",
      title: "전파 요청이 돌려주는 값을 확인한다",
      subtitle: "공식 Broadcaster 인터페이스",
      diagram: trace([["v2026.9.0", "고정한 버전"], ["수신자 목록", "전파 대상"], ["Codec", "보낼 메시지"], ["Feedback", "로컬 접수 여부"]]),
      takeaway: "**Feedback**으로는 원격 수신 여부를 알 수 없다",
      narration: "v2026.9.0에서 수신자 목록과 Codec 메시지를 넘긴다. 이 호출은 Feedback으로 자기 노드의 접수 여부만 알려 준다.",
      mentions: ["v2026.9.0", "수신자 목록", "Codec", "Feedback"],
    },
    {
      label: "조회",
      title: "버퍼의 두 조회 방식을 비교한다",
      subtitle: "같은 요약값이 아직 없을 때",
      diagram: trace([["요약값 d7", "캐시에 없음"], ["get", "None으로 종료"], ["subscribe", "응답 대기"], ["d7 도착", "구독자에게 전달"]]),
      takeaway: "**subscribe**는 캐시에 없는 항목도 나중에 받을 수 있다",
      narration: "요약값 d7로 get을 부르면 현재 있는 값만 조회한다. 같은 값으로 subscribe를 호출하면 d7 도착 때까지 기다릴 수 있다.",
      mentions: ["요약값 d7", "subscribe", "d7 도착"],
    },
    {
      label: "구현",
      title: "구독 응답 뒤에 보관 자격을 확인한다",
      subtitle: "2026-10-30에 고정한 코드",
      diagram: trace([["d476a236", "커밋 기준"], ["엔진", "메시지 처리"], ["구독 응답", "먼저 전달"], ["보관 검사", "상대 목록 확인"], ["참조 수", "제거 시점 결정"]]),
      takeaway: "**보관 검사**에서 거절돼도 이미 응답한 구독자가 있을 수 있다",
      narration: "d476a236에서 엔진은 구독 응답을 보내고 나서 보관 검사를 한다. 캐시에 넣은 항목은 이후 참조 수가 0이 되면 지운다.",
      mentions: ["d476a236", "엔진", "구독 응답", "보관 검사", "참조 수"],
    },
  ],
};

export const ASK: ShortExplainerSpec = {
  id: "bc145-sask",
  tag: "다시 보기",
  question: "d7을 누가 받았을까?",
  scenes: [
    {
      label: "접수",
      title: "Alice가 Ok를 받았다",
      subtitle: "남은 일부터 찾아본다",
      diagram: trace([["요청 접수", "로컬에서 성공"], ["엔진", "전송 시도"], ["Bob의 노드", "메시지 해석"], ["대기 응답", "여기까지 확인"]]),
      takeaway: "**요청 접수**만 보고 Bob의 수신을 단정할 수 없다",
      narration: "요청 접수 뒤에 엔진이 전송을 시도한다. Bob의 노드에서 메시지를 해석해 대기 응답이 왔는지 따로 본다.",
      mentions: ["요청 접수", "엔진", "Bob의 노드", "대기 응답"],
    },
    {
      label: "시점",
      title: "지금 없으면 나중에 받을 수 있을까?",
      subtitle: "요약값으로 부르는 두 함수",
      diagram: trace([["d7", "아직 없음"], ["get", "한 번 조회"], ["subscribe", "다음 도착까지"], ["구독 응답", "d7 수신"]]),
      takeaway: "현재 값만 묻는 **get**은 미래의 구독 응답을 기다리지 않는다",
      narration: "d7이 아직 없으면 get은 조회를 마치고 돌아간다. subscribe는 나중에 d7이 올 때까지 기다려 구독 응답을 받을 수 있다.",
      mentions: ["d7", "subscribe", "구독 응답"],
    },
    {
      label: "잔류",
      title: "두 곳이 참조하는데 한 곳에서 밀려났다면?",
      subtitle: "캐시 보관이 가능한 두 상대",
      diagram: trace([["A와 B", "d7을 둘 다 참조"], ["참조 수 2", "공유 원문 하나"], ["A에서 삭제", "참조 수 1"], ["B에 남음", "원문 유지"]]),
      takeaway: "**A에서 삭제**해도 B에 남은 참조가 원문을 지킨다",
      narration: "A와 B가 같은 항목을 참조하면 참조 수 2로 시작한다. A에서 삭제한 뒤에도 B에 남은 하나 때문에 원문은 유지된다.",
      mentions: ["A와 B", "참조 수 2", "A에서 삭제"],
    },
  ],
};

export const BACK: ShortExplainerSpec = {
  id: "bc145-sback",
  tag: "원문 찾기",
  question: "세 기록이 언제 달라질까?",
  scenes: [
    {
      label: "발신",
      title: "접수 결과가 남는 곳은 Alice 쪽이다",
      subtitle: "메시지 한 건을 전파하는 경로",
      diagram: trace([["Alice의 앱", "요청 제출"], ["수신함", "명령 접수"], ["Feedback", "Ok"], ["엔진", "전송 시도"]]),
      takeaway: "**Feedback**으로 확인한 접수 시각과 전송 시각은 따로 기록한다",
      narration: "Alice의 앱은 수신함으로 보낸 요청에 대해 Feedback을 받는다. 엔진은 명령을 꺼내 전송을 시도한다.",
      mentions: ["Alice의 앱", "수신함", "Feedback", "엔진"],
    },
    {
      label: "수신",
      title: "Bob의 기록은 응답을 받은 시점에 생긴다",
      subtitle: "원문을 해석한 경우",
      diagram: trace([["Bob의 엔진", "프레임 수신"], ["해석 성공", "메시지 복원"], ["요약값 d7", "대기 목록 확인"], ["구독자", "항목 수신"]]),
      takeaway: "**구독자**가 받은 항목에는 발신자 공개키가 따로 들어 있지 않다",
      narration: "Bob의 엔진은 해석 성공 뒤에 요약값 d7을 계산한다. 같은 값을 기다리던 구독자에게 항목을 보낸다.",
      mentions: ["Bob의 엔진", "해석 성공", "요약값 d7", "구독자"],
    },
    {
      label: "보관",
      title: "나중에 같은 항목을 꺼낼 수 있을까?",
      subtitle: "보관 자격과 남은 참조를 차례로 확인",
      diagram: trace([["보관 자격", "현재 목록에 포함"], ["상대의 큐", "용량까지 유지"], ["공유 원문", "캐시에 보관"], ["참조 수 0", "원문 제거"]]),
      takeaway: "**공유 원문**을 영구 보관하려면 캐시와 별도의 저장 절차가 필요하다",
      narration: "보관 자격이 확인되면 상대의 큐에 요약값이 들어간다. 공유 원문은 참조 수 0이 될 때 사라진다.",
      mentions: ["보관 자격", "상대의 큐", "공유 원문", "참조 수 0"],
    },
  ],
};
