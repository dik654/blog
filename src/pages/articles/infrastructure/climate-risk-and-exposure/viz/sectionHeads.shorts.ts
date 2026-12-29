import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "홍수 피해", role: rule, tone: "base" },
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

export const FLOOD: ShortExplainerSpec = {
  id: "ec-flood-why",
  tag: "비와 손실",
  question: "비가 같으면 피해도 같을까?",
  scenes: [
    {
      label: "날씨",
      title: "같은 홍수가 두 지역을 덮쳤다",
      subtitle: "홍수의 강도는 동일 (가정)",
      diagram: compare("물에 잠긴 곳", "두 지역 비교",
        ["A의 홍수", "물이 찬 곳"], ["B의 홍수", "물이 찬 곳"],
        ["집과 설비", "자산 확인"], ["집과 설비", "자산 확인"]),
      takeaway: "**A의 홍수**와 B의 홍수가 같아도 그곳에 놓인 자산은 다를 수 있다",
      narration: "A의 홍수와 B의 홍수는 같다고 가정했다. 이제 각 지역에서 어떤 집과 설비가 물에 잠겼는지 확인한다.",
      mentions: ["A의 홍수", "B의 홍수"],
    },
    {
      label: "자산",
      title: "물에 잠긴 자산을 금액으로 나타낸다",
      subtitle: "같은 단위 (가정)",
      diagram: compare("노출된 자산", "자산의 가치",
        ["A의 자산", "100"], ["B의 자산", "300"],
        ["비교 기준", "100을 한 몫으로"], ["기준의 3배", "같은 금액 단위"]),
      takeaway: "**A의 자산**이 100이면 B의 자산은 그 세 배인 300이다",
      narration: "A의 자산은 100이다. B의 자산은 300으로 그 세 배다. 얼마나 잃었는지 알려면 각 지역의 자산이 얼마나 손상됐는지도 살펴야 한다.",
      mentions: ["A의 자산", "B의 자산"],
    },
    {
      label: "손상",
      title: "두 곳의 집은 얼마나 손상됐을까?",
      subtitle: "이번 홍수의 손상 비율 (가정)",
      diagram: compare("피해의 차이", "손상 비율 적용",
        ["A에서 10%", "100 중 10"], ["B에서 20%", "300 중 60"],
        ["손실 10", "복구 필요"], ["손실 60", "비용 부담은 누가"]),
      takeaway: "**A에서 10%**가 손상되고 B에서 20%가 손상돼 손실 차이는 여섯 배다",
      narration: "A에서 10%를 잃으면 손실은 10이다. B에서 20%를 잃으면 손실은 60이다. 물이 빠진 뒤 수리에 쓸 돈은 누가 낼까?",
      mentions: ["A에서 10%", "B에서 20%"],
    },
  ],
};

export const DAMAGE: ShortExplainerSpec = {
  id: "ec-flood-repair",
  tag: "복구 비용",
  question: "집이 잠긴 뒤 누가 돈을 낼까?",
  scenes: [
    {
      label: "침수",
      title: "물이 들어와 집과 설비를 쓰기 어렵다",
      subtitle: "침수 뒤의 비용",
      diagram: compare("피해의 종류", "무엇을 잃었나",
        ["직접 손상", "집과 설비"], ["영업 중단", "일을 멈춘 기간"],
        ["복구비", "고칠 때 드는 돈"], ["중단 비용", "따로 셀 손실"]),
      takeaway: "**직접 손상**을 고칠 돈과 영업 중단으로 생긴 비용을 따로 센다",
      narration: "직접 손상 때문에 집과 설비를 고쳐야 한다. 영업 중단으로 생긴 비용도 있다. 어느 쪽까지 계산에 넣었는지 확인한다.",
      mentions: ["직접 손상", "영업 중단"],
    },
    {
      label: "지급",
      title: "복구 비용을 나눠 낼 계약이 있나?",
      subtitle: "보험에 든 경우",
      diagram: compare("돈의 흐름", "계약 확인",
        ["보장하는 몫", "지급 약속"], ["나머지 몫", "보험 밖의 금액"],
        ["보험금", "약정에 맞춰 지급"], ["소유자 부담", "직접 지급"]),
      takeaway: "보험에서 **보장하는 몫**과 소유자가 내는 나머지 몫을 합쳐 복구한다",
      narration: "보험이 보장하는 몫은 약속한 조건에 따라 지급된다. 나머지 몫은 소유자가 부담한다. 보험금을 받기 전에 이미 집은 손상된 상태다.",
      mentions: ["보장하는 몫", "나머지 몫"],
    },
    {
      label: "예방",
      title: "보험을 들면 집에 물이 덜 들어올까?",
      subtitle: "조치의 시점과 효과",
      diagram: compare("방재와 보장", "서로 다른 효과",
        ["배수 시설", "물이 차는 데 영향"], ["보장 약속", "사고 뒤 보험금"],
        ["물리적 효과", "손상 완화 가능"], ["재정적 효과", "부담을 나눔"]),
      takeaway: "**배수 시설**과 보장 약속은 서로 다른 방식으로 복구 부담에 영향을 미친다",
      narration: "배수 시설로 물이 덜 차게 할 수 있다. 보장 약속이 있어도 그 자체로 물이 차는 것을 막지는 못한다. 대신 사고 뒤 돈을 나눠 낸다.",
      mentions: ["배수 시설", "보장 약속"],
    },
  ],
};

export const CITIES: ShortExplainerSpec = {
  id: "ec-flood-cities",
  tag: "두 지역",
  question: "10과 60은 어떻게 나올까?",
  scenes: [
    {
      label: "조건",
      title: "이미 일어난 홍수 한 번을 살핀다",
      subtitle: "금액 단위는 동일 (가정)",
      diagram: compare("계산할 범위", "계산에 넣을까",
        ["직접 손실", "건물과 설비"], ["다른 피해", "인명과 영업 중단"],
        ["자산으로 계산", "금액으로 표시"], ["이번에는 제외", "별도 조사 필요"]),
      takeaway: "자산의 **직접 손실**을 구하는 계산에서 다른 피해는 뺐다",
      narration: "지난 홍수 한 번에 자산이 입은 직접 손실을 구한다. 인명과 영업 중단 등 다른 피해를 빼고 계산한다. 두 지역에서 금액 단위도 맞춘다.",
      mentions: ["직접 손실", "다른 피해"],
    },
    {
      label: "금액",
      title: "한 지역씩 자산의 손상 비율을 적용한다",
      subtitle: "직접 손실의 차이",
      diagram: compare("두 계산", "손상된 몫",
        ["100의 10%", "A의 자산"], ["300의 20%", "B의 자산"],
        ["10을 잃음", "100 × 0.10"], ["60을 잃음", "300 × 0.20"]),
      takeaway: "**100의 10%**는 10이고 300의 20%는 60이다",
      narration: "A의 손실은 100의 10%인 10이다. B의 손실은 300의 20%인 60이다. 두 값 모두 같은 홍수가 이미 났을 때 입은 손실이다.",
      mentions: ["100의 10%", "300의 20%"],
    },
    {
      label: "기간",
      title: "60을 한 해의 예상 손실로 쓸 수 있을까?",
      subtitle: "기간이 다른 값",
      diagram: compare("비교하는 기간", "필요한 정보",
        ["이번 홍수", "한 번의 사건"], ["한 해 동안", "여러 사건"],
        ["B의 손실 60", "계산을 마침"], ["예상 손실 미정", "확률도 알아야 함"]),
      takeaway: "**이번 홍수**의 손실만으로 한 해 동안의 예상 손실을 정할 수 없다",
      narration: "이번 홍수에서 B가 잃은 금액은 60이다. 한 해 동안 어떤 일이 얼마나 자주 일어날지 모르면 연간 예상 손실은 알 수 없다.",
      mentions: ["이번 홍수", "한 해 동안"],
    },
  ],
};

export const DANGER: ShortExplainerSpec = {
  id: "ec-flood-danger",
  tag: "위험의 요소",
  question: "같은 홍수에도 왜 다를까?",
  scenes: [
    {
      label: "위해",
      title: "손실을 일으킬 수 있는 일이 무엇일까?",
      subtitle: "IPCC 용어집의 위해",
      diagram: compare("피해의 원인", "발생 가능성",
        ["자연적 사건", "홍수 등"], ["인위적 사건", "사람이 일으킨 일"],
        ["인명과 재산", "생계에도 영향"], ["인명과 재산", "생계에도 영향"]),
      takeaway: "**자연적 사건**과 인위적 사건 모두 사람이나 재산에 피해를 줄 수 있다",
      narration: "자연적 사건이든 인위적 사건이든 피해를 줄 수 있는 물리적 사건이나 추세가 나타날 가능성을 위해라고 한다. 이번 사례에서는 홍수가 해당한다.",
      mentions: ["자연적 사건", "인위적 사건"],
    },
    {
      label: "노출",
      title: "홍수가 난 곳에는 무엇이 있을까?",
      subtitle: "노출의 범위",
      diagram: compare("물이 닿은 곳", "그곳에 있는 대상",
        ["사람", "지역 주민"], ["자산", "집과 설비"],
        ["인명 피해", "여기서는 생략"], ["금액으로 표시", "100과 300"]),
      takeaway: "**사람**과 자산이 있는 상태를 노출이라고 하며 사례에서는 금액만 적었다",
      narration: "홍수의 영향을 받는 곳에 사람과 자산이 있으면 노출이 생긴다. 사례에서는 각 지역의 자산만 100과 300으로 표시했다.",
      mentions: ["사람", "자산"],
    },
    {
      label: "취약",
      title: "손상 비율만으로 취약성을 알 수 있을까?",
      subtitle: "취약성의 범위",
      diagram: compare("피해의 차이", "예시에 넣은 범위",
        ["민감성", "손상되는 비율"], ["대응과 적응", "능력이 부족한가"],
        ["10%와 20%", "가정한 차이"], ["회복 능력", "계산에서 생략"]),
      takeaway: "손상 비율은 **민감성**만 단순화한 값이다. 대응과 적응에 필요한 능력은 따로 살핀다",
      narration: "이 사례에서는 민감성을 손상 비율로 간단히 나타냈다. 대응과 적응에 필요한 능력의 부족도 취약성에 들어간다. 세 숫자를 곱하는 것만으로 모든 위험을 설명할 수 없다.",
      mentions: ["민감성", "대응과 적응"],
    },
  ],
};
