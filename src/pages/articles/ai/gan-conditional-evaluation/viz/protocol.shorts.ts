import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #evaluation-protocol 절 머리: metric 이름보다 먼저 고정하는 다섯 항목. */
export const EVAL_PROTOCOL: ShortExplainerSpec = {
  id: "cgan-protocol",
  tag: "4절 평가 계약",
  question: "무엇을 고정하나?",
  scenes: branchSteps([
    {
      label: "입력",
      title: "무엇을 몇 개 만들지부터 고정한다",
      subtitle: "표본 수·조건 분포·seed",
      add: [["input", "입력", "수·조건·seed", 0, 0], ["rep", "특징 표현", "추출기·크기", 0, 1]],
      link: [["input", "rep"]],
      focus: ["input", "rep"],
      takeaway: "**입력**과 **특징 표현**이 다르면 점수를 나란히 놓을 수 없다",
      narration: "입력에는 표본 수와 조건 분포, seed와 truncation을 적는다. 특징 표현에는 추출기와 resize, 전처리와 버전을 적는다.",
    },
    {
      label: "기준",
      title: "비교할 기준 분할과 복제 검사를 정한다",
      subtitle: "train·test 분할",
      add: [["ref", "기준", "분할·복제", 1, 1]],
      link: [["rep", "ref"]],
      focus: ["ref"],
      takeaway: "**기준**에는 중복·암기 검사가 함께 들어간다",
      narration: "기준에는 train/test 분할과 duplicate·memorization 검사를 함께 둔다.",
    },
    {
      label: "출력과 비용",
      title: "낼 지표와 실행 비용을 같은 표에 적는다",
      subtitle: "다섯 항목이 한 계약",
      add: [["out", "출력", "FID·P·R", 1, 2], ["cost", "비용", "지연·메모리", 0, 2]],
      link: [["ref", "out"], ["out", "cost"]],
      focus: ["out", "cost"],
      takeaway: "**출력** 옆에 **비용**을 적어야 평가표가 닫힌다",
      narration: "출력은 FID와 precision, recall, 조건 정확도, 다양성이고 비용은 지연과 처리량, 메모리, 하드웨어다.",
    },
  ]),
};
