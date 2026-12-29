// 장면 1 overview, 장면 2 parameter-contract, 장면 3 codegen, 장면 4 artifact-lifecycle, 장면 5 runtime-dispatch, 장면 6 release-gate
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

const zoom = { path: ["3권 응용과 회로", "결과 확인", "실행 환경"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp42-main", tag: "실행 환경", question: "같은 요청이 두 장치에서 어떻게 실행될까?",
  scenes: [
    {
      label: "요청", title: "두 그룹에 MSM을 요청한다", subtitle: "벨퍼슨이 요청한 세 연산은?",
      diagram: { ...draw([["실행 기록", "빌드 파일"], ["FFT", "스칼라"], ["MSM", "G1과 G2"], ["코드 생성", "세 연산"]]), zoom },
      takeaway: "세 연산의 코드를 만든다",
      narration: "스칼라의 FFT를 맡길 코드를 요청한다. 같은 파일에서 두 가지 계산을 더 요청한다. G1과 G2의 MSM까지 등록하면 세 연산의 코드를 만들 준비가 끝난다.",
      mentions: ["FFT", "스칼라", "MSM", "G1과 G2", "세 연산"],
    },
    {
      label: "표현", title: "OpenCL은 이웃한 두 칸을 묶는다", subtitle: "256비트에 몇 칸이 필요할까?",
      diagram: { ...draw([["실행 기록", "정수 8개"], ["CUDA", "32비트씩"], ["OpenCL", "64비트씩"], ["같은 값", "256비트"]]), zoom },
      takeaway: "같은 값을 네 칸에 담는다",
      narration: "CUDA는 32비트 정수 여덟 개를 한 칸씩 그대로 쓴다. OpenCL은 낮은 자리부터 둘씩 묶어 네 칸에 같은 값을 담는다. R²는 그대로 두고 INV는 폭에 맞춰 구한다.",
      mentions: ["CUDA", "OpenCL", "같은 값"],
    },
    {
      label: "중복", title: "좌표에 쓸 Fp를 더한다", subtitle: "등록을 다섯 번 시도한 결과는?",
      diagram: { ...draw([["실행 기록", "이름 확인"], ["Scalar", "FFT와 MSM"], ["Fp", "좌표용"], ["Fp2", "총 세 이름"]]), zoom },
      takeaway: "Fp2까지 세 이름이 남는다",
      narration: "FFT를 등록할 때 Scalar를 넣는다. 두 가지 MSM도 같은 스칼라를 쓴다. G1의 좌표에는 Fp를, G2의 좌표에는 Fp2를 쓴다. 같은 이름을 빼니 등록 시도 다섯 번에 세 이름이 남는다.",
      mentions: ["Scalar", "Fp", "Fp2"],
    },
    {
      label: "평균 시간", title: "초기화는 한 번에 20ms다", subtitle: "한 번에 30ms씩만 들까?",
      diagram: { ...draw([["실행 기록", "빌드 60초"], ["600회", "100ms"], ["초기화", "20ms"], ["평균", "150ms"]]), zoom },
      takeaway: "평균은 150ms다",
      narration: "같은 파일로 600회 실행하면 빌드에 든 60초는 한 번에 100ms씩이다. 초기화 2초를 100회에 나눈 20ms와 매번 드는 30ms까지 더하면 평균 150ms다.",
      mentions: ["600회", "100ms", "초기화", "20ms", "평균", "150ms"],
    },
    {
      label: "대조", title: "두 장치 중 한쪽이 실패한다", subtitle: "프로그램이 같으면 값도 같을까?",
      diagram: { ...draw([["실행 기록", "같은 입력"], ["CPU", "기준값 A"], ["두 장치", "한쪽 실패"], ["배포 보류", "실패 기록"]]), zoom },
      takeaway: "한쪽이 실패하면 배포 보류다",
      narration: "CPU가 표준 표현으로 돌려준 값 A와 두 장치에서 얻은 결과를 비교한다. 두 장치 중 한쪽이 실패하거나 값을 잘라 낸다면 배포를 보류한다. 실패를 구분해서 기록한다.",
      mentions: ["CPU", "두 장치", "배포 보류"],
    },
    {
      label: "배포", title: "캐시를 쓰는 경우도 확인한다", subtitle: "새 파일을 언제 써도 될까?",
      diagram: { ...draw([["실행 기록", "컴파일 옵션"], ["새 빌드", "기준값 비교"], ["캐시", "반복 실행"], ["승인", "증명 확인"]]), zoom },
      takeaway: "별도 검증기가 증명을 승인한다",
      narration: "컴파일 옵션을 바꿨다면 새 빌드의 상수와 소스 요약값을 확인한다. 기준값과 대조한다. 파일과 실행 환경의 식별자를 남긴다. 별도 검증기의 승인을 확인하고 실패하면 이전 파일로 되돌린다.",
      mentions: ["컴파일 옵션", "새 빌드", "승인"],
    },
  ],
};
