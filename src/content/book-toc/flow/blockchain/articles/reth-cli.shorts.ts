// 장면 1 overview, 장면 2 setup, 장면 3 port, 장면 4 record, 장면 5 node-builder, 장면 6 components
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
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "1장 실행 준비"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc33-main", tag: "시작 명령", question: "설정을 읽으면 바로 쓸 수 있을까?",
  scenes: [
    {
      label: "명령", title: "명령줄 우선이면 10545다", subtitle: "노드를 시작하면 무엇부터 볼까?",
      diagram: { ...draw([["명령줄 옵션", "reth node"], ["포트 후보", "세 값"], ["명령줄 우선", "10545"], ["설정 기록", "출처와 값"]]), zoom },
      takeaway: "설정 기록에 출처도 남긴다",
      narration: "포트 후보가 기본으로 정한 8545, 파일의 9545, 명령줄의 10545라고 가정한다. 명령줄을 우선하면 설정 기록에 10545와 그 출처를 쓴다. 이 포트를 실제로 쓸 수 있는지는 따로 확인한다.",
      mentions: ["포트 후보", "10545", "설정 기록"],
    },
    {
      label: "조립", title: "노드 빌더가 부품을 잇는다", subtitle: "언제 소켓을 열 수 있을까?",
      diagram: { ...draw([["명령줄 옵션", "선택한 값"], ["설정값", "10545"], ["노드 빌더", "부품 연결"], ["실행 중", "연결 확인"]]), zoom },
      takeaway: "실행 중에 포트를 연다",
      narration: "설정값 10545는 쓸 포트를 지정한 결과다. 빌더는 노드 구성 요소가 서로 맞는지 확인할 수 있게 한다. 다른 프로그램이 이 포트를 쓰고 있으면 실행 중에 소켓을 열지 못할 수 있다.",
      mentions: ["설정값", "10545", "실행 중"],
    },
    {
      label: "선택", title: "설정 파일은 9545를 쓴다", subtitle: "선택되지 않은 값은 왜 남길까?",
      diagram: { ...draw([["명령줄 옵션", "포트 세 개"], ["기본값", "8545"], ["설정 파일", "9545"], ["명령줄", "10545"]]), zoom },
      takeaway: "명령줄의 10545를 고른다",
      narration: "이 예에서 기본값은 8545다. 실제 릴리스에서는 도움말로 기본값을 확인한다. 여기서는 명령줄에서 정한 값이 가장 앞선다. 고른 값 10545와 출처, 가려진 두 값을 함께 남긴다.",
      mentions: ["기본값", "8545", "명령줄", "10545"],
    },
    {
      label: "판본", title: "체인 설정의 요약값을 맞춘다", subtitle: "같은 명령이 같은 노드를 만들까?",
      diagram: { ...draw([["명령줄 옵션", "다시 시작"], ["실행 파일", "v2.8.1"], ["체인 설정", "요약값"], ["실행 환경", "장비와 경로"]]), zoom },
      takeaway: "실행 환경을 함께 남긴다",
      narration: "실행 파일이 v2.8.1이라면 그 판본과 커밋, 빌드할 때 켠 기능을 기록한다. 체인과 저장 형식이 같아도 경로와 포트가 다를 수 있다. 실행 환경을 함께 남겨야 같은 조건을 확인할 수 있다.",
      mentions: ["실행 파일", "v2.8.1", "실행 환경"],
    },
    {
      label: "형식", title: "조립 완료와 실행을 구분한다", subtitle: "부품이 빠지면 어디서 멈출까?",
      diagram: { ...draw([["명령줄 옵션", "노드 형식"], ["핵심 부품", "초기화 전"], ["조립 완료", "형식 일치"], ["서비스", "준비 확인"]]), zoom },
      takeaway: "서비스 준비는 따로 본다",
      narration: "핵심 부품을 정하지 않은 채 노드를 시작하려고 하면 컴파일할 때 필요한 조건을 만족하지 못한다. 조립에 성공해도 서비스가 시작되다 멈출 수 있다. 중단한 단계와 시도 식별자를 확인한다.",
      mentions: ["핵심 부품", "서비스"],
    },
    {
      label: "교체", title: "형식 B만 남기면 안 된다", subtitle: "저장 형식이 달라졌다면?",
      diagram: { ...draw([["명령줄 옵션", "이전 판본"], ["형식 A", "이전 판과 짝"], ["형식 B", "되돌리기 불가"], ["복구", "이전 판과 A"]]), zoom },
      takeaway: "복구하려면 형식도 맞춘다",
      narration: "이전 판과 맞는 형식 A의 복사본을 보관한다. 새 판이 저장소를 형식 B로 바꿨고 이전 판은 B를 읽지 못한다고 가정한다. 이전 판으로 복구할 때는 기존에 쓰던 저장소의 복사본과 설정도 필요하다. 체인 규칙은 별도로 확인한다.",
      mentions: ["형식 A", "형식 B", "복구"],
    },
  ],
};
