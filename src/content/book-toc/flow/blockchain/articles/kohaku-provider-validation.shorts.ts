// 장면 1 overview, 장면 2 ownership, 장면 3 baseline, 장면 4 experiment, 장면 5 receipt-wait, 장면 6 failure-recovery, 장면 7 decision, 장면 8 evidence
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [string, string];

// 한 요청은 위에서 오른쪽으로, 아래에서는 왼쪽으로 읽는다. 두 기록을 비교할 때는 각 줄을 독립적으로 읽는다.
function draw(cells: [Cell, Cell, Cell, Cell], compare = false): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "s" + i, label, role,
    x: C[compare || i < 2 ? i % 2 : 3 - i], y: R[i < 2 ? 0 : 1],
    tone: i === 0 || (compare && i === 2) ? "accent" : i === 3 ? "store" : "base",
  }));
  const edges = (compare ? [[0, 1], [2, 3]] : [[0, 1], [1, 2], [2, 3]])
    .map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
  return {
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "6장 화면의 출처"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: compare ? ["s1", "s3"] : ["s3"],
    pulses: edges.map((edge, i) => ({ ...edge, kind: compare || i === 2 ? "payload" : "request", delay: compare ? 0 : i * 0.2 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-kohaku-test", tag: "연결 변경",
  question: "제공자를 바꾼 뒤 무엇을 비교해야 할까?",
  scenes: [
    {
      label: "두 화면", title: "두 시험 화면에 모두 17이 보인다", subtitle: "블록 17 · 가정",
      diagram: draw([["바꾼 설정", "후보"], ["같은 요청", "logs-17"], ["두 화면", "17과 17"], ["비교한 응답", "출처도 확인"]]),
      takeaway: "두 화면의 값이 **17과 17**이어도 조회한 곳은 다를 수 있다.",
      narration: "지금 쓰는 설정과 바꾼 설정을 비교한다. 같은 요청 logs-17을 두 번 재생해 얻은 값이 17과 17이라고 하자. 비교한 응답마다 어디서 왔는지 기록이 있어야 한다.",
      mentions: ["바꾼 설정", "같은 요청", "비교한 응답", "17과 17"],
    },
    {
      label: "기록", title: "누가 입력과 응답을 기록할까?", subtitle: "한 요청에 붙는 두 기록",
      diagram: draw([["시험 도구", "입력 고정"], ["입력 기록", "블록 17"], ["호출 코드", "응답 관찰"], ["경로 기록", "답한 곳"]], true),
      takeaway: "**시험 도구**는 입력을, **호출 코드**는 답한 곳을 남긴다.",
      narration: "시험 도구의 입력 기록에서 블록 17과 조회 조건을 찾는다. 호출 코드가 남긴 경로 기록은 어떤 곳이 대답했는지 알려 준다. 두 기록을 맞춰 보고 담당 팀이 판정한다.",
      mentions: ["시험 도구", "호출 코드", "경로 기록"],
    },
    {
      label: "조건", title: "한 번에 한 조건만 바꾼다", subtitle: "대기 간격을 비교하는 예",
      diagram: draw([["현재 설정", "같은 버전"], ["대기 간격", "기존 값"], ["시험 설정", "같은 버전"], ["대기 간격", "변경할 값"]], true),
      takeaway: "**대기 간격**을 비교할 때는 두 설정의 버전과 조회 대상을 고정한다.",
      narration: "두 줄 모두 같은 버전과 같은 조회 대상을 쓴다. 시험 설정에서 대기 간격만 다르게 정한다. 버전이나 응답 경로의 영향을 보려면 별도의 시험으로 나눈다.",
      mentions: ["대기 간격", "같은 버전", "시험 설정"],
    },
    {
      label: "대조", title: "결과가 17일 때도 기록 두 줄을 대조한다", subtitle: "검사 기준을 Helios로 정한 예",
      diagram: draw([["기준 기록", "17 · Helios"], ["경로 일치", "조건 충족"], ["후보 기록", "17 · 실행 RPC"], ["경로 차이", "조건 미달"]], true),
      takeaway: "이 예에서는 **경로 차이** 때문에 후보가 조건을 충족하지 못한다.",
      narration: "두 줄에서 같은 블록의 같은 로그를 확인했다고 하자. 이 시험은 Helios를 거쳐야 한다. 기준 기록과 달리 후보 기록에는 실행 RPC에서 받았다고 적혀 있으므로 경로 차이를 남긴다.",
      mentions: ["경로 차이", "기준 기록", "후보 기록", "Helios"],
    },
    {
      label: "대기", title: "10초 동안 영수증을 못 보면 무엇이 끝날까?", subtitle: "별도 시험 · 영수증 조회",
      diagram: draw([["첫 조회", "아직 없음"], ["다음 조회 전", "100ms"], ["응답 지연", "시작부터 10초"], ["대기 종료", "결과 미확인"]]),
      takeaway: "**대기 종료** 뒤 새 조회는 멈춘다. 이미 보낸 조회는 계속될 수 있다.",
      narration: "첫 조회가 끝난 뒤 100ms를 기다린다. 다음 조회의 응답 지연까지 합쳐 시작부터 10초가 지나면 기다리기를 멈춘다. 이 사실만으로 실행 결과를 판단할 수 없다.",
      mentions: ["대기 종료", "첫 조회", "100ms", "응답 지연"],
    },
    {
      label: "복구", title: "블록이 다르면 시험을 멈춘다", subtitle: "17을 요청했는데 18이 온 예",
      diagram: draw([["요청한 번호", "17"], ["받은 번호", "18"], ["후보 중지", "차이 보관"], ["이전 설정", "다시 확인"]]),
      takeaway: "요청한 번호가 17인데 **받은 번호**가 18이면 **이전 설정**으로 돌아간다.",
      narration: "받은 번호가 달라진 기록을 남기고 시험을 멈춘다. 이전 설정 전체를 복원한 뒤 같은 조건으로 블록 17이 보이는지 확인한다. 다시 시험하기 전에 원인과 조치 결과를 남긴다.",
      mentions: ["요청한 번호", "받은 번호", "이전 설정"],
    },
    {
      label: "판정", title: "시험 기록이 없으면 어떤 상태로 남을까?", subtitle: "채택 여부를 정하는 기준",
      diagram: draw([["필수 검사", "값과 출처"], ["오류 처리", "지연과 복구"], ["측정 결과", "아직 없음"], ["제안 단계", "proposed"]]),
      takeaway: "**측정 결과**가 없는 지금은 **제안 단계**에 머문다.",
      narration: "필수 검사는 정상 응답과 오류 처리를 모두 다룬다. 복구까지 확인한 측정 결과가 있어야 채택을 논의할 수 있다. 지금은 제안 단계인 proposed다.",
      mentions: ["필수 검사", "측정 결과", "제안 단계"],
    },
    {
      label: "근거", title: "비교한 응답을 뒷받침할 기록은 무엇일까?", subtitle: "코드와 서비스 기록의 차이",
      diagram: draw([["공식 코드", "alpha.13"], ["기본 동작", "100ms · 10초"], ["시험 화면", "블록 17 예시"], ["비교한 응답", "실측 없음"]], true),
      takeaway: "공식 코드는 **기본 동작**을 보여 준다. 시험 화면에 나온 값은 설명용이다.",
      narration: "공식 코드에서 100ms와 10초를 확인할 수 있다. 시험 화면에서 비교한 응답은 조회 결과를 대조하는 방법을 보여 준다. 서비스에서 얻은 측정값은 아직 없다.",
      mentions: ["공식 코드", "기본 동작", "시험 화면", "비교한 응답"],
    },
  ],
};
