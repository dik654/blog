// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts, 장면 5 why-parts, 장면 6 payload-state, 장면 7 release, 장면 8 deeper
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
    zoom: { path: ["2권 이더리움", "1부 실행 규칙", "1장 명령 실행"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc05",
  tag: "노드 한 대",
  question: "송금 결과가 맞으면 확정될까?",
  scenes: [
    {
      label: "두 프로그램",
      title: "보낸 거래가 새 후보에 담겼다",
      subtitle: "A가 B에게 10 ETH를 보낸다고 가정한다.",
      diagram: trace([["명령과 주소", "받은 블록"], ["송금", "10 ETH"], ["기록 선택", "CL"], ["후보 전달", "Engine API"], ["거래 계산", "EL"], ["판정 전달", "다시 CL"]]),
      takeaway: "**계산**과 **기록 선택**을 한 노드에서 나눠 맡는다.",
      narration: "CL이 받은 블록의 실행 내용을 Engine API로 EL에 전달한다. EL은 송금 결과를 계산해 판정을 돌려준다.",
      mentions: ["받은 블록", "송금", "CL", "Engine API"],
    },
    {
      label: "요청",
      title: "한쪽은 송금을 받고 다른 쪽은 후보를 받는다",
      subtitle: "실행 검증을 마친 정상 경로를 따라간다.",
      diagram: trace([["명령과 주소", "두 입력"], ["지갑", "10 ETH"], ["EL 접수", "송금 요청"], ["CL 접수", "새 후보"], ["실행 의뢰", "EL에 전달"], ["결과 일치", "VALID"], ["투표 반영", "head 선택"], ["EL에 통지", "선택한 블록"]]),
      takeaway: "**VALID**가 돌아온 뒤에도 어느 가지를 따를지 정하는 절차가 남는다.",
      narration: "지갑의 요청과 새 후보가 EL의 실행 검증에서 만난다. 결과가 VALID이면 CL이 투표와 선택 규칙을 반영한다.",
      mentions: ["지갑", "새 후보", "VALID"],
    },
    {
      label: "잔액",
      title: "A와 B의 잔액을 다시 계산한다",
      subtitle: "설명용 거래 한 건의 금액 단위는 ETH다.",
      diagram: trace([["명령과 주소", "부모 상태"], ["A 잔액", "100"], ["B 잔액", "0"], ["보낸 금액", "10"], ["처리 비용", "0.000042"], ["A의 결과", "89.999958"], ["B의 결과", "10"]]),
      takeaway: "A의 잔액에서 **처리 비용**도 빼야 한다.",
      narration: "100에서 10과 처리 비용 0.000042를 빼면 A의 결과는 89.999958이다. B의 결과는 10이다.",
      mentions: ["100", "10", "처리 비용", "0.000042"],
    },
    {
      label: "저장소",
      title: "같은 블록에서 두 종류의 기록이 남는다",
      subtitle: "합의 쪽에서 정한 위치를 실행 쪽에서도 저장한다.",
      diagram: trace([["명령과 주소", "처리한 블록"], ["CL 저장소", "후보와 투표"], ["선택 결과", "현재·안전·확정"], ["위치 전달", "Engine API"], ["EL 저장소", "위치와 잔액"], ["지갑 조회", "JSON-RPC"]]),
      takeaway: "**후보와 투표**는 어떤 기록을 선택했는지 설명하는 근거다.",
      narration: "CL 저장소에는 후보와 투표가 남는다. EL 저장소에는 계산한 잔액과 전달받은 위치가 남아 지갑 조회에 쓰인다.",
      mentions: ["CL 저장소", "후보와 투표", "EL 저장소", "지갑 조회"],
    },
    {
      label: "자료 부족",
      title: "부모 상태가 없으면 판정을 미룬다",
      subtitle: "뒤늦게 자료가 도착한 경우를 가정한다.",
      diagram: trace([["명령과 주소", "부모 미확보"], ["판정 보류", "SYNCING"], ["자료 확보", "부모 상태"], ["재계산", "A 89.999958"], ["일치한 경우", "VALID"]]),
      takeaway: "**SYNCING**은 판단할 자료를 더 기다린다는 뜻이다.",
      narration: "부모 상태가 없어 SYNCING으로 답한 뒤 같은 후보를 재계산한다. 결과가 맞으면 VALID, 틀리면 INVALID다.",
      mentions: ["SYNCING", "부모 상태", "재계산", "VALID"],
    },
    {
      label: "판정과 선택",
      title: "실행 검증을 통과해도 현재 가지는 그대로일 수 있다",
      subtitle: "head와 최종 확정 위치는 별도 값이다.",
      diagram: trace([["명령과 주소", "유효한 후보"], ["EL 판정", "VALID"], ["현재 위치", "부모 블록"], ["CL의 선택", "새 후보"], ["현재 끝", "head 변경"], ["안전 지점", "safe"], ["최종 확정", "finalized"]]),
      takeaway: "**head**와 최종 확정 지점은 같은 속도로 움직이지 않는다.",
      narration: "EL 판정이 VALID여도 이 순간 현재 위치는 부모 블록이다. 이후 CL의 선택으로 head가 바뀐다. safe와 finalized는 더 앞선 블록일 수 있다.",
      mentions: ["EL 판정", "VALID", "현재 위치", "부모 블록"],
    },
    {
      label: "재수신",
      title: "같은 후보가 다시 왔다",
      subtitle: "두 저장소에서 후보가 어디까지 처리됐는지 찾는다.",
      diagram: trace([["명령과 주소", "후보 재수신"], ["식별값", "블록 해시"], ["실행 쪽", "판정과 상태"], ["합의 쪽", "현재 위치"], ["위치 대조", "두 기록"], ["추가 확인", "재실행 여부"]]),
      takeaway: "**재실행 여부**는 구현과 당시 처리 상태에 따라 다르다.",
      narration: "블록 해시로 같은 후보를 찾은 뒤 실행 쪽의 상태와 합의 쪽에서 정한 위치를 맞춰 본다. 재실행 여부는 코드와 실제 시험으로 확인한다.",
      mentions: ["블록 해시", "실행 쪽", "합의 쪽", "재실행 여부"],
    },
    {
      label: "근거",
      title: "메서드 규격과 구현에서 같은 응답을 찾는다",
      subtitle: "기록 선택과 장애 복구를 각각 더 살펴본다.",
      diagram: trace([["명령과 주소", "처리한 블록"], ["검증 요청", "Engine API"], ["정상 응답", "VALID"], ["구현 확인", "Reth v2.2.0"], ["선택 적용", "head 갱신"], ["별도 시험", "장애 복구"]]),
      takeaway: "**규격**은 가능한 응답을 정하고 코드는 그 응답을 고르는 과정을 보여 준다.",
      narration: "Engine API에서 VALID의 의미를 확인하고 Reth v2.2.0에서 어떤 조건에 이 응답을 주는지 읽는다. 장애 복구 결과는 별도 시험으로 확인해야 한다.",
      mentions: ["Engine API", "VALID", "Reth v2.2.0", "별도 시험"],
    },
  ],
};
