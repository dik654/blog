import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 4부 17장 ‘합격을 판정한다’ 흐름. 부 그림의 17장 칸에서 확대한다(origin 66, 173).
 * 본문 대응: finetune-evaluation-and-acceptance → adapter-export-and-serving → grounded-qa-lora-walkthrough. */
const focus = snakeFlow({ path: ["4권 만들기", "도메인 맞춤"], origin: { x: 66, y: 173 } }, [
  ["공개 모델", "어댑터 붙음"],
  ["합격 판정", "기준과 구간"],
  ["내보내기", "병합과 적재"],
  ["근거 답변 사례", "1,300건 한 건"],
  ["작은 모델", "18장"],
]);

export const ADAPT_EVAL_SHIP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-adapt-ship",
  tag: "17장 판정",
  question: "합격은 어떻게 가를까?",
  scenes: [
    {
      label: "도입",
      title: "점수 몇 점으로는 아직 모른다",
      subtitle: "판정, 내보내기, 한 건",
      diagram: focus(0),
      takeaway: "**공개 모델**의 어댑터를 시험에 올린다",
      narration: "공개 모델에 어댑터가 붙었다. 점수가 올랐다는 말을 믿기 전에 기준을 정하고, 서빙할 모양으로 다시 재야 한다.",
      mentions: ["공개 모델"],
    },
    {
      label: "17.1",
      title: "100건에서 3점은 신뢰구간 안에 묻힌다",
      subtitle: "합격 판정 글에서 확대",
      diagram: focus(1, { 0: "점수를 잼", 1: "±7.8점" }),
      takeaway: "**합격 판정**의 기준은 학습 전에 적는다",
      narration: "합격 판정 글은 77%가 80%로 오른 가상 결과를 따진다. 100건의 95% 구간이 약 ±7.8점이라 3점으로는 가를 수 없다.",
      mentions: ["합격 판정"],
    },
    {
      label: "17.2",
      title: "학습 직후의 점수가 서버에서는 떨어질 수 있다",
      subtitle: "내보내기 글에서 확대",
      diagram: focus(2, { 0: "서버에 올림", 2: "78→74.5" }),
      takeaway: "**내보내기** 뒤에는 같은 시험을 다시 푼다",
      narration: "내보내기 사례에서는 200문항 점수가 78.0%에서 74.5%로 내려간다(가정). 템플릿, 병합, 양자화를 차례로 확인하고 한 벌로 적어 둔다.",
      mentions: ["내보내기"],
    },
    {
      label: "17.3",
      title: "근거 밖의 말을 섞는 버릇을 한 건으로 고친다",
      subtitle: "근거 답변 사례 글에서 확대",
      diagram: focus(3, { 0: "한 건 끝까지", 3: "조문 인용" }),
      takeaway: "**근거 답변 사례**는 기준에서 오답까지 잇는다",
      narration: "근거 답변 사례는 조문 800조에서 학습 1,300건을 만든다(가정). 시험 200문항으로 판정한 뒤 틀린 것을 읽고 자료로 돌아간다.",
      mentions: ["근거 답변 사례"],
    },
    {
      label: "다음",
      title: "생성 모델 밖의 작은 모델로 넘어간다",
      subtitle: "다음: 작은 모델",
      diagram: focus(4, { 0: "다른 종류도" }),
      takeaway: "다음 칸 **작은 모델**에 결과를 넘긴다",
      narration: "18장은 작은 모델이다. 분류기와 검색 임베딩에도 기준선과 판정의 순서를 그대로 쓴다.",
      mentions: ["작은 모델"],
    },
  ],
};
