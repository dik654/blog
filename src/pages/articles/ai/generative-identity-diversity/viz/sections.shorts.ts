import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #distillation-bottleneck — 문장과 가중치를 번갈아 고정하는 설계. */
export const DIVERSITY_BOTTLENECK: ShortExplainerSpec = {
  id: "diversity-cause",
  tag: "원인 가르기",
  question: "어휘냐 가중치냐?",
  scenes: branchSteps([
    {
      label: "두 후보",
      title: "원인 후보는 어휘와 가중치 둘이다",
      subtitle: "처방이 반대",
      add: [["word", "어휘", "문장의 한계", 0, 0], ["weight", "가중치", "배움의 한계", 1, 1]],
      focus: ["word", "weight"],
      takeaway: "**어휘**와 **가중치**는 처방이 반대다",
      narration: "어휘의 천장이면 묘사를 세밀하게 쓰고, 가중치 문제면 모델이나 참조를 바꾼다.",
    },
    {
      label: "교차",
      title: "같은 문장 묶음을 두 모델에 넣는다",
      subtitle: "한쪽씩 고정",
      add: [["same", "같은 문장", "두 모델", 0, 1], ["sim", "쌍 유사도", "같은 시드와 비교", 1, 0]],
      link: [["same", "sim"]],
      focus: ["sim"],
      takeaway: "한 모델에서만 **쌍 유사도**가 낮아지는지 본다",
      narration: "같은 문장 묶음으로 비교한다. 한 모델에서만 재현 오차를 넘어 인물 간 차이가 커지면 문장만으로 결과를 설명하기 어렵다.",
    },
    {
      label: "증류",
      title: "증류본은 선생과 학생을 따로 잰다",
      subtitle: "설정은 권장값",
      add: [["dist", "증류본", "따로 측정", 0, 2, "warn"]],
      link: [["same", "dist"]],
      focus: ["dist"],
      takeaway: "**증류본**이 다양성을 줄이는지는 직접 잰다",
      narration: "증류본이 다양성을 줄인다는 1차 자료는 확인하지 못했다. 설정은 표에 적는다.",
    },
  ]),
};
