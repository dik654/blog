import type { ShortExplainerSpec, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";
import { withBranches } from "./chapter-branches.ts";

/** 4권 4부 16장 ‘한 번 돌려 본다’ 흐름. 부 그림의 16장 칸에서 확대한다(origin 66, 99).
 * 본문 대응: finetuning-run-guide. */
const focus = snakeFlow({ path: ["4권 만들기", "도메인 맞춤", "한 번 돌리기"], origin: { x: 66, y: 99 } }, [
  ["공개 모델", "학습 파일 받음"],
  ["한 번 돌리기", "설정과 곡선"],
  ["합격 판정", "17장"],
]);

export const ADAPT_TRAIN_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-adapt-train",
  tag: "16장 학습",
  question: "학습은 어떻게 돌릴까?",
  scenes: ([
    {
      label: "도입",
      title: "파일이 준비되면 메모리부터 센다",
      subtitle: "견적, 설정, 곡선",
      diagram: focus(0),
      takeaway: "**공개 모델**에 어댑터를 붙여 한 번 돌린다",
      narration: "공개 모델과 학습 파일이 준비됐다. 돌리기 전에 메모리가 드는지 세고, 돌린 뒤에는 곡선을 읽는다.",
      mentions: ["공개 모델"],
    },
    {
      label: "16.1",
      title: "랭크를 줄여도 넘치면 다른 항목을 본다",
      subtitle: "한 번 돌리기 글에서 확대",
      diagram: focus(1, { 0: "LoRA로 학습", 1: "네 항목 견적" }),
      takeaway: "**한 번 돌리기**는 메모리 견적에서 시작한다",
      narration: "한 번 돌리기 글은 메모리를 가중치, 어댑터, 활성값, 로짓으로 나눠 센다. 설정 한 장을 적고 손실 곡선의 모양으로 틀린 곳을 짚는다.",
      mentions: ["한 번 돌리기"],
    },
    {
      label: "다음",
      title: "돌린 결과가 합격인지 따로 판정한다",
      subtitle: "다음: 합격 판정",
      diagram: focus(2, { 0: "어댑터 붙음" }),
      takeaway: "다음 칸 **합격 판정**에 결과를 넘긴다",
      narration: "17장은 합격 판정이다. 손실이 내려갔다는 것만으로는 모르니 평가셋으로 다시 잰다.",
      mentions: ["합격 판정"],
    },
  ] satisfies ShortScene[]).map(withBranches("adapt-train")),
};
