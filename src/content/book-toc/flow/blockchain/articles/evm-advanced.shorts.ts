// 장면 1 overview, 장면 2 call-context, 장면 3 memory-create, 장면 4 release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "1부 실행 규칙", "1장 명령 실행"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc08",
  tag: "호출 범위",
  question: "다른 코드를 부르면 누가 쓸까?",
  scenes: [
    {
      label: "한 거래",
      title: "P가 I의 코드를 빌려 쓴다",
      subtitle: "Alice가 1 ETH를 보내며 실행을 요청한다",
      diagram: trace([["명령과 주소", "호출한 코드"], ["Alice", "1 ETH"], ["프록시 P", "거래 접수"], ["구현 I", "코드 위임"], ["검사 C", "읽기 전용"], ["쓰기 시도", "예외 종료"], ["위임 실패", "P에서 처리"], ["바깥 결과", "거래 성공"]]),
      takeaway: "**위임 실패**를 P에서 처리하면 거래는 성공할 수 있다.",
      narration: "프록시 P가 맡긴 코드는 검사 C를 읽기 전용으로 부른다. 쓰기 시도는 실패하고 P가 그 실패를 처리한다.",
      mentions: ["프록시 P", "검사 C", "읽기 전용", "쓰기 시도"],
    },
    {
      label: "쓰기 권한",
      title: "I의 코드가 P의 값을 바꾼다",
      subtitle: "현재 주소가 누구인지 본다",
      diagram: trace([["명령과 주소", "호출 종류"], ["위임 요청", "P에서 I로"], ["실행 코드", "I의 명령"], ["현재 주소", "P 유지"], ["호출자", "Alice"], ["전달 금액", "1 ETH"], ["쓸 수 있는 곳", "P의 저장소"], ["임시 변경", "0번 칸에 7"]]),
      takeaway: "위임받은 I의 코드가 쓰는 곳은 **P의 저장소**다.",
      narration: "실행 코드는 I에서 가져온다. 현재 주소와 호출자는 유지되므로 P의 저장소에 7을 임시로 쓴다.",
      mentions: ["실행 코드", "현재 주소", "호출자", "P의 저장소"],
    },
    {
      label: "계약 생성",
      title: "설치 코드가 곧바로 멈춘다",
      subtitle: "별도의 CREATE2 예제 0을 본다",
      diagram: trace([["명령과 주소", "설치 코드"], ["배포 주소", "0x00…00"], ["구분값", "0"], ["설치 입력", "0x00"], ["후보 주소", "0x4D1A…"], ["충돌 검사", "통과 가정"], ["설치 실행", "STOP"], ["반환 데이터", "빈 코드"]]),
      takeaway: "**후보 주소**를 구해도 배포 뒤에 실행할 코드가 남는다는 보장은 없다.",
      narration: "설치 입력이 0x00이면 STOP에서 멈춰 반환 데이터가 없다. 메모리를 늘릴 때 드는 비용도 별도로 확인한다.",
      mentions: ["설치 입력", "0x00", "STOP", "반환 데이터"],
    },
    {
      label: "실패 처리",
      title: "P가 안쪽의 실패를 처리한다",
      subtitle: "첫 거래에서 0번 칸이 어떻게 돌아오는지 본다",
      diagram: trace([["명령과 주소", "검사 호출"], ["쓰기 거절", "C에서 실패"], ["위임 취소", "I가 되돌림"], ["0번 칸", "7에서 0"], ["내부 표시", "성공 값 0"], ["P의 선택", "계속 실행"], ["거래 영수증", "상태 값 1"], ["쓸 수 있는 곳", "P의 저장소"]]),
      takeaway: "**0번 칸**은 원래 값으로 돌아가고 바깥 거래는 성공한다.",
      narration: "내부 표시가 실패여도 P의 선택에 따라 거래 영수증에는 상태 값 1이 남을 수 있다. 0번 칸에 7은 남지 않는다.",
      mentions: ["0번 칸", "내부 표시", "P의 선택", "거래 영수증"],
    },
  ],
};
