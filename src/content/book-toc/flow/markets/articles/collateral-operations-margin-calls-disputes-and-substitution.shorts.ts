// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "담보와 심사", "담보 교체"], origin: { x: 66, y: 99 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-coll",
  tag: "담보 교체",
  question: "추가 담보 5를 어떻게 채울까?",
  scenes: [
    {
      label: "호출",
      title: "노출 12를 모두 보낼까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("노출 12", "문턱 2", "담보 필요액", "10", "기존 담보 5", "추가 5"),
      takeaway: "**노출 12**에서 문턱 2와 기존 담보 5를 빼면 5가 남는다.",
      narration: "담보로 맡겨야 할 금액과 이미 맡긴 금액의 차이부터 구한다.",
      mentions: ["기존 담보 5", "노출 12"],
    },
    {
      label: "계약",
      title: "추가 요청을 보낼까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("필요액 5", "최소이체금액", "하한 1", "요청 대상", "이체 중", "도착 확인"),
      takeaway: "**필요액 5**는 하한 1을 넘는다. 이미 이체 중인 금액도 확인한다.",
      narration: "추가로 요구할 담보 5를 계산할 때는 계약 조건과 기존 담보의 결제 상태도 살핀다.",
      mentions: ["필요액 5", "하한 1"],
    },
    {
      label: "할인",
      title: "채권 6을 얼마로 인정할까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("시장가 6", "할인율 10%", "인정 비율", "90%", "할인 가치", "5.4"),
      takeaway: "**시장가 6**의 90%인 5.4가 호출액을 넘는다. 적격성도 확인해야 한다.",
      narration: "얼마를 요구했고 상대방이 내놓은 자산을 얼마까지 담보로 인정할지 구분한다.",
      mentions: ["시장가 6", "90%"],
    },
    {
      label: "결제",
      title: "실제로 얼마나 받았을까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("추가 요청 5", "상대방 응답", "전액 동의", "자산 배정", "결제 실패", "재지시"),
      takeaway: "**결제 실패**로 받지 못한 담보는 잔액에서 구분한다.",
      narration: "오전 평가부터 장 마감 뒤 잔액 대사까지 하루를 따라간다.",
      mentions: ["결제 실패"],
    },
    {
      label: "교체",
      title: "왜 현금을 먼저 받을까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("채권 교체", "현금 5.4", "채권부터 반환", "담보 공백", "현금부터 수취", "공백 방지"),
      takeaway: "**현금 5.4**를 받은 뒤 채권을 돌려주면 교체 도중 담보가 비지 않는다.",
      narration: "기존 채권을 현금으로 바꾸는 동안에도 담보가 비지 않도록 순서를 정한다.",
      mentions: ["현금 5.4"],
    },
    {
      label: "동시성",
      title: "두 자산을 함께 옮길 수 없다면?",
      subtitle: "5.3 · 담보 교체",
      diagram: compare("담보 교체", "처리 순서", "수취 시각", "반환 조건", "결제 실패", "복구 절차"),
      takeaway: "**담보 교체** 전에 수취와 반환 순서, 실패 시 대처 방법을 정한다.",
      narration: "추가 담보를 요청하고 가치를 매긴 뒤 새 담보로 바꿀 때 쓰는 용어를 정리한다.",
      mentions: ["담보 교체"],
    },
    {
      label: "분쟁",
      title: "5 중 3만 합의했다면?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("요구액 5", "상대방 응답", "합의한 3", "먼저 결제", "남은 2", "차이 조사"),
      takeaway: "**합의한 3**을 먼저 보내고 남은 2는 평가와 계약을 대조한다.",
      narration: "전액에 동의할 때와 일부 금액을 다툴 때의 처리 과정을 비교한다.",
      mentions: ["합의한 3", "남은 2"],
    },
    {
      label: "마감",
      title: "당일 응답 시한은 언제일까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("당일 결제", "마감 기준", "증권 16시", "1시간 전", "현금 17시", "2시간 전"),
      takeaway: "ISDA 권고를 적용하면 **증권 16시**와 현금 17시 모두 15시까지 답을 받는다.",
      narration: "국제스왑파생상품협회(ISDA)의 자료에서 당일 응답 시각과 교체 통지 기간을 확인한다.",
      mentions: ["증권 16시", "현금 17시"],
    },
    {
      label: "대사",
      title: "무슨 파일부터 볼까?",
      subtitle: "5.3 · 담보 교체",
      diagram: compare("산출액 차이", "증거금 종류", "변동증거금", "거래별 평가", "개시증거금", "민감도·버전"),
      takeaway: "**개시증거금**은 거래 목록과 민감도 파일, 모형 버전을 맞춰 본다.",
      narration: "두 회사가 서로 다른 증거금 액수를 계산했다면 어디서부터 대조할까?",
      mentions: ["개시증거금"],
    },
    {
      label: "위험",
      title: "5.4면 충분할까?",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: compare("인정 가치 5.4", "실제 보호", "계좌 오류", "결제 실패", "발행자 집중", "유동성 저하"),
      takeaway: "**인정 가치 5.4**가 충분해도 결제 실패와 발행자 집중 위험은 남는다.",
      narration: "계약상 인정 가치가 5.4여도 자산이 도착하지 않으면 보호를 받기 어렵다.",
      mentions: ["인정 가치 5.4", "발행자 집중"],
    },
  ],
};
