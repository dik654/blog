// 장면 1 overview, 장면 2 stage-dag, 장면 3 buffer-liveness, 장면 4 overlap, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "자료 전달", "단계 연결"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp37-main", tag: "단계 연결", question: "두 요청을 겹쳐도 같은 증명을 만들 수 있을까?",
  scenes: [
    {
      label: "순서", title: "질문값이 다음 일을 정한다", subtitle: "다음 작업은 언제 시작할까?",
      diagram: { ...draw([["두 요청", "서로 다른 시도"], ["커밋값", "앞 단계 출력"], ["질문값", "다음 입력"], ["출처 확인", "시도별 구분"]]), zoom },
      takeaway: "출처 확인 뒤에 넘긴다",
      narration: "플롱크의 앞 단계가 만든 커밋값을 대화 기록에 넣는다. 대화에서 구한 질문값과 앞 단계의 결과가 같은 시도에서 왔는지 출처 확인을 마친다.",
      mentions: ["커밋값", "질문값", "출처 확인"],
    },
    {
      label: "시도", title: "질문값 β는 이전 시도에서 왔다", subtitle: "다른 시도의 값을 써도 될까?",
      diagram: { ...draw([["두 요청", "시도 41과 42"], ["NTT 완료", "시도 42"], ["질문값 β", "시도 41"], ["시작 보류", "번호 불일치"]]), zoom },
      takeaway: "번호 불일치로 다음 일을 보류한다",
      narration: "시도 42의 NTT 완료 이벤트를 받았고 결과도 검증했다. 번호 불일치가 확인되므로 질문값을 섞을 수 없다. 같은 시도에서 선행 작업을 다시 마칠 때까지 시작 보류 상태다.",
      mentions: ["NTT 완료", "시도 42", "시작 보류", "번호 불일치"],
    },
    {
      label: "메모리", title: "시각 3에는 14GB가 필요하다", subtitle: "18GB를 동시에 쓸까?",
      diagram: { ...draw([["두 요청", "세 버퍼"], ["시각 0", "A 8GB"], ["시각 3", "B 6GB"], ["시각 6", "C 4GB"]]), zoom },
      takeaway: "시각 6부터는 B와 C가 겹친다",
      narration: "시각 0부터 5 직전까지 A에 8GB를 쓴다. 시각 6에 C가 생기면 A는 이미 끝났다. C는 시각 9 직전까지 쓴다. B와 C는 10GB라서 앞서 쓴 14GB가 최대다.",
      mentions: ["시각 0", "시각 6"],
    },
    {
      label: "병렬", title: "합류 시각은 10ms다", subtitle: "두 작업이 함께 시작하면?",
      diagram: { ...draw([["두 요청", "공통 4ms"], ["긴 작업", "6ms"], ["합류", "시각 10ms"], ["마지막 2ms", "총 12ms"]]), zoom },
      takeaway: "마지막 2ms까지 총 12ms다",
      narration: "공통 4ms 뒤에 긴 작업 6ms와 짧은 작업 3ms가 함께 시작한다. 둘이 모두 끝나는 시각 10ms에 합류한 뒤 마지막 2ms를 더하면 총 12ms다.",
      mentions: ["공통 4ms", "긴 작업", "6ms", "합류", "시각 10ms", "마지막 2ms", "총 12ms"],
    },
    {
      label: "속도", title: "나머지 80ms는 그대로다", subtitle: "검증까지 얼마나 빨라질까?",
      diagram: { ...draw([["두 요청", "기존 100ms"], ["커널 20ms", "열 배 가속"], ["나머지", "80ms"], ["합계 82ms", "약 1.22배"]]), zoom },
      takeaway: "전체는 최대 약 1.22배다",
      narration: "커널 20ms만 열 배 가속해서 2ms로 줄인다. 검증을 포함한 나머지 80ms에 2ms를 더한다. 합계 82ms이므로 전체 속도는 최대 약 1.22배다.",
      mentions: ["커널 20ms", "열 배 가속", "나머지", "80ms", "합계 82ms", "약 1.22배"],
    },
  ],
};
