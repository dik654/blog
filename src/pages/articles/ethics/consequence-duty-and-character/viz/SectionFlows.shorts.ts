/**
 * ethics/consequence-duty-and-character 의 절 머리 흐름 그림(comparison 절은 LedgerForkViz가 머리 그림이다).
 * 주인공은 ‘물음’(C0·R0, 분홍 원은 따지는 요청)이고, 아래 상자가 그 절에서 주장을 거르는 일을 보인다.
 * 숫자는 본문의 가정 사례 값만 쓴다. 원전의 말과 가정 사례는 상자 이름으로 구분한다.
 */
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const AT = {
  a: [C[0], R[1]],
  b: [C[1], R[1]],
  c: [C[0], R[2]],
  d: [C[1], R[2]],
  e: [C[1], R[0]],
} as const;
type Box = readonly [slot: keyof typeof AT, label: string, role: string, tone?: ShortNode["tone"]];

/** 첫 상자는 늘 물음이다. now는 이번 장면에서 분홍 원이 닿는 칸이다. */
function draw(claim: string, boxes: readonly Box[], now: keyof typeof AT): ShortDiagram {
  const nodes: ShortNode[] = [{ id: "claim", x: C[0], y: R[0], label: "물음", role: claim, tone: "accent" }];
  for (const [slot, label, role, tone] of boxes) {
    nodes.push({ id: slot, x: AT[slot][0], y: AT[slot][1], label, role, tone: tone ?? (slot === now ? "accent" : "base") });
  }
  const from = now === "a" || now === "e" ? "claim" : now === "b" ? "claim" : now === "c" ? "a" : "b";
  const edge = now === "b" ? [] : [{ from, to: now }];
  return {
    nodes,
    edges: edge,
    pulses: edge.length ? [{ from, to: now, kind: "request" as const }] : [],
    highlight: [now],
  };
}

export const DUTY_OVERVIEW: ShortExplainerSpec = {
  id: "ph-duty-ov",
  tag: "한 문장 판정",
  question: "한 문장으로 판정될까?",
  scenes: [
    {
      label: "사례",
      title: "표시가 빠진 도시락을 되돌릴까",
      subtitle: "(가정) 배달을 시작한 100개",
      diagram: draw("회수해야 한다?", [["e", "도시락 100개", "표시 빠짐"], ["a", "두 갈래", "회수 · 방치"]], "a"),
      takeaway: "**도시락 100개**의 결정 하나를 따진다",
      narration: "배달을 시작한 도시락 100개에 알레르기 표시가 빠졌다. 회수하면 비용이 들고 그대로 두면 누군가 다칠 수 있다.",
      mentions: ["도시락 100개"],
    },
    {
      label: "한 문장",
      title: "“손해가 작다” 한 줄이면 될까",
      subtitle: "판단 과정이 보이지 않는다",
      diagram: draw("손해가 작다", [["e", "도시락 100개", "표시 빠짐"], ["a", "한 문장 답", "과정이 없음", "warn"]], "a"),
      takeaway: "**한 문장 답**에는 판단 과정이 없다",
      narration: "손해가 작다, 규칙이다, 좋은 사람이라면. 이런 한 문장 답만으로는 누가 무엇을 겪는지 보이지 않는다.",
      mentions: ["한 문장 답"],
    },
    {
      label: "세 검사",
      title: "같은 행동에 검사를 셋 건다",
      subtitle: "영향 · 약속 · 습관",
      diagram: draw("회수해야 한다?", [["e", "도시락 100개", "표시 빠짐"], ["a", "세 가지 검사", "영향·약속·습관"]], "a"),
      takeaway: "정답표가 아니라 서로 다른 **세 가지 검사**다",
      narration: "윤리 이론은 누가 영향을 받는지, 약속을 어기는지, 되풀이하면 어떤 관행이 생기는지를 묻는 세 가지 검사다.",
      mentions: ["세 가지 검사"],
    },
  ],
};

export const DUTY_BOXES: ShortExplainerSpec = {
  id: "ph-duty-box",
  tag: "세 장부",
  question: "장부 하나로 충분할까?",
  scenes: [
    {
      label: "결과",
      title: "첫 장부는 이익과 피해를 적는다",
      subtitle: "회수할 때와 하지 않을 때",
      diagram: draw("회수해야 한다?", [["a", "결과 장부", "이익과 피해"]], "a"),
      takeaway: "**결과 장부**는 사람마다 겪을 일을 적는다",
      narration: "결과 장부에는 회수할 때와 하지 않을 때 각 사람이 겪을 이익과 피해를 적는다.",
      mentions: ["결과 장부"],
    },
    {
      label: "의무",
      title: "둘째 장부는 약속과 규칙을 본다",
      subtitle: "고객에게 한 표시 약속",
      diagram: draw("약속을 지켰나?", [["a", "결과 장부", "이익과 피해"], ["b", "의무 장부", "표시 약속"]], "b"),
      takeaway: "피해를 계산해도 **의무 장부**는 남는다",
      narration: "의무 장부의 몫은 표시 약속과, 누구에게도 예외 없이 적용할 수 있는 규칙이다. 피해를 계산했다고 권리 침해가 사라지지는 않는다.",
      mentions: ["의무 장부", "표시 약속"],
    },
    {
      label: "성품",
      title: "셋째 장부는 거듭되는 선택을 남긴다",
      subtitle: "숨길까, 드러낼까",
      diagram: draw("숨겨도 될까?", [["a", "결과 장부", "이익과 피해"], ["b", "의무 장부", "표시 약속"], ["c", "성품 장부", "거듭된 습관"]], "c"),
      takeaway: "**성품 장부**도 다른 둘을 대신하지 못한다",
      narration: "성품 장부에는 위험을 숨기거나 드러내는 선택이 거듭될 때 조직이 어떻게 되어 가는지를 남긴다. 할 일도 구체화해야 한다.",
      mentions: ["성품 장부"],
    },
  ],
};

export const DUTY_CASE: ShortExplainerSpec = {
  id: "ph-duty-case",
  tag: "기대 손실",
  question: "액수가 같으면 끝일까?",
  scenes: [
    {
      label: "회수",
      title: "회수하는 데 100만 원이 든다",
      subtitle: "(가정) 10개에 땅콩 가능성",
      diagram: draw("회수가 비싸다?", [["a", "회수 비용", "100만 원"]], "a"),
      takeaway: "누구에게 갔는지 몰라 **회수 비용**이 든다",
      narration: "100개 가운데 10개에 땅콩이 들어갔을 수 있고 어디로 갔는지 모른다. 연락해 되찾는 회수 비용은 100만 원이다.",
      mentions: ["회수 비용", "100만 원"],
    },
    {
      label: "기대 손실",
      title: "그대로 두면 평균 100만 원이다",
      subtitle: "(가정) 2% × 5000만 원",
      diagram: draw("액수가 같다", [["a", "회수 비용", "100만 원"], ["b", "기대 손실", "100만 원"]], "b"),
      takeaway: "0.02 × 5000만 원으로 **기대 손실**이 같아진다",
      narration: "중증 반응 가능성이 2%이고 그때 손실이 5000만 원이면 기대 손실은 100만 원이다.",
      mentions: ["기대 손실", "100만 원"],
    },
    {
      label: "남는 것",
      title: "숫자가 같아도 결정은 남는다",
      subtitle: "집중 · 정보 · 믿음",
      diagram: draw("끝난 게 아니다", [["a", "회수 비용", "100만 원"], ["b", "기대 손실", "100만 원"], ["c", "한 고객", "피해가 쏠림", "warn"], ["d", "표시를 믿음", "보고 골랐다"]], "c"),
      takeaway: "피해가 **한 고객**에게 쏠릴 수 있다",
      narration: "회사는 사정을 아는데 한 고객은 ‘표시를 믿음’ 삼아 골랐다. 액수가 같아도 행동은 저절로 정해지지 않는다.",
      mentions: ["한 고객", "표시를 믿음"],
    },
  ],
};

export const DUTY_WHO: ShortExplainerSpec = {
  id: "ph-duty-who",
  tag: "분배와 정보",
  question: "누가 떠안고 누가 알까?",
  scenes: [
    {
      label: "분배",
      title: "회수 비용은 여러 곳에 나뉜다",
      subtitle: "회사·기사·판매점·재조리",
      diagram: draw("부담도 같다?", [["a", "회수할 때", "여럿이 분담"], ["b", "회수 안 할 때", "한 명에게"]], "a"),
      takeaway: "회수 비용은 **여럿이** 나누고, 피해는 **한 명에게** 몰릴 수 있다",
      narration: "회수 비용은 여럿이 나눠 낸다. 회수하지 않으면 알레르기가 있는 고객 한 명이 5000만 원의 피해를 볼 수 있다.",
      mentions: ["여럿이", "한 명에게"],
    },
    {
      label: "정보",
      title: "누락을 아는 쪽은 회사뿐이다",
      subtitle: "고객은 표시를 믿고 샀다",
      diagram: draw("말 안 해도 된다?", [["a", "회수할 때", "여럿이 분담"], ["b", "회수 안 할 때", "한 명에게"], ["c", "회사만 앎", "고를 기회 뺏음", "warn"]], "c"),
      takeaway: "**회사만 앎** 상태의 침묵은 선택을 빼앗는다",
      narration: "회사만 아는 상태에서 입을 다물면 고객은 자기 위험을 스스로 고를 수 없다.",
      mentions: ["회사만 앎"],
    },
    {
      label: "다음 사람",
      title: "한 번의 침묵은 다음을 쉽게 만든다",
      subtitle: "비용이 비슷하다는 핑계",
      diagram: draw("이번만 숨긴다?", [["a", "회수할 때", "여럿이 분담"], ["b", "회수 안 할 때", "한 명에게"], ["c", "회사만 앎", "고를 기회 뺏음", "warn"], ["d", "다음 담당자", "숨기기 쉬움"]], "d"),
      takeaway: "**다음 담당자**도 같은 이유를 댈 수 있다",
      narration: "침묵이 한 번 허용되면 다음 담당자도 비용이 비슷하다며 숨기기가 쉬워진다.",
      mentions: ["다음 담당자"],
    },
  ],
};

export const DUTY_NEED: ShortExplainerSpec = {
  id: "ph-duty-need",
  tag: "빠지는 것",
  question: "하나만 보면 뭐가 빠질까?",
  scenes: [
    {
      label: "결과만",
      title: "합산하면 몰린 피해가 묻힌다",
      subtitle: "평균 속의 선택권",
      diagram: draw("평균이면 충분?", [["a", "결과만", "선택권이 묻힘", "warn"]], "a"),
      takeaway: "**결과만** 보면 몰린 피해가 평균에 묻힌다",
      narration: "결과만 합치면 5000만 원이 한 사람에게 몰린다는 점과 고객의 선택권이 사라질 수 있다.",
      mentions: ["결과만"],
    },
    {
      label: "의무만",
      title: "원칙만으로는 방법을 못 견줄 수 있다",
      subtitle: "연락 방법과 회수 속도",
      diagram: draw("규칙이면 된다?", [["a", "결과만", "선택권이 묻힘", "warn"], ["b", "의무만", "속도 비교 못 함", "warn"]], "b"),
      takeaway: "**의무만** 말하면 방법의 우열을 못 가릴 수 있다",
      narration: "의무만 말하면 어떤 연락 방법과 회수 속도가 실제 피해를 더 줄이는지 비교하지 못할 수 있다.",
      mentions: ["의무만"],
    },
    {
      label: "성품만",
      title: "좋은 말에 책임자가 없을 수 있다",
      subtitle: "담당자와 마감 시각",
      diagram: draw("착하면 된다?", [["a", "결과만", "선택권이 묻힘", "warn"], ["b", "의무만", "속도 비교 못 함", "warn"], ["c", "성품만", "마감이 비었음", "warn"]], "c"),
      takeaway: "**성품만**으로는 누가 언제 할지 안 정해진다",
      narration: "성품만 말하면 정직하게 하자는 말은 남아도 책임자와 마감 시각이 비어 있을 수 있다.",
      mentions: ["성품만"],
    },
    {
      label: "함께",
      title: "점수를 더해 절충하지 않는다",
      subtitle: "우선한 이유를 공개",
      diagram: draw("이유를 밝힌다", [["a", "결과만", "선택권이 묻힘", "warn"], ["b", "의무만", "속도 비교 못 함", "warn"], ["c", "성품만", "마감이 비었음", "warn"], ["d", "충돌한 곳", "우선한 이유"]], "d"),
      takeaway: "세 질문을 거친 뒤 **충돌한 곳**을 드러낸다",
      narration: "세 질문을 차례로 통과시킨 뒤 충돌한 곳과 우선한 이유를 공개하면 누가 무엇을 모르고 정했는지도 남는다.",
      mentions: ["충돌한 곳", "우선한 이유"],
    },
  ],
};

export const DUTY_NAMES: ShortExplainerSpec = {
  id: "ph-duty-name",
  tag: "세 이름",
  question: "각 관점은 무엇을 볼까?",
  scenes: [
    {
      label: "결과주의",
      title: "행동이 만드는 결과를 견준다",
      subtitle: "크기 · 가능성 · 분배",
      diagram: draw("결과가 낫나?", [["a", "결과주의", "삶에 낳는 결과"]], "a"),
      takeaway: "**결과주의**는 고를 수 있는 행동의 결과를 견준다",
      narration: "결과주의는 회수와 미회수가 사람들의 삶에 만드는 피해 크기와 가능성, 분배를 비교한다.",
      mentions: ["결과주의"],
    },
    {
      label: "의무론",
      title: "사람에게 지킬 것을 묻는다",
      subtitle: "원칙 · 권리 · 약속",
      diagram: draw("숨기면 안 되나?", [["a", "결과주의", "삶에 낳는 결과"], ["b", "의무론", "원칙·권리·약속"]], "b"),
      takeaway: "**의무론**은 결과와 별개의 약속을 묻는다",
      narration: "의무론은 알면서 숨기는 일이 고객의 선택을 도구로만 쓰는지 따진다. 의무가 부딪치면 순서도 설명해야 한다.",
      mentions: ["의무론"],
    },
    {
      label: "덕 윤리",
      title: "거듭 좋은 판단을 내리는 성품을 본다",
      subtitle: "정직 · 용기 · 신중함",
      diagram: draw("어떤 사람인가?", [["a", "결과주의", "삶에 낳는 결과"], ["b", "의무론", "원칙·권리·약속"], ["c", "덕 윤리", "성품과 습관"]], "c"),
      takeaway: "**덕 윤리**의 이름만으로 절차가 나오지는 않는다",
      narration: "덕 윤리는 책임자가 위험을 알리는 방식에 드러나는 정직·용기·신중함과 그 습관을 본다.",
      mentions: ["덕 윤리"],
    },
  ],
};

export const DUTY_CALC: ShortExplainerSpec = {
  id: "ph-duty-calc",
  tag: "세 번 계산",
  question: "세 답은 왜 회수일까?",
  scenes: [
    {
      label: "결과 장부",
      title: "평균 100만 원에서 멈추지 않는다",
      subtitle: "(가정) 몰리고 되돌리기 어렵다",
      diagram: draw("평균이 같다", [["a", "결과 장부", "5000만 원 집중"]], "a"),
      takeaway: "**결과 장부**는 몰림과 되돌리기 어려움을 센다",
      narration: "결과 장부에서는 한 사람에게 가는 5000만 원 집중 피해를 본다. 확률이 0.5%여도 회수의 부작용과 함께 견준다.",
      mentions: ["결과 장부"],
    },
    {
      label: "의무 장부",
      title: "모두가 숨기면 표시를 못 믿는다",
      subtitle: "규칙을 모든 판매자에게",
      diagram: draw("숨겨도 된다?", [["a", "결과 장부", "5000만 원 집중"], ["b", "의무 장부", "표시 불신", "warn"]], "b"),
      takeaway: "**의무 장부**는 그 규칙을 모두에게 넓혀 본다",
      narration: "비용이 기대 손실 이상이면 숨겨도 된다는 규칙이 공개되면 표시 불신이 생긴다. 의무 장부는 즉시 알리라고 요구한다.",
      mentions: ["의무 장부", "표시 불신"],
    },
    {
      label: "성품 장부",
      title: "알리고 기록하고 검사를 고친다",
      subtitle: "회수 버튼 뒤의 일",
      diagram: draw("누르면 끝?", [["a", "결과 장부", "5000만 원 집중"], ["b", "의무 장부", "표시 불신", "warn"], ["c", "성품 장부", "검사를 고침"]], "c"),
      takeaway: "**성품 장부**는 위험을 줄여 말하지 않는지 본다",
      narration: "성품 장부는 누락을 먼저 알리고 원인을 적은 뒤 다음 배치의 ‘검사를 고침’까지 살핀다.",
      mentions: ["성품 장부", "검사를 고침"],
    },
    {
      label: "모임",
      title: "결론은 같고 이유는 다르다",
      subtitle: "이 사례에서의 답",
      diagram: draw("알리고 회수", [["a", "결과 장부", "5000만 원 집중"], ["b", "의무 장부", "표시 불신", "warn"], ["c", "성품 장부", "검사를 고침"], ["d", "즉시 회수", "세 이유가 모임"]], "d"),
      takeaway: "이 사례에서는 셋 다 **즉시 회수** 쪽이다",
      narration: "세 관점은 바로 알리고 즉시 회수하는 쪽으로 모인다. 다만 ‘세 이유가 모임’일 뿐 같은 이유는 아니다.",
      mentions: ["즉시 회수", "세 이유가 모임"],
    },
  ],
};

export const DUTY_SOURCE: ShortExplainerSpec = {
  id: "ph-duty-src",
  tag: "원문 질문",
  question: "원문은 무엇을 물을까?",
  scenes: [
    {
      label: "밀",
      title: "행복을 늘리는 경향을 본다",
      subtitle: "Utilitarianism, Chapter II",
      diagram: draw("누가 아픈가?", [["a", "밀", "행복 늘리는 경향"]], "a"),
      takeaway: "**행복 늘리는 경향**으로 옳음을 설명한다",
      narration: "밀의 원문은 행동이 행복 늘리는 경향을 띠는 만큼 옳다고 말한다. 사례에서는 영향받는 모두의 고통과 안전을 묻게 된다.",
      mentions: ["행복 늘리는 경향"],
    },
    {
      label: "칸트",
      title: "준칙을 보편 법칙으로 시험한다",
      subtitle: "Groundwork, Ak. 4:421",
      diagram: draw("모두가 숨긴다?", [["a", "밀", "행복 늘리는 경향"], ["b", "칸트", "보편 법칙"]], "b"),
      takeaway: "**칸트**의 질문은 보편 법칙이 될 수 있느냐다",
      narration: "칸트의 정식은 그 준칙이 보편 법칙이 되기를 의지할 수 있는지 묻는다. 숨기는 규칙에 걸어 보는 시험이다.",
      mentions: ["칸트", "보편 법칙"],
    },
    {
      label: "아리스토텔레스",
      title: "덕은 선택과 이어진 상태다",
      subtitle: "Nicomachean Ethics II.6",
      diagram: draw("늘 그러한가?", [["a", "밀", "행복 늘리는 경향"], ["b", "칸트", "보편 법칙"], ["c", "아리스토텔레스", "선택하는 상태"]], "c"),
      takeaway: "덕을 **선택하는 상태**로 설명한다",
      narration: "아리스토텔레스의 원문은 덕을 이성이 정한 중용에서 선택하는 상태로 설명한다. 번역어를 현대 분류와 똑같이 보지는 않는다.",
      mentions: ["아리스토텔레스", "선택하는 상태"],
    },
  ],
};

export const DUTY_LIMITS: ShortExplainerSpec = {
  id: "ph-duty-lim",
  tag: "남는 책임",
  question: "숫자가 답을 끝낼까?",
  scenes: [
    {
      label: "가정",
      title: "2%와 5000만 원은 가정이다",
      subtitle: "실제 평가는 달라진다",
      diagram: draw("계산이 답이다?", [["a", "가정 숫자", "일부만 견줌"]], "a"),
      takeaway: "**가정 숫자**를 사람의 가치로 읽지 않는다",
      narration: "가정 숫자는 결과의 일부를 견줄 뿐이다. 실제 위해는 식품, 노출량, 고객 특성, 의료 접근성에 따라 다르다.",
      mentions: ["가정 숫자"],
    },
    {
      label: "제도",
      title: "착한 마음이 절차를 대신 못 한다",
      subtitle: "조직이 마련할 몫",
      diagram: draw("착하면 안전?", [["a", "가정 숫자", "일부만 견줌"], ["b", "조직 절차", "이중 확인·추적"]], "b"),
      takeaway: "책임은 **조직 절차**로도 져야 한다",
      narration: "성분 관리와 이중 확인·추적, 연락 권한과 보상은 조직 절차로 마련해야 한다.",
      mentions: ["조직 절차"],
    },
    {
      label: "다음 선택",
      title: "탓하는 데서 끝나지 않는다",
      subtitle: "다음 사람이 고르기 쉽게",
      diagram: draw("탓하면 끝?", [["a", "가정 숫자", "일부만 견줌"], ["b", "조직 절차", "이중 확인·추적"], ["d", "다음 사람", "나은 선택"]], "d"),
      takeaway: "**다음 사람**이 더 낫게 고를 제도까지 간다",
      narration: "윤리 판단은 책임자를 비난하는 데서 멈추지 않고 다음 사람의 나은 선택을 돕는 제도로 이어진다.",
      mentions: ["다음 사람", "나은 선택"],
    },
  ],
};
