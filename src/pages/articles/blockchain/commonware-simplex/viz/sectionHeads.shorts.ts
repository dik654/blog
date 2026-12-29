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

export const KIND: ShortExplainerSpec = {
  id: "bc144-skind",
  tag: "표의 종류",
  question: "어떤 표끼리 모을까?",
  scenes: [
    {
      label: "지지",
      title: "같은 블록을 지지하는 세 표",
      subtitle: "같은 라운드의 A·B·C",
      diagram: trace([["A의 지지", "1표"], ["B의 지지", "2표"], ["C의 지지", "3표"], ["지지 증서", "완성"]]),
      takeaway: "**지지 증서**로 정족수가 이 블록을 지지한다는 사실을 확인한다",
      narration: "A의 지지 한 표에 B의 지지와 C의 지지를 더하면 지지 증서가 생긴다. 블록의 해시와 라운드가 모두 같아야 한다.",
      mentions: ["A의 지지", "B의 지지", "C의 지지", "지지 증서"],
    },
    {
      label: "건너뛰기",
      title: "현재 구간을 끝내자는 세 표",
      subtitle: "별도로 제한 시간을 넘긴 경우",
      diagram: trace([["시간 초과", "현재 구간"], ["건너뛰기", "3표"], ["건너뛸 증서", "완성"], ["다음 구간", "시작점 계산"]]),
      takeaway: "**건너뛰기** 표가 세 장이면 다음 구간의 시작점을 구한다",
      narration: "시간 초과로 서로 다른 검증자가 건너뛰기 표를 냈다. 세 표로 건너뛸 증서를 만들고 다음 구간으로 넘어간다.",
      mentions: ["시간 초과", "건너뛰기", "다음 구간"],
    },
    {
      label: "확정",
      title: "확정표 세 장으로 블록을 확정한다",
      subtitle: "지지 증서를 받은 뒤 판정에 성공한 경우",
      diagram: trace([["A의 확정표", "1표"], ["B의 확정표", "2표"], ["C의 확정표", "3표"], ["확정 증서", "완성"]]),
      takeaway: "**확정 증서**에는 같은 해시에 대한 확정표를 모은다",
      narration: "A의 확정표와 B의 확정표로는 한 표가 모자란다. C의 확정표까지 확인한 뒤 확정 증서를 만든다.",
      mentions: ["A의 확정표", "B의 확정표", "C의 확정표", "확정 증서"],
    },
  ],
};

export const CERT: ShortExplainerSpec = {
  id: "bc144-scert",
  tag: "개별 판정",
  question: "누가 확정표를 만들까?",
  scenes: [
    {
      label: "요청",
      title: "지지 증서를 받은 A가 판정을 요청한다",
      subtitle: "라운드와 해시가 입력이다",
      diagram: trace([["A의 제안", "지지 증서 있음"], ["입력 확인", "라운드와 해시"], ["A의 앱", "판정 요청"], ["응답 대기", "아직 표 없음"]]),
      takeaway: "**A의 앱**은 같은 라운드의 같은 해시를 판정한다",
      narration: "A의 제안 처리 과정에서 지지 증서를 확인했다. 입력 확인을 마치고 A의 앱에 판정을 요청하면 응답 대기 상태가 된다.",
      mentions: ["입력 확인", "A의 앱", "응답 대기"],
    },
    {
      label: "승인",
      title: "A에게 true가 돌아온다",
      subtitle: "B와 C도 각자 판정한다",
      diagram: trace([["A의 앱", "true"], ["A의 상태", "승인 받음"], ["B와 C", "판정 필요"], ["확정 증서", "아직 없음"]]),
      takeaway: "**A의 상태**가 승인으로 바뀌어도 B와 C가 받을 판정은 별개다",
      narration: "A의 앱이 true를 보내 A의 상태가 바뀐다. B와 C는 자기 애플리케이션의 판정이 필요하고 확정 증서는 아직 없다.",
      mentions: ["A의 앱", "A의 상태", "B와 C", "확정 증서"],
    },
    {
      label: "검사",
      title: "이전에 내보낸 표도 확인한다",
      subtitle: "현재 라운드에서 확인할 조건",
      diagram: trace([["이전 표", "확정·건너뛰기 없음"], ["제안 충돌", "없음"], ["지지 증서", "있음"], ["판정 결과", "true"], ["확정표", "생성 가능"]]),
      takeaway: "**이전 표**에서 판정 결과까지 조건을 모두 확인한 뒤 표를 만든다",
      narration: "이전 표와 제안 충돌 여부를 확인한다. 지지 증서와 판정 결과도 조건을 충족해야 확정표를 만들 수 있다.",
      mentions: ["이전 표", "제안 충돌", "지지 증서", "판정 결과", "확정표"],
    },
  ],
};

export const SYNC: ShortExplainerSpec = {
  id: "bc144-ssync",
  tag: "먼저 저장",
  question: "알림 전에 무엇이 남을까?",
  scenes: [
    {
      label: "수신",
      title: "A가 판정을 받는다",
      subtitle: "확정표를 보낼 조건을 충족한 예",
      diagram: trace([["판정 수신", "true"], ["확정표", "생성"], ["처리 내역", "두 항목 추가"], ["알림", "아직 대기"]]),
      takeaway: "**처리 내역**에 결과와 표를 더한 시점에는 전파를 기다린다",
      narration: "판정 수신 뒤 A가 확정표를 만들었다. 새로 생긴 처리 내역을 기록할 때까지 알림을 보내지 않는다.",
      mentions: ["판정 수신", "확정표", "처리 내역", "알림"],
    },
    {
      label: "저장",
      title: "이번에 얻은 결과를 저널에 남긴다",
      subtitle: "표만 보관하면 판정 기록을 잃는다",
      diagram: trace([["A의 저널", "결과와 표"], ["동기화", "저장 완료"], ["재시작", "기록 읽기"], ["판정 복원", "true"]]),
      takeaway: "**동기화**한 결과가 있으면 재시작 뒤에도 다시 읽을 수 있다",
      narration: "A의 저널에 결과와 표를 쓰고 동기화를 마친다. 이때 멈춰도 재시작 뒤 기록을 읽어서 판정 복원에 쓸 수 있다.",
      mentions: ["A의 저널", "동기화", "재시작", "판정 복원"],
    },
    {
      label: "전파",
      title: "저장을 끝낸 A가 표를 보낸다",
      subtitle: "다른 검증자의 확정표가 아직 오지 않은 예",
      diagram: trace([["저널 기록", "저장 완료"], ["알림 호출", "notify"], ["A의 확정표", "1장"], ["확정 증서", "2장 부족"]]),
      takeaway: "**A의 확정표**가 보인다고 곧바로 확정 증서가 생기지는 않는다",
      narration: "저널 기록을 마치고 알림 호출로 A의 확정표를 전파한다. 나머지 두 장이 모여야 확정 증서를 만들 수 있다.",
      mentions: ["저널 기록", "알림 호출", "A의 확정표", "확정 증서"],
    },
  ],
};

export const REF: ShortExplainerSpec = {
  id: "bc144-sref",
  tag: "구현 근거",
  question: "가정과 코드는 어디서 갈릴까?",
  scenes: [
    {
      label: "가정",
      title: "입력 하나와 늦는 사람을 정한다",
      subtitle: "순서를 설명하기 위한 예",
      diagram: trace([["블록 원문", "Random(42)"], ["지연 가정", "D가 늦음"], ["세 사람", "A·B·C"], ["판정 가정", "모두 true"]]),
      takeaway: "**판정 가정**과 D의 지연은 관측한 결과가 아니다",
      narration: "블록 원문을 정했다. 지연 가정을 두고 세 사람이 모두 승인받는다는 판정 가정도 넣었다. 실제 운영에서 측정한 값은 따로 없다.",
      mentions: ["블록 원문", "지연 가정", "세 사람", "판정 가정"],
    },
    {
      label: "규약",
      title: "세 가지 증서가 뜻하는 바를 대조한다",
      subtitle: "Commonware v2026.9.0 공개 규약",
      diagram: trace([["위원회", "인증한 네 명"], ["정족수", "세 명"], ["표의 종류", "세 종류"], ["증서", "종류별 조립"]]),
      takeaway: "**정족수**가 같아도 증서가 증명하는 사실은 각각 다르다",
      narration: "이 위원회에서는 정족수가 세 명이다. 표의 종류에 따라 지지와 건너뛰기, 확정 중 어느 증서를 만들지 결정한다.",
      mentions: ["위원회", "정족수", "표의 종류", "증서"],
    },
    {
      label: "소스",
      title: "알리기 전에 결과가 남는지 확인한다",
      subtitle: "기록과 전파의 순서",
      diagram: trace([["판정 요청", "certify"], ["결과 수신", "true"], ["저널 동기화", "표와 결과"], ["외부 알림", "notify"]]),
      takeaway: "**저널 동기화**가 외부 알림보다 앞선다",
      narration: "판정 요청 후 결과 수신에 성공한 예다. 저널 동기화 뒤 외부 알림을 보내는 순서를 고정한 릴리스의 코드에서 읽는다.",
      mentions: ["판정 요청", "결과 수신", "저널 동기화", "외부 알림"],
    },
  ],
};

export const QUIZ: ShortExplainerSpec = {
  id: "bc144-squiz",
  tag: "판정 차이",
  question: "셋의 응답이 다르면?",
  scenes: [
    {
      label: "지지",
      title: "A·B·C가 한 해시에 서명한다",
      subtitle: "같은 라운드에서 지지표가 모였다",
      diagram: trace([["A의 지지", "1표"], ["B의 지지", "2표"], ["C의 지지", "3표"], ["지지 증서", "완성"]]),
      takeaway: "**지지 증서**는 세 사람이 같은 해시를 지지했다는 뜻이다",
      narration: "A의 지지에 B의 지지와 C의 지지가 더해졌다. 지지 증서가 생겨도 각자 어떤 판정을 받을지는 아직 모른다.",
      mentions: ["A의 지지", "B의 지지", "C의 지지", "지지 증서"],
    },
    {
      label: "응답",
      title: "A는 승인받고 B는 거절당한다",
      subtitle: "C는 채널 오류로 결과를 못 받았다",
      diagram: trace([["세 요청", "같은 입력"], ["A의 응답", "true"], ["B의 응답", "false"], ["C의 상태", "결과 없음"]]),
      takeaway: "**C의 상태**를 B가 받은 거절과 구분한다",
      narration: "세 요청을 보낸 뒤 A의 응답은 승인이고 B의 응답은 거절이라고 가정한다. C의 상태는 채널 오류로 판정을 받지 못한 상태다.",
      mentions: ["세 요청", "A의 응답", "B의 응답", "C의 상태"],
    },
    {
      label: "판단",
      title: "이 기록으로 확정 증서를 만들 수 있을까?",
      subtitle: "A가 다른 조건까지 충족했다고 하자",
      diagram: trace([["A의 표", "확정 준비"], ["B의 표", "건너뛰기"], ["C의 판정", "기록 확인"], ["정족수", "확정 3표 필요"], ["확정 증서", "판단 근거 부족"]]),
      takeaway: "**정족수**를 채울 확정표 세 장을 아직 확인하지 못했다",
      narration: "A의 표가 있어도 B의 표는 성격이 다르다. C의 판정도 남았다. 확정표가 정족수를 채워 확정 증서가 생겼다고 단정할 수 없다.",
      mentions: ["A의 표", "B의 표", "C의 판정", "정족수"],
    },
  ],
};

export const BACK: ShortExplainerSpec = {
  id: "bc144-sback",
  tag: "결정 기록",
  question: "한 블록에서 무엇이 남을까?",
  scenes: [
    {
      label: "지지",
      title: "세 사람의 지지를 증서에 남긴다",
      subtitle: "검증자 네 명 중 D가 늦는 예",
      diagram: trace([["블록 해시", "같은 값"], ["검증자", "A·B·C"], ["지지표", "세 장"], ["지지 증서", "증거 확보"]]),
      takeaway: "**지지 증서**에는 같은 블록 해시에 대한 지지가 남는다",
      narration: "검증자 세 명이 같은 블록 해시에 지지표를 보냈다. 지지 증서로 세 사람의 지지를 확인할 수 있다.",
      mentions: ["검증자", "블록 해시", "지지표", "지지 증서"],
    },
    {
      label: "개별 기록",
      title: "A의 판정은 A의 저널에 남는다",
      subtitle: "확정표를 만들 조건을 모두 충족한 예",
      diagram: trace([["A의 앱", "true"], ["표 생성", "확정표"], ["A의 저널", "결과와 표"], ["전파", "저장한 뒤"]]),
      takeaway: "**A의 저널**을 읽으면 A가 받은 판정 결과를 복원할 수 있다",
      narration: "A의 앱이 승인하고 표 생성 조건이 충족됐다. A의 저널에 결과와 표를 저장하면 전파할 준비가 끝난다.",
      mentions: ["A의 앱", "표 생성", "A의 저널", "전파"],
    },
    {
      label: "공동 기록",
      title: "세 사람의 확정표로 확정 증서를 만든다",
      subtitle: "같은 블록 해시에 모두 승인한 경우",
      diagram: trace([["A·B·C", "각자 전파"], ["확정표", "검증한 세 장"], ["확정 증서", "해시 확정"], ["인덱서", "기록 요청"]]),
      takeaway: "**확정 증서**로 합의 결과를 확인하고 저장 성공도 따로 확인한다",
      narration: "A·B·C가 확정표를 보내면 세 장의 서명을 확인한다. 확정 증서를 만든 뒤 인덱서에는 이 사실을 따로 기록해야 한다.",
      mentions: ["A·B·C", "확정표", "확정 증서", "인덱서"],
    },
  ],
};
