// 장면 1 overview, 장면 2 sm-structure, 장면 3 tma, 장면 4 cluster, 장면 5 transformer-engine, 장면 6 release-gate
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

const zoom = { path: ["2권 GPU 실행", "대기 원인", "협업 범위"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp19-main", tag: "협업 범위", question: "행렬 조각을 네 워프에 언제 건넬까?",
  scenes: [
    {
      label: "타일", title: "도착 확인 뒤 타일을 읽는다", subtitle: "언제 계산을 시작해도 될까?",
      diagram: { ...draw([["보관할 값", "행렬 조각"], ["복사 요청", "한 스레드"], ["도착 확인", "공유 버퍼"], ["네 워프", "128스레드"]]), zoom },
      takeaway: "네 워프가 함께 계산한다",
      narration: "한 스레드가 HBM의 행렬 조각을 옮겨 달라고 요청한다. 네 워프에 32개씩 128개 스레드가 이 조각을 계산한다.",
      mentions: ["행렬 조각", "한 스레드", "네 워프"],
    },
    {
      label: "대기", title: "워프가 입력 대기에 들어간다", subtitle: "배치된 워프가 왜 기다릴까?",
      diagram: { ...draw([["보관할 값", "원본 타일"], ["SM 배치", "블록 단위"], ["입력 대기", "전송 중"], ["명령 준비", "타일 도착"]]), zoom },
      takeaway: "타일 도착 뒤 명령 준비를 확인한다",
      narration: "SM 배치가 끝나도 계산에 쓸 값이 아직 없을 수 있다. 타일 도착 뒤 언제 계산을 시작하는지 확인하면 기다린 시간을 알 수 있다.",
      mentions: ["SM 배치", "명령 준비", "타일 도착"],
    },
    {
      label: "겹치기", title: "긴 계산이 완료 간격을 정한다", subtitle: "타일 네 개를 겹치면 얼마나 걸릴까?",
      diagram: { ...draw([["보관할 값", "두 버퍼"], ["첫 복사", "3 µs"], ["완료 간격", "5 µs"], ["네 번째 끝", "23 µs"]]), zoom },
      takeaway: "네 번째 끝은 23 µs다",
      narration: "첫 복사 뒤에는 한 타일을 계산하는 동안 다음 타일을 옮긴다. 처음 3 µs와 5 µs 간격 세 번, 마지막 계산 5 µs를 더하면 23 µs다.",
      mentions: ["첫 복사", "3 µs", "5 µs", "네 번째 끝", "23 µs"],
    },
    {
      label: "협력", title: "클러스터 안에서 번호로 찾는다", subtitle: "히스토그램의 9번 칸은 누가 맡을까?",
      diagram: { ...draw([["보관할 값", "블록 네 개"], ["한 블록", "네 칸"], ["클러스터", "16칸"], ["2번 블록", "8번부터 11번"]]), zoom },
      takeaway: "2번 블록이 9번 칸을 맡는다",
      narration: "한 블록에 네 칸씩 총 열여섯 칸을 나눠 맡는다. 0번부터 세면 9번 칸은 2번 블록의 공유 메모리에 있다.",
      mentions: ["한 블록", "네 칸", "2번 블록"],
    },
    {
      label: "정밀도", title: "누산에는 더 높은 정밀도를 쓸 수 있다", subtitle: "FP8로 바꾸면 학습도 빨라질까?",
      diagram: { ...draw([["보관할 값", "같은 모델"], ["입력 형식", "FP8"], ["누산", "정밀도 선택"], ["품질 확인", "수렴과 시간"]]), zoom },
      takeaway: "품질 확인과 시간 측정이 함께 필요하다",
      narration: "입력 형식을 FP8로 바꾸면 텐서마다 배율과 수치 범위를 점검한다. 품질 확인을 마치고 데이터 이동과 학습 전체에 든 시간을 비교한다.",
      mentions: ["입력 형식", "FP8", "품질 확인"],
    },
    {
      label: "채택", title: "대체 경로도 경계 입력을 처리해야 한다", subtitle: "지원하는 장치에서만 확인하면 될까?",
      diagram: { ...draw([["보관할 값", "실행 환경"], ["실제 커널", "대상 확인"], ["대체 경로", "같은 결과"], ["전체 시간", "중앙값과 p95"]]), zoom },
      takeaway: "전체 시간과 품질을 비교해 채택한다",
      narration: "실제 커널과 자료형, 배율과 컴파일 대상을 기록한다. 예열한 뒤 전체 시간과 품질을 같은 조건의 기본 경로와 비교한다.",
      mentions: ["실제 커널", "전체 시간"],
    },
  ],
};
