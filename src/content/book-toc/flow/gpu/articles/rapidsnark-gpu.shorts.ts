// 장면 1 overview, 장면 2 input-contract, 장면 3 cpu-stage-map, 장면 4 gpu-boundary, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "결과 확인", "전체 시간"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp43-main", tag: "전체 시간", question: "대기까지 더하면 어느 경로가 빠를까?",
  scenes: [
    {
      label: "구현", title: "GPU 경로를 가정한다", subtitle: "0.0.8판은 어디에서 실행할까?",
      diagram: { ...draw([["실행 기록", "공식 코드"], ["CPU", "현재 구현"], ["GPU", "새로 제안"], ["비교 대상", "같은 요청"]]), zoom },
      takeaway: "같은 요청을 비교 대상으로 삼는다",
      narration: "공식 0.0.8판은 CPU에서 증명을 만든다. 그 순서를 따라 시간을 잰다. GPU에서 큰 NTT와 MSM을 처리하는 경로는 제안이다. 같은 요청의 결과를 확인한 뒤 시간을 비교한다.",
      mentions: ["CPU", "GPU", "비교 대상", "같은 요청"],
    },
    {
      label: "입력", title: "증명 키의 변수 수도 여덟이다", subtitle: "요청 42번의 두 파일이 맞을까?",
      diagram: { ...draw([["실행 기록", "요청 42번"], ["증인 값", "변수 8개"], ["증명 키", "공개 값 2개"], ["요약값", "각각 확인"]]), zoom },
      takeaway: "요약값까지 확인한다",
      narration: "이 예의 증인 값은 BN254 스칼라체를 쓰고 변수는 여덟 개다. 두 파일의 법과 변수 수가 같아도 다른 회로에 속할 수 있다. 제안한 경로는 각 요약값까지 확인한다.",
      mentions: ["증인 값", "요약값"],
    },
    {
      label: "누적", title: "둘째가 더할 15도 남겨야 한다", subtitle: "두 스레드가 2번 칸에 더하면?",
      diagram: { ...draw([["실행 기록", "CPU의 0"], ["첫 스레드", "2 더하기"], ["둘째", "15 더하기"], ["잠금", "합계 17"]]), zoom },
      takeaway: "잠금을 써서 두 값을 모두 남긴다",
      narration: "첫 스레드가 2번 칸에 2를 더한다. 두 스레드는 같은 칸에 결과를 남긴다. 둘째가 15를 더하면 합은 17이다. 공식 CPU 코드는 잠금으로 두 덧셈이 모두 남도록 한다.",
      mentions: ["첫 스레드", "둘째", "잠금"],
    },
    {
      label: "대기", title: "대기 4ms라면 4ms를 아낀다", subtitle: "4ms가 10ms로 늘어난다면?",
      diagram: { ...draw([["실행 기록", "기준 18ms"], ["계산 5ms", "GPU"], ["대기 4ms", "전체 14ms"], ["대기 10ms", "전체 20ms"]]), zoom },
      takeaway: "대기 10ms이면 기준보다 느리다",
      narration: "가정한 GPU 경로는 계산 5ms에 입력 전송 3ms, 출력 전송과 동기화 각 1ms가 든다. 대기 전 합계는 10ms다. 대기가 4ms라면 14ms다. 대기 10ms로 늘면 전체 20ms가 돼 기준 18ms보다 2ms 더 걸린다.",
      mentions: ["기준 18ms", "계산 5ms", "GPU", "대기 10ms", "전체 20ms"],
    },
    {
      label: "승인", title: "CPU 전환도 따로 센다", subtitle: "GPU가 맡은 건수는 몇 건일까?",
      diagram: { ...draw([["실행 기록", "요청 100건"], ["GPU 성공", "90건"], ["CPU 전환", "10건"], ["전체 승인", "100건"]]), zoom },
      takeaway: "전체 승인 수와 장치별 건수를 나눈다",
      narration: "100건 중 GPU 성공이 90건이라고 하자. CPU 전환 10건과 GPU 성공 90건을 합치면 전체 승인 수는 100건이다. 실패는 0건이다.",
      mentions: ["GPU 성공", "90건", "CPU 전환", "10건", "전체 승인", "100건"],
    },
  ],
};
