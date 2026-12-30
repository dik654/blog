// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 lane-budget, 장면 10 memory-channels, 장면 11 core-character, 장면 12 product-tiers, 장면 13 selection-gate, 장면 14 field-lab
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

const zoom = { path: ["1권 서버 구성", "서버와 GPU", "연결 레인"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp04-main", tag: "연결 레인", question: "GPU가 데이터를 기다리는 이유는?",
  scenes: [
    {
      label: "선택", title: "장치 연결에 쓸 레인이 모자랐다", subtitle: "코어가 많으면 충분할까?",
      diagram: { ...draw([["GPU 서버", "GPU 8장"], ["CPU 선택", "코어 수 기준"], ["장치 연결", "레인 부족"], ["다른 소켓", "메모리 우회"]]), zoom },
      takeaway: "다른 소켓까지 가는 장치도 있었다",
      narration: "GPU 8장을 쓰는 서버에서 코어 수 기준으로 CPU를 고른 예다. 메모리 우회가 필요한 장치를 보드 배선도에서 찾는다.",
      mentions: ["GPU 8장", "코어 수 기준", "다른 소켓", "메모리 우회"],
    },
    {
      label: "공급", title: "메모리 채널에서 자료를 읽는다", subtitle: "데이터는 어디를 거칠까?",
      diagram: { ...draw([["GPU 서버", "읽기 대기"], ["CPU", "읽기와 통신"], ["메모리 채널", "자료 공급"], ["장치 통로", "GPU로 이동"]]), zoom },
      takeaway: "장치 통로가 좁으면 GPU가 기다린다",
      narration: "CPU는 파일에서 데이터를 읽고 통신을 준비한다. 계산이 빨라도 장치 통로가 막히면 자료를 제때 보내지 못한다.",
      mentions: ["CPU", "장치 통로"],
    },
    {
      label: "합계", title: "NIC 2장에 32레인을 더한다", subtitle: "전부 직접 연결하려면?",
      diagram: { ...draw([["GPU 서버", "장치 목록"], ["GPU 8장", "128레인"], ["NIC 2장", "32레인"], ["NVMe 4개", "16레인"], ["직접 연결", "176레인"]]), zoom },
      takeaway: "직접 연결에는 176레인이 필요하다",
      narration: "GPU 8장에 각각 16레인을 배정한다. 128과 32에 16을 더하면 176레인이다.",
      mentions: ["GPU 8장", "16레인", "직접 연결", "176레인"],
    },
    {
      label: "역할", title: "메모리 공급 속도도 확인한다", subtitle: "GPU가 계속 계산하려면?",
      diagram: { ...draw([["GPU 서버", "입력 자료"], ["자료 준비", "전처리"], ["메모리 공급", "대역폭"], ["전송 경로", "레인과 위치"]]), zoom },
      takeaway: "전송 경로가 장치마다 충분해야 한다",
      narration: "자료 준비에서는 읽기와 전처리를 제때 끝내야 한다. 레인과 위치를 확인해 가까운 소켓에서 자료를 보낼 수 있게 한다.",
      mentions: ["자료 준비", "전처리", "전송 경로", "레인과 위치"],
    },
    {
      label: "대기", title: "통로 포화로 전송이 늦을 수 있다", subtitle: "코어를 늘려도 늦는 이유는?",
      diagram: { ...draw([["GPU 서버", "처리 대기"], ["코어 추가", "계산 여유"], ["통로 포화", "전송 지연"], ["CPU 부하", "압축과 통신"]]), zoom },
      takeaway: "반대로 CPU 부하가 커도 GPU가 쉰다",
      narration: "코어 추가가 도움이 되는 건 CPU가 계산에 바쁠 때다. 통로가 충분해도 압축과 통신 제어에 걸린 시간을 따로 잰다.",
      mentions: ["코어 추가", "CPU 부하", "압축과 통신"],
    },
    {
      label: "자원", title: "채널은 메모리 읽기에 쓰인다", subtitle: "무엇을 각각 세야 할까?",
      diagram: { ...draw([["GPU 서버", "실행 준비"], ["코어", "나눠 할 계산"], ["채널", "메모리 읽기"], ["레인", "장치 연결"]]), zoom },
      takeaway: "레인은 장치 연결에 쓰인다",
      narration: "코어 수만큼 빨라지려면 계산을 잘 나눌 수 있어야 한다. 레인 수와 보드의 실제 배선을 대조한다.",
      mentions: ["코어", "레인", "장치 연결"],
    },
    {
      label: "배선", title: "부족한 양은 48레인이다", subtitle: "128레인에 모두 꽂으려면?",
      diagram: { ...draw([["GPU 서버", "176레인"], ["한 소켓", "128레인"], ["부족한 양", "48레인"], ["스위치", "상위 폭 공유"]]), zoom },
      takeaway: "스위치에 네 장을 묶는 방법이 있다",
      narration: "한 소켓의 외부 장치용 레인이 128개라고 가정한다. GPU 네 장이 스위치 위에서 16레인을 공유하면 48레인을 아끼지만 동시 전송은 느려질 수 있다.",
      mentions: ["한 소켓", "48레인", "스위치"],
    },
    {
      label: "처리", title: "전처리한 값을 가속기에 넘긴다", subtitle: "CPU는 어떤 일을 할까?",
      diagram: { ...draw([["GPU 서버", "학습 데이터"], ["저장 장치", "읽기"], ["전처리", "디코딩과 증강"], ["가속기", "행렬 연산"]]), zoom },
      takeaway: "가속기가 행렬 연산을 이어 간다",
      narration: "저장 장치의 속도와 연결 폭이 읽는 시간을 제한한다. 가속기가 쉴 때는 전처리와 통신 시간도 확인한다.",
      mentions: ["저장 장치", "전처리", "가속기", "행렬 연산"],
    },
    {
      label: "공유", title: "단독 사용 때는 모두 쓸 수 있다", subtitle: "16레인을 넷이 함께 쓰면?",
      diagram: { ...draw([["GPU 서버", "장치로 이동"], ["상위 통로", "16레인"], ["단독 사용", "16레인 분량"], ["동시 사용", "4레인 분량"]]), zoom },
      takeaway: "균등하게 나누면 4레인 분량씩이다",
      narration: "네 장치를 함께 묶어 상위 통로를 살핀다. 네 장치가 같은 방향으로 동시에 전송하고 고르게 나누면 각각 4레인 분량이다.",
      mentions: ["상위 통로", "4레인 분량"],
    },
    {
      label: "채널", title: "12채널을 채우면 1.5배다", subtitle: "12채널을 다 채우면?",
      diagram: { ...draw([["GPU 서버", "자료 읽기"], ["기준 구성", "8채널"], ["전부 장착", "12채널"], ["일부 장착", "8개만 사용"]]), zoom },
      takeaway: "일부 장착 시 8채널 수준에 머문다",
      narration: "8채널과 같은 전송률로 비교한다. 지원 채널이 12개여도 8개만 사용하면 8채널 수준이다.",
      mentions: ["8채널", "일부 장착", "8개만 사용"],
    },
    {
      label: "위치", title: "원격 접근에는 통로가 더 든다", subtitle: "다른 소켓에서 읽으면?",
      diagram: { ...draw([["GPU 서버", "0번 메모리"], ["가속기 위치", "1번 소켓"], ["원격 접근", "추가 이동"], ["가까운 배치", "1번 메모리"]]), zoom },
      takeaway: "가까운 배치로 이동을 줄인다",
      narration: "1번 소켓의 가속기가 0번 메모리에서 데이터를 읽는다. 읽는 프로세스까지 1번 메모리와 같은 쪽에 둔다.",
      mentions: ["0번 메모리", "1번 소켓", "가까운 배치", "1번 메모리"],
    },
    {
      label: "두 소켓", title: "4링크 구성은 128레인을 남긴다", subtitle: "두 소켓이면 256레인일까?",
      diagram: { ...draw([["GPU 서버", "176레인"], ["단순 합", "256레인"], ["4링크", "128레인"], ["3링크", "최대 160레인"]]), zoom },
      takeaway: "3링크로도 16레인이 부족하다",
      narration: "두 소켓이 제공하는 레인의 단순 합에서 소켓끼리 쓰는 몫을 빼야 한다. 3링크 구성은 256에서 96을 뺀 최대 160레인까지 장치에 쓸 수 있다.",
      mentions: ["단순 합", "3링크", "최대 160레인"],
    },
    {
      label: "결정", title: "다른 구성으로 요구량을 줄인다", subtitle: "어느 구성이 맞을까?",
      diagram: { ...draw([["GPU 서버", "176레인"], ["직접 연결", "요구량 초과"], ["다른 구성", "공유와 축소"], ["운영 비용", "전력과 이용료"]]), zoom },
      takeaway: "운영 비용까지 더해 결정한다",
      narration: "세 구성 모두 176레인의 직접 연결이 어렵다. 전력과 이용료 외에 냉각과 이중화, 원격 관리 비용도 더한다.",
      mentions: ["176레인", "직접 연결", "운영 비용", "전력과 이용료"],
    },
    {
      label: "검증", title: "실제 폭은 x8로 줄었다", subtitle: "사양표의 x16이 실제 폭일까?",
      diagram: { ...draw([["GPU 서버", "장치 확인"], ["지원 폭", "x16"], ["실제 폭", "x8"], ["배치 대조", "0번과 1번"]]), zoom },
      takeaway: "배치 대조로 두 소켓의 차이를 본다",
      narration: "GPU3이 지원하는 폭은 x16이다. GPU3은 0번에 있고 모든 NIC는 1번에 있다. 배치 대조 후 라이저와 BIOS도 확인한다.",
      mentions: ["x16", "배치 대조"],
    },
  ],
};
