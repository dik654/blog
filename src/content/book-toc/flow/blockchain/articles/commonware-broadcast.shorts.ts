// 장면 1 overview, 장면 2 broadcast-subscribe, 장면 3 engine-path, 장면 4 cache-eligibility, 장면 5 release, 장면 6 evidence, 장면 7 self-check, 장면 8 return-map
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
    zoom: { path: ["1권 합의", "3부 구현 대조", "6장 원문 전파"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc145",
  tag: "원문 찾기",
  question: "받은 항목은 언제 남을까?",
  scenes: [
    {
      label: "구독",
      title: "Bob이 d7을 기다린다",
      subtitle: "한 설명자의 바이트를 나타내는 요약값",
      diagram: trace([["자료 식별값", "d7이라 가정"], ["Bob의 앱", "d7 구독"], ["현재 캐시", "항목 없음"], ["대기 목록", "한 번 응답할 곳"]]),
      takeaway: "**현재 캐시**에 d7이 없으면 Bob이 응답을 받을 곳을 대기 목록에 둔다",
      narration: "설명자의 자료 식별값을 d7이라고 하자. Bob의 앱이 이 값을 구독한다. 현재 캐시에 항목이 없으므로 요청을 대기 목록에 남긴다.",
      mentions: ["자료 식별값", "Bob의 앱", "현재 캐시", "대기 목록"],
    },
    {
      label: "접수",
      title: "Alice가 보낸 요청을 수신함이 받았다",
      subtitle: "용량 안에서 접수한 경우",
      diagram: trace([["Alice", "전파 요청"], ["로컬 수신함", "명령 접수"], ["응답 Ok", "처리 예정"], ["Bob의 앱", "여전히 대기"]]),
      takeaway: "**응답 Ok**는 Alice의 로컬 수신함에 명령이 들어갔다는 뜻이다",
      narration: "Alice는 전파 요청을 보내고 로컬 수신함에서 응답 Ok를 받는다. Bob의 앱에는 아직 아무것도 도착하지 않았다.",
      mentions: ["Alice", "로컬 수신함", "응답 Ok", "Bob의 앱"],
    },
    {
      label: "전달",
      title: "대기 중인 Bob에게 원문이 도착한다",
      subtitle: "메시지 해석에 성공한 경우",
      diagram: trace([["전송 시도", "Alice의 엔진"], ["프레임 수신", "Bob의 엔진"], ["메시지 해석", "성공"], ["요약값 계산", "d7과 일치"], ["대기 요청", "같은 항목 전달"]]),
      takeaway: "**메시지 해석**과 요약값 계산을 마쳐야 대기 요청에 응답할 수 있다",
      narration: "전송 시도 뒤 Bob의 엔진은 프레임 수신과 메시지 해석을 거친다. 요약값 계산으로 d7을 얻으면 이를 기다리던 대기 요청에 항목을 보낸다.",
      mentions: ["전송 시도", "프레임 수신", "메시지 해석", "요약값 계산"],
    },
    {
      label: "보관",
      title: "d7을 공유한 두 큐에서 참조가 사라진다",
      subtitle: "보관을 허용한 상대 A와 B의 예",
      diagram: trace([["공유 원문", "d7 한 개"], ["A와 B", "참조 수 2"], ["A의 큐", "d7 제거 후 1"], ["B의 큐", "d7 제거 후 0"], ["캐시", "원문 제거"]]),
      takeaway: "**공유 원문**은 마지막 참조가 사라져야 지운다",
      narration: "A와 B가 같은 항목을 보내면 공유 원문 하나에 참조 두 개가 붙는다. A의 큐에서 빠져도 B의 큐에 남아 있으면 원문은 유지한다. 두 큐에서 모두 빠지면 캐시에서도 지운다.",
      mentions: ["A와 B", "공유 원문", "A의 큐", "B의 큐"],
    },
    {
      label: "예외",
      title: "C가 보낸 d9는 응답 뒤 캐시에서 보이지 않는다",
      subtitle: "보관 자격이 없는 발신자의 예",
      diagram: trace([["Bob", "d9를 구독"], ["C의 전송", "d9 도착"], ["대기 응답", "Bob이 받음"], ["보관 자격", "집합 밖의 C"], ["캐시 삽입", "Ineligible"]]),
      takeaway: "**대기 응답**이 끝나도 캐시 삽입은 거부될 수 있다",
      narration: "Bob이 d9를 기다릴 때 C의 전송이 도착했다. 대기 응답을 먼저 보내고 나서 보관 자격을 따져 캐시 삽입을 거부한다.",
      mentions: ["Bob", "C의 전송", "대기 응답", "보관 자격"],
    },
    {
      label: "근거",
      title: "어느 코드에서 세 결과를 확인할까?",
      subtitle: "Commonware v2026.9.0",
      diagram: trace([["Broadcaster", "로컬 응답"], ["수신함", "구독과 조회"], ["엔진", "대기 응답"], ["캐시", "보관 판단"]]),
      takeaway: "**엔진** 코드에서 대기 응답과 보관 판단의 순서를 확인한다",
      narration: "Broadcaster의 계약에서 전파 요청의 로컬 응답을 확인한다. 수신함의 구독과 조회를 대조하고 엔진에서 캐시에 남는 조건을 읽는다.",
      mentions: ["Broadcaster", "수신함", "엔진", "캐시"],
    },
    {
      label: "확인",
      title: "지금 한 번 조회하면 무엇이 나올까?",
      subtitle: "앞에서 C가 보낸 d9를 다시 조회",
      diagram: trace([["구독 완료", "Bob이 d9 수신"], ["캐시", "보관하지 않음"], ["get(d9)", "한 번 조회"], ["결과", "None"]]),
      takeaway: "앞서 **구독 완료** 응답을 받았어도 지금 조회한 결과가 비어 있을 수 있다",
      narration: "d9를 구독한 Bob은 구독 완료 응답으로 항목을 받았다. 캐시에 남지 않은 시점에 get(d9)를 부르면 결과는 None이다.",
      mentions: ["구독 완료", "캐시", "get(d9)", "결과"],
    },
    {
      label: "판단",
      title: "받은 원문을 업무에 써도 될까?",
      subtitle: "구독 반환값에는 발신자 정보가 따로 없음",
      diagram: trace([["항목 수신", "요약값 확인"], ["발신자", "권한 따로 확인"], ["스키마", "형식 검토"], ["업무 규칙", "앱의 판단"], ["업무 승인", "별도 기록"]]),
      takeaway: "**항목 수신**만으로 업무 승인을 판단할 수 없다",
      narration: "항목 수신 뒤에도 앱은 예상한 요약값과 발신자 신원, 스키마와 업무 규칙을 확인한다. 업무 승인을 내린 근거는 따로 기록한다.",
      mentions: ["항목 수신", "발신자", "스키마", "업무 규칙", "업무 승인"],
    },
  ],
};
