import ExplainedFormula from "@/components/ui/explained-formula";
import EvaluationContractViz from "./viz/EvaluationContractViz";
import EvalUncertaintyViz from "./viz/EvalUncertaintyViz";

export default function Evaluation() {
  return (
    <section id="evaluation" data-teach-level="evidence" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        풀이 점수는 모델 외에 어떤 조건에 따라 달라질까?
      </h2>

      <EvaluationContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Open-R1은 LightEval과 vLLM으로 AIME, MATH-500, GPQA Diamond, LiveCodeBench 등을 평가한다. 다만 checkpoint와 최종 score만 적어서는 같은 실험이 재현되지 않는다.
        </p>
        <p className="leading-8">
          Reasoning model은 temperature, max token, prompt당 sample 수에 민감하다. AIME처럼 문항이 적은 benchmark는 반복 sampling에 따른 variance도 크다.
        </p>
        <p className="leading-8">
          Open-R1 README는 DeepSeek-R1 report가 benchmark마다의 sample 수를 다 밝히지 않았다고 지적한다. 그러면서 reproduction에서는 AIME 64회, MATH-500 4회, GPQA 8회, LiveCodeBench 16회처럼 서로 다른 수를 공개했다.
        </p>
        <p className="leading-8">
          따라서 표의 <em>pass@1</em> 추정값을 greedy decoding 한 번의 accuracy와 같다고 보면 안 된다. 공개한 sampling protocol 전체의 결과이기 때문이다.
        </p>
      </div>

      <ExplainedFormula
        question="Prompt마다 여러 completion을 sampling한 pass@1 추정값은 어떻게 계산하는가?"
        idea={
          <>
            problem마다 서로 독립인 completion을 K개 sampling하고, verifier가 맞다고 판정했는지를 나타내는 indicator를 평균한다. 이 값은 deterministic decode 한 번의 결과가 아니라 그 sampling distribution의 성공 확률을 Monte Carlo로 추정한 것이다.
          </>
        }
        formula={String.raw`\begin{aligned}
c_{n,k}&=\mathbf 1[V(q_n,o_{n,k})=1]\\
\widehat{\mathrm{pass@1}}&=\frac1{NK}\sum_{n=1}^{N}\sum_{k=1}^{K}c_{n,k}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
c_{n,k}&=\underbrace{\mathbf 1[V(q_n,o_{n,k})=1]}_{\text{verifier 통과면 1}}\\
\widehat{\mathrm{pass@1}}&=\underbrace{\frac1{NK}}_{\text{전체 sample 수로 나눔}}\underbrace{\sum_{n=1}^{N}\sum_{k=1}^{K}c_{n,k}}_{\text{통과한 completion 수}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}c_{n,k}=\underbrace{\mathbf 1[V(q_n,o_{n,k})=1]}_{\text{verifier 통과면 1}}\\[9pt]\widehat{\mathrm{pass@1}}\\[8pt]=\underbrace{\frac1{NK}}_{\substack{\text{전체 sample}\\[2pt]\text{수로 나눔}}}\;\underbrace{\sum_{n=1}^{N}\sum_{k=1}^{K}c_{n,k}}_{\substack{\text{통과한}\\[2pt]\text{completion 수}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\mathbf 1[V(q_n,o_{n,k})=1]`, annotation: ["n번째 문제의 k번째 completion을", "parser·test로 채점해 맞으면 1, 아니면 0"] },
          { expression: String.raw`\frac1{NK}\sum_{n=1}^{N}\sum_{k=1}^{K}c_{n,k}`, annotation: ["문제마다 K개를 sampling해 평균한", "sampling 분포의 성공 확률 추정", "AIME는 K=64회, MATH-500은 4회"] },
        ]}
        terms={[
          {
            symbol: "N",
            name: "problem 수",
            description: "해당 benchmark revision에 든 평가 문제 수다.",
          },
          {
            symbol: "K",
            name: "samples per problem",
            description:
              "같은 prompt에서 설정한 temperature·top-p로 뽑은 completion 수다.",
          },
          {
            symbol: "V",
            name: "evaluation verifier",
            description:
              "Answer parser, math equivalence, code tests로 정답 여부를 판정한다.",
          },
          {
            symbol: "\\mathbf 1[\\cdot]",
            name: "correct indicator",
            description: "Verifier가 정답이라 판정하면 1, 아니면 0이다.",
          },
          {
            symbol: "c_{n,k}",
            name: "sample별 판정",
            description:
              "n번째 문제의 k번째 completion이 verifier를 통과했는지 저장한 0/1 값이다.",
          },
        ]}
        assumptions={[
          "Completion sample이 정해 둔 policy와 sampling protocol에서 나왔고, 문제마다 weighting이 같다.",
          "Verifier error와 problem contamination은 이 통계식 밖에서 따로 audit한다.",
        ]}
        interpretation="K를 늘리면 추정 variance는 줄일 수 있지만 policy가 바뀌지는 않는다. Score를 비교할 때는 K·temperature·top-p·max token과 verifier를 함께 고정해야 한다."
      />

      <EvalUncertaintyViz />

      <ExplainedFormula
        question="작은 benchmark의 accuracy uncertainty는 어떻게 함께 표시할까?"
        idea={
          <>
            독립 Bernoulli 근사를 쓰면 success probability의 표준오차를 대략 계산할 수 있다. 같은 problem의 sample 여럿은 cluster dependence가 있으므로, 실제 보고에서는 problem 단위 bootstrap이 더 알맞을 수 있다.
          </>
        }
        formula={String.raw`\operatorname{SE}(\widehat p)\approx\sqrt{\frac{\widehat p(1-\widehat p)}{N_{\mathrm{eff}}}}`}
        annotatedFormula={String.raw`\underbrace{\operatorname{SE}(\widehat p)}_{\text{accuracy 흔들림}}\approx\sqrt{\frac{\overbrace{\widehat p(1-\widehat p)}^{\text{한 문제 성패 분산}}}{\underbrace{N_{\mathrm{eff}}}_{\text{독립 관측 수}}}}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{\operatorname{SE}(\widehat p)}_{\substack{\text{accuracy}\\[2pt]\text{흔들림}}}\approx\sqrt{\frac{\overbrace{\widehat p(1-\widehat p)}^{\text{한 문제 성패 분산}}}{\underbrace{N_{\mathrm{eff}}}_{\text{독립 관측 수}}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\widehat p(1-\widehat p)`, annotation: ["맞음/틀림 Bernoulli 하나의 분산", "accuracy가 0.5 근처일 때 가장 큼"] },
          { expression: String.raw`N_{\mathrm{eff}}`, annotation: ["같은 문제의 K개 sample은 서로 닮아", "독립 관측으로 세면 과대평가", "AIME라면 30×K개가 아니라 문항 30개 쪽에 가까움"] },
          { expression: String.raw`\sqrt{\frac{\widehat p(1-\widehat p)}{N_{\mathrm{eff}}}}`, annotation: ["p̂=0.5, N_eff=30이면 √(0.25/30)≈0.09", "몇 문제 차이가 오차 안에 들 수 있음"] },
        ]}
        terms={[
          {
            symbol: "\\widehat p",
            name: "측정 accuracy",
            description:
              "고정한 sampling·verifier protocol에서 관측한 성공 비율이다.",
          },
          {
            symbol: "N_{\\mathrm{eff}}",
            name: "effective sample size",
            description: "독립성과 반복 구조를 고려한 유효 관측 수다.",
          },
          {
            symbol: "\\operatorname{SE}",
            name: "표준오차",
            description:
              "같은 평가를 되풀이했을 때 추정값이 흔들리는 폭의 근사치다.",
          },
        ]}
        assumptions={[
          "단순한 식은 독립 Bernoulli 근사여서, 같은 problem의 completion K개 사이의 correlation을 저절로 처리하지 않는다.",
          "정확히 비교하려면 problem-level bootstrap이나 반복 seed 결과를 쓴다.",
        ]}
        interpretation="AIME 30문항에서는 몇 문제 차이가 큰 폭으로 보일 수 있다. 평균 score만 늘어놓지 말고 repeated run이나 confidence interval, failure count를 함께 보여 준다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>같은 정확도를 얻는 데 드는 추론 비용을 비교한다</h3>
        <p className="leading-8">
          Held-out accuracy가 좋아져도 output이 지나치게 길어지거나 invalid answer, verifier timeout, serving cost가 늘기도 한다.
        </p>
        <p className="leading-8">
          Problem마다 output token, time-to-answer, parse failure, accuracy를 함께 보면, 정확도가 같을 때 더 짧고 안정적인 policy를 가려낼 수 있다. Response length가 늘었다고 reasoning 능력이 늘었다고 읽지는 않는다.
        </p>

        <h3>학습 결과와 실제 서비스 성능을 따로 검증한다</h3>
        <p className="leading-8">
          Training evaluation을 통과한 뒤에도 production chat template, stop token, quantization, runtime이 generation distribution을 바꿀 수 있다.
        </p>
        <p className="leading-8">
          배포할 artifact에서 같은 golden set과 parser를 다시 돌리고 TTFT, TPOT, cost를 잰다. Tensor parallel이나 scheduler 같은 운영 최적화는
          <a href="/cs/ai/llm-serving-ops">LLM 서빙 운영</a>에서 이어진다.
        </p>
      </div>

      <div
        id="standard-open-r1-evaluation"
        className="not-prose my-8 scroll-mt-24 border-l border-border pl-4"
      >
        <p className="text-xs font-bold text-foreground">
          공식 구현 · Open-R1 evaluation recipe
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          지금 저장소에는 task와 model을 지정해 evaluation을 돌리는 명령과 LightEval 기반 구성이 있다. 이 명령은 score 비교의 출발점이다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          같은 estimand를 재려면 benchmark revision, prompt template, sampling 횟수, parser를 함께 고정한다. 공개 score는 그 protocol의 결과일 뿐, greedy 한 번의 정확도나 production latency를 대신하지 않는다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://github.com/huggingface/open-r1#evaluating-models"
          target="_blank"
          rel="noreferrer"
        >
          공식 evaluation 명령과 task 구성 보기
        </a>
      </div>
    </section>
  );
}
