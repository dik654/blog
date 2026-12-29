import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "광고 효과", role: rule, tone: "base" },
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

export const VIEW: ShortExplainerSpec = {
  id: "ec-ad-view",
  tag: "눈에 띈 글",
  question: "자주 보면 믿음이 바뀔까?",
  scenes: [
    {
      label: "노출",
      title: "같은 글을 여러 번 봤다",
      subtitle: "기억에 남은 이야기",
      diagram: compare("독자의 화면", "두 가지 질문",
        ["보인 자리", "화면 위아래"], ["나온 횟수", "반복해 본 정도"],
        ["눈에 띌 기회", "다른 글과 비교"], ["체감 차이", "익숙하게 느껴짐"]),
      takeaway: "글이 **보인 자리**와 화면에 나온 횟수에 따라 같은 글도 다르게 느껴진다",
      narration: "글이 보인 자리가 화면 위쪽이었는지 아래쪽이었는지 생각해 보자. 화면에 나온 횟수가 늘면 더 익숙하게 느낄 수 있다. 그렇다면 믿음도 바뀌었을까?",
      mentions: ["보인 자리", "나온 횟수"],
    },
    {
      label: "믿음",
      title: "자주 본 이야기를 독자가 믿었을까?",
      subtitle: "노출과 신뢰",
      diagram: compare("독자의 반응", "따로 확인할 기록",
        ["노출 횟수", "화면에 나온 기록"], ["믿음의 변화", "보기 전후 의견"],
        ["주목의 기회", "얼마나 자주 봤나"], ["생각의 차이", "무엇을 믿었나"]),
      takeaway: "**노출 횟수**만으로 믿음의 변화를 알 수 없다",
      narration: "노출 횟수가 늘어도 독자는 같은 생각을 유지할 수 있다. 믿음의 변화가 있었는지는 독자가 글을 보기 전과 본 뒤의 의견을 비교해야 알 수 있다.",
      mentions: ["노출 횟수", "믿음의 변화"],
    },
    {
      label: "행동",
      title: "독자가 글을 읽은 뒤 한 일은 무엇일까?",
      subtitle: "시장과 투표",
      diagram: compare("행동의 결과", "조회와 별개로 확인",
        ["상품 이야기", "주문했을까"], ["후보 이야기", "표를 줬을까"],
        ["주문 기록", "누가 무엇을 샀나"], ["투표 결과", "어떤 선택을 했나"]),
      takeaway: "**상품 이야기**와 후보 이야기를 본 사람이 무슨 행동을 했는지 살핀다",
      narration: "상품 이야기가 주목받은 뒤 주문까지 늘었는지 확인한다. 후보 이야기가 널리 읽혔어도 투표는 또 다른 선택이다. 글을 읽은 사람들이 어떤 행동을 했는지는 따로 살핀다.",
      mentions: ["상품 이야기", "후보 이야기"],
    },
  ],
};

export const ROLES: ShortExplainerSpec = {
  id: "ec-ad-roles",
  tag: "독자의 화면",
  question: "누가 글을 골라 보여 줄까?",
  scenes: [
    {
      label: "제작",
      title: "제작자가 취재를 시작한다",
      subtitle: "게시물을 만드는 일",
      diagram: compare("시간의 쓰임", "독자와 만나기 전",
        ["취재", "사실 확인"], ["편집", "내용과 순서 정리"],
        ["취재 자료", "확인할 내용"], ["게시물", "독자가 읽을 글"]),
      takeaway: "**취재**와 편집에 시간이 든다",
      narration: "제작자는 취재하며 자료를 모은다. 그 내용을 편집해 독자가 읽을 글을 만든다. 이 시간에 든 비용은 어디서 마련할까?",
      mentions: ["취재", "편집"],
    },
    {
      label: "운영",
      title: "운영자는 글 순서를 정하고 독자는 고른다",
      subtitle: "한정된 화면",
      diagram: compare("서로 다른 선택", "무엇이 자주 읽히나",
        ["운영자", "무엇부터 보여 줄까"], ["독자", "무엇을 읽을까"],
        ["배치", "눈에 띄는 자리"], ["판단", "일부만 골라 읽기"]),
      takeaway: "**운영자**가 배치한 글 가운데 독자가 읽을 것을 고른다",
      narration: "운영자는 어떤 순서로 글을 보여 줄지 정한다. 독자는 그중 일부만 골라 읽는다. 사람들이 많이 본 글과 오래 조사한 글이 같으리라는 보장은 없다.",
      mentions: ["운영자", "독자"],
    },
    {
      label: "재원",
      title: "같은 화면에 서로 다른 돈이 들어온다",
      subtitle: "운영비를 대는 사람",
      diagram: compare("돈을 낸 이유", "두 가지 거래",
        ["광고주", "광고를 내려 함"], ["구독자", "계속 읽으려 함"],
        ["광고비", "화면에 광고를 냄"], ["구독료", "읽을 권리를 얻음"]),
      takeaway: "**광고주**가 낸 돈과 구독자가 낸 돈을 운영비로 쓸 수 있다",
      narration: "광고주는 광고를 보여 주려고 돈을 낸다. 구독자는 계속 읽으려고 돈을 낸다. 같은 화면을 운영하더라도 돈을 내는 이유가 서로 다르다.",
      mentions: ["광고주", "구독자"],
    },
  ],
};

export const REVENUE: ShortExplainerSpec = {
  id: "ec-ad-money",
  tag: "비용과 대가",
  question: "비용은 어떻게 회수할까?",
  scenes: [
    {
      label: "광고",
      title: "오래 머물수록 광고를 더 보여 줄 수 있다",
      subtitle: "노출에 따라 돈을 받는 경우",
      diagram: compare("운영자의 수입", "눈길이 가는 글",
        ["머문 시간", "독자가 더 오래 봄"], ["노출 횟수", "광고가 더 나감"],
        ["추가 노출 기회", "화면을 더 봄"], ["광고 수입", "더 받을 수 있음"]),
      takeaway: "**머문 시간**이 길어지면 광고 노출 횟수가 늘어날 수 있다",
      narration: "독자가 화면에 머문 시간이 길어지면 광고를 더 내보낼 기회가 생긴다. 노출 횟수에 따라 돈을 받는 운영자는 독자를 오래 붙잡아 둘 글을 찾게 된다.",
      mentions: ["머문 시간", "노출 횟수"],
    },
    {
      label: "구독",
      title: "다음 달에도 이 글을 읽으려면 돈을 낼까?",
      subtitle: "구독료가 주된 수입인 경우",
      diagram: compare("다시 결제할 이유", "제작과 운영",
        ["독자", "계속 읽고 싶은가"], ["제작자", "시간을 얼마나 쓸까"],
        ["구독 결정", "읽을 가치 판단"], ["취재와 편집", "정확성·재미·비용"]),
      takeaway: "**독자**가 낸 구독료는 제작자가 글을 쓰는 비용에 보탬이 된다",
      narration: "독자는 다음에도 돈을 내고 읽을 이유를 찾는다. 제작자는 정확성과 재미를 살리면서 글을 쓰는 데 드는 비용도 따진다.",
      mentions: ["독자", "제작자"],
    },
    {
      label: "후기",
      title: "제작자가 받은 제품을 좋게 평가했다",
      subtitle: "평가의 배경",
      diagram: compare("제품을 준 곳", "서로 다른 가능성",
        ["사용 경험", "직접 써 보니 좋음"], ["지급 관계", "제품을 제공받음"],
        ["제품 평가", "좋다고 씀"], ["영향 확인", "독자에게 필요함"]),
      takeaway: "**사용 경험**과 지급 관계를 알아야 긍정적인 후기를 해석하기 쉽다",
      narration: "좋다는 말이 실제 사용 경험에서 나왔을 수 있다. 제품을 제공한 곳과의 지급 관계도 영향을 줬을 수 있다. 독자가 이를 판단하려면 관계에 관한 정보가 필요하다.",
      mentions: ["사용 경험", "지급 관계"],
    },
  ],
};

export const CONCEPTS: ShortExplainerSpec = {
  id: "ec-ad-terms",
  tag: "선택의 이유",
  question: "누른 까닭은 어떻게 알까?",
  scenes: [
    {
      label: "주목",
      title: "제한된 자리에 어떤 글을 놓을까?",
      subtitle: "주목의 배분",
      diagram: compare("추천 시스템", "고르기와 순서",
        ["후보 글", "화면에 넣을 글"], ["배치 순서", "앞에 보여 줄 글"],
        ["선택", "무엇이 보일까"], ["독자의 시간", "어느 글에 쓰일까"]),
      takeaway: "**후보 글**을 고르고 배치 순서를 정하면 눈에 띌 기회가 달라진다",
      narration: "추천 시스템은 후보 글을 고르고 배치 순서를 정한다. 한정된 화면과 시간을 어느 글에 줄지 정하는 이 과정을 주목의 배분이라고 한다.",
      mentions: ["후보 글", "배치 순서"],
    },
    {
      label: "유인",
      title: "돈을 벌 이유가 있으면 내용을 꾸몄을까?",
      subtitle: "매체의 수익 유인",
      diagram: compare("나눠서 확인", "동기와 실제 행동",
        ["운영 수입", "광고와 구독"], ["사실 검증", "내용과 근거 대조"],
        ["선택의 동기", "어떤 글을 고를까"], ["진위 판단", "자료로 확인"]),
      takeaway: "**운영 수입**에서 생기는 동기와 사실 검증을 구분한다",
      narration: "운영 수입을 얻는 방식은 매체가 어떤 글을 보여 줄지에 영향을 준다. 이런 수익 유인이 있다고 글을 거짓으로 썼다고 할 수는 없다. 사실 검증을 따로 해야 한다.",
      mentions: ["운영 수입", "사실 검증"],
    },
    {
      label: "원인",
      title: "광고를 누른 사람에게 관심이 생긴 때를 묻는다",
      subtitle: "인과 추론",
      diagram: compare("클릭의 이유", "노출 전후 비교",
        ["보기 전", "원래 관심이 큼"], ["본 뒤", "새로 관심이 생김"],
        ["찾다가 클릭", "사려던 상품"], ["눈에 띄어 클릭", "광고의 영향 가능"]),
      takeaway: "**보기 전**의 관심과 본 뒤에 생긴 관심을 가려낸다",
      narration: "광고를 보기 전부터 관심이 컸던 사람은 스스로 상품을 찾을 수 있다. 본 뒤에 관심이 생겼다면 광고가 영향을 줬을 가능성이 있다. 인과 추론은 이 둘을 구분하는 일이다.",
      mentions: ["보기 전", "본 뒤"],
    },
  ],
};
