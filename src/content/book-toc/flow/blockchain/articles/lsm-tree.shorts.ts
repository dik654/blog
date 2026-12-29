// 장면 1 overview, 장면 2 write-path, 장면 3 read-path, 장면 4 compaction, 장면 5 stall, 장면 6 failure, 장면 7 evidence, 장면 8 review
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "2장 저장 구조"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc36-main", tag: "여러 층의 표", question: "지운 뒤에도 9를 읽는 이유는?",
  scenes: [
    {
      label: "변경", title: "새 기록에 9를 넣는다", subtitle: "A를 덮어쓰는 대신 어디에 둘까?",
      diagram: { ...draw([["바뀐 항목", "키 A"], ["첫 기록", "41번에 7"], ["새 기록", "52번에 9"], ["삭제 표시", "60번"]]), zoom },
      takeaway: "60번에 삭제 표시를 남긴다",
      narration: "첫 기록에서 41번은 변경을 처리한 순번이다. 이때 키 A에 7을 쓴다. 60번에는 삭제 표시를 남긴다. 같은 키의 항목 세 개가 순번별로 남는다.",
      mentions: ["키 A", "첫 기록", "삭제 표시", "60번"],
    },
    {
      label: "쓰기", title: "메모리 표에서 바로 읽는다", subtitle: "41번을 다시 살릴 수 있을까?",
      diagram: { ...draw([["바뀐 항목", "A에 7 쓰기"], ["복구 기록", "WAL"], ["메모리 표", "바로 읽기"], ["정렬 파일", "보관"]]), zoom },
      takeaway: "정렬 파일에 모아 쓴다",
      narration: "복구 기록인 WAL에 41번을 적는다. 응답할 때 이 기록이 어디에 있는지에 따라 복구할 수 있는지가 달라진다. 메모리 표가 차면 정렬 파일에 옮긴다. 이때까지는 WAL을 다시 읽어 41번을 살릴 수 있어야 한다.",
      mentions: ["복구 기록", "WAL", "메모리 표", "정렬 파일"],
    },
    {
      label: "조회", title: "52번에서 9를 읽는다", subtitle: "같은 키에 왜 답이 두 개일까?",
      diagram: { ...draw([["읽는 기준", "순번 비교"], ["시점 55", "60번 제외"], ["52번", "값 9"], ["시점 61", "60번 삭제"]]), zoom },
      takeaway: "시점 61에는 키 A가 없다",
      narration: "시점 55에서 볼 수 있는 항목은 41번과 52번이다. 시점 61에서 가장 최근인 60번은 삭제를 뜻한다. 여기서 멈춰야 9나 7이 되살아나지 않는다.",
      mentions: ["시점 55", "52번", "시점 61"],
    },
    {
      label: "병합", title: "옛 항목의 쓰임을 따진다", subtitle: "41번을 언제 버릴 수 있을까?",
      diagram: { ...draw([["정리", "파일 합치기"], ["남길 항목", "52번·60번"], ["옛 항목", "41번·12번"], ["병합 결과", "두 항목"]]), zoom },
      takeaway: "병합 결과에 두 항목이 남는다",
      narration: "55번 시점과 현재의 답을 보존하려면 남길 항목은 52번과 60번이다. 더 오래된 시점에 필요한 값이 없다면 병합 결과에는 두 항목만 남길 수 있다. 새 파일을 등록한 뒤 옛 파일을 정리한다.",
      mentions: ["정리", "남길 항목", "병합 결과", "두 항목"],
    },
    {
      label: "한도", title: "처리량은 초당 60MB다", subtitle: "1,000MB가 언제 찰까?",
      diagram: { ...draw([["밀린 일", "초당 입력"], ["새 일", "80MB/s"], ["처리량", "60MB/s"], ["도달 시간", "약 50초"]]), zoom },
      takeaway: "도달 시간은 약 50초다",
      narration: "1초에 새 일이 80MB씩 생긴다고 하자. 한도까지 남은 양은 1,000MB다. 초당 20MB가 쌓이면 1,000MB를 채우는 데 50초가 걸린다. 실제 도달 시간은 파일 수 제한에 따라 더 짧아질 수도 있다.",
      mentions: ["새 일", "도달 시간", "약 50초"],
    },
    {
      label: "오류", title: "찾은 순번이 52번이다", subtitle: "60번을 먼저 지웠다면?",
      diagram: { ...draw([["사례", "잘못된 정리"], ["지울 항목", "60번 표시"], ["찾은 순번", "52번"], ["잘못된 답", "A=9"]]), zoom },
      takeaway: "9를 돌려주면 잘못된 답이다",
      narration: "지울 항목으로 60번을 골랐다. 아래 파일에 52번이 남아 있는데 삭제를 알리던 항목만 없앴다. 61번 시점에 9를 돌려주면 잘못된 답이다. 반대로 55번 시점에 필요한 52번을 지워도 조회 결과가 바뀐다.",
      mentions: ["지울 항목", "52번", "잘못된 답"],
    },
    {
      label: "근거", title: "구현 코드에서 순번을 본다", subtitle: "원리와 설정은 어디서 찾을까?",
      diagram: { ...draw([["바뀐 항목", "정리 방식"], ["원 논문", "1996년"], ["구현 코드", "2dc6bc5"], ["운영 문서", "쓰기 제한"]]), zoom },
      takeaway: "운영 문서에서 제한을 확인한다",
      narration: "1996년 원 논문에서 메모리와 디스크를 잇는 병합 구조와 비용을 확인한다. 록스디비의 운영 문서에서 쓰기를 늦추는 조건을 찾는다. 실제 설정은 사용하는 판본에서 다시 확인한다.",
      mentions: ["원 논문", "1996년", "운영 문서"],
    },
    {
      label: "복습", title: "55번 기준으로는 9가 필요하다", subtitle: "7과 9는 언제 필요한 값일까?",
      diagram: { ...draw([["바뀐 항목", "세 번 변경"], ["최초의 값", "7 기록"], ["55번 기준", "52번 선택"], ["61번 기준", "60번 선택"]]), zoom },
      takeaway: "61번 기준으로는 값이 없다",
      narration: "최초의 값을 41번에 기록하고 파일에 쓰기 전에 프로그램이 종료되면 복구에 쓸 기록부터 찾는다. 61번 기준으로는 삭제가 가장 최근이다. 두 시점의 답을 보존하며 파일을 합쳐야 한다.",
      mentions: ["최초의 값", "61번 기준"],
    },
  ],
};
