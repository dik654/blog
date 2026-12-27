// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "손실과 자본", "담보 부족"], origin: { x: 66, y: 99 } },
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
  id: "fn-collat",
  tag: "담보 부족",
  question: "현금은 언제 얼마나 필요할까?",
  scenes: [
    {
      label: "현금",
      title: "회복할 때까지 기다릴까?",
      subtitle: "7.3 · 담보 부족",
      diagram: compare("가격 하락", "자기 몫 감소", "상환 요구", "오늘 낼 돈", "현금 부족", "매각 가능성"),
      takeaway: "현금 부족 때문에 가격이 회복되기 전에 팔아야 할 수 있다.",
      narration: "가격 하락으로 담보 가치가 줄면 계약 조건도 다시 확인한다.",
      mentions: ["가격 하락", "현금 부족"],
    },
    {
      label: "비교",
      title: "누가 무엇을 확인할까?",
      subtitle: "7.3 · 담보 부족",
      diagram: compare("투자자", "자산과 빚", "대출자", "처분할 가치", "한도 초과", "추가 납입"),
      takeaway: "대출자는 처분할 가치를 따져 한도 초과분을 확인한다.",
      narration: "투자자가 빚을 내서 산 자산을 대출자는 담보로 본다.",
      mentions: ["처분할 가치", "한도 초과"],
    },
    {
      label: "자기 몫",
      title: "손실은 누구에게 갈까?",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: compare("자산 100억", "빚 80억", "자산 90억", "빚 그대로", "자기 몫", "20억→10억"),
      takeaway: "자기 몫은 절반으로 줄고 빚 80억 원은 그대로 남는다.",
      narration: "자산 가치가 10% 줄었을 때 자기 몫은 50% 줄어드는 사례다.",
      mentions: ["빚 80억", "자기 몫"],
    },
    {
      label: "한도",
      title: "자기 몫이 남았는데도?",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: compare("자산 90억", "한도 80%", "허용액 72억", "빚 80억", "초과액", "8억 원"),
      takeaway: "빚 80억 원에서 허용액 72억 원을 빼면 8억 원을 더 갚아야 한다.",
      narration: "자산 90억 원에서 빚을 빼는 계산과 한도 80%를 적용하는 계산을 구분한다.",
      mentions: ["허용액 72억", "자산 90억"],
    },
    {
      label: "비율",
      title: "가격이 고정돼도 달라질까?",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: compare("자산 90억", "빚 80억", "허용 80%", "한도 72억", "허용 70%", "한도 63억"),
      takeaway: "허용 70%에서는 한도 63억 원을 넘는 17억 원을 갚아야 한다.",
      narration: "가격을 그대로 두고 대출 비율만 낮춘다. 자산 90억 원에서 인정받는 금액이 줄어든다.",
      mentions: ["자산 90억", "허용 70%"],
    },
    {
      label: "용어",
      title: "부담이 언제 늘어날까?",
      subtitle: "7.3 · 담보 부족",
      diagram: compare("레버리지", "손익 확대", "담보 여력", "기준까지 여유", "마진콜", "추가 납입 요구"),
      takeaway: "담보 여력이 부족해 돈이나 자산을 더 내라는 요구가 마진콜이다.",
      narration: "레버리지는 자기 몫의 손익을 키운다. 담보 여력은 추가 납입 시점에 영향을 준다.",
      mentions: ["담보 여력", "레버리지"],
    },
    {
      label: "세 방법",
      title: "8억 원을 어떻게 메울까?",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: compare("현금 상환", "8억 원", "추가 담보", "10억 원", "보유 자산 매각", "40억 원"),
      takeaway: "보유 자산 매각은 담보도 줄여 40억 원어치를 팔아야 한다.",
      narration: "허용 비율 80%에서 현금 상환과 추가 담보, 자산 매각에 필요한 금액이 다르다.",
      mentions: ["보유 자산 매각", "현금 상환"],
    },
    {
      label: "미국 공시",
      title: "연락 전에 팔 수도 있을까?",
      subtitle: "7.3 · 담보 부족",
      diagram: compare("미국 신용계좌", "유지 기준 미달", "증권사 권한", "사전 연락 없이", "담보 처분", "가격 회복 전"),
      takeaway: "미국 신용계좌에서는 증권사가 사전 연락 없이 처분할 수 있다.",
      narration: "미국 신용계좌의 공시를 확인한다. 앞서 계산한 대출 한도는 설명용 가정이다.",
      mentions: ["사전 연락 없이", "미국 신용계좌"],
    },
    {
      label: "선물",
      title: "얼마를 채워야 할까?",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: compare("초기 10억", "손실 4억", "잔액 6억", "유지 기준 7억", "복원 목표 10억", "추가 4억 원"),
      takeaway: "잔액 6억 원에서 복원 목표 10억 원까지 4억 원을 더 낸다.",
      narration: "유지 기준 7억 원은 추가 납입 의무가 생기는 경계다. 채울 금액은 별도로 정한다.",
      mentions: ["복원 목표 10억", "유지 기준 7억"],
    },
    {
      label: "시장",
      title: "매도가 몰리면 어떻게 될까?",
      subtitle: "7.3 · 담보 부족",
      diagram: compare("현금 부족", "매물 증가", "가격 하락", "다른 담보 감소", "추가 납입", "다시 매도"),
      takeaway: "가격 하락으로 다른 투자자에게 추가 납입 부담이 생길 수 있다.",
      narration: "현금 부족을 메우려고 내놓은 매물을 살 사람이 적으면 가격이 내려갈 수 있다.",
      mentions: ["현금 부족", "가격 하락"],
    },
  ],
};
