import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 3장 추론의 한계 · inference-from-sources/ruins-mislead → inference-from-sources/the-gap-was-made → inference-from-sources/naming-the-past
const draw = recordPath([
  ["폐허의 크기", "서로 다른 오해"],
  ["지워진 자리", "번호의 공백"],
  ["붙인 이름", "후대의 표제"],
], { path: ["역사", "1권 사료 읽기", "추론의 한계"], origin: { x: 66, y: 99 } });

export const HISTORY_CHAPTER_INFERENCE_SHORT: ShortExplainerSpec = {
  id: "hist-c-inference",
  tag: "3장 추론의 한계",
  question: "돌에 남은 흔적에서 어디까지 말할 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "두 도시가 폐허가 된다면",
      subtitle: "3장 추론의 한계",
      diagram: draw(0, "남은 돌", ["도시의 건물", "돌로 지음"], ["후대의 눈", "기초만 남음"]),
      takeaway: "남은 **돌**에서 사라진 것까지 읽을 수 있을까?",
      narration: "도시가 버려지고 돌로 지은 건물의 기초만 남았다고 해 보자. 웅장한 건물을 세운 도시와 마을이 흩어진 도시는 후대의 눈에 다르게 보인다.",
      mentions: ["돌", "기초만"],
    },
    {
      label: "폐허의 크기",
      title: "폐허를 보고 힘을 짐작하면 엇갈린다",
      subtitle: "3.1 · 폐허의 크기",
      diagram: draw(1, "엇갈린 추정", ["라케다이몬", "힘을 낮춰 봄"], ["아테네", "높여 봄"], "compare"),
      takeaway: "**아테네**와 라케다이몬을 두고 반대로 틀린다",
      narration: "투키디데스의 사고실험에서는 흩어져 살던 라케다이몬의 힘은 낮춰 보고, 건물이 눈에 띄는 아테네의 힘은 실제의 두 배로 본다.",
      mentions: ["라케다이몬", "아테네"],
    },
    {
      label: "지워진 자리",
      title: "65조에서 100조로 건너뛴 까닭",
      subtitle: "3.2 · 지워진 자리",
      diagram: draw(2, "번호는 추정", ["65조 다음", "다섯 단 삭제"], ["100조", "편집자 추정"]),
      takeaway: "**다섯 단**이 지워졌지만 조항 수는 추정이다",
      narration: "함무라비 비문에서 다섯 단을 긁어낸 자리를 확인한 편집자는 65조 다음에 100조를 붙였다. 건너뛴 번호 34개와 사라진 조항 수를 곧바로 같다고 볼 수 없다.",
      mentions: ["65조", "100조", "다섯 단"],
    },
    {
      label: "붙인 이름",
      title: "그 돌은 스스로를 뭐라고 불렀을까",
      subtitle: "3.3 · 붙인 이름",
      diagram: draw(3, "후대의 표제", ["비문의 말", "올바름의 판결들"], ["후대의 이름", "법전"], "compare"),
      takeaway: "**법전**이라는 이름에는 후대의 해석이 들어간다",
      narration: "비문 끝에는 왕이 확정한 ‘올바름의 판결들’이라고 적혀 있다. 후대에 붙인 법전이라는 이름만으로 그 글이 당시 재판을 어떻게 구속했는지까지 알기는 어렵다.",
      mentions: ["올바름의 판결들", "법전"],
    },
  ],
};
