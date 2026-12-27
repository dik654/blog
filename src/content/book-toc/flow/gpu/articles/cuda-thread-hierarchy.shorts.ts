// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 trace, 장면 8 builtin-vars, 장면 9 source-1d, 장면 10 indexing-1d, 장면 11 indexing-2d, 장면 12 warp-runtime, 장면 13 placement, 장면 14 limits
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
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["2권 GPU 실행", "일의 단위", "원소 번호"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp10-main", tag: "원소 번호", question: "열 칸 중 9번에 99를 쓰는 작업은 어디일까?",
  scenes: [
    {
      label: "자리", title: "네 자리씩 세 묶음을 만든다", subtitle: "열 칸인데 왜 자리는 열둘일까?",
      diagram: { ...draw([["배열 길이", "원소 10개"], ["일감", "한 칸씩"], ["네 자리", "세 묶음"], ["남는 자리", "2개"]]), zoom },
      takeaway: "남는 자리 두 개는 읽지 않는다",
      narration: "일감 하나가 두 입력의 같은 칸을 읽고 합을 적는다. 남는 자리는 값을 읽거나 쓰지 않아야 한다. 장치에서 실제로 계산을 맡을 곳은 따로 정해진다.",
      mentions: ["일감", "남는 자리"],
    },
    {
      label: "요청", title: "제출할 때 묶음 수와 크기를 알린다", subtitle: "주 프로그램은 무엇을 보낼까?",
      diagram: { ...draw([["배열 길이", "10칸"], ["준비", "입력 두 개"], ["제출", "3 × 4"], ["완료 확인", "합 읽기"]]), zoom },
      takeaway: "완료 확인 뒤 결과를 쓴다",
      narration: "두 입력 외에도 결과를 담을 배열을 준비한다. 계산이 진행 중일 수 있어 주 프로그램은 완료 확인 뒤에 답을 읽는다.",
      mentions: ["준비", "완료 확인"],
    },
    {
      label: "길이", title: "나머지 두 개가 마지막 묶음에 간다", subtitle: "10개를 4개씩 어떻게 나눌까?",
      diagram: { ...draw([["배열 길이", "10개"], ["가득 찬 곳", "2 × 4 = 8"], ["나머지", "10 − 8 = 2"], ["9번 값", "9 + 90 = 99"]]), zoom },
      takeaway: "9번 값 두 개를 더해 99를 쓴다",
      narration: "가득 찬 곳에서 8개를 맡는다. 한 원소는 4바이트다. 9번 값은 각각 9와 90이다. 합이 99여야 마지막 칸도 맞는다.",
      mentions: ["가득 찬 곳", "9번 값"],
    },
    {
      label: "번호", title: "시작점은 8번이다", subtitle: "마지막 9번은 누가 맡을까?",
      diagram: { ...draw([["배열 길이", "10칸"], ["묶음 2", "두 묶음 뒤"], ["시작점", "2 × 4 = 8"], ["자리 1", "8 + 1 = 9"]]), zoom },
      takeaway: "자리 1이 9번이다",
      narration: "묶음 2 이전에 네 칸짜리 묶음이 두 개 있다. 자리 1은 9번이므로 범위 안이다. 10번과 11번은 건너뛴다.",
      mentions: ["묶음 2", "자리 1"],
    },
    {
      label: "순서", title: "다른 실행에서는 2가 먼저 끝난다", subtitle: "먼저 끝나는 묶음이 달라도 될까?",
      diagram: { ...draw([["배열 길이", "10개"], ["첫 실행", "1 → 0 → 2"], ["다른 실행", "2 → 0 → 1"], ["같은 결과", "9번은 99"]]), zoom },
      takeaway: "겹치는 칸이 없어 같은 결과가 나온다",
      narration: "첫 실행에서는 두 곳에서 계산할 수 있고 1이 먼저 끝난다고 하자. 서로 다른 칸에 쓰면 같은 결과가 나온다. 한 묶음 안에서 값을 주고받을 때는 동기화가 필요하다.",
      mentions: ["첫 실행", "같은 결과"],
    },
    {
      label: "실행 단위", title: "블록 세 개를 한 번에 요청한다", subtitle: "장치는 작업표를 어떻게 읽을까?",
      diagram: { ...draw([["배열 길이", "10칸"], ["스레드", "12개"], ["블록 세 개", "그리드 하나"], ["처리 구역", "SM"]]), zoom },
      takeaway: "처리 구역 안에서 워프로 나눈다",
      narration: "스레드 12개 중 10개만 배열에 접근한다. 처리 구역인 SM은 한 블록의 스레드를 32개씩 워프로 묶어 명령을 실행한다.",
      mentions: ["스레드", "12개", "처리 구역", "SM"],
    },
    {
      label: "워프", title: "블록마다 부분 워프가 생긴다", subtitle: "12개가 한 워프에 모일까?",
      diagram: { ...draw([["배열 길이", "원소 10개"], ["블록 안", "4개씩"], ["부분 워프", "4 / 32"], ["총 세 워프", "9번에 99"]]), zoom },
      takeaway: "총 세 워프가 10개를 처리한다",
      narration: "블록 안에 4개뿐이어도 다른 블록에서 일을 가져오지 않는다. 총 세 워프 중 블록 2의 내부 번호 1이 각 배열에서 36바이트 떨어진 9번을 맡는다.",
      mentions: ["블록 안", "총 세 워프"],
    },
    {
      label: "올림", title: "블록 수를 하나 늘린다", subtitle: "1,000개를 256개씩 묶으면?",
      diagram: { ...draw([["배열 길이", "1,000개"], ["몫과 나머지", "3과 232"], ["블록 수", "3 + 1 = 4"], ["전체 자리", "1,024개"]]), zoom },
      takeaway: "전체 자리에서 24개가 남는다",
      narration: "1,000을 256으로 나눈 몫과 나머지는 3과 232다. 전체 자리 수는 1,024개다. 그중 24개는 범위를 벗어난다. 입력이 0개면 별도로 처리한다.",
      mentions: ["몫과 나머지", "3과 232", "전체 자리", "1,024개"],
    },
    {
      label: "원본", title: "51행에서 9는 통과한다", subtitle: "49행의 식에 2와 4를 넣으면?",
      diagram: { ...draw([["배열 길이", "원소 10개"], ["49행", "4 × 2 + 1"], ["51행", "9 < 10"], ["52행", "C[9] = 99"]]), zoom },
      takeaway: "52행에서 두 값과 0.0f를 더한다",
      narration: "공식 예제의 49행에 블록 크기 4와 번호 2, 내부 번호 1을 넣는다. 52행에서 9와 90에 0.0f까지 더해 99를 쓴다. 원본은 50,000개와 블록당 256개를 쓴다.",
      mentions: ["49행", "52행"],
    },
    {
      label: "검사", title: "번호 후보는 517이다", subtitle: "517번에 접근해도 될까?",
      diagram: { ...draw([["배열 길이", "515개"], ["곱하기 전", "넓은 정수형"], ["번호 후보", "512 + 5"], ["접근 금지", "517 ≥ 515"]]), zoom },
      takeaway: "517 ≥ 515이므로 접근을 건너뛴다",
      narration: "큰 입력에서는 곱하기 전에 넓은 정수형으로 바꾼다. 517 ≥ 515이므로 이 자리에서는 배열을 읽지 않는다. 요청 직후와 완료를 기다릴 때 오류를 각각 확인한다.",
      mentions: ["곱하기 전", "넓은 정수형", "517 ≥ 515"],
    },
    {
      label: "두 축", title: "원소 번호는 13이다", subtitle: "2행 3열은 몇 번일까?",
      diagram: { ...draw([["배열 길이", "너비 5"], ["축별 검사", "2 < 3, 3 < 5"], ["원소 번호", "2 × 5 + 3"], ["바이트 위치", "13 × 4 = 52"]]), zoom },
      takeaway: "바이트 위치는 52다",
      narration: "높이 3과 너비 5에 맞춰 축별 검사를 한다. 4바이트 원소를 연속 저장했을 때 바이트 위치는 52다. 행 사이에 여백이 있으면 실제 행 간격을 쓴다.",
      mentions: ["너비 5", "축별 검사", "바이트 위치"],
    },
    {
      label: "조건", title: "홀수 레인은 이 명령을 건너뛴다", subtitle: "짝수 레인만 계산하면 틀릴까?",
      diagram: { ...draw([["워프 하나", "32개"], ["짝수 레인", "16개 실행"], ["홀수 레인", "16개 제외"], ["분기 비용", "경로별 실행"]]), zoom },
      takeaway: "분기 비용과 정답을 구별한다",
      narration: "짝수 레인 16개가 조건을 만족해 더한다. 분기 비용이 생겨도 조건대로 계산하면 답은 맞을 수 있다. 값을 공유할 때는 별도로 동기화한다.",
      mentions: ["짝수 레인", "분기 비용"],
    },
    {
      label: "자원", title: "입력 대기로 8개가 멈춘다", subtitle: "SM에 머문 워프가 다 일할까?",
      diagram: { ...draw([["SM의 자리", "12칸 가정"], ["상주", "10개"], ["입력 대기", "8개"], ["실행 가능", "2개"]]), zoom },
      takeaway: "실행 가능한 워프는 2개다",
      narration: "상주 워프가 12자리 중 10개를 채운 예다. 실행 가능한 워프 수와 자원 한도를 함께 본다. 클러스터를 쓰더라도 같은 GPC의 여러 SM에 나뉠 수 있다.",
      mentions: ["상주", "10개", "실행 가능", "2개"],
    },
    {
      label: "검증", title: "다른 길이에서도 검사한다", subtitle: "9번에 99를 쓰면 끝일까?",
      diagram: { ...draw([["배열 길이", "10개"], ["마지막 값", "9 + 90"], ["다른 길이", "0, 1, 경계"], ["반복 측정", "완료까지"]]), zoom },
      takeaway: "성능은 반복 측정으로 비교한다",
      narration: "마지막 값이 99이고 10번과 11번에 접근하지 않았는지 확인한다. 실행 시간은 예비 실행 뒤 완료를 확인할 때까지 반복 측정한다. 여기서는 정수 계산만 검산했다.",
      mentions: ["마지막 값", "반복 측정"],
    },
  ],
};
