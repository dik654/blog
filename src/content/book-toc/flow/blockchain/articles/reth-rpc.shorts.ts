// 장면 1 overview, 장면 2 case, 장면 3 public-boundary, 장면 4 public-read, 장면 5 engine-boundary, 장면 6 engine-request, 장면 7 canonical-handoff, 장면 8 failure-boundary, 장면 9 evidence, 장면 10 self-check
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "10장 조회 결과"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc67-main", tag: "조회 입구", question: "잔액이 언제 바뀔까?",
  scenes: [
    {
      label: "두 입구", title: "합의 측은 후보를 검증해 달라고 한다", subtitle: "같은 노드에 무엇을 물었을까?",
      diagram: { ...draw([["외부 요청", "두 건"], ["지갑", "잔액 조회"], ["합의 측", "후보 검증"], ["노드 응답", "금액과 판정"]]), zoom },
      takeaway: "노드 응답은 금액과 판정으로 나뉜다",
      narration: "지갑은 계정 A의 잔액을 묻는다. 합의 클라이언트는 A가 B에게 10 ETH를 보낸 거래가 든 후보를 검증해 달라고 한다. 노드 응답으로 지갑은 100 ETH를, 합의 측은 VALID를 받는다. 아직 새 기준 블록을 선택하지 않았다.",
      mentions: ["지갑", "합의 측", "노드 응답", "금액과 판정"],
    },
    {
      label: "송금", title: "요청 42는 다음 후보를 가리킨다", subtitle: "번호 17과 42가 뜻하는 것은?",
      diagram: { ...draw([["송금액", "10 ETH"], ["요청 17", "A의 잔액"], ["요청 42", "후보 1,001"], ["요청 번호", "응답 연결"]]), zoom },
      takeaway: "요청 번호는 답을 찾을 때 쓴다",
      narration: "요청 17의 기준은 현재 선택한 블록 1,000이다. A는 100 ETH를, B는 0 ETH를 갖고 있다. 요청 번호는 각각의 응답을 찾아 연결할 때 쓴다. 어느 블록을 기준으로 삼을지는 이 번호로 정하지 않는다.",
      mentions: ["요청 17", "요청 번호"],
    },
    {
      label: "공개", title: "등록 기능에서 호출 대상을 찾는다", subtitle: "공개 기능은 무엇이 정할까?",
      diagram: { ...draw([["서버 설정", "전송 방식"], ["연결 허용", "HTTP"], ["등록 기능", "Eth"], ["허용된 조회", "잔액"]]), zoom },
      takeaway: "허용된 조회에 잔액 읽기가 있다",
      narration: "HTTP의 연결 허용 여부를 확인한다. 웹소켓은 별도 설정을 따른다. 허용된 조회는 해당 메서드로 보낸다. 합의 전용 메서드가 자동으로 여기에 등록되지는 않는다.",
      mentions: ["연결 허용", "HTTP", "허용된 조회", "잔액"],
    },
    {
      label: "시점", title: "같은 시점에서 계정 확인을 한다", subtitle: "최신 잔액이라고 하면 어느 블록일까?",
      diagram: { ...draw([["조회 조건", "latest"], ["기준 시점", "1,000"], ["계정 확인", "A"], ["조회 결과", "100 ETH"]]), zoom },
      takeaway: "조회 결과는 여전히 100 ETH다",
      narration: "기준 시점을 고를 때 latest는 지금 반영한 체인의 끝을 가리킨다. 이때는 1,000이다. 조회 결과를 ETH 단위로 읽으면 100 ETH다. 응답의 번호는 처음 보낸 17이다.",
      mentions: ["latest", "기준 시점", "1,000", "조회 결과", "100 ETH"],
    },
    {
      label: "인증", title: "토큰 확인을 마친다", subtitle: "먼저 확인하는 것은 무엇일까?",
      diagram: { ...draw([["엔진 요청", "번호 42"], ["전용 입구", "별도 포트"], ["토큰 확인", "JWT"], ["요청 해석", "통과 뒤"]]), zoom },
      takeaway: "통과 뒤에 요청 해석을 시작한다",
      narration: "전용 입구는 공개 조회와 별도 포트를 쓴다. HTTP 요청이 오면 먼저 인증을 확인한다. 인증을 마친 뒤에야 요청 해석을 시작한다. 통신 내용의 비밀을 지키는 일은 별도다.",
      mentions: ["전용 입구", "별도 포트", "요청 해석", "통과 뒤"],
    },
    {
      label: "검증", title: "실행 비교에서 값이 맞는다", subtitle: "VALID면 선택도 끝난 걸까?",
      diagram: { ...draw([["후보 블록", "1,001"], ["입력 형식", "V4"], ["실행 비교", "헤더 일치"], ["응답 상태", "VALID"]]), zoom },
      takeaway: "응답 상태는 VALID다",
      narration: "입력 형식을 보고 현재 적용하는 규칙에 맞는 필드가 들어왔는지 확인한다. 응답 상태가 VALID여도 기준 체인의 끝이 바뀌지는 않는다. 어느 갈래를 고를지 별도 요청을 기다린다.",
      mentions: ["입력 형식", "응답 상태", "VALID"],
    },
    {
      label: "선택", title: "재조회에서 1,001을 읽는다", subtitle: "언제 새 잔액을 읽을까?",
      diagram: { ...draw([["이전 잔액", "100 ETH"], ["선택 통지", "1,001"], ["재조회", "latest"], ["새 잔액", "89.999958"]]), zoom },
      takeaway: "새 잔액은 89.999958 ETH다",
      narration: "선택 통지를 보낸 쪽은 합의 클라이언트다. 이 노드가 1,001을 새 기준으로 반영했다고 하자. 새 잔액에는 10 ETH 송금과 예시 수수료가 함께 반영됐다. 금액을 돌려주는 일은 여전히 공개 서버가 맡는다.",
      mentions: ["선택 통지", "1,001", "새 잔액", "89.999958"],
    },
    {
      label: "거절", title: "필드 오류는 검증 단계에서 멈춘다", subtitle: "어떤 이유로 실행 전에 끝날까?",
      diagram: { ...draw([["요청 검사", "세 경우"], ["인증 실패", "토큰 오류"], ["필드 오류", "버전 불일치"], ["미등록", "메서드 없음"]]), zoom },
      takeaway: "미등록 메서드도 구분한다",
      narration: "인증 실패라면 HTTP 요청을 확인하는 곳에서 멈춘다. 메서드는 실행하지 않는다. 공개 서버에서 미등록 메서드를 요청하면 찾을 수 없다고 답한다. 다른 입구로 넘기지 않는다.",
      mentions: ["인증 실패", "미등록"],
    },
    {
      label: "근거", title: "엔진 규격과 V4를 대조한다", subtitle: "무엇을 코드에서 확인할까?",
      diagram: { ...draw([["구현 기준", "v2.8.1"], ["서버 구성", "두 경로"], ["엔진 규격", "Prague"], ["현장 수치", "아직 없음"]]), zoom },
      takeaway: "현장 수치는 따로 잰다",
      narration: "서버 구성에서 전송 방식과 인증을 나눠 확인한다. 잔액을 읽는 쪽은 선택한 블록의 상태를 쓴다. 현장 수치는 따로 잰다. 실제 처리 시간과 요청 크기, 동시 요청 수, JWT 거절 비율과 처리량은 아직 모른다.",
      mentions: ["서버 구성", "현장 수치"],
    },
    {
      label: "복습", title: "계정 없음은 잔액 0이다", subtitle: "잔액 0은 오류일까?",
      diagram: { ...draw([["같은 질문", "잔액"], ["상태 존재", "읽기 성공"], ["계정 없음", "0"], ["상태 없음", "읽기 오류"]]), zoom },
      takeaway: "상태 없음은 별개다",
      narration: "상태 존재 여부부터 살핀다. 요청한 블록의 상태를 정상적으로 읽었다고 하자. 다른 경우를 보자. 과거 블록의 상태 없음으로 조회에 실패하면 오류를 돌려준다. 성공한 값 0과 구분한다.",
      mentions: ["상태 존재", "0", "상태 없음"],
    },
  ],
};
