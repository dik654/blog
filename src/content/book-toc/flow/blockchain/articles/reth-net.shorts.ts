// 장면 1 overview, 장면 2 fixture, 장면 3 discovery, 장면 4 identity, 장면 5 capability, 장면 6 status, 장면 7 data-path, 장면 8 failure-boundaries, 장면 9 source, 장면 10 self-check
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "7장 거래 대기"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc64-main", tag: "이웃 노드", question: "주소만 알면 연결됐을까?",
  scenes: [
    {
      label: "연결", title: "두 노드가 버전 합의를 마친다", subtitle: "어떤 상대와 거래를 주고받을까?",
      diagram: { ...draw([["후보 주소", "한 곳"], ["상대 확인", "두 ID 일치"], ["버전 합의", "eth/67"], ["열린 연결", "자료 교환"]]), zoom },
      takeaway: "열린 연결에서 거래를 요청한다",
      narration: "상대 확인을 위해 연결할 때 얻은 ID를 상대가 처음 보낸 인사말인 Hello의 ID와 대조한다. 체인 설정과 연결 여건까지 확인하면 열린 연결로 거래를 주고받는다. 받은 거래의 유효성은 따로 검사한다.",
      mentions: ["상대 확인", "열린 연결"],
    },
    {
      label: "사례", title: "상대 노드에는 69가 없다", subtitle: "양쪽에 모두 있는 숫자는?",
      diagram: { ...draw([["통신 규격", "eth"], ["이 노드", "69·67·66"], ["상대 노드", "68·67·66"], ["공통 목록", "67·66"]]), zoom },
      takeaway: "공통 목록에는 둘이 남는다",
      narration: "이 노드는 69와 67, 66을 지원한다고 알린다. 그 사이에 있는 68은 목록에 없다. 양쪽이 모두 알린 67과 66을 공통 목록에 남긴다. Reth의 통합 시험에 나오는 값이다.",
      mentions: ["eth", "이 노드", "공통 목록"],
    },
    {
      label: "주소", title: "접속 가능 여부는 모른다", subtitle: "주소를 찾으면 몇 곳과 연결될까?",
      diagram: { ...draw([["노드 기록", "주소 한 곳"], ["후보 수", "1곳"], ["접속 가능", "아직 모름"], ["연결 수", "0곳"]]), zoom },
      takeaway: "아직 연결 수는 0이다",
      narration: "후보 수는 하나다. 시작할 때 알려 준 노드 목록이나 DNS, 노드 탐색 기능에서 주소를 얻었다고 하자. 주소를 얻은 순간에 자료를 주고받을 수 있는 연결 수는 0이다. 상대와 주고받은 메시지도 없다.",
      mentions: ["후보 수", "연결 수"],
    },
    {
      label: "신원", title: "첫 인사에 적힌 ID를 읽는다", subtitle: "연결의 기준이 되는 ID는?",
      diagram: { ...draw([["암호화 통신", "RLPx"], ["인증 결과", "상대 공개 키"], ["첫 인사", "Hello ID"], ["대조 결과", "일치"]]), zoom },
      takeaway: "대조 결과가 일치하면 계속한다",
      narration: "인증 결과로 얻은 상대 공개 키를 이 연결의 ID로 쓴다. 대조 결과가 같으면 지원 규격을 확인한다. 다르면 이 연결을 닫고 추가 규격으로도 넘기지 않는다.",
      mentions: ["인증 결과", "상대 공개 키", "대조 결과", "일치"],
    },
    {
      label: "선택", title: "공통 버전은 두 개다", subtitle: "68은 왜 고르지 않을까?",
      diagram: { ...draw([["목록 비교", "eth"], ["높은 두 값", "69와 68"], ["공통 버전", "67과 66"], ["선택 결과", "eth/67"]]), zoom },
      takeaway: "선택 결과는 eth/67이다",
      narration: "높은 두 값부터 본다. 69는 이쪽에만 있고 68은 상대만 지원한다. 선택 결과인 eth/67로 체인 정보를 담은 Status를 읽는다. 아직 거래를 받을 단계는 아니다.",
      mentions: ["eth", "높은 두 값", "선택 결과", "eth/67"],
    },
    {
      label: "체인", title: "체인 확인에는 두 값이 든다", subtitle: "같은 규격만 쓰면 충분할까?",
      diagram: { ...draw([["현재 형식", "eth/67"], ["규격 번호", "67"], ["체인 확인", "시작과 번호"], ["포크 일정", "호환"]]), zoom },
      takeaway: "포크 일정도 호환돼야 한다",
      narration: "받은 Status의 규격 번호가 방금 고른 67과 같은지 본다. 포크 일정이 서로 맞는지 Fork ID로 확인한다. 이 검사로 상대의 끝 블록이 올바른지까지 알 수는 없다.",
      mentions: ["규격 번호", "67", "포크 일정", "호환"],
    },
    {
      label: "대기열", title: "네 틱 뒤에는 여덟 개가 남는다", subtitle: "셋씩 오는데 하나만 나가면?",
      diagram: { ...draw([["시간 단위", "한 틱"], ["한 틱 뒤", "2개"], ["네 틱 뒤", "8개"], ["여섯 틱 뒤", "최대 8개"]]), zoom },
      takeaway: "상한을 두면 여섯 틱 뒤에도 8개다",
      narration: "한 틱 뒤의 예를 보자. 보낼 메시지 3개를 넣고 상대가 1개를 받아 가면 2개가 남는다. 여섯 틱 뒤에 상한이 없다면 12개다. 상한이 8개인 그림에서는 나머지를 정한 방침에 따라 처리한다.",
      mentions: ["한 틱", "한 틱 뒤", "2개", "8개", "여섯 틱 뒤"],
    },
    {
      label: "정리", title: "자리 반환과 요청 정리가 필요하다", subtitle: "연결을 닫은 뒤 무엇이 남을까?",
      diagram: { ...draw([["연결 종료", "한 곳"], ["종료 사유", "원인 구분"], ["자리 반환", "세션 제거"], ["다시 연결", "별도 판단"]]), zoom },
      takeaway: "다시 연결할지는 따로 정한다",
      narration: "종료 사유가 이쪽의 용량 부족인지 상대의 규격 위반인지 구분한다. 다시 연결할지와 상대를 어떻게 평가할지는 남은 기록과 관찰 기간을 보고 판단한다.",
      mentions: ["종료 사유", "다시 연결"],
    },
    {
      label: "근거", title: "기본 목록은 71까지다", subtitle: "72가 코드에 있으면 쓸까?",
      diagram: { ...draw([["구현", "v2.8.1"], ["정의 목록", "Eth72"], ["기본 목록", "최고 71"], ["시험 사례", "eth/67"]]), zoom },
      takeaway: "시험 사례에서는 67을 고른다",
      narration: "정의 목록에는 Eth72가 있지만 실제로 알리는 버전을 이 값만으로 추정할 수 없다. 시험 사례에서는 두 노드가 알린 목록을 대조해 eth/67을 고른다. 기본값을 그대로 협상 결과로 쓰지 않는다.",
      mentions: ["정의 목록", "Eth72", "시험 사례", "eth/67"],
    },
    {
      label: "복습", title: "거래 요청으로 원본을 받는다", subtitle: "모르는 거래가 오면 어떻게 할까?",
      diagram: { ...draw([["거래 알림", "해시"], ["중복 검사", "처음 본 값"], ["거래 요청", "원본 수신"], ["대기열 검사", "등록 판단"]]), zoom },
      takeaway: "대기열 검사를 따로 거친다",
      narration: "중복 검사에서 이미 아는 거래의 해시는 뺀다. 이번 해시는 처음 받았다. 대기열 검사를 거쳐야 거래를 받을지 정할 수 있다. 규격과 체인 설정만 같다고 거래가 유효해지지는 않는다.",
      mentions: ["해시", "중복 검사", "대기열 검사"],
    },
  ],
};
