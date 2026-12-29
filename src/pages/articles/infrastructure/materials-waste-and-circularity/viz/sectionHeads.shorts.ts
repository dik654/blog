import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "재료 회수", role: rule, tone: "base" },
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

export const AFTER: ShortExplainerSpec = {
  id: "ec-material-next",
  tag: "분리 배출",
  question: "수거 뒤 무슨 일이 생길까?",
  scenes: [
    {
      label: "선별",
      title: "한 수거함에 다른 재료가 섞였다",
      subtitle: "수거한 물건의 상태",
      diagram: compare("먼저 할 일", "다시 쓰기 전",
        ["붙어 있는 재료", "재질별로 가름"], ["오염된 표면", "오염을 없앰"],
        ["분리 작업", "사람과 설비 필요"], ["세척 작업", "에너지 필요"]),
      takeaway: "**붙어 있는 재료**와 오염된 표면은 각각 손볼 일이 있다",
      narration: "붙어 있는 재료는 재질별로 가르고 오염된 표면은 깨끗하게 처리한다. 이 과정에 사람과 설비, 에너지가 필요하다.",
      mentions: ["붙어 있는 재료", "오염된 표면"],
    },
    {
      label: "처리",
      title: "같은 수거함에서 갈린 두 몫",
      subtitle: "선별한 뒤",
      diagram: compare("제대로 쓸 수 있나", "처리 결과",
        ["회수한 재료", "다시 쓸 수 있음"], ["잔여물", "다시 쓰기 어려움"],
        ["용도 확인", "품질에 맞춰 투입"], ["별도 처리", "비용과 행선지 확인"]),
      takeaway: "**회수한 재료**와 잔여물은 쓰임이 다르다",
      narration: "회수한 재료는 다시 쓸 곳을 찾는다. 잔여물은 따로 처리해야 한다. 수거함에 넣은 양이 그대로 제품이 되지는 않는다.",
      mentions: ["회수한 재료", "잔여물"],
    },
    {
      label: "판단",
      title: "얼마나 되찾고 누가 돈을 냈을까?",
      subtitle: "환경 영향을 따지기 전",
      diagram: compare("따로 적는 이유", "확인할 단위",
        ["무게", "재료로 돌아온 양"], ["금액", "처리에 쓴 돈"],
        ["회수량", "kg으로 확인"], ["부담자", "누가 냈는지 대조"]),
      takeaway: "**무게**와 금액을 함께 살펴야 회수한 양과 비용을 알 수 있다",
      narration: "무게를 재면 재료를 얼마나 되찾았는지 알 수 있다. 금액을 적으면 처리에 얼마가 들었는지 알 수 있다. 누가 그 돈을 냈는지도 확인한다.",
      mentions: ["무게", "금액"],
    },
  ],
};

export const USE: ShortExplainerSpec = {
  id: "ec-material-use",
  tag: "제품의 수명",
  question: "고쳐 쓸까, 재료로 돌릴까?",
  scenes: [
    {
      label: "제품",
      title: "원료를 가공해 물건을 만든다",
      subtitle: "제품을 쓰기까지",
      diagram: compare("원료의 시작", "재료와 기능",
        ["자원", "땅과 생물에서 얻음"], ["제품", "가공한 물건"],
        ["원료 확보", "만드는 데 투입"], ["사용 시작", "필요한 기능을 얻음"]),
      takeaway: "**자원**을 가공하면 사람이 쓰는 제품이 된다",
      narration: "땅과 생물에서 얻은 자원을 원료로 쓴다. 원료를 가공한 제품은 필요한 기능을 제공한다. 그 기능을 얼마나 오래 쓸 수 있을까?",
      mentions: ["자원", "제품"],
    },
    {
      label: "수명",
      title: "물건을 다 쓴 뒤 남은 두 갈래",
      subtitle: "사용 기간의 차이",
      diagram: compare("지금 할 선택", "다시 쓰는 방법",
        ["수리", "제품을 고쳐 씀"], ["수거", "재료를 나눠 처리"],
        ["기간 연장", "덜 버릴 수 있음"], ["재료 회수", "일부는 따로 처리"]),
      takeaway: "**수리**는 사용 기간을 늘리고 수거는 재료를 회수할 기회를 준다",
      narration: "수리를 하면 제품으로 더 오래 쓸 수 있다. 사용을 마쳤다면 수거한 뒤에 재료를 다시 얻을 수 있다. 두 과정의 성과는 따로 본다.",
      mentions: ["수리", "수거"],
    },
    {
      label: "지급",
      title: "처리하는 비용은 어디서 마련할까?",
      subtitle: "재료와 대금의 방향",
      diagram: compare("처리 업체", "돈이 오는 경로",
        ["분담한 돈", "소비자·생산자 등"], ["판매대금", "구매 업체가 냄"],
        ["처리 재원", "지자체도 부담 가능"], ["대금 수령", "재료의 반대 방향"]),
      takeaway: "**분담한 돈**과 판매대금의 출처를 나눠 적는다",
      narration: "처리에 쓸 돈 중에는 소비자나 생산자, 지자체가 분담한 돈이 있을 수 있다. 재료를 사는 업체가 치르는 판매대금은 그 업체가 받은 재료와 반대 방향으로 흐른다.",
      mentions: ["분담한 돈", "판매대금"],
    },
  ],
};

export const PACK: ShortExplainerSpec = {
  id: "ec-material-pack",
  tag: "포장재 100kg",
  question: "처음에 얼마나 모았을까?",
  scenes: [
    {
      label: "시작",
      title: "같은 재료로 만든 포장재를 다 썼다",
      subtitle: "사용을 마친 100kg (가정)",
      diagram: compare("질량을 맞추기", "계산에서 생략할 것",
        ["물기와 추가분", "새로 보탠 양 생략"], ["재고 증감", "늘고 준 양 생략"],
        ["같은 재료", "무게를 나란히 비교"], ["같은 기간", "처음 100kg 추적"]),
      takeaway: "**물기와 추가분**, 재고 증감을 생략하고 같은 포장재의 무게를 비교한다",
      narration: "물기와 추가분 때문에 무게가 달라지는 일은 없다고 가정한다. 재고 증감도 생략한다. 처음 포장재 100kg이 어디로 가는지 따라가 보자.",
      mentions: ["물기와 추가분", "재고 증감"],
    },
    {
      label: "분류",
      title: "버린 포장재 중 80kg이 수거됐다",
      subtitle: "사용을 마친 100kg (가정)",
      diagram: compare("수거 단계", "처리할 수 있는 양",
        ["수거한 양", "80kg"], ["놓친 양", "20kg"],
        ["수율 적용", "모은 양의 75%"], ["행선지 미상", "따로 확인할 양"]),
      takeaway: "처리 수율 75%를 **수거한 양**에 곱하고 놓친 양은 따로 적는다",
      narration: "수거한 양 80kg만 재처리로 넘어간다. 놓친 양 20kg은 어디로 갔는지 아직 알 수 없다. 75%를 곱할 때는 모은 80kg을 기준으로 한다.",
      mentions: ["수거한 양", "놓친 양"],
    },
    {
      label: "비용",
      title: "수거 뒤에도 비용이 든다",
      subtitle: "처리 작업별 지출 (가정)",
      diagram: compare("세 단계의 돈", "합쳐서 얼마일까",
        ["수거와 선별", "수거에 4만 원"], ["잔여물 처리", "남은 양에 2만 원"],
        ["재처리 포함", "6만 원을 더함"], ["합계 12만 원", "4 + 6 + 2"]),
      takeaway: "**수거와 선별**부터 잔여물 처리까지 모두 12만 원이 든다",
      narration: "수거와 선별, 재처리까지 수거비 4만 원에 선별·재처리비 6만 원이 든다. 잔여물 처리에 2만 원이 더 든다. 회수한 재료는 kg당 1,000원에 판다고 하자.",
      mentions: ["수거와 선별", "잔여물 처리"],
    },
  ],
};

export const MASS: ShortExplainerSpec = {
  id: "ec-material-mass",
  tag: "무게 확인",
  question: "남은 40kg은 어디 갔을까?",
  scenes: [
    {
      label: "수거",
      title: "수거한 80kg에서 두 무게가 나온다",
      subtitle: "처리 수율 75% (가정)",
      diagram: compare("선별과 재처리", "처리 결과",
        ["재생재료", "80 × 0.75"], ["처리 잔여물", "80 − 60"],
        ["60kg 회수", "구매자에게 보낼 양"], ["20kg 남음", "처리할 몫"]),
      takeaway: "**재생재료**와 처리 잔여물을 더하면 처음 모은 80kg이 된다",
      narration: "재생재료로 돌아온 양은 60kg이다. 처리 잔여물은 20kg이다. 두 무게를 더하면 수거한 80kg과 같다.",
      mentions: ["재생재료", "처리 잔여물"],
    },
    {
      label: "합계",
      title: "모으지 못한 20kg까지 더한다",
      subtitle: "처음 버린 100kg (가정)",
      diagram: compare("처리한 양과 비교", "빠진 무게 확인",
        ["미수거", "처음 놓친 20kg"], ["처리 뒤 잔량", "남은 20kg"],
        ["합계 40kg", "재료가 안 된 몫"], ["처음 양 확인", "40 + 60 = 100"]),
      takeaway: "**미수거**와 처리 뒤 잔량은 각각 20kg이다",
      narration: "미수거 20kg과 처리 뒤 잔량 20kg은 다른 단계에 남았다. 두 양을 합한 40kg에 회수한 60kg을 더하면 처음 버린 100kg이 된다.",
      mentions: ["미수거", "처리 뒤 잔량"],
    },
    {
      label: "추적",
      title: "재료로 돌아오지 않은 두 몫을 추적한다",
      subtitle: "행선지를 모를 때",
      diagram: compare("수거 여부", "나눠서 확인",
        ["미수거분", "유출됐을까"], ["처리한 뒤", "남은 잔여물"],
        ["처리 기록 확인", "최종 행선지"], ["소각과 매립", "다른 처리도 가능"]),
      takeaway: "**미수거분**과 처리한 뒤 남은 물질의 행선지를 따로 확인한다",
      narration: "미수거분은 그 이후 처리 결과를 아직 모른다. 수거한 물건도 처리한 뒤 남은 물질이 있다. 소각했는지 매립했는지 다른 방법을 썼는지 살핀다.",
      mentions: ["미수거분", "처리한 뒤"],
    },
  ],
};

export const QUALITY: ShortExplainerSpec = {
  id: "ec-material-check",
  tag: "재료 품질",
  question: "다시 쓸 조건을 갖췄을까?",
  scenes: [
    {
      label: "분리",
      title: "같은 무게라도 분리 비용이 달라진다",
      subtitle: "회수 전의 상태",
      diagram: compare("처리할 물건", "비용이 드는 원인",
        ["혼합 재질", "서로 붙어 있음"], ["심한 오염", "씻어 내야 함"],
        ["분리 부담", "가려내기 어려움"], ["세척 부담", "작업이 늘어남"]),
      takeaway: "**혼합 재질**과 심한 오염은 분리 비용을 키우는 조건이다",
      narration: "혼합 재질은 서로 다른 재료를 떼어 내야 한다. 심한 오염을 없애려면 세척도 더 필요하다. 처음부터 분리하기 쉽게 만들면 뒤의 작업이 달라진다.",
      mentions: ["혼합 재질", "심한 오염"],
    },
    {
      label: "용도",
      title: "회수한 재료로 같은 제품을 만들 수 있을까?",
      subtitle: "사용처의 요구 조건",
      diagram: compare("재료를 고를 때", "무게 외의 기준",
        ["강도", "힘을 견딜까"], ["안전과 위생", "기준에 맞을까"],
        ["용도 확인", "같은 기능이 되나"], ["품질 확인", "제품에 쓸 수 있나"]),
      takeaway: "무게가 같아도 **강도**, 안전과 위생 기준을 맞춰야 한다",
      narration: "원래 제품이 요구하는 강도를 견디는지 확인한다. 안전과 위생 조건도 살핀다. 같은 무게를 회수했어도 필요한 품질을 갖추지 못하면 같은 용도에 바로 쓸 수 없다.",
      mentions: ["강도", "안전과 위생"],
    },
    {
      label: "수요",
      title: "팔 곳이 줄어들면 어디에 남을까?",
      subtitle: "재료를 사는 업체",
      diagram: compare("판매 여건", "회수한 뒤의 사용",
        ["새 원료 가격", "더 싸졌을 때"], ["주문량", "구매가 줄었을 때"],
        ["선택의 변화", "새 원료로 바꿀까"], ["재고 증가", "회수품이 쌓임"]),
      takeaway: "**새 원료 가격**과 주문량이 바뀌면 회수해도 그대로 쌓일 수 있다",
      narration: "새 원료 가격이 낮아지거나 주문량이 줄어들면 회수한 재료가 쌓일 수 있다. 모은 양에 더해 실제로 누가 어디에 썼는지도 확인한다.",
      mentions: ["새 원료 가격", "주문량"],
    },
  ],
};
