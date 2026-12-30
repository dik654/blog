// 장면 1 overview, 장면 2 collectives, 장면 3 pipeline-stages, 장면 4 tile-scheduler, 장면 5 stream-k, 장면 6 cluster-multicast, 장면 7 autotuning, 장면 8 evidence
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

const zoom = { path: ["2권 GPU 실행", "행렬곱 분담", "조각 배분"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp24-main", tag: "조각 배분", question: "블록 8개가 타일 20개를 어떻게 나눌까?",
  scenes: [
    {
      label: "출력", title: "가로로 다섯 칸씩 나눈다", subtitle: "출력 타일은 몇 개일까?",
      diagram: { ...draw([["행과 열", "512 × 640"], ["세로", "512 ÷ 128"], ["가로", "640 ÷ 128"], ["출력 타일", "4 × 5 = 20개"]]), zoom },
      takeaway: "출력 타일이 20개다",
      narration: "세로 512칸을 128칸씩 나누면 네 줄이다. 가로 다섯 칸에 네 줄을 곱하면 출력 타일이 20개다.",
      mentions: ["세로", "가로", "출력 타일"],
    },
    {
      label: "반복", title: "네 번에 걸쳐 누산한다", subtitle: "한 타일을 몇 번에 계산할까?",
      diagram: { ...draw([["행과 열", "타일 (0,0)"], ["깊이", "K는 256"], ["누산", "64씩 네 번"], ["결과 D", "한 번 저장"]]), zoom },
      takeaway: "결과 D는 한 번만 쓴다",
      narration: "깊이 256을 한 번에 64씩 계산한다. 부분합을 네 번 더하고 결과 D를 한 번 쓴다.",
      mentions: ["깊이", "결과 D"],
    },
    {
      label: "버퍼", title: "한 벌에는 32KiB가 든다", subtitle: "입력을 네 벌 담으려면?",
      diagram: { ...draw([["행과 열", "128 × 128"], ["조각 A", "16KiB"], ["한 벌", "32KiB"], ["네 벌", "128KiB"]]), zoom },
      takeaway: "네 벌의 입력은 128KiB다",
      narration: "조각 A가 16KiB이고 B도 같은 크기다. 두 입력을 합친 32KiB를 네 벌 두면 128KiB다.",
      mentions: ["조각 A", "16KiB", "32KiB", "네 벌", "128KiB"],
    },
    {
      label: "배정", title: "셋째 차례에 네 자리가 빈다", subtitle: "어디서 빈자리가 생길까?",
      diagram: { ...draw([["행과 열", "타일 20개"], ["첫 두 차례", "8개씩 총 16개"], ["셋째 차례", "4개만 남음"], ["사용 비율", "약 83.3%"]]), zoom },
      takeaway: "사용 비율은 약 83.3%다",
      narration: "블록 8개가 타일을 하나씩 맡아 두 차례에 16개를 처리한다. 셋째 차례에는 타일이 4개만 남는다. 전체 24자리 중 20자리를 쓰므로 사용 비율은 20 ÷ 24로 약 83.3%다.",
      mentions: ["사용 비율", "약 83.3%"],
    },
    {
      label: "분할", title: "한 블록이 10회씩 맡는다", subtitle: "K를 나누면 무엇이 달라질까?",
      diagram: { ...draw([["행과 열", "타일 20개"], ["전체 반복", "20 × 4 = 80"], ["한 블록", "10회씩"], ["경계", "네 타일 합산"]]), zoom },
      takeaway: "경계에서 부분합을 더한다",
      narration: "전체 반복 80회를 블록 8개에 나눈다. 10회씩 맡으면 경계에 걸린 네 타일은 따로 부분합을 더해야 한다.",
      mentions: ["전체 반복", "10회씩", "경계"],
    },
    {
      label: "전송", title: "동시 전송으로 한 번에 보낸다", subtitle: "B를 한 번에 보낼 수 있을까?",
      diagram: { ...draw([["행과 열", "세로 두 칸"], ["두 블록", "같은 B 필요"], ["동시 전송", "B를 한 번"], ["공유 메모리", "한 벌씩 도착"]]), zoom },
      takeaway: "공유 메모리마다 B가 한 벌씩 온다",
      narration: "세로로 이웃한 두 블록은 같은 B를 쓴다. 한 번만 보내도 두 블록의 공유 메모리에 같은 B가 한 벌씩 들어간다.",
      mentions: ["두 블록", "공유 메모리"],
    },
    {
      label: "선택", title: "빌드한 후보의 정확도부터 본다", subtitle: "어느 조합이 더 빠를까?",
      diagram: { ...draw([["행과 열", "입력 크기 고정"], ["후보", "2 × 2 × 2 × 2"], ["정확도", "허용 오차 확인"], ["반복 측정", "p50과 p95"]]), zoom },
      takeaway: "반복 측정으로 후보를 고른다",
      narration: "두 가지씩 네 번 골라 후보 16개를 만든다. 기준값과 비교해 통과한 뒤 반복 측정으로 p50과 p95를 구한다.",
      mentions: ["후보", "반복 측정", "p50과 p95"],
    },
    {
      label: "근거", title: "빈자리는 약 16.7%다", subtitle: "16.7%는 무엇을 센 값일까?",
      diagram: { ...draw([["행과 열", "타일 20개"], ["총 24자리", "세 차례"], ["빈자리", "4 ÷ 24"], ["실행 시간", "합산 비용 포함"]]), zoom },
      takeaway: "실행 시간은 따로 잰다",
      narration: "블록 8개가 세 차례 일할 수 있어 총 24자리다. 실행 시간에는 부분합을 합치는 비용도 들어간다. 실제로 잰 값과 빈자리 비율을 구분한다.",
      mentions: ["총 24자리", "세 차례", "빈자리", "실행 시간"],
    },
  ],
};
