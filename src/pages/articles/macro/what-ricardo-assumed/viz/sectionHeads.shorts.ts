import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "자본 이동", role: rule, tone: "base" },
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

export const ONE_TRADE: ShortExplainerSpec = {
  id: "ec-cloth",
  tag: "교역의 이득",
  question: "무엇과 견줘야 할까?",
  scenes: [
    {
      label: "교환",
      title: "한 몫씩 주고받는다",
      subtitle: "한 해 일하는 사람 수 (가정)",
      diagram: compare("한 몫을 보냄", "두 나라",
        ["영국 옷감", "100명분"], ["포르투갈 술", "80명분"],
        ["포도주를 받음", "영국으로"], ["옷감을 받음", "포르투갈로"]),
      takeaway: "**영국 옷감** 100명분과 포르투갈 술 80명분을 바꾼다",
      narration: "영국 옷감과 포르투갈 술을 한 몫씩 바꾼다. 필요한 노동량 두 수만 나란히 놓으면 누가 이득인지 가리기 어렵다.",
      mentions: ["영국 옷감", "포르투갈 술"],
    },
    {
      label: "대안",
      title: "직접 만들 때와 견준다",
      subtitle: "같은 품질과 수량 (가정)",
      diagram: compare("한 나라씩 봄", "같은 나라의 대안",
        ["영국", "포도주를 원함"], ["포르투갈", "옷감을 원함"],
        ["120 대신 100", "옷감으로 교환"], ["90 대신 80", "술로 교환"]),
      takeaway: "영국은 **120 대신 100**, 포르투갈은 90 대신 80명분을 쓴다",
      narration: "영국은 포도주를 직접 만들 때보다 옷감을 줄 때 노동을 아낀다. 포르투갈은 옷감을 직접 만들 때보다 포도주를 줄 때 노동을 아낀다.",
      mentions: ["영국", "포르투갈"],
    },
    {
      label: "국내",
      title: "한 나라의 두 지방이라면",
      subtitle: "국내 자본 이동 (가정)",
      diagram: compare("같은 비율로 교환", "수익을 비교",
        ["요크셔", "100명분"], ["런던", "80명분"],
        ["자본 이동", "더 남는 곳으로"], ["차이 해소", "비율이 바뀜"]),
      takeaway: "국내에서는 **자본 이동**이 수익 차이를 없앤다고 봤다",
      narration: "런던에서 더 남으면 요크셔의 자본이 그쪽으로 간다. 자본 이동으로 차이가 사라지므로 같은 비율의 교환이 이어지기 어렵다.",
      mentions: ["요크셔", "자본 이동"],
    },
  ],
};

export const BORDER: ShortExplainerSpec = {
  id: "ec-crossing",
  tag: "이동의 제약",
  question: "국경이 왜 중요할까?",
  scenes: [
    {
      label: "두 비율",
      title: "자국 안에서 옷감 한 몫의 비용을 구한다",
      subtitle: "포도주로 환산 (가정)",
      diagram: compare("옷감을 만들까", "포기할 포도주",
        ["영국", "100 ÷ 120"], ["포르투갈", "90 ÷ 80"],
        ["약 0.83몫", "포기할 포도주"], ["약 1.13몫", "포기할 포도주"]),
      takeaway: "같은 옷감 한 몫에 **영국**이 포기하는 포도주가 더 적다",
      narration: "영국이 옷감을 한 몫 만들 때 포기하는 포도주는 약 0.83몫이다. 포르투갈에서는 약 1.13몫이다. 한 몫씩 바꾸는 비율은 그 사이다.",
      mentions: ["영국", "포르투갈"],
    },
    {
      label: "비용",
      title: "거래를 성사시키는 일에도 비용이 든다",
      subtitle: "오늘의 말로 바꾼 설명",
      diagram: compare("옮겨 갈까", "거래 비용",
        ["상대 찾기", "누구와 거래할까"], ["약속 지키기", "계약 조건"],
        ["탐색 비용", "조건 비교"], ["이행 비용", "약속을 지키게 함"]),
      takeaway: "**상대 찾기**와 약속 지키기에 드는 비용도 비교한다",
      narration: "국경 밖에서 상대 찾기와 약속 지키기에 더 많은 돈이 들면 수익이 높아도 자본을 옮길 이유가 줄어든다.",
      mentions: ["상대 찾기", "약속 지키기"],
    },
    {
      label: "전제",
      title: "수익 차이가 남을 수 있을까?",
      subtitle: "리카도의 가정",
      diagram: compare("두 경로를 비교", "비율이 다른 이유",
        ["국내", "활발한 이동"], ["국경 너머", "이동이 어려움"],
        ["차이 사라짐", "자본이 옮겨감"], ["차이가 남음", "자본이 머무름"]),
      takeaway: "**국경 너머**로 자본이 가기 어렵다면 수익 차이가 남는다",
      narration: "국내에서는 쉽게 옮겨 가던 자본이 국경 너머로 가기 어렵다는 조건이다. 리카도는 이 조건을 직접 적었다.",
      mentions: ["국내", "국경 너머"],
    },
  ],
};

export const READ_CLAIM: ShortExplainerSpec = {
  id: "ec-conditions",
  tag: "전제 확인",
  question: "어떤 조건이 붙었을까?",
  scenes: [
    {
      label: "찾기",
      title: "저자가 반대 경우도 적었는지 찾는다",
      subtitle: "같은 장의 두 경우",
      diagram: compare("결론을 읽음", "이동 조건",
        ["옮기기 어려움", "국내에서 선택"], ["이동이 자유로움", "나라를 비교함"],
        ["두 생산지", "한 가지씩 담당"], ["한 생산지", "둘 다 더 싼 곳"]),
      takeaway: "**두 생산지**가 한 생산지로 바뀔 수 있었다",
      narration: "자본을 옮기기 쉬운지에 따라 결과가 달라진다. 한 생산지에서 둘 다 더 싸다는 예다.",
      mentions: ["두 생산지", "한 생산지"],
    },
    {
      label: "근거",
      title: "이동을 꺼리는 두 이유를 확인한다",
      subtitle: "원문에 적힌 근거",
      diagram: compare("이동을 망설임", "이유를 찾음",
        ["재산", "멀리 둔다면"], ["고향", "떠난다면"],
        ["소유자의 불안", "관리의 어려움"], ["낯선 제도", "새 법을 따라야 함"]),
      takeaway: "**소유자의 불안**과 낯선 제도가 선택에 영향을 준다고 봤다",
      narration: "재산을 멀리 두는 소유자의 불안과 고향을 떠나 낯선 제도에 자신을 맡기는 부담이 근거다.",
      mentions: ["소유자의 불안", "낯선 제도"],
    },
    {
      label: "범위",
      title: "책에서 확인할 수 있는 선을 긋는다",
      subtitle: "현재 상황은 별도로 검증",
      diagram: compare("전제를 덧붙임", "주장의 범위",
        ["원문", "전제와 결론"], ["오늘날", "이동을 관측해야"],
        ["확인 가능", "저자가 둔 조건"], ["판단 보류", "자료가 더 필요"]),
      takeaway: "**원문**에서 조건은 확인할 수 있지만 오늘날의 이동은 별도 문제다",
      narration: "원문에서는 리카도가 어떤 전제를 뒀는지 알 수 있다. 오늘날 자본이 얼마나 잘 이동하는지는 새 자료가 필요하다.",
      mentions: ["원문", "오늘날"],
    },
  ],
};

export const TRADE_OUT: ShortExplainerSpec = {
  id: "ec-foreign-out",
  tag: "조건 읽기",
  question: "국경을 넘는 것은 뭘까?",
  scenes: [
    {
      label: "상품",
      title: "두 나라가 상품만 주고받을 때",
      subtitle: "리카도의 예 (가정)",
      diagram: compare("옷감과 포도주", "자본은 머무름",
        ["영국", "옷감 수출"], ["포르투갈", "포도주 수출"],
        ["옷감 100명분", "포도주를 받음"], ["포도주 80명분", "옷감을 받음"]),
      takeaway: "**옷감 100명분**과 포도주 80명분이 두 나라 사이에서 오간다",
      narration: "영국과 포르투갈의 교역이다. 자본이 국내에 머물면 각자 국내에서 무엇을 포기하는지를 계산했다.",
      mentions: ["영국", "포르투갈"],
    },
    {
      label: "자본",
      title: "옷감을 만들 자본이 국경을 넘을 때",
      subtitle: "이동이 자유로운 경우 (가정)",
      diagram: compare("생산지 변경", "옷감의 노동량",
        ["기존 생산지", "영국에서 100명"], ["새 생산지", "포르투갈 90명"],
        ["옷감 이동", "노동이 덜 드는 곳"], ["포도주 유지", "80명으로 생산"]),
      takeaway: "**새 생산지**에서는 옷감과 포도주를 모두 만든다",
      narration: "기존 생산지보다 새 생산지에서 옷감에 드는 노동이 적다. 이 조건에서는 포도주도 같은 나라에서 만든다.",
      mentions: ["기존 생산지", "새 생산지"],
    },
    {
      label: "차입",
      title: "회사에 들어온 돈과 나갈 돈을 구분한다",
      subtitle: "다음 글의 가정",
      diagram: compare("외화로 차입", "한 회사의 장부",
        ["국내 판매", "원화가 들어옴"], ["해외 차입", "달러를 빌림"],
        ["벌어들인 돈", "원화"], ["갚아야 할 돈", "달러"]),
      takeaway: "**국내 판매**로 번 원화를 달러로 바꿔 갚는 경우를 보자",
      narration: "국내 판매와 해외 차입으로 받은 돈은 통화가 다르다. 다음 글은 같은 달러 빚의 원화 환산액이 달라지는 예다.",
      mentions: ["국내 판매", "해외 차입"],
    },
  ],
};
