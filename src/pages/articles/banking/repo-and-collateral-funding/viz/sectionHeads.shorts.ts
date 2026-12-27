import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 위에서부터 한 줄씩 조건에 따른 결과를 연다. 앞줄은 비교할 수 있도록 남겨 둔다.
type Pair = readonly [before: string, after: string];

function reveal(rows: readonly [Pair, Pair, Pair], active: number): ShortDiagram {
  const labels = ["거래 한 건", "조건", "비교"];
  return {
    nodes: rows.flatMap(([before, after], i) => [
      { id: "from" + i, x: C[0], y: R[i], label: labels[i], role: before, tone: i === active ? "accent" as const : "base" as const },
      { id: "to" + i, x: C[1], y: R[i], label: i === 0 ? "확인할 것" : "결과", role: i > active ? "?" : after, tone: i > active ? "muted" as const : "store" as const },
    ]),
    edges: rows.slice(0, active + 1).map((_, i) => ({ from: "from" + i, to: "to" + i, dashed: i < active })),
    pulses: [{ from: "from" + active, to: "to" + active, kind: "request" }],
    highlight: ["from" + active, "to" + active],
  };
}

const bondRows = [["국채 100억 원", "오늘 지급"], ["필요한 것", "하루 쓸 현금"], ["되살 약속", "국채를 넘김"]] as const;

export const REPO_BOND: ShortExplainerSpec = {
  id: "fn-repo-bond",
  tag: "국채",
  question: "국채를 계속 갖고 싶다면?",
  scenes: [
    {
      label: "국채 100억 원",
      title: "현금은 오늘 필요하다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(bondRows, 0),
      takeaway: "국채 100억 원이 있어도 당장 쓸 현금이 부족할 수 있다.",
      narration: "회사는 국채 100억 원을 계속 갖고 싶지만 오늘은 현금이 필요하다. 증권을 넘기고 나중에 되살 가격을 약속한다.",
      mentions: ["국채 100억 원"],
    },
    {
      label: "필요한 것",
      title: "하루만 현금을 구한다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(bondRows, 1),
      takeaway: "필요한 것은 국채를 영구히 팔아 받은 돈이 아니라 하루 쓸 현금이다.",
      narration: "국채 100억 원이 있어도 당장 쓸 현금이 부족할 수 있다.",
      mentions: ["국채 100억 원", "하루 쓸 현금"],
    },
    {
      label: "되살 약속",
      title: "증권을 다시 사기로 한다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(bondRows, 2),
      takeaway: "되살 약속을 하고 증권을 넘기면 정해진 기간에 쓸 돈이 생긴다.",
      narration: "국채를 되사기로 약속하고 오늘 필요한 돈을 마련한다.",
      mentions: ["되살 약속", "되살 약속"],
    },
  ],
};

const datesRows = [["같은 회사", "두 날짜"], ["오늘", "증권을 넘김"], ["만기", "증권을 돌려받음"]] as const;

export const REPO_DATES: ShortExplainerSpec = {
  id: "fn-repo-dates",
  tag: "날짜",
  question: "오늘과 내일 무엇을 줄까?",
  scenes: [
    {
      label: "같은 회사",
      title: "같은 회사의 입장에서 본다",
      subtitle: "2.4 · 레포 거래",
      diagram: reveal(datesRows, 0),
      takeaway: "같은 회사가 두 날짜에 주고받는 것을 비교한다.",
      narration: "오늘은 회사가 증권을 주고 현금을 받는다. 만기에는 약속한 돈을 내고 동등한 증권을 받는다.",
      mentions: ["같은 회사", "두 날짜"],
    },
    {
      label: "오늘",
      title: "먼저 증권을 건넨다",
      subtitle: "2.4 · 레포 거래",
      diagram: reveal(datesRows, 1),
      takeaway: "오늘 회사가 받는 것은 현금이다.",
      narration: "같은 회사가 두 날짜에 주고받는 것을 비교한다.",
      mentions: ["같은 회사", "두 날짜"],
    },
    {
      label: "만기",
      title: "약속한 가격을 낸다",
      subtitle: "2.4 · 레포 거래",
      diagram: reveal(datesRows, 2),
      takeaway: "만기에는 돈을 내고 동등한 증권을 돌려받는다.",
      narration: "오늘 받은 돈에 이자를 더해 만기에 돌려준다.",
      mentions: ["오늘", "만기"],
    },
  ],
};

const cashRows = [["시가 100억 원", "계약 금액"], ["오늘 조달", "95억 원"], ["내일 환매", "95억 95만 원"]] as const;

export const REPO_CASH: ShortExplainerSpec = {
  id: "fn-repo-cash",
  tag: "계약",
  question: "시장가치만큼 갚을까?",
  scenes: [
    {
      label: "시가 100억 원",
      title: "거래 첫날의 시가를 본다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(cashRows, 0),
      takeaway: "시가 100억 원은 처음 공제액을 구하는 기준이다.",
      narration: "내일 환매할 가격과 오늘 조달한 돈을 구분한다. 가격 변동에 따라 담보를 더 낼 조건도 계약에 적는다.",
      mentions: ["시가 100억 원", "오늘 조달"],
    },
    {
      label: "오늘 조달",
      title: "현금으로 들어온 돈을 적는다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(cashRows, 1),
      takeaway: "오늘 조달한 돈은 95억 원이다.",
      narration: "5%를 공제한 뒤의 금액에 이자가 붙는다.",
      mentions: ["오늘 조달", "95억 원"],
    },
    {
      label: "내일 환매",
      title: "이자를 더해 내일 갚는다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(cashRows, 2),
      takeaway: "내일 환매 금액은 95억 95만 원이다.",
      narration: "내일 낼 돈은 95억 원에 하루 이자 95만 원을 더한 금액이다.",
      mentions: ["95억 95만 원", "95억 원"],
    },
  ],
};

const gapRows = [["현금 제공자", "대금 회수"], ["처음 남긴 여유", "5억 원"], ["매각하는 동안", "가격 하락 가능"]] as const;

export const REPO_GAP: ShortExplainerSpec = {
  id: "fn-repo-gap",
  tag: "여유",
  question: "여유를 왜 남겨 둘까?",
  scenes: [
    {
      label: "현금 제공자",
      title: "빌린 돈을 갚지 못하면",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(gapRows, 0),
      takeaway: "현금 제공자는 증권을 팔아 대금을 회수해야 한다.",
      narration: "차입자가 갚지 못하면 현금 제공자는 증권을 팔아야 한다. 그사이 가격이 내리거나 매각 비용이 들 수 있다.",
      mentions: ["현금 제공자"],
    },
    {
      label: "처음 남긴 여유",
      title: "시가를 다 내주지 않는다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(gapRows, 1),
      takeaway: "처음 남긴 여유는 5억 원이다.",
      narration: "이 금액이 모든 손실을 막아 주지는 않는다.",
      mentions: ["처음 남긴 여유", "처음 남긴 여유"],
    },
    {
      label: "매각하는 동안",
      title: "팔기까지 값이 바뀔 수 있다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(gapRows, 2),
      takeaway: "매각하는 동안 가격이 더 내리면 부족한 돈이 생긴다.",
      narration: "5억 원은 증권을 팔기까지 생길 손실에 대비한 여유다.",
      mentions: ["매각하는 동안", "매각하는 동안"],
    },
  ],
};

const sideRows = [["환매조건부매매", "거래 방향"], ["팔고 되사는 쪽", "레포"], ["사고 되파는 쪽", "역레포"]] as const;

export const REPO_SIDE: ShortExplainerSpec = {
  id: "fn-repo-side",
  tag: "이름",
  question: "두 거래로 세면 될까?",
  scenes: [
    {
      label: "환매조건부매매",
      title: "같은 증권과 현금을 본다",
      subtitle: "2.4 · 레포 거래",
      diagram: reveal(sideRows, 0),
      takeaway: "환매조건부매매를 어느 쪽에서 보느냐에 따라 명칭이 다르다.",
      narration: "레포와 역레포는 보는 방향이 다르다. 처음 증권값에서 공제하는 비율을 헤어컷이라고 한다.",
      mentions: ["환매조건부매매"],
    },
    {
      label: "팔고 되사는 쪽",
      title: "오늘 증권을 판다",
      subtitle: "2.4 · 레포 거래",
      diagram: reveal(sideRows, 1),
      takeaway: "팔고 되사는 쪽에서는 레포라고 부른다.",
      narration: "환매조건부매매를 어느 쪽에서 보느냐에 따라 명칭이 다르다.",
      mentions: ["팔고 되사는 쪽", "팔고 되사는 쪽"],
    },
    {
      label: "사고 되파는 쪽",
      title: "오늘 증권을 산다",
      subtitle: "2.4 · 레포 거래",
      diagram: reveal(sideRows, 2),
      takeaway: "사고 되파는 쪽에서는 역레포다.",
      narration: "두 이름을 따로 세면 같은 거래가 두 번 잡힌다.",
      mentions: ["사고 되파는 쪽", "사고 되파는 쪽"],
    },
  ],
};

const ratioRows = [["시가 100억 원", "현금 95억 원"], ["5를 100으로", "헤어컷 5%"], ["100을 95로", "약 105.26%"]] as const;

export const REPO_RATIO: ShortExplainerSpec = {
  id: "fn-repo-ratio",
  tag: "분모",
  question: "100과 95 중 분모는?",
  scenes: [
    {
      label: "시가 100억 원",
      title: "시가와 현금을 놓는다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(ratioRows, 0),
      takeaway: "시가 100억 원에서 현금 95억 원을 빼면 5억 원이다.",
      narration: "현금 95억 원을 기준으로 증권값을 표시한 담보 비율은 약 105.26%다. 공제율은 시가를 기준으로 구한다.",
      mentions: ["시가 100억 원", "현금 95억 원"],
    },
    {
      label: "5를 100으로",
      title: "차액을 시가로 나눈다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(ratioRows, 1),
      takeaway: "5를 100으로 나누면 헤어컷은 5%다.",
      narration: "시가 100억 원에서 현금 95억 원을 빼면 5억 원이다.",
      mentions: ["시가 100억 원", "현금 95억 원"],
    },
    {
      label: "100을 95로",
      title: "담보 비율은 현금이 기준이다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: reveal(ratioRows, 2),
      takeaway: "100을 95로 나누고 백분율로 표시하면 약 105.26%다.",
      narration: "헤어컷 5%를 담보 비율 105%로 쓰면 분모가 달라진다.",
      mentions: ["약 105.26%", "100을 95로"],
    },
  ],
};
