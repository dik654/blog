// 장면 1 overview, 장면 2 worker-residency, 장면 3 queue-progress, 장면 4 work-assignment, 장면 5 shutdown, 장면 6 release-gate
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

const zoom = { path: ["2권 GPU 실행", "커널의 수명", "작업 대기열"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp29-main", tag: "작업 대기열", question: "작업 여덟 개가 16ms에서 9ms로 줄어드는 이유는 뭘까?",
  scenes: [
    {
      label: "상주", title: "번호표로 담당을 정한다", subtitle: "작업이 끝나면 블록도 끝날까?",
      diagram: { ...draw([["대기열", "16칸"], ["작업 블록", "4개 상주"], ["번호표", "한 작업씩"], ["완료 신호", "다음 일 받기"]]), zoom },
      takeaway: "완료 신호를 남기고 돌아간다",
      narration: "블록 네 개가 작업마다 새로 시작하지 않고 대기열에서 일을 받는다. 번호표를 받아 한 작업을 마치면 결과를 쓰고 완료 신호를 남긴다.",
      mentions: ["대기열", "번호표", "완료 신호"],
    },
    {
      label: "상한", title: "공유 메모리가 먼저 찬다", subtitle: "몇 블록이 함께 일할 수 있을까?",
      diagram: { ...draw([["대기열", "블록 수 결정"], ["레지스터", "최대 8블록"], ["공유 메모리", "최대 4블록"], ["SM 네 개", "총 16블록"]]), zoom },
      takeaway: "SM 네 개의 상한은 16블록이다",
      narration: "한 SM에서 레지스터는 8블록, 장치 한도는 16블록이다. 공유 메모리가 4블록에 찬다. SM 네 개에서 16블록까지 가능하지만 다른 일을 위해 4개만 쓴다.",
      mentions: ["레지스터", "공유 메모리", "SM 네 개"],
    },
    {
      label: "요청", title: "새 요청 여섯 건이 한꺼번에 온다", subtitle: "얼마나 더 받을 수 있을까?",
      diagram: { ...draw([["대기열", "16칸 중 12칸"], ["남은 칸", "4칸"], ["새 요청", "6건"], ["초과", "2건"]]), zoom },
      takeaway: "초과한 두 건의 처리 방법이 필요하다",
      narration: "초당 400건을 처리해도 지금 남은 칸은 네 개다. 새 요청 중 네 건을 받고 초과한 두 건은 기다리게 하거나 거절하거나 다른 경로로 보낸다.",
      mentions: ["남은 칸", "새 요청", "초과"],
    },
    {
      label: "배분", title: "빈 블록이 두 번째 긴 일을 받는다", subtitle: "긴 일이 한곳에 몰리면?",
      diagram: { ...draw([["대기열", "긴 일 2건"], ["고정 배정", "8 + 8ms"], ["빈 블록", "1 + 8ms"], ["전체 시간", "9ms"]]), zoom },
      takeaway: "전체 시간은 9ms다",
      narration: "고정 배정으로 긴 일 둘이 같은 블록에 가면 16ms가 걸린다. 1ms 뒤 빈 블록이 다음 긴 일을 받으면 전체 시간은 9ms다. 배정 비용은 따로 잰다.",
      mentions: ["고정 배정", "빈 블록", "전체 시간", "9ms"],
    },
    {
      label: "종료", title: "진행 중인 일이 없어야 한다", subtitle: "대기열이 비면 끝내도 될까?",
      diagram: { ...draw([["대기열", "입력 닫힘"], ["대기", "0건"], ["진행 중", "0건"], ["종료 확인", "4개 중 4개"]]), zoom },
      takeaway: "종료 확인은 네 블록 모두에서 받는다",
      narration: "대기가 0건이어도 꺼낸 일을 끝냈는지 확인한다. 진행 중인 일이 없고 입력도 닫혔을 때 네 블록의 종료 확인을 받는다.",
      mentions: ["대기", "0건", "진행 중", "종료 확인"],
    },
    {
      label: "채택", title: "지연이 큰 요청도 따진다", subtitle: "9ms라면 바로 채택할까?",
      diagram: { ...draw([["대기열", "같은 작업 8건"], ["정답", "누락·중복 0건"], ["지연", "95백분위수"], ["복귀", "종료 실패 시"]]), zoom },
      takeaway: "끝나지 않으면 기존 방식으로 복귀한다",
      narration: "같은 여덟 작업의 정답과 최종 상태를 확인하고 누락과 중복을 센다. 입력을 닫거나 취소해도 멈춘 채 끝나지 않으면 즉시 기존 방식으로 복귀한다.",
      mentions: ["정답", "복귀"],
    },
  ],
};
