import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GRAIN_FLOW } from "./viz/section-flows.shorts";
import { CitationBlock } from "@/components/ui/citation";

export default function PruningGranularity() {
  return (
    <section id="pruning-granularity" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">
        Channel 말고도 head, layer, expert가 있다
      </h2>
      <div className="not-prose my-8"><ShortExplainer spec={GRAIN_FLOW} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          위의 shape propagation 계약은 무엇을 지울지까지 정하지 않는다. channel 대신 attention head 하나를 지우든 transformer layer 하나나 MoE expert 하나를 지우든 같은 계약(지금 output과 다음 input을 함께 줄인다)이 그대로 적용되고, 다만 어느 단위를 고르느냐에 따라 남는 품질과 절약량의 profile이 달라진다.
        </p>
      </div>
      <TermBreakdown
        title="세 granularity의 실측 profile"
        description="논문이 보고한 조건에서 나온 결과라, 다른 model·task에 그대로 옮길 수는 없다."
        items={[
          {
            term: "Attention head pruning",
            description:
              "Multi-head attention의 query·key·value·output projection에서 head 하나 몫을 통째로 지운다.",
            example:
              "WMT en-de 번역 모델은 head 20%, BERT는 40%까지 지워도 성능이 크게 떨어지지 않았다.",
            boundary:
              "어느 head를 지워도 되는지는 head importance를 재는 방법에 따라 달라지고, 비율도 그대로 옮겨 가지 않는다.",
          },
          {
            term: "Layer pruning",
            description: "Residual block(transformer layer) 하나를 통째로 건너뛴다.",
            example:
              "LLaMA2-13B에서 layer 10개(전체의 25%)를 지우자 MMLU는 55.0에서 52.2로 떨어지는 데 그쳤고, LLaMA3.1-8B에서 layer 12개를 지우자 추론이 최대 1.49배 빨라졌다.",
            boundary:
              "지울 layer는 입력과 출력이 얼마나 비슷한지(redundancy)로 정하고, 앞뒤 layer의 순서는 그대로 지켜야 한다.",
          },
          {
            term: "Expert pruning",
            description: "MoE의 routed expert(FFN 하나)를 통째로 지운다.",
            example:
              "Mixtral 8x7B에서 8개 중 2개(25%)를 지우면 평균 점수가 2.9점, 4개(50%)를 지우면 7.1점 떨어졌다.",
            boundary:
              "몇 개를 지울지는 아래의 expert importance estimation이 정하며, 실제로 많이 쓰이는 expert를 잘못 지우면 손실이 가파르게 커진다.",
          },
        ]}
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="expert-importance" className="scroll-mt-20">
          Expert를 지우기 전에, 얼마나 쓰이는가
        </h3>
        <p>
          MoE의 expert는 channel이나 head와 달리 서로 대칭이 아니다. 어느 token을 어느 expert로 보낼지 router가 정하다 보니 expert마다 실제로 처리하는 token 비율이 크게 벌어지는데, 이 비율이 지워도 되는 expert를 찾는 첫 신호다. 여기에 출력 유사도나, 지웠을 때 늘어나는 loss까지 더하면 pruning 우선순위가 나오고, expert importance estimation이 바로 이 계산을 한다.
        </p>
        <p>
          이를테면 expert 8개 중 2개가 router에게서 각각 token의 40% 이상을 받는다면, 나머지 6개는 합쳐도 20% 이하이고 평균으로는 많아야 3.3% 남짓을 받는다. 먼저 pruning 후보에 오르는 것은 이 6개이며, 그중에서도 다른 expert와 출력이 겹치는 것이 우선순위 위쪽으로 간다.
        </p>
        <p>
          이 신호가 하나로 정해져 있는 것은 아니다. 계산 비용만 보면 routing 빈도를 세는 쪽이 가볍지만, 드물게 불려도 결정적인 순간을 맡는 expert를 놓칠 수 있다. 그래서 실제 방법들은 특정 task·calibration data에서 expert를 지웠을 때 늘어나는 loss까지 함께 본다.
        </p>
      </div>

      <div className="not-prose mt-6 grid gap-4 lg:grid-cols-2">
        <div id="paper-attention-head-pruning" className="scroll-mt-24">
          <CitationBlock
            source="Are Sixteen Heads Really Better than One?"
            citeKey={1}
            href="https://arxiv.org/abs/1905.10650"
          >
            <strong>문제:</strong> 학습 때 head를 여럿 쓴 모델이 추론 때도 그 head가 모두 필요한지. <strong>기여:</strong> Greedy pruning으로
            WMT en-de는 head 20%, BERT는 40%까지 제거해도 성능 저하가 크지 않음을 보임. <strong>전제:</strong> 논문의 model·task·pruning
            절차. <strong>근거 범위:</strong> 해당 실험의 head 제거 비율과
            성능 측정. <strong>과장 금지:</strong> 이 비율이 모든 model·task에 그대로 옮겨 간다는 뜻은 아니다.
          </CitationBlock>
        </div>
        <div id="paper-shortgpt-layer-pruning" className="scroll-mt-24">
          <CitationBlock
            source="ShortGPT: Layers in Large Language Models are More Redundant Than You Expect"
            citeKey={2}
            href="https://arxiv.org/abs/2403.03853"
          >
            <strong>문제:</strong> LLM layer가 실제로 얼마나 redundant한지.{" "}
            <strong>기여:</strong> 입출력 유사도로 정의한 Block Influence
            점수로 layer를 지워 LLaMA2-13B에서 25% 제거·MMLU 52.2 유지,
            LLaMA3.1-8B에서 최대 1.49배 속도 향상을 보임.{" "}
            <strong>전제:</strong> 논문의 model·benchmark·pruning 비율.{" "}
            <strong>근거 범위:</strong> 해당 model family의 layer 제거
            실험. <strong>과장 금지:</strong> 어느 model이든 같은 비율에서 같은 성능을 지킨다는 뜻은 아니다.
          </CitationBlock>
        </div>
        <div id="paper-moe-expert-pruning" className="scroll-mt-24 lg:col-span-2">
          <CitationBlock
            source="Not All Experts are Equal: Efficient Expert Pruning and Skipping for Mixture-of-Experts Large Language Models"
            citeKey={3}
            href="https://arxiv.org/abs/2402.14800"
          >
            <strong>문제:</strong> MoE model의 거대한 parameter를 배포
            가능하게 줄이면서 성능을 지키는 법. <strong>기여:</strong>{" "}
            Task-agnostic·task-specific expert importance를 계산해 Mixtral
            8x7B에서 expert 2개 제거 시 2.9점, 4개 제거 시 7.1점 하락에
            그치는 pruning·skipping 방법을 제시. <strong>전제:</strong>{" "}
            논문의 model·evaluation task 조건. <strong>근거 범위:</strong>{" "}
            해당 MoE model의 post-training expert pruning 실험.{" "}
            <strong>과장 금지:</strong> 모든 MoE architecture·routing 방식에서 하락 폭이 같다고 보장하지 않는다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
