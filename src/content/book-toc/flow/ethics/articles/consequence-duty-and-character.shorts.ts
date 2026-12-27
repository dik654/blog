// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ethics/consequence-duty-and-character (철학 1권 2장 2.1 ‘행동의 이유’).
 * 주인공 ‘주장 한 줄’은 첫 칸(C0·R0)에 두고, 둘째 줄에 그 절에서 따지는 주장을 쓴다. 분홍 원은 따지는 요청이다.
 * 같은 상자 셋이 영향·약속·습관 → 빠지는 것 → 세 이름 → 세 계산 → 세 원문으로 바뀌며 이어진다.
 */
const ZOOM = { path: ["1권 기초", "선택과 권력", "행동의 이유"], origin: { x: 222, y: 25 } } as const;

const AT = {
  obj: [C[1], R[0]],
  one: [C[0], R[1]],
  two: [C[1], R[1]],
  three: [C[0], R[2]],
  act: [C[1], R[2]],
  extra: [C[0], R[3]],
} as const;
type Box = readonly [slot: keyof typeof AT, label: string, role: string, tone?: ShortNode["tone"]];

function draw(claim: string, boxes: readonly Box[], from: "claim" | keyof typeof AT, to: keyof typeof AT): ShortScene["diagram"] {
  const nodes: ShortNode[] = [{ id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" }];
  for (const [slot, label, role, tone] of boxes) {
    nodes.push({ id: slot, x: AT[slot][0], y: AT[slot][1], label, role, tone: tone ?? (slot === to ? "accent" : "base") });
  }
  return {
    nodes,
    edges: [{ from, to }],
    pulses: [{ from, to, kind: "request" }],
    highlight: [to],
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-duty",
  tag: "행동의 이유",
  question: "이 도시락을 회수해야 할까?",
  scenes: [
    {
      label: "한 문장",
      title: "“손해가 작다” 한 줄로는 모자란다",
      subtitle: "1절 · (가정) 표시 빠진 100개",
      diagram: draw("손해가 작다", [["obj", "도시락 100개", "표시 빠짐"], ["one", "한 문장 답", "과정이 없음", "warn"]], "claim", "one"),
      takeaway: "**도시락 100개**의 결정은 한 문장으로 안 보인다",
      narration: "배달을 시작한 도시락 100개에서 알레르기 표시가 빠졌다. 손해가 작다는 한 문장 답만으로는 어떻게 판단했는지 알 수 없다.",
      mentions: ["도시락 100개", "손해가 작다", "한 문장 답"],
    },
    {
      label: "세 장부",
      title: "같은 결정에 검사 셋을 겹친다",
      subtitle: "2절 · 영향·원칙·행위자",
      diagram: draw("회수해야 한다?", [["obj", "도시락 100개", "표시 빠짐"], ["one", "세 장부", "영향·약속·습관"]], "claim", "one"),
      takeaway: "**세 장부**는 서로를 대신하지 못한다",
      narration: "세 장부는 누가 어떤 영향을 받는지, 어떤 약속이 걸렸는지, 거듭하면 어떤 습관이 생기는지를 따로 묻는다.",
      mentions: ["세 장부"],
    },
    {
      label: "숫자",
      title: "회수도 방치도 평균 100만 원이다",
      subtitle: "3절 · (가정) 2% × 5000만 원",
      diagram: draw("액수가 같다", [["obj", "도시락 100개", "표시 빠짐"], ["one", "세 장부", "영향·약속·습관"], ["three", "회수 비용", "100만 원"], ["act", "기대 손실", "100만 원"]], "one", "three"),
      takeaway: "**회수 비용**과 **기대 손실**이 같아도 남는 게 있다",
      narration: "회수 비용은 100만 원이고, 2% 확률의 5000만 원 피해도 기대 손실로는 100만 원이다.",
      mentions: ["회수 비용", "기대 손실", "100만 원"],
    },
    {
      label: "분배",
      title: "누가 떠안고 누가 알고 있나",
      subtitle: "4절 · 분배와 정보 차이",
      diagram: draw("부담은 다르다", [["obj", "도시락 100개", "표시 빠짐"], ["two", "회사만 앎", "고를 기회 ✗", "warn"], ["three", "회수할 때", "여럿이 나눔"], ["act", "안 할 때", "한 명에게"]], "claim", "two"),
      takeaway: "**회사만 앎** 상태의 침묵은 선택을 빼앗는다",
      narration: "비용은 여럿이 나눔으로 흩어지지만 피해는 한 명에게 몰릴 수 있다. 게다가 누락은 회사만 앎 상태다.",
      mentions: ["회사만 앎", "여럿이 나눔", "한 명에게"],
    },
    {
      label: "빠지는 것",
      title: "하나만 보면 각각 무언가를 놓친다",
      subtitle: "5절 · 세 가지 실패",
      diagram: draw("하나면 충분?", [["one", "결과만", "선택권이 묻힘"], ["two", "의무만", "속도 비교 못 함"], ["three", "성품만", "마감이 비었음"]], "claim", "one"),
      takeaway: "**결과만**·**의무만**·**성품만**으로는 구멍이 남는다",
      narration: "결과만 보면 몰린 피해가 묻히고, 의무만 말하면 방법을 못 견줄 수 있으며, 성품만 말하면 책임자와 마감이 빌 수 있다.",
      mentions: ["결과만", "의무만", "성품만"],
    },
    {
      label: "세 이름",
      title: "세 질문에 표준 이름을 붙인다",
      subtitle: "6절 · 보는 대상이 다르다",
      diagram: draw("무엇을 보나?", [["one", "결과주의", "삶에 낳는 결과"], ["two", "의무론", "원칙·권리·약속"], ["three", "덕 윤리", "성품과 습관"]], "claim", "one"),
      takeaway: "**결과주의**·**의무론**·**덕 윤리**가 따로 묻는다",
      narration: "결과주의는 결과를, 의무론은 지켜야 할 약속을, 덕 윤리는 좋은 판단을 거듭하게 하는 성품을 본다.",
      mentions: ["결과주의", "의무론", "덕 윤리"],
    },
    {
      label: "세 계산",
      title: "세 번 따져 보면 회수로 모인다",
      subtitle: "7절 · 이유는 서로 다르다",
      diagram: draw("숨겨도 된다?", [["one", "결과주의", "5000만 원 집중"], ["two", "의무론", "표시 불신"], ["three", "덕 윤리", "검사를 고침"], ["act", "즉시 회수", "세 이유가 모임"]], "two", "act"),
      takeaway: "이 사례에서는 셋 다 **즉시 회수**를 가리킨다",
      narration: "몰리는 피해, 모두가 숨길 때의 표시 불신, 다음 검사까지 고치는 습관이 모두 즉시 회수 쪽이다.",
      mentions: ["즉시 회수", "표시 불신"],
    },
    {
      label: "원문",
      title: "밀·칸트·아리스토텔레스는 무엇을 묻나",
      subtitle: "8절 · 행동·원칙·성품",
      diagram: draw("원문의 질문은?", [["one", "밀", "행복 늘리는 경향"], ["two", "칸트", "보편 법칙"], ["three", "아리스토텔레스", "선택하는 상태"]], "claim", "two"),
      takeaway: "원문마다 **눈을 두는 곳**이 다르다",
      narration: "밀은 행복 늘리는 경향을 묻고 칸트는 준칙이 보편 법칙이 될 수 있는지를 묻는다. 아리스토텔레스는 덕을 선택하는 상태로 설명한다.",
      mentions: ["밀", "칸트", "아리스토텔레스"],
      textOnly: ["눈을 두는 곳"],
    },
    {
      label: "갈림",
      title: "조건이 바뀌면 답이 갈릴 수 있다",
      subtitle: "9절 · 우선순위를 적는다",
      diagram: draw("늘 회수일까?", [["one", "결과 장부", "피해 예방"], ["two", "의무 장부", "정보 제공"], ["three", "성품 장부", "정직한 습관"], ["act", "즉시 회수", "모일 때"], ["extra", "바뀐 조건", "갈릴 수 있음", "warn"]], "three", "extra"),
      takeaway: "**바뀐 조건**에서는 본 순서를 적어야 검토된다",
      narration: "회수가 더 큰 위험을 만들거나 두 약속이 충돌하는 바뀐 조건에서는 답이 갈릴 수 있다. 어느 순서로 보았는지 남긴다.",
      mentions: ["바뀐 조건"],
    },
    {
      label: "남는 것",
      title: "숫자 밖에 분배와 제도 책임이 남는다",
      subtitle: "10절 · 가정과 한계",
      diagram: draw("계산이 끝?", [["one", "가정 숫자", "일부만 견줌"], ["two", "조직 절차", "이중 확인·추적"], ["three", "다음 사람", "나은 선택"]], "two", "three"),
      takeaway: "**조직 절차**가 있어야 다음 선택이 쉬워진다",
      narration: "가정 숫자는 결과의 일부만 견준다. 조직 절차를 마련해 다음 사람이 더 나은 선택을 하기 쉽게 해야 한다.",
      mentions: ["가정 숫자", "조직 절차", "다음 사람"],
    },
  ],
};
