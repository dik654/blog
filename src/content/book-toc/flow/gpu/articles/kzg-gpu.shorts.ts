// 장면 1 overview, 장면 2 srs-residency, 장면 3 commit-job, 장면 4 opening-dag, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "결과 확인", "검증 결과"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp41-main", tag: "검증 결과", question: "같은 요청의 검증 결과인지 어떻게 알까?",
  scenes: [
    {
      label: "요청", title: "기준점도 여덟 개를 골라 쓴다", subtitle: "7차 다항식에 필요한 점은 몇 개일까?",
      diagram: { ...draw([["실행 기록", "7차 다항식"], ["계수", "8개"], ["기준점", "앞에서 8개"], ["한 요청", "시도 번호"]]), zoom },
      takeaway: "한 요청의 자료로 묶는다",
      narration: "0차 항부터 7차 항까지 계수가 여덟 개다. 차수와 배열 형식을 기록한다. 공개 기준점도 앞에서 여덟 개를 쓴다. 커밋과 증명을 한 요청의 시도 번호에 연결한다.",
      mentions: ["계수", "기준점", "한 요청", "시도 번호"],
    },
    {
      label: "메모리", title: "작업 공간이 더 크다", subtitle: "768바이트만 확보해도 될까?",
      diagram: { ...draw([["실행 기록", "점 8개"], ["기준 자료", "768바이트"], ["작업 공간", "4,096바이트"], ["합계", "6,560바이트"]]), zoom },
      takeaway: "합계는 6,560바이트다",
      narration: "점 하나가 96바이트라면 여덟 개의 기준 자료는 768바이트다. 두 배열에 480바이트가 더 든다. 작업 공간 4,096바이트에 출력 192바이트와 실행 환경 1,024바이트까지 더하면 합계가 6,560바이트다.",
      mentions: ["기준 자료", "768바이트", "작업 공간", "4,096바이트", "합계", "6,560바이트"],
    },
    {
      label: "커밋", title: "일차항은 둘째 점을 쓴다", subtitle: "계수 2와 3은 어떻게 짝지을까?",
      diagram: { ...draw([["실행 기록", "2+3X"], ["상수항", "2와 G"], ["일차항", "3과 [τ]G"], ["커밋 C", "두 점의 합"]]), zoom },
      takeaway: "커밋 C는 두 항의 합이다",
      narration: "작은 식 2+3X에서는 상수항 2에 첫 번째 점 G를 짝지어 2G를 얻는다. 커밋 C는 2G+3[τ]G다. 짝지을 때 사용한 공개 자료의 기저와 번호도 남긴다.",
      mentions: ["2+3X", "상수항", "커밋 C"],
    },
    {
      label: "검증", title: "몫의 커밋이 증명 π다", subtitle: "이전 검증 결과를 다시 써도 될까?",
      diagram: { ...draw([["실행 기록", "지점 z와 값 y"], ["나머지", "0 확인"], ["증명 π", "몫의 커밋"], ["승인 기록", "판본 대조"]]), zoom },
      takeaway: "공개 자료가 바뀌면 승인을 다시 받는다",
      narration: "f에서 y를 뺀 다항식을 X−z로 나눈다. 나머지가 0이어야 몫을 다음 계산에 쓸 수 있다. 승인 기록에 공개 자료의 요약값과 검증기의 판본을 함께 남긴다. 설정이 바뀌면 다시 검증한다.",
      mentions: ["나머지", "승인 기록"],
    },
    {
      label: "시간", title: "전송까지 6ms가 걸린다", subtitle: "1ms와 전체 시간은 어떻게 다를까?",
      diagram: { ...draw([["실행 기록", "차례대로 실행"], ["몫과 MSM", "3+1ms"], ["전송", "2ms 더하기"], ["전체", "최소 8ms"]]), zoom },
      takeaway: "검증까지 전체 시간은 최소 8ms다",
      narration: "몫과 MSM을 차례로 계산한다고 하자. 몫 계산에 3ms, MSM에 1ms가 든다. 전송 2ms와 검증 2ms까지 넣으면 전체 시간은 최소 8ms다. 검증을 통과한 출력만 센다.",
      mentions: ["몫과 MSM", "전송", "전체", "최소 8ms"],
    },
  ],
};
