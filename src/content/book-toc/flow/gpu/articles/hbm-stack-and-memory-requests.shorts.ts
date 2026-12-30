// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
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

const zoom = { path: ["2권 GPU 실행", "명령과 메모리", "읽기 요청"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp16-main", tag: "읽기 요청", question: "128바이트를 읽는데 무엇을 기다릴까?",
  scenes: [
    {
      label: "덧셈", title: "결과 배열에 256 B를 쓴다", subtitle: "64번 더하려면 얼마나 옮겨야 할까?",
      diagram: { ...draw([["실행 중", "덧셈 64번"], ["두 입력", "512 B"], ["결과 배열", "256 B"], ["유효량", "768 B"]]), zoom },
      takeaway: "읽고 쓴 유효량은 모두 768 B다",
      narration: "두 입력에서 4바이트씩 64개를 읽으면 합계 512 B다. 유효량 중 처음 32개 작업이 한쪽 배열에서 읽는 양은 128바이트다.",
      mentions: ["두 입력", "512 B", "유효량", "768 B"],
    },
    {
      label: "경로", title: "캐시 조회 뒤에 필요한 값만 요청한다", subtitle: "요청한 원소는 어디에서 찾을까?",
      diagram: { ...draw([["실행 중", "원소 한 개"], ["주소 전달", "어디에 있나"], ["캐시 조회", "없으면 요청"], ["제어기", "순서와 통로"]]), zoom },
      takeaway: "제어기가 읽을 순서를 정한다",
      narration: "계산 장치가 주소 전달을 마치면 가까운 곳부터 찾는다. 제어기는 주소에 맞는 통로를 골라 값을 돌려보낸다.",
      mentions: ["주소 전달", "제어기"],
    },
    {
      label: "조각", title: "연속 접근은 네 조각에 들어간다", subtitle: "같은 양을 읽는데 몇 조각이 필요할까?",
      diagram: { ...draw([["실행 중", "128 B"], ["시작점", "128 B 정렬"], ["연속 접근", "네 조각"], ["8칸 간격", "32조각"]]), zoom },
      takeaway: "8칸 간격이면 32조각이다",
      narration: "시작점이 128바이트 경계에 맞고 한 조각이 32바이트라고 하자. 8칸 간격으로 읽으면 32번째가 248번이므로 원소가 최소 249개 필요하다.",
      mentions: ["시작점", "8칸 간격", "32조각"],
    },
    {
      label: "연결", title: "수직 연결을 따라 내려간다", subtitle: "쌓은 칩에서 계산 칩까지 어떻게 잇나?",
      diagram: { ...draw([["실행 중", "값 한 개"], ["저장 층", "네 층 모형"], ["수직 연결", "층 사이"], ["배선판", "칩 사이"]]), zoom },
      takeaway: "배선판에서 계산 칩으로 이어진다",
      narration: "네 층 모형에서 읽은 값을 아래쪽으로 보낸다. 배선판이 가로로 두 칩을 연결한다.",
      mentions: ["네 층 모형", "배선판"],
    },
    {
      label: "비용", title: "선 개수를 늘려 함께 보낸다", subtitle: "좁은 통로를 넓히면 무엇이 달라질까?",
      diagram: { ...draw([["실행 중", "전송량 부족"], ["선당 속도", "신호 품질"], ["선 개수", "가까이 배치"], ["조립 비용", "연결과 방열"]]), zoom },
      takeaway: "조립 비용과 발열을 함께 따진다",
      narration: "좁은 통로에서 선당 속도를 높이면 신호 품질을 유지하기가 어려워진다. 조립 비용을 따질 때는 층 사이 연결의 품질과 열을 빼내는 경로도 살핀다.",
      mentions: ["선당 속도", "신호 품질", "조립 비용"],
    },
    {
      label: "부품", title: "인터포저가 계산 칩까지 잇는다", subtitle: "세로로 잇는 전극이 데이터 선일까?",
      diagram: { ...draw([["실행 중", "읽은 값"], ["관통 전극", "층과 층"], ["인터포저", "칩과 칩"], ["데이터 폭", "1,024비트"]]), zoom },
      takeaway: "데이터 폭은 전극 전체 수와 다르다",
      narration: "관통 전극은 쌓은 칩을 세로로 잇는다. 전원과 제어용 연결도 있다. HBM3의 데이터 폭은 64비트씩 16개 통로를 더한 값이다.",
      mentions: ["관통 전극", "데이터 폭"],
    },
    {
      label: "행 선택", title: "프리차지로 기존 행을 닫는다", subtitle: "다른 행이 열려 있다면 어떻게 읽을까?",
      diagram: { ...draw([["실행 중", "3번 행 요청"], ["1번 행", "열린 상태"], ["프리차지", "기존 행 닫기"], ["활성화", "3번 행 열기"]]), zoom },
      takeaway: "활성화 뒤 필요한 열을 읽는다",
      narration: "같은 뱅크에 1번 행이 열려 있는데 3번 행을 읽으려 한다. 활성화로 새 행을 열면 원하는 값을 읽을 수 있다.",
      mentions: ["1번 행", "활성화"],
    },
    {
      label: "상한", title: "선당 8 Gb/s라면 8,192 Gb/s다", subtitle: "한 스택에서 초당 얼마나 옮길까?",
      diagram: { ...draw([["실행 중", "데이터 선"], ["채널 16개", "각 64비트"], ["초당 비트", "8,192 Gb/s"], ["스택 하나", "1.024 TB/s"]]), zoom },
      takeaway: "스택 하나의 상한은 1.024 TB/s다",
      narration: "채널 16개에 64비트씩 총 1,024비트다. 선마다 초당 8기가비트를 보내면 스택 하나에서 초당 8,192기가비트를 보낸다. 8비트가 1바이트이므로 초당 1,024기가바이트다.",
      mentions: ["채널 16개", "스택 하나", "1.024 TB/s"],
    },
    {
      label: "전송량", title: "배열 전체로는 64 × 12 = 768바이트다", subtitle: "코드에서 센 양이 그대로 오갈까?",
      diagram: { ...draw([["실행 중", "64번 더하기"], ["원소 한 쌍", "읽기와 쓰기"], ["배열 전체", "768바이트"], ["HBM 전송", "별도 측정"]]), zoom },
      takeaway: "HBM 전송은 따로 측정한다",
      narration: "원소 한 쌍을 읽고 결과 하나를 쓴다. 셋 다 4바이트다. 캐시에서 입력을 다시 쓰면 HBM 전송이 줄어들 수 있다.",
      mentions: ["원소 한 쌍", "HBM 전송"],
    },
    {
      label: "지연", title: "전송량으로 구한 시간 몫은 0.75 ns다", subtitle: "통로가 넓어지면 첫 값도 빨리 올까?",
      diagram: { ...draw([["실행 중", "768바이트"], ["포화 상태", "1.024 TB/s"], ["시간 몫", "0.75 ns"], ["첫 응답", "대기 미포함"]]), zoom },
      takeaway: "첫 응답에 걸리는 시간은 따로 잰다",
      narration: "포화 상태에서 768바이트를 초당 1.024테라바이트로 나눈다. 첫 응답이 오려면 주소를 해석하고 행을 열어 값이 돌아올 때까지 기다려야 한다.",
      mentions: ["768바이트", "포화 상태", "첫 응답"],
    },
  ],
};
