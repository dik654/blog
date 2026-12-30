// 장면 1 overview, 장면 2 case, 장면 3 roles, 장면 4 builder-api, 장면 5 flashbots, 장면 6 validation, 장면 7 selection, 장면 8 failure-boundary, 장면 9 private-orderflow, 장면 10 evidence, 장면 11 self-check
import { withPaths } from "./reth-mev-paths.ts";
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "9장 후보 조립"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bcmev-main", tag: "후보의 출처", question: "헤더를 고르면 본문도 받은 걸까?",
  scenes: [
    {
      label: "두 경로", title: "같은 슬롯에 두 곳에서 후보를 준비한다", subtitle: "비교할 후보는 어디서 올까?",
      diagram: { ...withPaths(draw([["두 조립 경로", "노드와 외부"], ["노드 안", "로컬 L"], ["외부 경로", "제안 A·B·C"], ["비교할 후보", "유효한 제안"]]), "parallel"), zoom },
      takeaway: "같은 때에 두 경로에서 후보를 준비한다",
      narration: "노드 안에서는 Reth가 직접 만든 후보 L을 준비한다. 외부 경로로는 제안 A·B·C의 헤더와 값이 온다. 비교할 후보를 추릴 때는 부모 블록과 도착 시각을 먼저 살핀다.",
      mentions: ["노드 안", "외부 경로", "비교할 후보"],
    },
    {
      label: "후보", title: "가장 큰 값 9가 먼저 빠진다", subtitle: "부모가 P인 후보는 무엇일까?",
      diagram: { ...withPaths(draw([["요청", "부모 P"], ["로컬 후보", "L 값 4"], ["외부 후보", "A 5·B 9·C 7"], ["외부 선별", "A 5·C 7"]]), "external"), zoom },
      takeaway: "숫자는 설명용이며 부모가 다르면 제외한다",
      narration: "로컬 후보 L의 값은 4다. 외부 후보 중 B는 값이 9여도 부모가 Q다. 외부 선별 단계에서 A와 C가 남는다. 다른 검사도 제때 통과해야 두 값을 비교한다.",
      mentions: ["로컬 후보", "외부 후보", "외부 선별"],
    },
    {
      label: "역할", title: "누가 만들고 누가 제안할까?", subtitle: "외부 후보는 누구를 거칠까?",
      diagram: { ...draw([["외부 빌더", "후보 조립"], ["중계자", "제안 전달"], ["mev-boost", "응답 모으기"], ["제안자", "최종 서명"]]), zoom },
      takeaway: "외부 빌더가 최종 제안까지 맡지는 않는다",
      narration: "중계자는 외부 빌더의 제안을 받아 전달한다. mev-boost는 여러 중계자의 응답을 모은다. 합의 클라이언트가 경로를 조정하고 제안자가 서명한다.",
      mentions: ["외부 빌더", "중계자", "mev-boost"],
    },
    {
      label: "준비", title: "외부 응답을 기다리는 동안 L도 준비한다", subtitle: "기한이 지나면 무엇이 남을까?",
      diagram: { ...withPaths(draw([["같은 슬롯", "부모 P"], ["로컬 작업", "L 갱신"], ["외부 요청", "응답 대기"], ["결정 시각", "한 경로 선택"]]), "parallel"), zoom },
      takeaway: "마감 전까지 대안을 남긴다",
      narration: "로컬 작업을 맡은 Reth는 대기열의 거래로 L을 갱신한다. 동시에 외부 요청을 보낸 쪽은 응답을 기다린다. 결정 시각까지 쓸 외부 제안이 없으면 준비해 둔 L을 선택할 수 있다.",
      mentions: ["로컬 작업", "외부 요청", "결정 시각"],
    },
    {
      label: "전달", title: "서명 전에는 헤더만 보인다", subtitle: "본문은 언제 받을까?",
      diagram: { ...draw([["등록", "검증자 정보"], ["헤더 요청", "getHeader"], ["서명", "헤더 확정"], ["본문 요청", "getPayload"]]), zoom },
      takeaway: "헤더를 받은 시점과 본문을 받은 시점은 다르다",
      narration: "헤더 요청으로 받은 C의 정보에는 값 7과 헤더가 들어 있다. 본문 대신 그 헤더를 담은 블록에 서명한다. 본문 요청의 응답이 서명한 헤더와 맞는지 확인한다.",
      mentions: ["헤더 요청", "서명", "본문 요청"],
    },
    {
      label: "검사", title: "부모가 다른 B를 빼고 5와 7을 비교한다", subtitle: "어떤 제안이 비교 대상일까?",
      diagram: { ...draw([["세 제안", "A·B·C"], ["요청 조건", "B 제외"], ["기한 확인", "A와 C"], ["외부 선택", "C 값 7"]]), zoom },
      takeaway: "검사와 전달은 따로 기록한다",
      narration: "요청 조건의 부모는 P이므로 Q인 B를 제외한다. 나머지 검사와 기한 확인을 A와 C가 통과했다고 하자. 5와 7을 비교한 외부 선택 결과는 C다. 본문은 아직 없다.",
      mentions: ["요청 조건", "기한 확인", "외부 선택"],
    },
    {
      label: "서명", title: "L로 바꿀 수 있는 시점은 언제까지일까?", subtitle: "C에 서명하면 무엇이 달라질까?",
      diagram: { ...draw([["준비된 후보", "L과 C"], ["서명 전", "경로 결정"], ["서명 완료", "C의 헤더"], ["다음 단계", "C의 본문"]]), zoom },
      takeaway: "서명 완료 후에는 L로 돌아갈 수 없다",
      narration: "서명 전에는 준비된 L을 선택할 수 있다. 서명 완료 뒤에는 다른 헤더로 바꿀 수 없다. 다음 단계에서 C의 본문을 받아 헤더와 맞는지 확인한다.",
      mentions: ["서명 전", "서명 완료", "다음 단계"],
    },
    {
      label: "실패", title: "후보가 없을 때와 본문이 안 왔을 때를 구분한다", subtitle: "어느 시점에서 멈췄을까?",
      diagram: { ...withPaths(draw([["실패 기록", "멈춘 단계"], ["서명 여부", "먼저 확인"], ["서명 전", "후보 없음"], ["서명 뒤", "본문 미도착"]]), "failure"), zoom },
      takeaway: "서로 다른 두 실패를 한 기록에 섞지 않는다",
      narration: "서명 여부에 따라 남은 선택지가 달라진다. 서명 전까지 유효한 외부 제안이 없으면 준비된 L을 쓸 수 있다. 반면 서명 뒤에는 유효한 본문이 오지 않아도 L로 바꿀 수 없다.",
      mentions: ["서명 여부", "서명 전", "서명 뒤"],
    },
    {
      label: "창구", title: "거래 묶음과 헤더는 서로 다른 요청이다", subtitle: "무엇을 보낸 쪽인가?",
      diagram: { ...withPaths(draw([["기록 한 건", "호출자 확인"], ["거래 묶음", "검색자 쪽"], ["헤더 요청", "제안자 쪽"], ["기록 구분", "요청과 응답"]]), "parallel"), zoom },
      takeaway: "두 창구는 실패가 가리키는 일도 다르다",
      narration: "검색자가 거래 묶음을 제출하는 창구가 있다. 반면 헤더 요청을 하는 쪽은 제안자 측 클라이언트다. 기록 구분을 위해 호출자와 주고받은 내용을 함께 확인한다.",
      mentions: ["거래 묶음", "헤더 요청", "기록 구분"],
    },
    {
      label: "근거", title: "문서와 코드에서 확인할 수 있는 것은 어디까지일까?", subtitle: "전달 성공률도 알 수 있을까?",
      diagram: { ...draw([["고정한 버전", "규격과 구현"], ["규격", "메시지 형식"], ["구현", "검사와 선택"], ["미측정", "전달 지연"]]), zoom },
      takeaway: "코드에 나온 동작과 실측 결과를 구별한다",
      narration: "규격으로 헤더와 본문을 주고받는 형식을 확인한다. 선택한 버전의 구현에서 제안과 본문을 검사하는 흐름을 읽는다. 대상 환경의 전달 지연과 제안 성공률은 미측정이다.",
      mentions: ["규격", "구현", "미측정"],
    },
    {
      label: "복습", title: "B를 뺀 다음에 무엇을 기록해야 할까?", subtitle: "C를 고르면 제안이 끝날까?",
      diagram: { ...draw([["부모 P", "B는 부모 Q"], ["후보 검사", "A 5·C 7"], ["선택 기록", "C를 고름"], ["전달 기록", "본문 대조"]]), zoom },
      takeaway: "선택한 뒤 본문을 받았는지 따로 확인한다",
      narration: "후보 검사에서 B를 제외한다. A와 C가 제때 검사를 마쳤다고 하자. 선택 기록에는 값 7인 C를 적는다. 전달 기록에는 C의 본문이 제때 왔는지, 헤더와 일치했는지를 따로 남긴다.",
      mentions: ["후보 검사", "선택 기록", "전달 기록"],
    },
  ],
};
