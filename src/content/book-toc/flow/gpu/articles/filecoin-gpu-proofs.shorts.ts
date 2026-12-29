// 장면 1 overview, 장면 2 phase-chain, 장면 3 parameter-binding, 장면 4 accelerator-split, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "작업 분담", "작업 구간"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp33-main", tag: "작업 구간", question: "섹터 하나의 증명을 언제 받아들일까?",
  scenes: [
    {
      label: "작업", title: "회로 증명을 만든다", subtitle: "한 섹터에서 어떤 값이 바뀔까?",
      diagram: { ...draw([["증명 요청", "섹터 41"], ["실링", "네 단계"], ["회로 증명", "바이트열"], ["검증 기록", "공개 입력"]]), zoom },
      takeaway: "검증 기록까지 남긴다",
      narration: "실링을 시작하면 섹터 41의 데이터와 복제본을 단계별로 확인한다. 공개 입력을 맞춰 검증한 뒤 검증 기록을 남겨야 한 작업이 끝난다.",
      mentions: ["섹터 41", "실링", "검증 기록", "공개 입력"],
    },
    {
      label: "전달", title: "PC2가 복제본의 커밋값을 낸다", subtitle: "어느 단계의 결과를 쓸까?",
      diagram: { ...draw([["증명 요청", "세 번째 시도"], ["PC1", "CommD"], ["PC2", "CommR"], ["C1", "기본 증명"], ["C2", "증명 바이트"]]), zoom },
      takeaway: "C2는 같은 세대의 결과를 쓴다",
      narration: "PC1에서 레이블과 저장 설정, 데이터의 커밋값 CommD를 얻는다. C2는 같은 시도의 입력과 파라미터로 만든 증명 바이트를 검증한다.",
      mentions: ["PC1", "CommD", "C1", "C2", "증명 바이트"],
    },
    {
      label: "캐시", title: "티켓 변경으로 세대가 갈린다", subtitle: "32GiB 표시가 같으면 될까?",
      diagram: { ...draw([["증명 요청", "섹터 41"], ["32GiB", "섹터 크기"], ["티켓 변경", "입력이 다름"], ["이전 캐시", "사용 중지"]]), zoom },
      takeaway: "이전 캐시는 받지 않는다",
      narration: "32GiB용이라는 표시만으로는 실제 파일의 크기나 내용을 알 수 없다. 이전 캐시는 이름이 같아도 받지 않는다. 파일의 형식과 크기, 요약값을 해당 세대의 목록과 맞춘다.",
      mentions: ["32GiB", "이전 캐시"],
    },
    {
      label: "가속", title: "가속 구간은 0.1로 준다", subtitle: "40%만 네 배 빨라지면?",
      diagram: { ...draw([["증명 요청", "전체 1"], ["그대로", "0.6"], ["가속 구간", "0.4 → 0.1"], ["합계 0.7", "약 1.43배"]]), zoom },
      takeaway: "전체는 최대 약 1.43배 빠르다",
      narration: "입출력과 검증을 비롯한 0.6은 그대로 두고 0.4만 네 배로 가속한다. 합계 0.7로 기존 시간을 나누면 전체 속도는 최대 약 1.43배다.",
      mentions: ["그대로", "0.6", "합계 0.7", "약 1.43배"],
    },
    {
      label: "마감", title: "재시도와 운영까지 95분이다", subtitle: "마감이 100분이라면?",
      diagram: { ...draw([["증명 요청", "대기 10분"], ["실행 60분", "검증 5분"], ["재시도", "운영까지 20분"], ["여유 5분", "6분 늘면 실패"]]), zoom },
      takeaway: "여유 5분을 넘기면 보류한다",
      narration: "대기 10분에 실행 60분과 검증 5분을 더하면 75분이다. 재시도와 운영에 20분을 잡으면 여유 5분이 남는다. 실행이 66분으로 늘면 마감을 1분 넘긴다.",
      mentions: ["대기 10분", "실행 60분", "검증 5분", "재시도", "여유 5분"],
    },
  ],
};
