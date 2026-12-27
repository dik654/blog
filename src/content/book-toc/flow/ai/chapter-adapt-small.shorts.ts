import type { ShortExplainerSpec, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";
import { withBranches } from "./chapter-branches.ts";

/** 4권 4부 18장 ‘분류기와 임베딩 모델을 맞춘다’ 흐름. 부 그림의 18장 칸에서 확대한다(origin 222, 173).
 * 본문 대응: encoder-classifier-finetuning → embedding-finetuning-walkthrough. */
const focus = snakeFlow({ path: ["4권 만들기", "도메인 맞춤"], origin: { x: 222, y: 173 } }, [
  ["공개 모델", "작은 것을 고름"],
  ["분류기", "건수 곡선"],
  ["검색 임베딩", "합성 질의"],
  ["업무 개체 모델", "5부"],
]);

export const ADAPT_SMALL_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-adapt-small",
  tag: "18장 작은 모델",
  question: "작은 모델도 맞출까?",
  scenes: ([
    {
      label: "도입",
      title: "답의 모양이 정해지면 작아도 된다",
      subtitle: "분류와 검색 두 사례",
      diagram: focus(0),
      takeaway: "작은 **공개 모델** 둘을 공개 데이터로 맞춘다",
      narration: "이번에는 글을 쓰지 않는 공개 모델을 맞춘다. 라벨 하나를 고르는 분류기와 문단을 찾는 임베딩 모델이다.",
      mentions: ["공개 모델"],
    },
    {
      label: "18.1",
      title: "뉴스 제목 하나를 일곱 주제 중 하나로 나눈다",
      subtitle: "분류기 글에서 확대",
      diagram: focus(1, { 0: "인코더로", 1: "일곱 주제" }),
      takeaway: "**분류기**는 건수를 바꿔 가며 곡선을 그린다",
      narration: "분류기 사례는 KLUE의 뉴스 제목을 쓴다. 기준선 셋을 먼저 재고, 범주당 건수를 바꿔 같은 학습을 되풀이한다.",
      mentions: ["분류기"],
    },
    {
      label: "18.2",
      title: "질의 기록이 없어 문단에서 질문을 거꾸로 만든다",
      subtitle: "검색 임베딩 글에서 확대",
      diagram: focus(2, { 0: "임베딩으로", 2: "어려운 음성 예" }),
      takeaway: "**검색 임베딩**은 사람이 쓴 질의로만 잰다",
      narration: "검색 임베딩 사례는 위키 문단에서 질문을 합성하고 헷갈리는 문단을 음성 예로 쓴다. 평가는 사람이 쓴 질의 213개로 한다.",
      mentions: ["검색 임베딩"],
    },
    {
      label: "다음",
      title: "다음 부는 업무 데이터를 올리는 일이다",
      subtitle: "다음: 업무 개체 모델",
      diagram: focus(3, { 0: "맞춤은 여기까지" }),
      takeaway: "다음 칸 **업무 개체 모델**에 결과를 넘긴다",
      narration: "5부의 업무 개체 모델에서는 주인공이 바뀐다. 모델을 맞추는 대신 모델이 읽고 쓸 업무 데이터를 정리한다.",
      mentions: ["업무 개체 모델"],
    },
  ] satisfies ShortScene[]).map(withBranches("adapt-small")),
};
