import type { ShortExplainerSpec, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";
import { withBranches } from "./chapter-branches.ts";

/** 4권 4부 18장 ‘분류기와 임베딩 모델을 맞춘다’ 흐름. 부 그림의 18장 칸에서 확대한다(origin 222, 173).
 * 본문 대응: encoder-classifier-finetuning → embedding-finetuning-walkthrough. */
const layout = snakeFlow({ path: ["4권 만들기", "도메인 맞춤", "작은 모델"], origin: { x: 222, y: 173 } }, [
  ["공개 모델", "작은 것을 고름"],
  ["분류기", "건수 곡선"],
  ["검색 임베딩", "합성 질의"],
  ["업무 개체 모델", "5부"],
]);

// 뉴스 분류와 위키 문단 검색은 별개의 과제다. 다음 부에서는 새 주문 사례로 시작한다.
function focus(active: number, roles: Readonly<Record<number, string>> = {}) {
  const diagram = layout(active, roles);
  const edges = active > 0 && active <= 2 ? [{ from: "s0", to: "s" + active }] : [];
  return { ...diagram, edges, pulses: edges.map((edge) => ({ ...edge, kind: "request" as const })) };
}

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
      diagram: focus(1, { 0: "뉴스 제목 분류", 1: "건수별 점수" }),
      takeaway: "**분류기**는 건수를 바꿔 가며 곡선을 그린다",
      narration: "분류기 사례에서는 KLUE의 뉴스 제목을 일곱 주제로 나눈다. 기준선 셋을 먼저 재고, 범주당 건수를 바꿔 같은 학습을 되풀이한다.",
      mentions: ["분류기"],
    },
    {
      label: "18.2",
      title: "질의 기록이 없어 문단에서 질문을 거꾸로 만든다",
      subtitle: "검색 임베딩 글에서 확대",
      diagram: focus(2, { 0: "위키 문단 검색", 2: "모델과 색인" }),
      takeaway: "**검색 임베딩**은 사람이 쓴 질의로만 잰다",
      narration: "검색 임베딩 사례는 위키 문단에서 질문을 합성하고 헷갈리는 문단을 음성 예로 쓴다. 평가에는 사람이 쓴 질의 213개를 쓴다. 문단을 색인할 때 쓴 모델의 버전도 색인과 함께 기록한다.",
      mentions: ["검색 임베딩"],
    },
    {
      label: "다음",
      title: "다음 부는 업무 데이터를 올리는 일이다",
      subtitle: "다음: 업무 개체 모델",
      diagram: focus(3, { 0: "맞춤은 여기까지" }),
      takeaway: "**업무 개체 모델**은 지연 주문에서 출발한다",
      narration: "5부의 업무 개체 모델에서는 납기가 늦어진 주문을 다룬다. 이 주문을 처리하려면 어떤 업무 데이터를 연결해야 하는지 살펴본다.",
      mentions: ["업무 개체 모델"],
    },
  ] satisfies ShortScene[]).map(withBranches("adapt-small")),
};
