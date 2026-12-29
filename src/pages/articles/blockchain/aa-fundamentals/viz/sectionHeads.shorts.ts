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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells1 = [["변경 제안", "사용자 요청"], ["등록자", "Alice"], ["받는 사람", "Bob"], ["시간 한도", "30분"], ["수량 한도", "100개"], ["요청 시각", "10분"], ["요청 수량", "40개"], ["계정 판단", "허용"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc10-s1",
  tag: "열쇠",
  question: "어떤 요청을 허용할까?",
  scenes: [
    {
      label: "시간 한도",
      title: "열쇠로 보낼 상대를 정한다",
      subtitle: "임시 열쇠로 USDC 40개를 요청하는 예",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "허용한 상대는 **Bob**이다.",
      narration: "Alice는 임시 열쇠로 Bob에게만 보낼 수 있게 한다.",
      mentions: ["Alice", "Bob"],
    },
    {
      label: "요청 시각",
      title: "유효 시간과 한도를 둔다",
      subtitle: "임시 열쇠로 USDC 40개를 요청하는 예",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "시간은 **30분**, 누적 수량은 **100개**로 한정한다.",
      narration: "수량 한도는 100개다. 요청 시각은 10분째로 시간 안에 든다.",
      mentions: ["수량 한도", "100개", "요청 시각", "10분"],
    },
    {
      label: "계정 판단",
      title: "쓸 수 있는 수량과 비교한다",
      subtitle: "임시 열쇠로 USDC 40개를 요청하는 예",
      diagram: trace(cells1),
      takeaway: "이 예에서 **40개**를 보낼 수 있다.",
      narration: "아직 쓴 수량이 없다. 10분째에 Bob에게 40개를 보내도 한도를 넘지 않는다.",
      mentions: ["Bob", "10분", "40개"],
    },
  ],
};

const cells2 = [["변경 제안", "사용자 요청"], ["사용자", "승인"], ["전달자", "제출"], ["처리 창구", "권한 확인"], ["대납자", "비용 확보"], ["계정", "자산 전송"], ["마지막 처리", "비용 정산"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc10-s2",
  tag: "담당",
  question: "누가 돈을 옮길까?",
  scenes: [
    {
      label: "처리 창구",
      title: "승인한 요청을 전달자가 모은다",
      subtitle: "승인과 제출, 송금과 정산을 맡는 쪽",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**전달자**가 묶음을 제출한다.",
      narration: "사용자가 승인한 요청을 전달자가 모아 처리 창구에 낸다.",
      mentions: ["사용자", "승인", "전달자", "처리 창구"],
    },
    {
      label: "계정",
      title: "권한과 비용을 확인한다",
      subtitle: "승인과 제출, 송금과 정산을 맡는 쪽",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "송금을 실행할 쪽은 **계정**이다.",
      narration: "처리 창구에서 권한을 확인하고 대납자의 비용을 확보하면 계정이 자산을 움직인다.",
      mentions: ["처리 창구", "대납자", "계정"],
    },
    {
      label: "마지막 처리",
      title: "처리한 비용을 계산한다",
      subtitle: "승인과 제출, 송금과 정산을 맡는 쪽",
      diagram: trace(cells2),
      takeaway: "**정산**은 전송 뒤에 이뤄진다.",
      narration: "계정이 송금을 실행한 뒤 처리 창구에서 실제로 청구할 비용을 계산한다.",
      mentions: ["처리 창구", "계정"],
    },
  ],
};

const cells3 = [["변경 제안", "사용자 요청"], ["요청 번호", "7번"], ["출발 잔액", "200과 0"], ["보낸 수량", "40개"], ["도착 잔액", "160과 40"], ["쓴 한도", "40개"], ["남은 한도", "60개"], ["다음 번호", "8번"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc10-s3",
  tag: "수량",
  question: "40개를 보내면 얼마가 남을까?",
  scenes: [
    {
      label: "보낸 수량",
      title: "7번 요청에 40개를 담는다",
      subtitle: "Alice와 Bob의 잔액, 누적 사용량과 번호",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "처음에는 두 사람이 **200개와 0개**를 갖고 있다.",
      narration: "요청 번호는 7번이다. 처음 잔액은 200과 0이고 보낼 수량은 40개다.",
      mentions: ["요청 번호", "7번", "200과 0", "40개"],
    },
    {
      label: "쓴 한도",
      title: "두 잔액과 사용량이 바뀐다",
      subtitle: "Alice와 Bob의 잔액, 누적 사용량과 번호",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**40개**가 옮겨 가고 한도도 그만큼 줄어든다.",
      narration: "잔액이 160과 40으로 바뀐다. 누적 사용량은 40개로 늘었다.",
      mentions: ["40개", "160과 40", "40개"],
    },
    {
      label: "다음 번호",
      title: "다음에는 8번을 쓴다",
      subtitle: "Alice와 Bob의 잔액, 누적 사용량과 번호",
      diagram: trace(cells3),
      takeaway: "100개 중 **60개**를 더 보낼 수 있다.",
      narration: "남은 한도는 60개다. 7번을 이미 썼으니 다음 번호는 8번이다.",
      mentions: ["7번", "남은 한도", "60개", "다음 번호"],
    },
  ],
};

const cells6 = [["변경 제안", "사용자 요청"], ["요청서", "7번"], ["전달자", "bundler"], ["처리 계약", "공통 창구"], ["스마트 계정", "권한 판단"], ["대납 계약", "가스 부담"], ["요청 번호", "중복 방지"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc10-s6",
  tag: "이름",
  question: "누가 무슨 역할을 맡을까?",
  scenes: [
    {
      label: "처리 계약",
      title: "서명한 요청을 처리 계약에 낸다",
      subtitle: "ERC-4337에서 요청을 전달하고 처리하는 역할",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**bundler**는 여러 요청을 모은다.",
      narration: "전달자가 7번 요청서인 UserOperation을 처리 계약인 EntryPoint로 보낸다.",
      mentions: ["요청서", "7번", "전달자", "처리 계약"],
    },
    {
      label: "대납 계약",
      title: "계정과 대납자가 나뉜다",
      subtitle: "ERC-4337에서 요청을 전달하고 처리하는 역할",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**스마트 계정**이 권한을 판단한다.",
      narration: "스마트 계정이 허용할지 정하고 대납 계약인 paymaster가 비용을 댄다.",
      mentions: ["스마트 계정", "대납 계약"],
    },
    {
      label: "요청 번호",
      title: "요청에 붙인 번호를 확인한다",
      subtitle: "ERC-4337에서 요청을 전달하고 처리하는 역할",
      diagram: trace(cells6),
      takeaway: "같은 요청을 두 번 쓰지 않게 하는 번호가 **nonce**다.",
      narration: "요청 번호는 7번이다. 같은 순번을 다시 쓰지 못하게 한다.",
      mentions: ["7번", "요청 번호"],
    },
  ],
};

const cells8 = [["변경 제안", "사용자 요청"], ["가스 합", "150,000"], ["최대 단가", "20 Gwei"], ["확보액", "0.003"], ["예치 잔액", "0.007"], ["최종 청구", "0.001"], ["돌려줄 돈", "0.002"], ["정산 잔액", "0.009"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc10-s8",
  tag: "비용",
  question: "예치금은 얼마나 줄어들까?",
  scenes: [
    {
      label: "확보액",
      title: "최대 비용을 미리 덜어 둔다",
      subtitle: "예치금 0.01 ETH와 가정한 가스 비용",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**0.003 ETH**를 확보한다.",
      narration: "가스 합 150,000에 가스당 20 Gwei를 곱하면 확보액은 0.003 ETH다.",
      mentions: ["가스 합", "150,000", "20 Gwei", "확보액"],
    },
    {
      label: "최종 청구",
      title: "실제로 쓴 비용을 청구한다",
      subtitle: "예치금 0.01 ETH와 가정한 가스 비용",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "확보한 금액 중 청구액은 **0.001 ETH**다.",
      narration: "확보 직후 예치 잔액은 0.007 ETH다. 실제 청구액은 0.001 ETH라고 가정한다.",
      mentions: ["예치 잔액", "0.007", "0.001"],
    },
    {
      label: "정산 잔액",
      title: "차액을 예치금에 더한다",
      subtitle: "예치금 0.01 ETH와 가정한 가스 비용",
      diagram: trace(cells8),
      takeaway: "정산 뒤 **0.009 ETH**가 남는다.",
      narration: "돌려줄 돈 0.002 ETH를 0.007 ETH에 더하면 정산 잔액이 0.009 ETH가 된다.",
      mentions: ["0.007", "돌려줄 돈", "0.002", "정산 잔액"],
    },
  ],
};

const cells9 = [["변경 제안", "사용자 요청"], ["호출자", "처리 계약"], ["계정 검사", "서명"], ["순번 비교", "7번"], ["순번 갱신", "8번"], ["열쇠 조건", "허용"], ["외부 호출", "USDC"], ["수신 잔액", "40개"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc10-s9",
  tag: "코드",
  question: "코드가 무엇을 검사할까?",
  scenes: [
    {
      label: "순번 비교",
      title: "누가 호출했고 번호가 맞는지 확인한다",
      subtitle: "공식 코드와 별도로 붙인 한도 정책",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "호출자와 서명, **순번**을 살핀다.",
      narration: "계정이 호출자와 서명을 확인한다. 저장된 값과 요청에 든 7번도 비교한다.",
      mentions: ["호출자", "서명", "7번"],
    },
    {
      label: "열쇠 조건",
      title: "순번을 갱신하고 정책을 적용한다",
      subtitle: "공식 코드와 별도로 붙인 한도 정책",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "예시 계정에는 **열쇠 조건**을 추가한다.",
      narration: "순번이 8번으로 올라간다. 이 예에서는 계정이 임시 열쇠 조건도 살핀다.",
      mentions: ["8번", "열쇠 조건"],
    },
    {
      label: "수신 잔액",
      title: "계정이 토큰 계약을 부른다",
      subtitle: "공식 코드와 별도로 붙인 한도 정책",
      diagram: trace(cells9),
      takeaway: "성공하면 Bob이 **40개**를 받는다.",
      narration: "계정이 USDC 계약을 호출한다. 전송이 성공하면 수신 잔액은 40개다.",
      mentions: ["USDC", "수신 잔액", "40개"],
    },
  ],
};

const cells11 = [["변경 제안", "사용자 요청"], ["열쇠 범위", "40개 전송"], ["다른 동작", "인출 승인"], ["판정", "범위 밖"], ["소유자 승인", "별도 묶음"], ["첫 호출", "승인 성공"], ["다음 호출", "교환 실패"], ["묶음 결과", "승인 취소"]] as const;

export const SECTION_11: ShortExplainerSpec = {
  id: "bc10-s11",
  tag: "범위",
  question: "교환도 허용한 걸까?",
  scenes: [
    {
      label: "판정",
      title: "전송과 인출 승인을 구분한다",
      subtitle: "한 번의 송금과 두 호출을 묶은 요청 비교",
      diagram: trace(cells11.slice(0, 4)),
      takeaway: "인출 승인은 **범위 밖**이다.",
      narration: "열쇠 범위는 40개 전송이다. 인출 승인은 다른 동작이다.",
      mentions: ["열쇠 범위", "40개 전송", "다른 동작", "인출 승인"],
    },
    {
      label: "첫 호출",
      title: "소유자가 따로 허용한 묶음을 본다",
      subtitle: "한 번의 송금과 두 호출을 묶은 요청 비교",
      diagram: trace(cells11.slice(0, 6)),
      takeaway: "**첫 호출**에서 승인이 성공한다.",
      narration: "소유자가 별도 묶음을 허용했다고 하자. 첫 호출로 인출 승인이 이뤄진다.",
      mentions: ["인출 승인", "별도 묶음", "첫 호출"],
    },
    {
      label: "묶음 결과",
      title: "두 번째 호출에서 교환이 실패한다",
      subtitle: "한 번의 송금과 두 호출을 묶은 요청 비교",
      diagram: trace(cells11),
      takeaway: "같은 묶음의 **앞선 승인**도 취소된다.",
      narration: "이 코드에서는 다음 호출이 실패하면 앞의 승인도 되돌린다.",
      mentions: ["다음 호출"],
    },
  ],
};

const cells12 = [["변경 제안", "사용자 요청"], ["보호자", "A·B·C"], ["필요 인원", "2명"], ["승인 조합", "AB·AC·BC"], ["대기 시간", "취소 확인"], ["새 소유자", "등록"], ["옛 열쇠", "60개 남음"], ["기존 권한", "정리"]] as const;

export const SECTION_12: ShortExplainerSpec = {
  id: "bc10-s12",
  tag: "복구",
  question: "소유자만 바꾸면 될까?",
  scenes: [
    {
      label: "승인 조합",
      title: "세 명 중 두 명을 고른다",
      subtitle: "세 명 중 두 명이 동의하는 복구 예",
      diagram: trace(cells12.slice(0, 4)),
      takeaway: "가능한 짝은 **세 조합**이다.",
      narration: "보호자 두 명이 동의해야 한다. 가능한 짝은 AB·AC·BC다.",
      mentions: ["보호자", "AB·AC·BC"],
    },
    {
      label: "새 소유자",
      title: "취소할 시간을 둔다",
      subtitle: "세 명 중 두 명이 동의하는 복구 예",
      diagram: trace(cells12.slice(0, 6)),
      takeaway: "**대기 시간** 뒤에 새 소유자를 등록한다.",
      narration: "대기 시간에 취소할 사유가 있는지 살핀 뒤 새 소유자를 등록한다.",
      mentions: ["대기 시간", "새 소유자", "등록"],
    },
    {
      label: "기존 권한",
      title: "옛 열쇠와 모듈의 권한도 살핀다",
      subtitle: "세 명 중 두 명이 동의하는 복구 예",
      diagram: trace(cells12),
      takeaway: "**60개**를 보낼 권한이 남았는지 확인한다.",
      narration: "옛 열쇠에는 60개를 더 보낼 권한이 남아 있을 수 있다. 모듈과 대납 승인도 확인한다.",
      mentions: ["옛 열쇠"],
    },
  ],
};

const cells13 = [["변경 제안", "사용자 요청"], ["제출 응답", "끊김"], ["승인 여부", "미확인"], ["조회 기준", "요청 해시"], ["비용 확인", "대납 번호"], ["처리 기록", "송금 결과"], ["청구액", "예치 대조"], ["승인 여부", "결과 확인"]] as const;

export const SECTION_13: ShortExplainerSpec = {
  id: "bc10-s13",
  tag: "결과",
  question: "중복 송금을 어떻게 막을까?",
  scenes: [
    {
      label: "조회 기준",
      title: "제출 응답이 끊긴다",
      subtitle: "제출 직후 연결이 끊긴 경우",
      diagram: trace(cells13.slice(0, 4)),
      takeaway: "결과는 아직 **미확인**이다.",
      narration: "제출 응답이 끊겨도 실패로 단정할 수 없다. 원래 요청 해시를 보관한다.",
      mentions: ["제출 응답", "요청 해시"],
    },
    {
      label: "처리 기록",
      title: "같은 요청의 결과를 조회한다",
      subtitle: "제출 직후 연결이 끊긴 경우",
      diagram: trace(cells13.slice(0, 6)),
      takeaway: "대납에도 **같은 요청**을 연결한다.",
      narration: "요청 해시와 대납 번호를 이용해 원래 송금 결과를 조회한다.",
      mentions: ["요청 해시", "대납 번호", "송금 결과"],
    },
    {
      label: "승인 여부",
      title: "예치금과 청구액까지 대조한다",
      subtitle: "제출 직후 연결이 끊긴 경우",
      diagram: trace(cells13),
      takeaway: "**승인 여부**와 실제 비용을 따로 확인한다.",
      narration: "승인 여부와 송금 결과를 확인한다. 청구액을 예치금 변화와 대조한 뒤에 정산을 끝낸다.",
      mentions: ["승인 여부", "송금 결과", "청구액", "승인 여부"],
    },
  ],
};
