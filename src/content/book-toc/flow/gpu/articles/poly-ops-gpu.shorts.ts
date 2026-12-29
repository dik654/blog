// 장면 1 overview, 장면 2 form-domain, 장면 3 coset-plan, 장면 4 recurrence-map, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "결과 확인", "자료 형식"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp40-main", tag: "자료 형식", question: "같은 숫자 배열은 언제 다른 값이 될까?",
  scenes: [
    {
      label: "배열", title: "첫 값 1의 뜻을 확인한다", subtitle: "첫 칸의 1은 어떤 값일까?",
      diagram: { ...draw([["실행 기록", "배열 1, 2"], ["계수 배열", "상수항 1"], ["지점별 값", "첫 값 1"], ["형식 표식", "두 경우 구별"]]), zoom },
      takeaway: "형식 표식으로 두 경우를 가린다",
      narration: "계수 배열 (1, 2)는 다항식 1+2X를 나타낸다. 지점별 값이라면 첫 번째 지점에서 얻은 값이 1이다. 실행 기록의 형식 표식이 두 경우를 구분한다.",
      mentions: ["실행 기록", "계수 배열", "지점별 값", "형식 표식"],
    },
    {
      label: "곱셈", title: "같은 지점의 값끼리 곱한다", subtitle: "어느 배열을 칸별로 곱할까?",
      diagram: { ...draw([["실행 기록", "두 다항식"], ["계수끼리", "3, 2, 0"], ["같은 지점", "3, 12, 25"], ["복원", "3, 7, 2"]]), zoom },
      takeaway: "복원하면 계수는 3, 7, 2다",
      narration: "1+2X와 3+X의 계수끼리 같은 자리에서 곱하면 3, 2, 0이다. 실제 곱의 계수와 다르다. 0, 1, 2에서 계산한 값끼리 곱하면 3, 12, 25다. 이 세 값에서 실제 곱의 계수를 복원할 수 있다.",
      mentions: ["계수끼리", "3, 2, 0", "3, 12, 25", "복원", "3, 7, 2"],
    },
    {
      label: "지점 이동", title: "둘째 칸은 세 배가 된다", subtitle: "세 배 옮긴 지점의 값은 얼마일까?",
      diagram: { ...draw([["실행 기록", "계수 1, 2"], ["첫 칸", "1×1=1"], ["둘째 칸", "2×3=6"], ["변환", "세 배 옮긴 점"]]), zoom },
      takeaway: "변환하면 옮긴 지점의 값이 나온다",
      narration: "다항식 1+2X에 3X를 넣는다. 첫 칸은 상수항이므로 3의 0제곱인 1을 곱한다. 새 계수 (1, 6)에 수론적 변환을 적용하면 원래 다항식을 세 배 옮긴 점에서 계산한 값이 나온다.",
      mentions: ["첫 칸", "변환", "세 배 옮긴 점"],
    },
    {
      label: "계산 순서", title: "중간값 8을 다음 계산에 쓴다", subtitle: "1+2X+3X²에 2를 넣으면?",
      diagram: { ...draw([["실행 기록", "높은 차수부터"], ["시작", "3"], ["중간값", "3×2+2=8"], ["마지막 값", "8×2+1=17"]]), zoom },
      takeaway: "마지막 값은 17이다",
      narration: "최고차항의 계수 3에서 시작한다. 앞의 결과에 2를 곱하고 다음 계수를 더한다. 마지막 값은 8×2+1=17이다. 몫이 3X+8이고 나머지가 17인지 원래 식으로 검산한다.",
      mentions: ["시작", "3", "마지막 값", "8×2+1=17"],
    },
    {
      label: "검증", title: "실행 시간 2ms로 나눈다", subtitle: "커널은 초당 몇 개를 처리했을까?",
      diagram: { ...draw([["실행 기록", "4개 작업"], ["작업당", "1,024개"], ["실행 시간", "2ms"], ["초당", "2,048,000개"]]), zoom },
      takeaway: "초당 2,048,000개를 처리했다",
      narration: "작업당 1,024개씩 기준값과 일치했다. 네 작업을 합치면 4,096개다. 4,096개를 2ms로 나누면 초당 2,048,000개다. 전송과 검증까지 포함한 전체 시간은 따로 잰다.",
      mentions: ["작업당", "1,024개", "2ms", "초당", "2,048,000개"],
    },
  ],
};
