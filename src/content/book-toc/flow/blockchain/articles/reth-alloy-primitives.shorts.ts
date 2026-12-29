// 장면 1 overview, 장면 2 roles, 장면 3 primitives, 장면 4 fixed-bytes, 장면 5 rlp, 장면 6 rlp-decoding, 장면 7 keccak256-address, 장면 8 u256-arithmetic, 장면 9 bytes-bloom, 장면 10 return-map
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "1장 실행 준비"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc35-main", tag: "값과 바이트", question: "주소와 1이 몇 바이트가 될까?",
  scenes: [
    {
      label: "계약", title: "RLP 묶음으로 쓰면 23바이트다", subtitle: "어떤 두 값을 받았을까?",
      diagram: { ...draw([["프로그램 값", "계약 생성"], ["보낸 주소", "20바이트"], ["RLP 묶음", "23바이트"], ["새 주소", "e33c…aa99"]]), zoom },
      takeaway: "새 주소는 e33c로 시작한다",
      narration: "보낸 주소가 0xb20a…e1d0이고 순번은 1이다. 이 두 값을 함께 쓴다. 23바이트를 해시 함수에 넣고 끝에서 20바이트를 읽으면 새 주소가 나온다.",
      mentions: ["보낸 주소", "20바이트", "23바이트", "새 주소"],
    },
    {
      label: "확인", title: "RLP는 길이를 표시한다", subtitle: "주소 길이가 맞으면 끝일까?",
      diagram: { ...draw([["프로그램 값", "주소와 1"], ["자료형", "길이 확인"], ["RLP", "목록과 길이"], ["복원", "나머지 0"]]), zoom },
      takeaway: "복원 뒤에 남은 양도 본다",
      narration: "주소 자료형은 입력을 20바이트로 제한한다. 필드를 배치할 순서까지 정하지는 않는다. 목록 하나를 온전히 복원하려면 주소와 1이 나오는지, 읽고 남은 바이트가 없는지 확인한다.",
      mentions: ["주소와 1", "자료형", "복원"],
    },
    {
      label: "자료형", title: "B256은 바이트열이다", subtitle: "32바이트에 어떤 값을 담을까?",
      diagram: { ...draw([["프로그램 값", "크기와 뜻"], ["Address", "20바이트"], ["B256", "32바이트"], ["U256", "256비트"]]), zoom },
      takeaway: "U256은 정수다",
      narration: "Address에는 20바이트의 주소를 넣는다. 32바이트를 다룰 때도 그 값의 뜻을 먼저 본다. 같은 32바이트 크기라도 U256에는 숫자를 담고 덧셈과 곱셈을 한다.",
      mentions: ["Address", "20바이트", "32바이트", "U256"],
    },
    {
      label: "길이", title: "필요한 양은 20바이트다", subtitle: "한 바이트 모자라면?",
      diagram: { ...draw([["프로그램 값", "외부 입력"], ["받은 양", "19바이트"], ["필요한 양", "20바이트"], ["길이 오류", "변환 거절"]]), zoom },
      takeaway: "길이 오류가 난다",
      narration: "받은 양은 19바이트다. 그대로 주소로 바꿀 수 있는지 검사한다. 검사 결과가 한 바이트 부족이므로 거절한다. 임의로 0을 붙여 길이를 맞추지 않는다.",
      mentions: ["받은 양", "19바이트", "길이 오류"],
    },
    {
      label: "목록", title: "두 필드는 22바이트다", subtitle: "왜 첫 바이트가 d6일까?",
      diagram: { ...draw([["프로그램 값", "주소와 순번"], ["주소 필드", "1+20=21"], ["두 필드", "21+1=22"], ["전체 길이", "1+22=23"]]), zoom },
      takeaway: "전체 길이는 23바이트다",
      narration: "주소 앞에 길이 표시 94를 붙이면 주소 필드가 21바이트다. 순번 1은 01 한 바이트로 쓴다. 22바이트 앞에 목록의 길이 표시 d6을 붙인다. 전체 길이는 23바이트다.",
      mentions: ["주소 필드", "전체 길이"],
    },
    {
      label: "읽기", title: "추가 자료가 한 바이트 남는다", subtitle: "맨 뒤에 00이 더 붙었다면?",
      diagram: { ...draw([["프로그램 값", "입력 한 건"], ["선언 길이", "22바이트"], ["추가 자료", "00 한 개"], ["판정", "형식 오류"]]), zoom },
      takeaway: "한 건만 받는다면 판정은 실패다",
      narration: "목록의 선언 길이에 따라 내용을 22바이트 읽는다. 접두 바이트까지 23바이트를 썼다. 맨 뒤에 00이 남았다. 정확히 한 건만 받도록 정했다면 판정은 실패다.",
      mentions: ["선언 길이", "22바이트", "판정"],
    },
    {
      label: "해석", title: "앞부분 12바이트를 뺀다", subtitle: "어디서부터 20바이트를 읽을까?",
      diagram: { ...draw([["프로그램 값", "23바이트"], ["계산값", "32바이트"], ["앞부분", "12바이트"], ["끝부분", "20바이트"]]), zoom },
      takeaway: "끝부분이 계약 주소다",
      narration: "23바이트를 Keccak-256에 넣는다. 이 예의 계산값은 c71d로 시작하는 32바이트다. 32에서 12를 뺀 끝부분 20바이트가 e33c…aa99로 표시한 계약 주소다.",
      mentions: ["23바이트", "계산값", "32바이트", "끝부분", "20바이트"],
    },
    {
      label: "정수", title: "둘째 자리는 2⁶⁴ 단위다", subtitle: "5 다음 자리에 1이 있으면?",
      diagram: { ...draw([["프로그램 값", "네 조각"], ["첫 자리", "5"], ["둘째 자리", "1×2⁶⁴"], ["합친 수", "5+2⁶⁴"]]), zoom },
      takeaway: "합친 수는 5+2⁶⁴이다",
      narration: "64비트씩 네 조각에 5, 1, 0, 0을 담았다. 첫 자리에는 가장 작은 단위의 5가 있다. 다음 자리의 1은 2⁶⁴을 뜻한다. 합친 수를 전송할 때는 큰 자리의 바이트부터 쓴다.",
      mentions: ["네 조각", "첫 자리", "5", "합친 수", "5+2⁶⁴"],
    },
    {
      label: "로그", title: "위치 세 곳이 모두 1이다", subtitle: "세 비트가 모두 1이면 있을까?",
      diagram: { ...draw([["프로그램 값", "로그 확인"], ["필터 크기", "2,048비트"], ["위치 세 곳", "모두 1"], ["원문", "다시 확인"]]), zoom },
      takeaway: "원문에서 실제로 찾는다",
      narration: "필터 크기는 2,048비트다. 로그의 주소나 주제로 정한 세 위치를 읽는다. 셋이 모두 1이어도 다른 항목이 켠 비트일 수 있다. 실제로 있는지 원문에서 확인한다.",
      mentions: ["필터 크기", "2,048비트", "모두 1", "원문"],
    },
    {
      label: "복습", title: "읽을 양을 확인한다", subtitle: "23과 32, 20의 뜻은?",
      diagram: { ...draw([["프로그램 값", "순번 1"], ["보낼 값", "23바이트"], ["읽을 양", "남김없이"], ["주소 길이", "끝 20바이트"]]), zoom },
      takeaway: "주소 길이는 20바이트다",
      narration: "주소 앞에 94를 쓰고 순번 1은 01로 적는다. 목록 표시 d6까지 합쳐 보낼 값은 23바이트다. 해시 결과 32바이트 중 끝 20바이트로 계약 주소를 정한다. 로그 필터에서는 세 비트의 위치를 얻는다.",
      mentions: ["순번 1", "보낼 값", "23바이트", "주소 길이", "끝 20바이트"],
    },
  ],
};
