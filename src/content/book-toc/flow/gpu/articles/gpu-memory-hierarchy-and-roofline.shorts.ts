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

const zoom = { path: ["2권 GPU 실행", "명령과 메모리", "처리 상한"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp15-main", tag: "처리 상한", question: "64번 더할 때 속도를 정하는 것은?",
  scenes: [
    {
      label: "처리량", title: "출력 하나에 256 B를 쓴다", subtitle: "덧셈 64번에 몇 바이트가 필요할까?",
      diagram: { ...draw([["실행 중", "원소 64개"], ["입력 둘", "512 B"], ["출력 하나", "256 B"], ["유효 데이터", "768 B"]]), zoom },
      takeaway: "덧셈 64번에 유효 데이터는 768 B다",
      narration: "입력 둘에서 4바이트씩 64개를 읽으면 모두 512 B다. 유효 데이터 768 B가 어디를 거치는지 살핀다.",
      mentions: ["입력 둘", "512 B", "유효 데이터", "768 B"],
    },
    {
      label: "경로", title: "가까운 캐시부터 찾는다", subtitle: "매번 DRAM까지 읽으러 갈까?",
      diagram: { ...draw([["실행 중", "값 하나"], ["요청", "4바이트"], ["가까운 캐시", "값이 있나?"], ["먼 저장소", "없을 때 읽기"]]), zoom },
      takeaway: "먼 저장소에 가는 양은 달라진다",
      narration: "필요한 원소 하나는 4바이트다. 캐시에서 값을 찾으면 먼 저장소에 다시 갈 필요가 없다.",
      mentions: ["4바이트", "먼 저장소"],
    },
    {
      label: "비율", title: "읽고 쓰기는 총 768바이트다", subtitle: "1바이트에 몇 번 더할까?",
      diagram: { ...draw([["실행 중", "덧셈 64번"], ["읽기", "512바이트"], ["읽고 쓰기", "768바이트"], ["연산 집약도", "64 ÷ 768"]]), zoom },
      takeaway: "1바이트당 1/12회다",
      narration: "읽기로 두 배열의 원소 128개를 가져온다. 768바이트로 구한 연산 집약도는 1/12 FLOP/B다.",
      mentions: ["읽기", "768바이트", "연산 집약도"],
    },
    {
      label: "주소", title: "4바이트 밀림으로 한 조각 늘어난다", subtitle: "128바이트를 몇 조각에 담을까?",
      diagram: { ...draw([["실행 중", "32개 요청"], ["정렬", "네 조각"], ["4바이트 밀림", "다섯 조각"], ["원소 간격 8", "32조각"]]), zoom },
      takeaway: "원소 간격 8이면 32조각이다",
      narration: "연속된 주소를 정렬하면 32바이트 조각 네 개에 담긴다. 249개 이상인 배열에서 원소 간격 8로 읽으면 요청마다 다른 조각에 걸친다.",
      mentions: ["정렬", "원소 간격 8", "32조각"],
    },
    {
      label: "재사용", title: "공유 공간에 옮기려면 복사가 든다", subtitle: "공유 공간에 옮겨 두면 이득일까?",
      diagram: { ...draw([["실행 중", "입력 64개"], ["사용 횟수", "원소당 1회"], ["공유 공간", "추가 복사"], ["절약량", "변화 없음"]]), zoom },
      takeaway: "재사용할 값이 없어 절약량이 없다",
      narration: "이번 덧셈의 입력 사용 횟수는 원소마다 한 번이다. 다시 쓸 값이 없으니 전송 절약량과 복사 비용을 비교한다.",
      mentions: ["사용 횟수", "절약량"],
    },
    {
      label: "저장소", title: "공유 메모리는 한 블록이 쓴다", subtitle: "어느 범위에서 값을 함께 쓸까?",
      diagram: { ...draw([["실행 중", "스레드 32개"], ["레지스터", "각 스레드"], ["공유 메모리", "한 블록"], ["L1 캐시", "한 SM"], ["L2 캐시", "여러 SM"]]), zoom },
      takeaway: "L2 캐시는 여러 SM이 함께 쓴다",
      narration: "각 스레드의 레지스터에 계산할 값을 둔다. 여러 SM이 L2 캐시의 값을 재사용할 수 있다.",
      mentions: ["레지스터", "각 스레드", "L2 캐시", "여러 SM"],
    },
    {
      label: "상한", title: "대역폭에 집약도를 곱한다", subtitle: "초당 몇 번까지 더할 수 있을까?",
      diagram: { ...draw([["실행 중", "64회와 768 B"], ["집약도", "1/12 FLOP/B"], ["대역폭", "1 TB/s"], ["전송 상한", "83.3 GFLOP/s"]]), zoom },
      takeaway: "전송 상한이 연산 상한보다 낮다",
      narration: "실제 DRAM 전송량을 768 B로 가정하면 집약도는 1/12 FLOP/B다. 전송 상한은 약 83.3 GFLOP/s로 가정한 연산 상한 1 TFLOP/s보다 작다.",
      mentions: ["집약도", "1/12 FLOP/B", "전송 상한", "83.3 GFLOP/s"],
    },
    {
      label: "대역폭", title: "쓴 양은 256 B다", subtitle: "1 μs가 걸리면 유효 대역폭은?",
      diagram: { ...draw([["실행 중", "원소 64개"], ["읽은 양", "512 B"], ["쓴 양", "256 B"], ["구간 시간", "1 μs"], ["유효 대역폭", "0.768 GB/s"]]), zoom },
      takeaway: "유효 대역폭은 0.768 GB/s다",
      narration: "입력 두 개에서 읽은 양은 512 B다. 768 B를 1 μs로 나누면 유효 대역폭은 0.768 GB/s다.",
      mentions: ["읽은 양", "512 B", "1 μs", "유효 대역폭", "0.768 GB/s"],
    },
    {
      label: "비교", title: "실행 경로에 맞는 값을 고른다", subtitle: "어떤 연산의 성능에 견줄까?",
      diagram: { ...draw([["실행 중", "64회 덧셈"], ["명령 확인", "SASS"], ["실행 경로", "FP32 덧셈"], ["텐서 연산", "FP16"]]), zoom },
      takeaway: "FP16 텐서 연산과는 구별한다",
      narration: "0을 더하는 단계가 없어졌는지 SASS에서 확인한다. FP32 덧셈을 FP16 텐서 연산의 최댓값에 견줄 수 없다.",
      mentions: ["SASS", "FP32 덧셈", "텐서 연산", "FP16"],
    },
    {
      label: "실험", title: "총 호출 비용은 4 ms다", subtitle: "작은 커널을 자주 부른다면?",
      diagram: { ...draw([["실행 중", "1,000번 호출"], ["회당 비용", "4 μs 가정"], ["총 호출 비용", "4 ms"], ["커널 통합", "호출 감소"]]), zoom },
      takeaway: "커널 통합 뒤 전체 시간을 잰다",
      narration: "회당 비용을 4 μs로 놓고 작은 커널을 1,000번 연속 호출한다. 커널 통합으로 호출 수가 줄어도 블록마다 필요한 자원이 늘 수 있다.",
      mentions: ["회당 비용", "커널 통합"],
    },
  ],
};
