import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 4부 17장 ‘합격을 판정한다’ 흐름. 부 그림의 17장 칸에서 확대한다(origin 66, 173).
 * 본문 대응: finetune-evaluation-and-acceptance → adapter-export-and-serving → grounded-qa-lora-walkthrough. */
const layout = snakeFlow({ path: ["4권 만들기", "도메인 맞춤", "합격 판정"], origin: { x: 66, y: 173 } }, [
  ["공개 모델", "어댑터 붙음"],
  ["합격 판정", "기준과 구간"],
  ["내보내기", "병합과 적재"],
  ["근거 답변 사례", "학습 1,300건"],
  ["작은 모델", "18장"],
]);

// 100문항의 개선 폭, 200문항으로 본 서버 점수, 근거 답변 실습은 각각 별개 사례다.
function focus(active: number, roles: Readonly<Record<number, string>> = {}) {
  const diagram = layout(active, roles);
  const edges = active > 0 && active <= 3 ? [{ from: "s0", to: "s" + active }] : [];
  return { ...diagram, edges, pulses: edges.map((edge) => ({ ...edge, kind: "request" as const })) };
}

export const ADAPT_EVAL_SHIP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-adapt-ship",
  tag: "17장 판정",
  question: "합격은 어떻게 가를까?",
  scenes: [
    {
      label: "도입",
      title: "점수 몇 점으로는 아직 모른다",
      subtitle: "판정, 내보내기, 근거 답변",
      diagram: focus(0),
      takeaway: "**공개 모델**의 어댑터를 시험에 올린다",
      narration: "공개 모델에 어댑터가 붙었다. 점수가 올랐다는 말을 믿기 전에 기준을 정하고, 서빙할 모양으로 다시 재야 한다.",
      mentions: ["공개 모델"],
    },
    {
      label: "17.1",
      title: "100건에서 3점은 신뢰구간 안에 묻힌다",
      subtitle: "100건에서 본 3점 차이",
      diagram: focus(1, { 0: "77% → 80%", 1: "100건, 약 ±7.8점" }),
      takeaway: "**합격 판정**의 기준은 학습 전에 적는다",
      narration: "합격 판정의 예로 정답률이 77%에서 80%로 올랐다고 가정한다. 100건의 95% 구간이 약 ±7.8점이라 3점으로는 가를 수 없다.",
      mentions: ["합격 판정"],
    },
    {
      label: "17.2",
      title: "학습 직후의 점수가 서버에서는 떨어질 수 있다",
      subtitle: "200문항과 합격선 75%",
      diagram: focus(2, { 0: "학습 직후 78%", 2: "서버에서 74.5%" }),
      takeaway: "**내보내기** 뒤에는 같은 시험을 다시 푼다",
      narration: "내보내기 예시는 200문항으로 따로 시험한다. 학습 직후의 정답률 78.0%가 서버에서 74.5%로 내려갔다고 하자. 149문항을 맞혔으니 합격선 75%에 한 문항 모자란다. 템플릿, 병합, 양자화를 차례로 확인하고 한 벌로 적어 둔다.",
      mentions: ["내보내기"],
    },
    {
      label: "17.3",
      title: "조문에 없는 말까지 답한 이유를 찾는다",
      subtitle: "조문 800조에서 만든 학습 자료",
      diagram: focus(3, { 0: "조문 인용 과제", 3: "학습 1,300건" }),
      takeaway: "**근거 답변 사례**는 기준에서 오답까지 잇는다",
      narration: "근거 답변 사례는 조문 800조에서 학습 1,300건을 만든다(가정). 시험 200문항으로 판정한 뒤 틀린 것을 읽고 자료로 돌아간다.",
      mentions: ["근거 답변 사례"],
    },
    {
      label: "다음",
      title: "생성 모델 밖의 작은 모델로 넘어간다",
      subtitle: "다음: 작은 모델",
      diagram: focus(4, { 0: "과제를 바꿈" }),
      takeaway: "**작은 모델**도 기준선을 정한 뒤 평가한다",
      narration: "18장은 작은 모델이다. 분류기와 검색 임베딩에도 기준선과 판정의 순서를 그대로 쓴다.",
      mentions: ["작은 모델"],
    },
  ],
};
