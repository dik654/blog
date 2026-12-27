// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "담보와 심사", "장부 대조"], origin: { x: 222, y: 99 } },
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
  id: "fn-life",
  tag: "장부 대조",
  question: "금리 차이는 어디서 고칠까?",
  scenes: [
    {
      label: "입력",
      title: "두 회사의 지급액이 같을까?",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: compare("명목 100", "고정금리", "A의 3.00%", "지급 3.00", "B의 3.05%", "수취 3.05"),
      takeaway: "**명목 100**에 금리를 각각 곱하면 연 지급액이 0.05 차이 난다.",
      narration: "두 회사가 같은 스왑을 장부에 기록하면서 생긴 금리 차이 5bp를 추적한다.",
      mentions: ["명목 100"],
    },
    {
      label: "장부",
      title: "한 거래를 어떻게 찾을까?",
      subtitle: "5.2 · 장부 대조",
      diagram: compare("거래 식별자", "버전 확인", "결제 장부", "금액과 계좌", "위험 장부", "평가와 민감도"),
      takeaway: "**거래 식별자**와 버전으로 여러 시스템의 같은 거래를 찾는다.",
      narration: "회사마다 같은 계약의 조건과 현금, 위험을 여러 장부에 나눠 기록한다.",
      mentions: ["거래 식별자"],
    },
    {
      label: "차이",
      title: "5bp 차이는 어디로 번질까?",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: compare("3.05−3.00", "연 0.05", "다시 평가", "증거금 차이", "지급일", "지시액 차이"),
      takeaway: "**연 0.05**의 차이가 반복되면 평가와 결제에도 영향을 준다.",
      narration: "금리 한 칸을 잘못 입력하면 평가와 증거금, 지급 지시까지 달라진다.",
      mentions: ["연 0.05"],
    },
    {
      label: "변경",
      title: "일부를 해지하면 뭘 남길까?",
      subtitle: "5.2 · 장부 대조",
      diagram: compare("부분해지", "변경 이력", "덮어쓰기", "과거 조건 소실", "원본 보존", "합의 추적"),
      takeaway: "**부분해지** 전후의 조건을 비교하려면 처음 기록도 남긴다.",
      narration: "체결부터 결제까지 각 단계에서 어떤 기록을 남기는지 살핀다.",
      mentions: ["부분해지"],
    },
    {
      label: "대사",
      title: "어느 거래를 비교할까?",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: compare("유효 100건", "정기 대사", "한쪽만 수정", "조건 차이", "시장 자료", "평가액 차이"),
      takeaway: "**유효 100건**에서 조건이나 평가액이 다른 두 건을 찾는 예다.",
      narration: "체결 직후 확인은 한 건을, 정기 대사는 유효한 거래 전체를 대상으로 한다.",
      mentions: ["유효 100건", "정기 대사"],
    },
    {
      label: "완결",
      title: "지시하면 지급이 끝날까?",
      subtitle: "5.2 · 장부 대조",
      diagram: compare("지급 지시", "입금 확인", "거래 확인", "조건 합의", "결제 완결", "취소 불가"),
      takeaway: "**결제 완결**은 자산 이전이나 의무 이행이 조건 없이 확정된 상태다.",
      narration: "양쪽이 조건에 합의하는 일과 자산을 이전하는 일, 장부를 대조하는 일을 구분한다.",
      mentions: ["결제 완결"],
    },
    {
      label: "정정",
      title: "오류는 어떻게 바로잡을까?",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: compare("5bp 차이", "주문 원본", "합의 금리", "3.00%", "입금액 확인", "3.00"),
      takeaway: "**합의 금리**로 고친 뒤 두 장부의 지급액과 실제 입금액을 맞춘다.",
      narration: "오류가 생기면 누가 어떤 자료로 정정하고 결제 결과를 확인했는지 기록한다.",
      mentions: ["합의 금리"],
    },
    {
      label: "규칙",
      title: "미국은 무엇을 요구할까?",
      subtitle: "5.2 · 장부 대조",
      diagram: compare("미국 스왑", "참가자 지위", "확인과 대사", "거래 조건", "압축과 문서", "거래관계"),
      takeaway: "**미국 스왑** 규칙의 적용 대상과 주기는 당사자 지위와 거래 규모에 따라 다르다.",
      narration: "스왑 딜러와 주요 스왑 참가자에게 어떤 절차가 필요한지 살핀다.",
      mentions: ["미국 스왑"],
    },
    {
      label: "예외",
      title: "어떤 차이부터 살필까?",
      subtitle: "5.2 · 장부 대조",
      diagram: compare("불일치 기록", "우선순위", "큰 금액", "손실 위험", "임박한 지급", "남은 시간"),
      takeaway: "**큰 금액**과 지급일이 가까운 거래부터 조사하고 해결 시간을 잰다.",
      narration: "비표준 계약과 입력 차이를 누가 언제 해결하는지 확인한다.",
      mentions: ["큰 금액"],
    },
    {
      label: "보고",
      title: "절차를 모두 마쳤을까?",
      subtitle: "5.2 · 장부 대조",
      diagram: compare("조건 일치", "진행 상태", "결제 실패", "재시도", "보고 오류", "장부 대조"),
      takeaway: "**조건 일치**만으로는 결제와 보고가 끝났는지 알 수 없다.",
      narration: "체결부터 보고까지 각 단계의 처리 상태를 따로 살핀다.",
      mentions: ["조건 일치"],
    },
  ],
};
