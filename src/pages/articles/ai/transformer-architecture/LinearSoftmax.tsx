import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import OutputContractViz from "./viz/OutputContractViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OUTPUT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function LinearSoftmax() {
  return (
    <section id="output-head" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        은닉 상태에서 어휘별 점수를 구하고 다음 토큰을 고른다
      </h2>

      <ShortExplainer spec={OUTPUT_HEAD_SHORT} />

      <OutputContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Decoder language model의 LM head는 각 position의 d_model hidden state를
          vocabulary 크기의 logits로 투영한다. Training에서는 정답 next token의
          likelihood를 높인다.
        </p>
        <p className="leading-8">
          Inference에서는 정답이 주어지지 않는다. 이때 개입하는
          temperature·top-k·top-p는 학습된 model weight가 아니라 logits를 token으로
          바꾸는 decoding policy이다.
        </p>
        <p>
          Input IDs가 <code>[BOS, 나는, 간다]</code>라면 next-token target은 한 칸
          이동한 <code>[나는, 간다, EOS]</code>다. Causal attention mask는 각 위치가
          미래 input을 읽지 못하게 하고, loss mask는 prompt·padding처럼 채점하지
          않을 target을 제외한다. 두 mask는 shape가 비슷해도 서로 다른 질문에
          답한다.
        </p>
      </div>

      <ExplainedFormula
        question="Causal language model은 어떤 token을 target으로 삼아 sequence loss를 계산하는가?"
        idea={
          <>
            Position t의 hidden state로 vocabulary logits를 만들고, 이전 token
            y&lt;t가 주어진 상태에서 실제 다음 token y*t의 negative
            log-probability를 더한다. Padding·prompt token을 학습하지 않으려면
            loss mask가 별도로 필요하다.
          </>
        }
        formula={String.raw`\begin{aligned}z_t&=h_tW_{\mathrm{vocab}}+b\\p_t&=\operatorname{softmax}(z_t)\\\mathcal L&=-\sum_t m_t\log p_t(y_t^*)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{z_t}_{\text{vocabulary별 score}}&=\underbrace{h_t}_{\text{위치 t 최종 표현}}W_{\mathrm{vocab}}+b\\p_t&=\underbrace{\operatorname{softmax}(z_t)}_{\text{다음 token 분포}}\\\mathcal L&=-\sum_t \underbrace{m_t}_{\text{학습할 target만 1}}\log \underbrace{p_t(y_t^*)}_{\text{실제 다음 token 확률}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          \underbrace{z_t}_{\text{vocabulary별 score}}\\[9pt]
          =\underbrace{h_t}_{\text{위치 t 최종 표현}}W_{\mathrm{vocab}}+b\\[11pt]
          p_t=\underbrace{\operatorname{softmax}(z_t)}_{\text{다음 token 분포}}\\[11pt]
          \mathcal L=-\sum_t \underbrace{m_t}_{\text{학습할 target만 1}}\\[8pt]
          \log \underbrace{p_t(y_t^*)}_{\text{실제 다음 token 확률}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`h_tW_{\mathrm{vocab}}+b`, annotation: ["position t의 d_model 표현을", "vocabulary 크기의 logit으로 투영"] },
          { expression: String.raw`\operatorname{softmax}(z_t)`, annotation: ["y<t가 주어졌을 때 다음 token으로", "올 후보들의 합이 1인 분포"] },
          { expression: String.raw`-\sum_t m_t\log p_t(y_t^*)`, annotation: ["label shift한 정답 y*_t의 NLL을 합산", "padding·prompt는 loss mask로 제외", "attention mask와는 다른 mask"] },
        ]}
        terms={[
          {
            symbol: "h_t",
            name: "final hidden state",
            description: "t번째 position의 d_model representation이다.",
          },
          {
            symbol: "z_t",
            name: "vocabulary logits",
            description: "정규화 전의 vocabulary별 real-valued score이다.",
          },
          {
            symbol: "y_t^*",
            name: "target next token",
            description:
              "Label shift 뒤 현재 position이 예측해야 하는 정답 token ID이다.",
          },
          {
            symbol: "m_t",
            name: "loss mask",
            description:
              "해당 target을 objective에 포함하면 1, 무시하면 0인 weight이다.",
          },
        ]}
        assumptions={[
          "Decoder-only next-token objective를 설명했다. Encoder classifier와 seq2seq decoder head는 target 계약이 다르다.",
          "실제 kernel은 full probability tensor를 저장하지 않고 fused log-softmax·NLL을 계산할 수 있다.",
        ]}
        interpretation="Attention mask는 model이 읽을 위치를, loss mask는 gradient를 낼 target을 정한다. 두 mask를 혼동하면 prompt token 학습이나 padding loss 같은 오류가 생긴다."
      />

      <ExplainedFormula
        question="Label smoothing은 정답 token의 log-probability를 최대화하는 목표를 어떻게 바꾸는가?"
        idea={
          <>
            One-hot target은 정답에 확률 1, 나머지 모든 token에 0을 요구해
            모델이 정답 logit을 무한히 키우도록 유도한다. Label smoothing은
            정답에는 1보다 살짝 작은 확률만 남기고, 덜어낸 ε을 정답을 포함한 K개 token 전체에
            균등하게 나눠줘 모델이 유한한 확신에서 멈추게 만든다.
          </>
        }
        formula={String.raw`q'(k)=(1-\epsilon)\cdot\mathbf 1[k=y^*]+\frac{\epsilon}{K},\qquad \mathcal L_{\mathrm{ls}}=-\sum_k q'(k)\log p(k)`}
        annotatedFormula={String.raw`q'(k)=\underbrace{(1-\epsilon)\cdot\mathbf 1[k=y^*]}_{\text{정답 token에 1보다 살짝 작은 확률}}+\underbrace{\frac{\epsilon}{K}}_{\text{정답 포함 모든 token에 균등 분산}}`}
        mobileFormula={String.raw`\begin{gathered}
          q'(k)\\[2pt]
          =\underbrace{(1-\epsilon)\cdot\mathbf 1[k=y^*]}_{\text{정답 token에 1보다 살짝 작은 확률}}\\[9pt]
          {}+\underbrace{\frac{\epsilon}{K}}_{\text{정답 포함 모든 token에 균등 분산}}
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`(1-\epsilon)\cdot\mathbf 1[k=y^*]`,
            annotation: ["정답 token에는", "1에서 조금 깎은 확률만 할당"],
          },
          {
            expression: String.raw`\epsilon/K`,
            annotation: ["남은 확률 질량을", "vocabulary 전체에 균등하게 분산"],
          },
          {
            expression: String.raw`-\sum_k q'(k)\log p(k)`,
            annotation: [
              "soft target과 model 확률 사이의",
              "cross-entropy를 그대로 계산",
            ],
          },
        ]}
        terms={[
          {
            symbol: String.raw`\epsilon`,
            name: "smoothing 강도",
            description:
              "정답 확률에서 덜어내 정답을 포함한 전체 token에 나눠줄 양이다. 원 논문은 0.1을 쓴다.",
          },
          {
            symbol: "K",
            name: "vocabulary 크기",
            description: "확률을 분산시킬 대상이 되는 전체 token 종류 수이다.",
          },
          {
            symbol: "q'(k)",
            name: "smoothed target",
            description: "One-hot 대신 학습에 실제로 쓰는 soft target 분포이다.",
          },
        ]}
        assumptions={[
          "Perplexity(정답 log-probability 자체)는 label smoothing 때문에 오히려 나빠질 수 있다. 목적이 perplexity 최소화가 아니라 calibration과 downstream 품질(BLEU 등) 개선이기 때문이다.",
        ]}
        interpretation="정답을 완벽히 맞혀도 loss가 0이 되지 않으므로, 모델은 정답 logit을 무한히 키우려 하지 않고 유한한 값에서 멈춘다. 그 결과 확률 분포가 덜 뾰족해져, 정답이 아닌 다른 그럴듯한 후보의 확률을 완전히 0으로 밀어내지 않는다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Input embedding과 output projection의 weight를 공유하는 weight tying도
          흔하지만 필수는 아니고, vocabulary가 커지면 LM head
          parameter·communication·softmax 비용도 커진다. 교차 엔트로피와
          log-sum-exp를 안정적으로 계산하는 방법은
          <Link to="/cs/ai/cross-entropy"> 교차 엔트로피 글</Link>에서 자세히
          다룬다.
        </p>
      </div>
    </section>
  );
}
