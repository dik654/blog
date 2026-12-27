// 장면 1 overview, 장면 2 two-sides, 장면 3 velocity, 장면 4 four-knobs, 장면 5 not-a-cause, 장면 6 what-to-ask, 장면 7 handoff
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "경제 지표", "돈의 회전"], origin: { x: 66, y: 99 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "돈의 회전", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-prices",
  tag: "돈의 회전",
  question: "물가는 왜 두 배가 됐을까?",
  scenes: [
    {
      label: "한 해",
      title: "500만 달러로 1억 달러어치를 거래한다",
      subtitle: "피셔의 예 (가정)",
      diagram: compare("빵을 산다", "한 해의 거래",
        ["돈 500만", "달러 기준"], ["빵과 석탄", "옷감도 더함"],
        ["연 20회", "1억 달러"], ["물건값 합계", "1억 달러"]),
      takeaway: "돈이 **연 20회** 쓰이면 두 쪽 모두 1억 달러다",
      narration: "피셔의 예에서 돈 500만 달러가 연 20회 쓰인다. 빵과 석탄, 옷감의 거래액을 더한 물건값 합계와 같다.",
      mentions: ["돈 500만", "연 20회"],
    },
    {
      label: "한 건",
      title: "설탕 한 건도 양쪽이 맞는다",
      subtitle: "파운드당 7센트 (가정)",
      diagram: compare("설탕을 산다", "같은 거래",
        ["구매자", "설탕을 받음"], ["판매자", "돈을 받음"],
        ["10파운드", "10 × 7센트"], ["70센트", "받은 돈"]),
      takeaway: "설탕 **10파운드**의 거래액은 받은 돈 70센트와 같다",
      narration: "10파운드에 7센트씩 계산하면 70센트다. 거래마다 같으니 한 해를 전부 더해도 두 금액은 같다.",
      mentions: ["10파운드", "70센트"],
    },
    {
      label: "횟수",
      title: "같은 돈이 두 배 자주 쓰였다면",
      subtitle: "돈 500만 달러 고정 (가정)",
      diagram: compare("같은 돈을 씀", "두 해를 비교",
        ["연 20회", "한 해 평균"], ["연 40회", "두 배 자주 씀"],
        ["1억 달러", "500만 × 20"], ["2억 달러", "500만 × 40"]),
      takeaway: "**연 40회** 손을 바꾸면 한 해 오간 돈은 2억 달러다",
      narration: "같은 돈이라도 연 20회 쓰이면 거래액이 1억 달러다. 연 40회 쓰이면 두 배가 된다. 횟수에는 기간이 필요하다.",
      mentions: ["연 20회", "연 40회"],
    },
    {
      label: "세 수",
      title: "오간 물량이 같으면 가격도 두 배가 된다",
      subtitle: "품목별 가격이 같이 변함 (가정)",
      diagram: compare("거래액 변화", "물량은 고정",
        ["빵 한 개", "0.1달러"], ["석탄 한 톤", "5달러"],
        ["0.2달러", "두 배"], ["10달러", "두 배"]),
      takeaway: "횟수만 두 배가 되면 **빵 한 개**가 0.2달러다",
      narration: "처음과 같은 양을 사고팔면서 거래액이 두 배가 됐다. 피셔의 예에서는 빵 한 개는 0.2달러, 석탄 한 톤은 10달러다.",
      mentions: ["빵 한 개", "석탄 한 톤"],
    },
    {
      label: "다른 길",
      title: "물가만 봐서는 무엇이 바뀌었는지 모른다",
      subtitle: "나머지 두 조건은 고정 (가정)",
      diagram: compare("원인을 찾자", "두 가지 경우",
        ["돈 두 배", "횟수와 물량 고정"], ["물량 절반", "돈과 횟수 고정"],
        ["물가 두 배", "거래액이 두 배"], ["같은 물가", "처음의 두 배"]),
      takeaway: "**돈 두 배**와 물량 절반이 똑같은 가격 변화를 만든다",
      narration: "돈 두 배에 물량이 그대로여도 물가는 두 배다. 돈과 횟수는 같은데 물량 절반이어도 결과가 같다. 세 가지가 섞일 수도 있다.",
      mentions: ["돈 두 배", "물량 절반"],
    },
    {
      label: "관측",
      title: "계산해 낸 횟수가 증거가 될까?",
      subtitle: "물가 두 배와 같은 물량 (가정)",
      diagram: compare("횟수를 역산", "관측과 계산",
        ["돈은 그대로", "2 × 1 ÷ 1"], ["돈 네 배", "2 × 1 ÷ 4"],
        ["횟수 두 배", "식이 맞는다"], ["횟수 절반", "역시 맞는다"]),
      takeaway: "**횟수 두 배**든 횟수 절반이든 역산했다면 등식은 맞는다",
      narration: "물가와 물량을 곱해 돈의 양으로 나눈다. 그 결과가 횟수 두 배든 횟수 절반이든 식에 다시 넣어 맞았다는 사실로는 원인을 증명할 수 없다.",
      mentions: ["횟수 두 배", "횟수 절반"],
    },
    {
      label: "나누기",
      title: "두 해의 한 사람 몫을 비교하려면",
      subtitle: "같은 기준을 고른다",
      diagram: compare("합계 비교", "먼저 확인할 것",
        ["물가 기준", "품목별 비중"], ["인구 기준", "나눠 가질 인원"],
        ["물가로 나눔", "물량을 구함"], ["인구로 나눔", "평균 몫을 구함"]),
      takeaway: "**물가 기준**과 인구 기준을 차례로 정한다",
      narration: "물가 기준을 맞춰 가격이 변한 몫부터 걷어 낸다. 다음은 인구 기준에 맞춰 나눈다. 사람을 셀 때도 기준이 필요하다. 다음 글에서는 실업률을 살핀다.",
      mentions: ["물가 기준", "인구 기준"],
    },
  ],
};
