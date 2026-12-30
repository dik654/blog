// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 account-abstraction-validation, 장면 8 source, 장면 9 ml-dsa-signature-boundary, 장면 10 migration-release
import {
  SHORT_COL, SHORT_ROW, type ShortDiagram, type ShortExplainerSpec, type ShortNode, type ShortPulseKind,
} from "../../../../../components/viz/short-explainer-types.ts";

type Row = readonly [before: string, input: string, after: string, result: string, kind?: ShortPulseKind];

// 한 줄씩 왼쪽의 입력과 오른쪽의 처리 결과를 맞춘다. 줄 사이에 송금 화살표를 잇지 않는다.
function ledger(rows: [Row, Row, Row, Row]): ShortDiagram {
  const nodes: ShortNode[] = rows.flatMap(([before, input, after, result], i) => [
    { id: "in" + i, label: before, role: input, x: SHORT_COL[0], y: SHORT_ROW[i], tone: i === 0 ? "accent" : "base" },
    { id: "out" + i, label: after, role: result, x: SHORT_COL[1], y: SHORT_ROW[i], tone: i === 3 ? "store" : "base" },
  ]);
  const edges = rows.map((_, i) => ({ from: "in" + i, to: "out" + i }));
  return {
    zoom: { path: ["2권 이더리움", "1부 실행 규칙", "2장 규칙 변경"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: ["out3"],
    pulses: edges.map((edge, i) => ({ ...edge, delay: i * 0.24, kind: rows[i][4] ?? "request" })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc11",
  tag: "계정 이전",
  question: "계정을 옮긴 뒤 7번 송금 기록을 어떻게 읽을까?",
  scenes: [
    {
      label: "기존 계정",
      title: "민지의 계정에서 0.1 ETH를 보낸다",
      subtitle: "서명 방식을 바꿀 때 대조할 기록 (가정)",
      diagram: ledger([
        ["계정 이전", "기존 계정", "민지의 계정", "계정 A"],
        ["민지의 요청", "7번 요청", "보낼 금액", "0.1 ETH"],
        ["승인한 요청", "A에서 전송", "B가 받은 돈", "0.1 ETH", "payload"],
        ["처리한 순번", "7번", "다음 순번", "8번"],
      ]),
      takeaway: "**기존 계정**에서 7번 요청을 처리했다면 다음 순번은 8번이다.",
      narration: "민지의 계정 A에서 B에게 0.1 ETH를 보냈다고 하자. 계정을 옮길 때는 B가 받은 돈과 다음 순번을 함께 확인한다.",
      mentions: ["기존 계정", "7번", "B가 받은 돈", "0.1 ETH", "다음 순번"],
    },
    {
      label: "역할",
      title: "누가 요청을 내고 누가 돈을 보낼까?",
      subtitle: "승인부터 정산까지 7번 요청을 맡는 쪽",
      diagram: ledger([
        ["민지의 지갑", "B에 0.1 ETH", "제출자", "7번 전달"],
        ["계정 A", "권한 확인", "검사 계약", "비용 예약"],
        ["A의 실행", "0.1 ETH 송금", "수신자 B", "0.1 ETH 수령", "payload"],
        ["검사 계약", "비용 정산", "요청별 기록", "결과와 비용"],
      ]),
      takeaway: "**제출자**가 7번을 전달하면 계정 A가 권한을 확인한다.",
      narration: "민지의 지갑에 적힌 금액은 0.1 ETH다. A의 실행으로 수신자 B에게 돈이 가면 검사 계약이 결과와 비용을 남긴다.",
      mentions: ["제출자", "민지의 지갑", "계정 A", "수신자 B", "결과와 비용"],
    },
    {
      label: "세 잔액",
      title: "송금액과 비용을 서로 다른 곳에서 뺀다",
      subtitle: "7번 요청이 성공한 경우 (금액 단위 ETH)",
      diagram: ledger([
        ["A의 잔액", "1", "0.1 송금 뒤", "0.9", "payload"],
        ["B의 잔액", "0", "0.1 수령 뒤", "0.1", "payload"],
        ["비용 예치금", "0.020", "0.001 지급 뒤", "0.019", "payload"],
        ["세 잔액 합", "1.019", "비용까지 합산", "1.02"],
      ]),
      takeaway: "비용 **0.001 ETH**는 별도 예치금에서 나간다.",
      narration: "A의 잔액은 0.9 ETH, B의 잔액은 0.1 ETH가 된다. 비용 예치금 0.019 ETH까지 합치면 세 잔액 합은 1.019 ETH다.",
      mentions: ["A의 잔액", "B의 잔액", "비용 예치금", "0.019", "1.019"],
    },
    {
      label: "환급",
      title: "예약한 0.003 ETH 중 얼마가 돌아올까?",
      subtitle: "같은 예치금의 예약과 정산 (금액 단위 ETH)",
      diagram: ledger([
        ["처음 예치금", "0.020", "0.003 예약 뒤", "0.017", "payload"],
        ["예약액", "0.003", "실제 청구액", "0.001", "payload"],
        ["예약액 잔여분", "0.002", "환급할 곳", "A의 예치금", "payload"],
        ["환급 전", "0.017", "환급 후", "0.019", "payload"],
      ]),
      takeaway: "**0.002 ETH**가 A의 예치금으로 돌아온다.",
      narration: "처음 예치금에서 0.003 ETH를 예약하면 0.017 ETH가 남는다. 실제 청구액이 0.001 ETH라서 차액을 더한 환급 후 금액은 0.019 ETH다.",
      mentions: ["처음 예치금", "실제 청구액", "0.002", "0.019"],
    },
    {
      label: "요청 결과",
      title: "다음 순번이 8이면 B가 받았을까?",
      subtitle: "거래 묶음은 성공했지만 수신자 호출은 실패한 경우",
      diagram: ledger([
        ["7번 요청", "검증 통과", "다음 순번", "8번 가능"],
        ["보낼 금액", "0.1 ETH", "수신자 호출", "실패"],
        ["요청별 기록", "실행 실패", "B가 받은 돈", "0 ETH"],
        ["시도 비용", "청구 가능", "실제 청구액", "기록 확인"],
      ]),
      takeaway: "**다음 순번**이 8번이어도 B가 받은 돈은 0 ETH일 수 있다.",
      narration: "검증을 통과한 뒤 수신자 호출이 실패하면 송금액이 전달되지 않는다. 실제 청구액은 요청별 기록에서 읽는다.",
      mentions: ["다음 순번", "0 ETH", "수신자 호출", "실제 청구액"],
    },
    {
      label: "순번",
      title: "같은 계정에서도 순번을 나눠 관리한다",
      subtitle: "nonce의 상위 192비트와 하위 64비트",
      diagram: ledger([
        ["계정 A", "nonce 7", "순번 구분", "계정과 key"],
        ["상위 192비트", "key", "선택한 key", "0"],
        ["하위 64비트", "sequence", "요청 순번", "7번"],
        ["현재 순번", "7번 일치", "다음 순번", "8번"],
      ]),
      takeaway: "**계정 A**에서 key가 0인 순번을 7번에서 8번으로 올린다.",
      narration: "nonce의 상위 192비트에서 key를 읽는다. 하위 64비트의 sequence가 현재 순번 7번과 맞으면 다음 순번이 8번이 된다.",
      mentions: ["계정 A", "상위 192비트", "하위 64비트", "sequence", "다음 순번"],
    },
    {
      label: "정산",
      title: "실제로 쓴 비용은 어디에 적힐까?",
      subtitle: "7번 요청의 성공 사례 (가정)",
      diagram: ledger([
        ["송금 성공", "0.1 ETH", "요청별 기록", "success=true"],
        ["청구량", "100,000 gas", "단위당 가격", "10 Gwei"],
        ["청구량 × 가격", "비용 계산", "actualGasCost", "0.001 ETH"],
        ["예약액", "0.003 ETH", "환급액", "0.002 ETH", "payload"],
      ]),
      takeaway: "**100,000 gas**에 단위당 10 Gwei를 곱하면 0.001 ETH다.",
      narration: "송금 성공 여부는 요청별 기록의 success로 읽는다. actualGasCost가 0.001 ETH이므로 예약액 중 환급액은 0.002 ETH다.",
      mentions: ["100,000 gas", "10 Gwei", "actualGasCost", "환급액"],
    },
    {
      label: "코드",
      title: "코드에서 검증과 실행은 어디서 갈릴까?",
      subtitle: "EntryPoint의 handleOps가 처리하는 7번 요청",
      diagram: ledger([
        ["handleOps", "7번 요청", "검증 단계", "계정 A 확인"],
        ["순번 검사", "7번 일치", "다음 순번", "8번 잠정"],
        ["검증 완료", "실행 단계", "계정 A 호출", "B에 0.1 ETH", "payload"],
        ["환급액", "0.002 ETH", "정산 예치금", "0.019 ETH", "payload"],
      ]),
      takeaway: "**handleOps**는 검증을 마친 뒤에 실행 단계로 넘어간다.",
      narration: "7번 요청의 다음 순번은 검증 단계에서 잠정적으로 8번이 된다. 계정 A 호출로 B에 0.1 ETH를 보낸 뒤 남은 금액을 환급한다.",
      mentions: ["handleOps", "다음 순번", "검증 단계", "실행 단계", "0.1 ETH"],
    },
    {
      label: "지원 여부",
      title: "서명 길이를 알면 실행 비용도 알 수 있을까?",
      subtitle: "표준의 바이트 수와 체인의 지원 여부",
      diagram: ledger([
        ["ML-DSA-44", "공개키", "공개키 길이", "1,312바이트"],
        ["ML-DSA-44", "서명", "서명 길이", "2,420바이트"],
        ["비교용 서명", "65바이트", "길이 차이", "2,355바이트"],
        ["7번 요청", "0.1 ETH", "검증 비용", "미측정"],
      ]),
      takeaway: "서명 **길이 차이**만으로 7번 요청의 검증 비용을 알 수 없다.",
      narration: "ML-DSA-44의 서명 길이는 2,420바이트다. 비교용 서명 65바이트와의 차이는 2,355바이트다. 체인이 이 형식을 지원하는지도 따로 확인한다.",
      mentions: ["ML-DSA-44", "서명 길이", "2,420바이트", "2,355바이트", "검증 비용"],
    },
    {
      label: "이전 기록",
      title: "이전한 계정에서 같은 요청을 어떻게 찾을까?",
      subtitle: "7번 송금의 성공 기록을 이전 내역과 대조하는 예",
      diagram: ledger([
        ["기존 계정", "권한 설정", "이전한 상태", "복구 권한 확인"],
        ["7번 요청", "0.1 ETH", "다음 순번", "8번"],
        ["보낸 쪽 A", "0.9 ETH", "받은 쪽 B", "0.1 ETH"],
        ["처음 예치금", "0.020 ETH", "정산 예치금", "0.019 ETH"],
      ]),
      takeaway: "**이전한 상태**에서 복구 권한과 7번 요청의 기록을 함께 대조한다.",
      narration: "기존 계정에서 송금이 끝났다면 다음 순번은 8번이다. 받은 쪽 B의 0.1 ETH와 정산 예치금 0.019 ETH도 맞는지 살핀다.",
      mentions: ["기존 계정", "복구 권한", "다음 순번", "받은 쪽 B", "정산 예치금"],
    },
  ],
};
