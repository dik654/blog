// 장면 1 overview, 장면 2 provider-interface, 장면 3 getlogs-route, 장면 4 normalization, 장면 5 failure-boundary, 장면 6 evidence, 장면 7 self-check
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
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "6장 화면의 출처"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: compare ? ["s1", "s3"] : ["s3"],
    pulses: edges.map((edge, i) => ({ ...edge, kind: compare || i === 2 ? "payload" : "request", delay: compare ? 0 : i * 0.2 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-kohaku-read", tag: "지갑 연결",
  question: "블록 17의 기록을 누가 돌려줬을까?",
  scenes: [
    {
      label: "요청", title: "블록 17의 기록을 한 번 조회한다", subtitle: "지갑 화면 · 예시",
      diagram: draw([["같은 요청", "블록 17"], ["조회 이름", "logs-17"], ["선택한 제공자", "응답 한 건"], ["표시한 값", "블록 17"]]),
      takeaway: "화면에 **블록 17**이 보여도 누가 답했는지는 알 수 없다.",
      narration: "지갑에서 블록 17의 기록을 읽는다고 하자. 같은 요청을 두 곳에서 비교할 수 있도록 logs-17이라고 부른다. 선택한 제공자가 돌려준 기록 한 건에서 17이라는 숫자를 읽는다.",
      mentions: ["같은 요청", "선택한 제공자", "블록 17"],
    },
    {
      label: "호출", title: "앱은 같은 이름으로 기록을 읽는다", subtitle: "조회 조건과 결과의 모양",
      diagram: draw([["조회 조건", "17부터 17"], ["공통 함수", "getLogs"], ["제공자", "조건에 맞는 로그"], ["결과 목록", "TxLog[]"]]),
      takeaway: "공통 함수 **getLogs**는 조건에 맞는 로그를 목록으로 돌려준다.",
      narration: "조회 조건의 시작과 끝을 모두 17로 둔다. 제공자에 따라 읽을 수 있는 범위는 다르지만 공통 함수 getLogs가 돌려줄 결과 목록의 형식은 TxLog[]로 정해져 있다.",
      mentions: ["공통 함수", "getLogs", "결과 목록"],
    },
    {
      label: "경로", title: "두 기록에서 답한 곳을 따로 찾는다", subtitle: "같은 블록을 조회한 두 사례",
      diagram: draw([["첫째 기록", "로그 조회"], ["기본 경로", "Helios"], ["둘째 기록", "로그 조회"], ["응답 출처", "실행 RPC"]], true),
      takeaway: "기본 경로는 **Helios**다. 둘째 기록의 로그는 **실행 RPC**에서 왔다.",
      narration: "두 줄은 서로 다른 조회 기록이다. 처음 준비할 때는 둘 다 동기화를 기다린다. 둘째 기록에서 실행 RPC가 답한 것은 로그 조회뿐이다. 잔액은 계속 Helios가 읽는다.",
      mentions: ["기본 경로", "실행 RPC", "Helios"],
    },
    {
      label: "변환", title: "두 응답에 적힌 0x11이 같은 수가 된다", subtitle: "16진수로 쓴 블록 번호",
      diagram: draw([["첫 응답", "0x11"], ["블록 번호", "17n"], ["다른 응답", "0x11"], ["블록 번호", "17n"]], true),
      takeaway: "두 줄 모두 **17n**이다. 숫자를 바꾼 뒤에는 응답 경로가 보이지 않는다.",
      narration: "두 응답에서 16진수 0x11을 읽는다. 큰 정수로 바꾸면 블록 번호는 17n이다. n은 정수의 자료형을 나타낸다. 어떤 프로그램이 답했는지는 따로 기록해야 한다.",
      mentions: ["0x11", "블록 번호", "17n"],
    },
    {
      label: "오류", title: "준비할 때와 조회할 때의 오류를 구별한다", subtitle: "어디까지 진행했을까?",
      diagram: draw([["준비 단계", "주소 없음"], ["초기화 중단", "제공자 없음"], ["조회 단계", "응답 오류"], ["앱에 알림", "조회 실패"]], true),
      takeaway: "준비 단계가 끝나야 조회할 수 있다. **응답 오류**는 앱에 그대로 전달된다.",
      narration: "첫 줄은 주소가 없어 초기화가 중단된 경우다. 둘째 줄은 준비를 마친 뒤 조회 단계에서 응답 오류가 난 경우다. 이 코드에는 다른 곳에 자동으로 다시 묻는 처리가 없다.",
      mentions: ["준비 단계", "조회 단계", "응답 오류"],
    },
    {
      label: "근거", title: "코드에서 확인할 수 있는 범위는 어디까지일까?", subtitle: "0.1.0-alpha.13",
      diagram: draw([["코드 버전", "b4ad096e"], ["호출 형식", "getLogs"], ["숫자 변환", "0x11 → 17n"], ["실행 기록", "따로 확인"]]),
      takeaway: "코드에서 **숫자 변환**을 읽고, 실제 응답 경로는 **실행 기록**에서 찾는다.",
      narration: "코드 버전 b4ad096e에서 getLogs의 호출 형식과 숫자 변환을 확인한다. 블록 17은 설명용 예시다. 실제 서비스에서 누가 얼마나 빨리 답했는지 알려면 실행 기록이 필요하다.",
      mentions: ["숫자 변환", "실행 기록", "b4ad096e"],
    },
    {
      label: "복습", title: "숫자 17 옆에 어떤 기록이 더 필요할까?", subtitle: "다음 글의 시험 화면으로",
      diagram: draw([["화면", "17"], ["같은 요청", "logs-17"], ["호출 기록", "로그 조회"], ["선택한 제공자", "어디서 왔나"]]),
      takeaway: "숫자 17을 **호출 기록**과 연결해야 **선택한 제공자**를 확인할 수 있다.",
      narration: "같은 요청을 뜻하는 logs-17로 호출 기록을 찾는다. 선택한 제공자와 실제로 로그를 돌려준 곳이 기록돼 있으면 다음 글에서 설정을 바꾸기 전후를 비교할 수 있다.",
      mentions: ["같은 요청", "호출 기록", "선택한 제공자"],
    },
  ],
};
