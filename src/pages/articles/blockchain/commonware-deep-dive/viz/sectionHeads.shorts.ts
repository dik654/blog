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

export const CASE: ShortExplainerSpec = {
  id: "bc143-scase",
  tag: "숫자 42",
  question: "어떤 값이 블록일까?",
  scenes: [
    {
      label: "원문",
      title: "예시로 임의의 수 42를 골랐다",
      subtitle: "난수 공급원에서 읽은 값이라고 가정",
      diagram: trace([["실행 환경", "난수 제공"], ["숫자 42", "설명용 값"], ["Random(42)", "숫자를 담은 블록"], ["블록 원문", "인덱서로 보냄"]]),
      takeaway: "인덱서가 받을 **블록 원문**에 숫자 42가 들어 있다",
      narration: "실행 환경이 제공한 숫자 42를 Random(42)에 담는다. 이 블록 원문을 인덱서에 보낸다.",
      mentions: ["실행 환경", "숫자 42", "Random(42)", "블록 원문"],
    },
    {
      label: "계산",
      title: "같은 블록에 붙일 식별값을 구한다",
      subtitle: "블록을 인코딩한 결과를 입력으로 사용",
      diagram: trace([["Random(42)", "아까 만든 원문"], ["인코딩", "바이트 배열"], ["해시", "배열을 입력"], ["요약값", "고정된 길이"]]),
      takeaway: "**요약값**은 원문을 인코딩한 바이트 배열에서 계산한다",
      narration: "Random(42)를 인코딩해 바이트 배열을 얻는다. 이 배열을 해시 함수에 넣으면 길이가 고정된 요약값이 나온다.",
      mentions: ["Random(42)", "인코딩", "해시", "요약값"],
    },
    {
      label: "확정",
      title: "세 번째 기록은 무엇을 가리킬까?",
      subtitle: "합의가 끝난 뒤 생기는 증거",
      diagram: trace([["원문 보관", "인덱서 응답"], ["요약값", "제안의 내용"], ["Simplex", "그 값을 확정"], ["인증서", "같은 값을 지목"]]),
      takeaway: "**인증서**가 가리키는 요약값으로 어떤 블록을 확정했는지 안다",
      narration: "원문 보관 응답을 확인하고 요약값을 제안에 넣는다. Simplex가 이 값을 확정하면 같은 요약값을 가리키는 인증서가 생긴다.",
      mentions: ["원문 보관", "요약값", "Simplex", "인증서"],
    },
  ],
};

export const OWNER: ShortExplainerSpec = {
  id: "bc143-sowner",
  tag: "역할 분담",
  question: "누구에게 물어볼까?",
  scenes: [
    {
      label: "저장",
      title: "먼저 원문을 찾을 곳을 정한다",
      subtitle: "큰 데이터가 오가는 경로",
      diagram: trace([["실행 환경", "연결 준비"], ["애플리케이션", "블록 생성"], ["인덱서", "원문 수신"], ["저장 응답", "보관 여부 회신"]]),
      takeaway: "**저장 응답**은 블록을 맡은 인덱서에서 온다",
      narration: "실행 환경에서 연결을 만든다. 애플리케이션이 블록을 보내면 인덱서가 저장 응답을 돌려준다.",
      mentions: ["실행 환경", "애플리케이션", "인덱서", "저장 응답"],
    },
    {
      label: "합의",
      title: "요약값을 제안에 싣는다",
      subtitle: "투표와 인증서가 오가는 경로",
      diagram: trace([["애플리케이션", "요약값 전달"], ["Simplex", "제안 처리"], ["인증 P2P", "합의 메시지"], ["다른 노드", "투표와 인증서"]]),
      takeaway: "**인증 P2P**가 노드 사이에서 합의 메시지를 전한다",
      narration: "애플리케이션이 Simplex에 요약값을 넘긴다. 인증 P2P를 거쳐 다른 노드와 합의 메시지를 주고받는다.",
      mentions: ["애플리케이션", "Simplex", "인증 P2P", "다른 노드"],
    },
    {
      label: "검증",
      title: "제안에 담긴 값은 어떤 원문일까?",
      subtitle: "합의와 저장의 두 경로가 다시 만나는 곳",
      diagram: trace([["Simplex", "검증 요청"], ["수신함", "애플리케이션"], ["인덱서", "원문 조회"], ["검증 결과", "참 또는 거짓"]]),
      takeaway: "원문을 돌려받은 애플리케이션이 **검증 결과**를 정한다",
      narration: "Simplex가 보낸 검증 요청을 수신함에서 받는다. 애플리케이션이 인덱서에서 원문을 읽고 검증 결과를 돌려준다.",
      mentions: ["Simplex", "수신함", "인덱서", "검증 결과"],
    },
  ],
};

export const PROPOSE: ShortExplainerSpec = {
  id: "bc143-spropose",
  tag: "제안 보내기",
  question: "언제 요약값을 넘길까?",
  scenes: [
    {
      label: "준비",
      title: "요약값을 만들었지만 아직 제안할 수 없다",
      subtitle: "인덱서가 블록을 받은 기록이 없는 시점",
      diagram: trace([["Random(42)", "블록 생성"], ["요약값", "계산 완료"], ["저장 확인", "아직 없음"], ["제안 응답", "보류"]]),
      takeaway: "**저장 확인** 전에는 제안 응답을 보내지 않는다",
      narration: "Random(42)를 인코딩해 요약값을 계산했다. 저장 확인을 기다리는 동안 제안 응답은 보류한다.",
      mentions: ["Random(42)", "요약값", "저장 확인", "제안 응답"],
    },
    {
      label: "보류",
      title: "원문을 보냈지만 실패 응답이 왔다",
      subtitle: "브리지 예제에서 제안을 중단하는 경우",
      diagram: trace([["네트워크 식별값", "원문과 함께"], ["PutBlock", "인덱서로 전송"], ["Success(false)", "저장 확인 실패"], ["continue", "요약값 생략"]]),
      takeaway: "**Success(false)**를 받으면 이번 제안에 요약값을 넘기지 않는다",
      narration: "네트워크 식별값과 원문을 PutBlock에 담아 보낸다. Success(false)가 오면 continue로 이 제안을 끝낸다.",
      mentions: ["네트워크 식별값", "PutBlock", "Success(false)", "continue"],
    },
    {
      label: "전달",
      title: "같은 요청에 성공 응답이 온 경우를 보자",
      subtitle: "디스크에 어디까지 기록하는지는 별도 계약",
      diagram: trace([["PutBlock", "블록 보관 요청"], ["Success(true)", "응답 해석"], ["요약값 전달", "응답 채널"], ["Simplex", "제안 수신"]]),
      takeaway: "**Success(true)**를 확인해야 요약값을 합의 단계에 보낼 수 있다",
      narration: "이번에는 PutBlock에 대해 Success(true)를 받았다. 요약값 전달에 응답 채널을 쓰면 Simplex가 이 값으로 제안을 진행할 수 있다.",
      mentions: ["PutBlock", "Success(true)", "요약값 전달", "Simplex"],
    },
  ],
};

export const FINAL: ShortExplainerSpec = {
  id: "bc143-sfinal",
  tag: "확정 기록",
  question: "인증서는 어디에 남을까?",
  scenes: [
    {
      label: "생성",
      title: "위원회가 요약값을 확정했다",
      subtitle: "Simplex가 넘기는 합의의 근거",
      diagram: trace([["원문", "숫자 42 블록"], ["요약값", "제안에 사용"], ["Simplex", "최종 확정"], ["인증서 생성", "요약값 지목"]]),
      takeaway: "**인증서 생성**으로 확인한 것은 위원회의 결정이다",
      narration: "제안이 가리키는 원문은 숫자 42를 담은 블록이다. Simplex가 해당 요약값을 확정하면 인증서 생성까지 확인할 수 있다.",
      mentions: ["원문", "Simplex", "요약값", "인증서 생성"],
    },
    {
      label: "통지",
      title: "합의 결과가 앱에 도착한다",
      subtitle: "앞에서 연결한 보고용 수신함",
      diagram: trace([["확정 소식", "메시지 도착"], ["reporter", "보고 역할"], ["수신함", "앱이 읽음"], ["인증서", "인덱서에 기록"]]),
      takeaway: "**수신함**에 도착한 확정 소식으로 다음 요청을 만든다",
      narration: "reporter 역할에 연결한 수신함에서 확정 소식을 읽는다. 앱은 이때 받은 인증서를 인덱서에 기록할 준비를 한다.",
      mentions: ["reporter", "수신함", "확정 소식", "인증서"],
    },
    {
      label: "응답",
      title: "인덱서에 보관을 요청한다",
      subtitle: "응답으로 확인할 수 있는 범위",
      diagram: trace([["인증서", "기록할 대상"], ["인덱서", "별도 요청 수신"], ["저장 응답", "성공 여부"], ["앱 상태", "변경 근거 없음"]]),
      takeaway: "**저장 응답**으로는 사용자 잔액이 바뀌었는지 알 수 없다",
      narration: "인덱서에 인증서를 보내고 저장 응답을 확인한다. 예제는 여기까지 다루므로 앱 상태를 갱신했다는 결론은 내릴 수 없다.",
      mentions: ["인덱서", "인증서", "저장 응답", "앱 상태"],
    },
  ],
};

export const FAIL: ShortExplainerSpec = {
  id: "bc143-sfail",
  tag: "실패 위치",
  question: "어떤 응답이 빠졌을까?",
  scenes: [
    {
      label: "보관",
      title: "저장에 실패했다면 제안부터 멈춘다",
      subtitle: "원문을 맡기는 첫 요청",
      diagram: trace([["원문 준비", "숫자 42"], ["인덱서", "보관 요청"], ["실패 응답", "false"], ["요약값", "전달하지 않음"]]),
      takeaway: "첫 **실패 응답** 뒤에는 해당 제안의 요약값을 넘기지 않는다",
      narration: "원문 준비를 마치고 인덱서에 보관을 요청했다. 실패 응답으로 false가 돌아오면 요약값을 넘기지 않는다.",
      mentions: ["원문 준비", "인덱서", "실패 응답", "요약값"],
    },
    {
      label: "조회",
      title: "제안은 받았는데 원문을 찾지 못했다",
      subtitle: "통신 중단과 조회 결과를 구분",
      diagram: trace([["요약값", "제안 수신"], ["조회 요청", "인덱서에 요청"], ["블록 없음", "응답 수신"], ["검증 실패", "false 반환"]]),
      takeaway: "**블록 없음**이라는 답을 받으려면 인덱서와 통신이 이뤄져야 한다",
      narration: "요약값으로 조회 요청을 보낸다. 블록 없음이라는 응답을 받으면 검증 실패로 처리한다. 송수신 자체에 실패하면 예제 코드가 중단된다.",
      mentions: ["요약값", "조회 요청", "블록 없음", "검증 실패"],
    },
    {
      label: "기록",
      title: "확정 뒤 실패 응답이 돌아왔다",
      subtitle: "같은 false라도 발생한 위치가 다름",
      diagram: trace([["합의 완료", "인증서가 있음"], ["기록 요청", "인덱서에 저장"], ["실패 응답", "false"], ["로그", "실패 표시"], ["후속 조치", "예제에 없음"]]),
      takeaway: "마지막 **실패 응답**은 이미 생긴 인증서를 인덱서가 보관했다는 증거가 없다는 뜻이다",
      narration: "합의 완료 뒤의 기록 요청에서 실패 응답을 받았다. 예제는 로그에 남길 뿐 재시도나 보상은 하지 않는다.",
      mentions: ["합의 완료", "기록 요청", "실패 응답", "로그"],
    },
  ],
};

export const SCOPE: ShortExplainerSpec = {
  id: "bc143-sscope",
  tag: "코드 범위",
  question: "어느 버전의 동작일까?",
  scenes: [
    {
      label: "기준",
      title: "예제에서 읽은 동작에 출처를 붙인다",
      subtitle: "공식 릴리스와 코드 위치",
      diagram: trace([["Commonware", "공식 저장소"], ["v2026.9.0", "확인한 버전"], ["d476a236", "확인한 커밋"], ["브리지", "예제 코드"]]),
      takeaway: "**d476a236**에서 실제로 연결한 구성 요소를 확인한다",
      narration: "Commonware의 v2026.9.0 가운데 커밋 d476a236을 기준으로 삼는다. 이때의 브리지 예제로 어떤 구성 요소가 연결되는지 읽는다.",
      mentions: ["Commonware", "v2026.9.0", "d476a236", "브리지"],
    },
    {
      label: "확인",
      title: "어떤 동작을 코드로 확인할 수 있을까?",
      subtitle: "예제의 검증자와 애플리케이션",
      diagram: trace([["검증자", "인덱서 연결"], ["채널 0·1·2", "합의 메시지"], ["애플리케이션", "원문 보관 요청"], ["저장 응답", "제안의 조건"]]),
      takeaway: "**저장 응답**을 확인하는 지점은 예제 코드에서 찾을 수 있다",
      narration: "검증자가 인덱서에 연결하고 채널 0·1·2를 등록한다. 애플리케이션이 원문을 보낸 뒤 저장 응답을 확인하는 코드도 살펴볼 수 있다.",
      mentions: ["검증자", "채널 0·1·2", "애플리케이션", "저장 응답"],
    },
    {
      label: "범위",
      title: "예제를 운영 환경에서 그대로 쓸 수 있을까?",
      subtitle: "공식 안내문이 정한 안정성 단계",
      diagram: trace([["예제 전체", "ALPHA"], ["호환성", "변경될 수 있음"], ["이전 경로", "없을 수 있음"], ["운영 준비", "따로 확인"]]),
      takeaway: "**예제 전체**가 ALPHA이므로 운영 환경에 직접 쓰면 안 된다",
      narration: "예제 전체가 ALPHA라는 안내를 확인한다. 호환성을 깨는 변경이 생기거나 버전 이전 경로가 없을 수 있으므로 운영 준비는 별도로 해야 한다.",
      mentions: ["예제 전체", "호환성", "이전 경로", "운영 준비"],
    },
  ],
};

export const CHECK: ShortExplainerSpec = {
  id: "bc143-scheck",
  tag: "세 질문",
  question: "무엇을 확인했을까?",
  scenes: [
    {
      label: "제안",
      title: "해시를 계산했으니 바로 보낼까?",
      subtitle: "첫 번째 질문 · 제안에 꼭 필요한 응답",
      diagram: trace([["요약값", "계산을 마침"], ["인덱서", "원문 보관"], ["성공 응답", "true 확인"], ["제안", "검증자에게 전달"]]),
      takeaway: "**성공 응답**을 확인해야 다른 검증자가 원문을 조회할 경로가 생긴다",
      narration: "요약값을 계산한 뒤 인덱서에 원문을 보낸다. 성공 응답을 받아야 이 요약값을 담은 제안을 전달할 수 있다.",
      mentions: ["요약값", "인덱서", "성공 응답", "제안"],
    },
    {
      label: "검증",
      title: "찾은 원문이 Bridge 블록이라면?",
      subtitle: "두 번째 질문 · 다른 네트워크의 인증서가 있는 경우",
      diagram: trace([["원문 조회", "성공"], ["Bridge", "외부 인증서 포함"], ["검증", "다른 망의 방식"], ["반환값", "검증 결과"]]),
      takeaway: "**Bridge** 블록은 찾은 뒤에도 인증서를 검증해야 한다",
      narration: "원문 조회에 성공해 Bridge 블록을 얻었다. 포함된 외부 인증서를 검증한 결과가 반환값이다.",
      mentions: ["원문 조회", "Bridge", "검증", "반환값"],
    },
    {
      label: "확정",
      title: "합의 인증서로 어디까지 알 수 있을까?",
      subtitle: "세 번째 질문 · 예제에 없는 절차",
      diagram: trace([["요약값", "최종 확정"], ["인증서", "인덱서에 전송"], ["앱 상태 변경", "별도 구현 필요"], ["고객 응답", "추가 근거 필요"]]),
      takeaway: "**앱 상태 변경**을 확인하려면 합의 결과 외에 실행 증거가 필요하다",
      narration: "요약값을 확정한 뒤 인증서까지 저장했다. 앱 상태 변경이나 고객 응답으로 이어지는 코드는 이 예제에 없다.",
      mentions: ["요약값", "인증서", "앱 상태 변경", "고객 응답"],
    },
  ],
};

export const BACK: ShortExplainerSpec = {
  id: "bc143-sback",
  tag: "원문과 결정",
  question: "한 블록의 흔적은?",
  scenes: [
    {
      label: "보관",
      title: "첫 요청은 원문을 남긴다",
      subtitle: "예시 블록의 시작과 저장 기록",
      diagram: trace([["숫자 42", "가정한 입력"], ["원문", "인코딩"], ["인덱서", "블록 보관"], ["첫 확인", "저장 성공"], ["요약값", "합의에 전달"]]),
      takeaway: "**첫 확인** 뒤 요약값을 합의에 넘긴다",
      narration: "숫자 42를 담은 원문을 인덱서에 보낸다. 저장 성공이 첫 확인이고 최종 확정은 아직 남아 있다.",
      mentions: ["숫자 42", "원문", "인덱서", "첫 확인"],
    },
    {
      label: "검증",
      title: "다른 검증자가 같은 블록을 찾는다",
      subtitle: "보관한 원문과 제안의 관계",
      diagram: trace([["받은 요약값", "검색 기준"], ["인덱서", "원문 조회"], ["Random(42)", "블록 확인"], ["검증 결과", "true"]]),
      takeaway: "**받은 요약값**으로 블록을 찾아 제안을 검증한다",
      narration: "받은 요약값에 맞는 원문을 인덱서에서 꺼낸다. 이 예에서는 Random(42)가 나와 검증 결과가 true다.",
      mentions: ["받은 요약값", "인덱서", "Random(42)", "검증 결과"],
    },
    {
      label: "대조",
      title: "세 번째 요청은 결정의 근거를 남긴다",
      subtitle: "첫 요청의 블록과 같은 요약값에 관한 기록",
      diagram: trace([["Simplex", "요약값 확정"], ["앱 수신함", "인증서 도착"], ["인덱서", "인증서 보관"], ["기록 응답", "성공 여부 확인"]]),
      takeaway: "**기록 응답**을 따로 확인해야 인증서의 보관 여부를 알 수 있다",
      narration: "Simplex가 요약값을 확정하면 앱 수신함에 인증서가 온다. 인덱서에 보관을 요청하고 기록 응답까지 확인한다.",
      mentions: ["Simplex", "앱 수신함", "인덱서", "기록 응답"],
    },
  ],
};
