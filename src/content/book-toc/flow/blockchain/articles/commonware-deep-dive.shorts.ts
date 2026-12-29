// 장면 1 overview, 장면 2 case, 장면 3 owners, 장면 4 assembly, 장면 5 proposal, 장면 6 verification, 장면 7 finalization, 장면 8 failure, 장면 9 evidence, 장면 10 self-check, 장면 11 return-map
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
    zoom: { path: ["1권 합의", "3부 구현 대조", "6장 원문 전파"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc143",
  tag: "전체 경로",
  question: "원문과 결정은 어디에 남을까?",
  scenes: [
    {
      label: "추적",
      title: "블록 한 건의 원문과 결정을 따라간다",
      subtitle: "Commonware 브리지 예제",
      diagram: trace([["블록 한 건", "숫자 42 가정"], ["원문 보관", "인덱서"], ["제안 전달", "요약값"], ["최종 확정", "확정 인증서"], ["확정 기록", "다시 인덱서"]]),
      takeaway: "**원문 보관**과 최종 확정 기록에는 서로 다른 응답이 온다",
      narration: "블록 한 건을 골라 인덱서의 원문 보관 응답을 확인한다. 요약값으로 합의하고 나면 최종 확정 인증서도 인덱서에 보낸다.",
      mentions: ["블록 한 건", "원문 보관", "최종 확정"],
    },
    {
      label: "구분",
      title: "42에서 나온 세 가지 기록",
      subtitle: "실제 코드는 실행 환경에서 난수를 얻음",
      diagram: trace([["Random(42)", "블록의 내용"], ["인코딩", "바이트 배열"], ["해시 계산", "고정 길이"], ["요약값", "제안에 사용"], ["확정 인증서", "같은 요약값 지목"]]),
      takeaway: "**요약값**을 알면 어떤 원문에 대한 확정 인증서인지 찾을 수 있다",
      narration: "예시로 Random(42)를 골랐다. 인코딩 뒤 해시 계산으로 얻은 요약값을 제안에 넣는다. 확정 인증서도 그 값을 가리킨다.",
      mentions: ["Random(42)", "인코딩", "해시 계산", "요약값"],
    },
    {
      label: "담당",
      title: "누가 원문을 꺼내고 누가 합의할까?",
      subtitle: "실행 주체가 주고받는 내용",
      diagram: trace([["실행 환경", "작업 시작"], ["애플리케이션", "42로 블록 생성"], ["인덱서", "원문 보관 응답"], ["다시 앱으로", "요약값 전달"], ["Simplex", "합의 진행"], ["인증 P2P", "메시지 전달"]]),
      takeaway: "**인덱서**가 저장을 확인하면 애플리케이션이 Simplex로 요약값을 보낸다",
      narration: "실행 환경에서 애플리케이션이 만든 블록을 인덱서가 보관한다. 애플리케이션이 보낸 요약값에 대해 Simplex가 합의를 진행한다.",
      mentions: ["실행 환경", "애플리케이션", "인덱서", "Simplex"],
    },
    {
      label: "연결",
      title: "세 채널과 수신함 하나를 연결한다",
      subtitle: "네트워크에 오가는 합의 메시지 구분",
      diagram: trace([["인덱서 연결", "별도 스트림"], ["인증 P2P", "채널 등록"], ["채널 0", "투표"], ["채널 1", "인증서"], ["채널 2", "자료 요청 처리"], ["수신함 하나", "세 역할 연결"]]),
      takeaway: "합의 채널을 등록한 뒤 **수신함 하나**를 세 역할에 연결한다",
      narration: "인덱서 연결을 먼저 마친다. 인증 P2P에서 채널 0에는 투표를, 채널 1에는 인증서를, 채널 2에는 자료 요청 처리기의 메시지를 등록한다.",
      mentions: ["인덱서 연결", "인증 P2P", "채널 0", "채널 1", "채널 2"],
    },
    {
      label: "저장",
      title: "원문을 보낸 뒤 응답을 기다린다",
      subtitle: "숫자 42를 담은 블록을 제안하는 경우",
      diagram: trace([["요약값 준비", "아직 보관 전"], ["PutBlock", "원문 전송"], ["Success(true)", "저장 확인"], ["제안 응답", "요약값 전송"], ["Simplex", "제안 수신"]]),
      takeaway: "**PutBlock**에 성공해야 요약값을 제안에 쓸 수 있다",
      narration: "요약값 준비를 마쳐도 바로 보내지 않는다. PutBlock에 대해 Success(true)를 받으면 제안 응답으로 Simplex에 요약값을 보낸다.",
      mentions: ["요약값 준비", "PutBlock", "Success(true)", "제안 응답"],
    },
    {
      label: "검증",
      title: "다른 검증자가 요약값으로 원문을 찾는다",
      subtitle: "이 장면은 Random 블록인 경우",
      diagram: trace([["받은 제안", "요약값만"], ["GetBlock", "인덱서에 요청"], ["원문 도착", "Random(42)"], ["검증 결과", "true"]]),
      takeaway: "**검증 결과**는 어떤 종류의 원문이 돌아왔는지에 따라 달라진다",
      narration: "받은 제안의 요약값을 GetBlock에 넣는다. 원문 도착 뒤 Random(42)를 확인했으므로 이 예의 검증 결과는 true다.",
      mentions: ["받은 제안", "GetBlock", "원문 도착", "검증 결과"],
    },
    {
      label: "기록",
      title: "최종 확정 뒤에도 요청이 한 번 더 남는다",
      subtitle: "요약값을 확정한 뒤에 일어나는 일",
      diagram: trace([["Simplex", "최종 확정"], ["수신함", "애플리케이션"], ["인증서", "요약값의 증거"], ["별도 요청", "인덱서에 기록"], ["응답 확인", "보관 여부"]]),
      takeaway: "**인증서**를 받았어도 인덱서의 기록 응답을 확인해야 한다",
      narration: "Simplex가 요약값을 최종 확정하면 수신함에 그 소식이 온다. 애플리케이션은 별도 요청으로 인증서를 기록한다.",
      mentions: ["Simplex", "수신함", "별도 요청", "인증서"],
    },
    {
      label: "실패",
      title: "인증서 기록 요청에서 실패했다",
      subtitle: "저장 성공과 최종 확정 뒤 실패한 경우",
      diagram: trace([["블록 보관", "성공"], ["합의", "최종 확정"], ["기록 요청", "인증서 전달"], ["응답 false", "실패를 기록"], ["재시도", "예제에 없음"]]),
      takeaway: "**응답 false**가 어느 요청에서 나왔는지 확인해야 한다",
      narration: "블록 보관과 합의가 끝나고 인증서 기록 요청에서 응답 false가 왔다. 이 예제는 실패를 기록하고 자동으로 재시도하지 않는다.",
      mentions: ["블록 보관", "기록 요청", "응답 false", "재시도"],
    },
    {
      label: "근거",
      title: "이 버전이 보장하는 범위를 찾는다",
      subtitle: "공식 코드와 안내문 대조",
      diagram: trace([["v2026.9.0", "릴리스 고정"], ["d476a236", "예제 코드"], ["ALPHA", "모든 예제"], ["호환성", "깨질 수 있음"], ["운영 환경", "직접 사용 금지"]]),
      takeaway: "**ALPHA**인 브리지 예제만 보고 운영 준비가 끝났다고 판단할 수 없다",
      narration: "v2026.9.0의 d476a236을 기준으로 읽는다. 모든 예제가 ALPHA라서 호환성이 깨지거나 버전 이전 방법이 없을 수도 있다.",
      mentions: ["v2026.9.0", "d476a236", "ALPHA", "호환성"],
    },
    {
      label: "확인",
      title: "요약값이 확정되면 잔액도 바뀔까?",
      subtitle: "예제에서 관찰할 수 있는 마지막 응답",
      diagram: trace([["저장 확인", "원문 보관"], ["원문 조회", "블록 검증"], ["합의 완료", "인증서 생성"], ["기록 확인", "인덱서 응답"], ["잔액 반영", "예제에 없음"]]),
      takeaway: "**합의 완료**를 확인해도 잔액 반영은 별도 증거가 필요하다",
      narration: "저장 확인과 원문 조회를 거쳐 합의 완료와 기록 확인까지 마쳤다. 이 예제에는 잔액 반영이나 고객에게 성공을 알리는 절차가 없다.",
      mentions: ["저장 확인", "원문 조회", "합의 완료", "기록 확인", "잔액 반영"],
    },
    {
      label: "복습",
      title: "원문과 결정을 다시 대조한다",
      subtitle: "애플리케이션과 인덱서가 나눈 세 요청",
      diagram: trace([["PutBlock", "원문 보관"], ["요약값", "제안에 전달"], ["GetBlock", "같은 원문 요청"], ["합의 인증서", "같은 요약값"], ["확정 기록", "인덱서가 응답"]]),
      takeaway: "**요약값**으로 원문과 합의 인증서가 같은 블록에 관한 것인지 확인한다",
      narration: "PutBlock 응답을 확인하고 보낸 요약값을 GetBlock에도 쓴다. 합의 인증서가 가리킨 요약값을 대조하고 확정 기록의 응답을 따로 확인한다.",
      mentions: ["PutBlock", "요약값", "GetBlock", "합의 인증서"],
    },
  ],
};
