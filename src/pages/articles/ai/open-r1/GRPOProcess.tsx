import ExplainedFormula from "@/components/ui/explained-formula";
import OnlineLoopViz from "./viz/OnlineLoopViz";
import ClipSurrogateViz from "./viz/ClipSurrogateViz";
import LossAggregationViz from "./viz/LossAggregationViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function GRPOProcess({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="grpo-process" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        GRPO는 현재 정책이 같은 질문에 내놓은 응답끼리 비교한다
      </h2>

      <OnlineLoopViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Group Relative Policy Optimization(GRPO)은 prompt 하나에서 현재 policy로 completion 여러 개를 sampling한다. Reward를 계산한 뒤에는 같은 group 안에서 상대적으로 좋은 completion의 log-probability를 높인다.
        </p>
        <p className="leading-8">
          PPO처럼 따로 learned value model을 두지 않는다는 점이 눈에 띈다. 다만 rollout, verification, policy log-probability를 계산하는 비용은 그대로 남는다.
        </p>
      </div>

      <div
        id="paper-deepseekmath-grpo"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          핵심 논문 · DeepSeekMath의 GRPO
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          DeepSeekMath가 풀려던 것은 PPO에서 prompt마다 value model을 함께 학습하느라 드는 메모리와 계산 부담이었다. 같은 prompt에서 output을 여러 개 뽑고 group reward의 평균을 baseline 삼아, 별도 critic 없이 상대 advantage를 만든다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문은 DeepSeekMath 7B와 수학 data·reward 조건에서 이 방법을 평가했다. GRPO만 붙이면 어떤 base model과 domain에서든 같은 reasoning gain이 난다고 말할 근거는 없다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://arxiv.org/abs/2402.03300"
          target="_blank"
          rel="noreferrer"
        >
          원 논문의 group-relative baseline과 실험 조건 보기
        </a>
      </div>

      <ExplainedFormula
        question="서로 난도가 다른 prompt에서 reward를 어떻게 상대 신호로 바꾸는가?"
        idea={
          <>
            같은 prompt에서 뽑은 reward G개의 평균을 기준으로, completion마다 group보다 얼마나 나은지 계산한다. Standard deviation으로 나누면 scale은 맞지만 prompt difficulty bias가 생길 수 있어, 지금의 TRL은 이를 끄거나 batch-level scaling을 고를 수 있게 한다.
          </>
        }
        formula={String.raw`\widehat A_i=\frac{r_i-\overline r}{s_r+\varepsilon},\qquad \overline r=\frac1G\sum_{j=1}^{G}r_j`}
        annotatedFormula={String.raw`\underbrace{\widehat A_i}_{\text{상대 advantage}}=\frac{\overbrace{r_i-\overline r}^{\text{group 평균보다 나은 정도}}}{\underbrace{s_r+\varepsilon}_{\text{group reward 퍼짐}}},\qquad \underbrace{\overline r=\frac1G\sum_{j=1}^{G}r_j}_{\text{같은 prompt 평균 reward}}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{\widehat A_i}_{\substack{\text{상대}\\[2pt]\text{advantage}}}=\frac{\overbrace{r_i-\overline r}^{\substack{\text{group 평균보다}\\[2pt]\text{나은 정도}}}}{\underbrace{s_r+\varepsilon}_{\text{group reward 퍼짐}}},\\[8pt]\underbrace{\overline r=\frac1G\sum_{j=1}^{G}r_j}_{\text{같은 prompt 평균 reward}}\end{gathered}`}
        operations={[
          { expression: String.raw`\overline r=\frac1G\sum_{j=1}^{G}r_j`, annotation: ["같은 prompt에서 뽑은 G개 completion의", "평균 reward가 value function 대신", "그 문제의 난도 기준선이 된다"] },
          { expression: String.raw`r_i-\overline r`, annotation: ["평균보다 나은 completion은 양수,", "못한 completion은 음수 신호"] },
          { expression: String.raw`s_r+\varepsilon`, annotation: ["group 표준편차로 나눠 scale을 맞춤", "prompt 난도 bias가 생길 수 있어", "TRL은 끄거나 batch scaling 선택 가능"] },
        ]}
        terms={[
          {
            symbol: "G",
            name: "group size",
            description: "같은 prompt에서 sampling한 completion의 개수다.",
          },
          {
            symbol: "r_i",
            name: "completion reward",
            description:
              "reward가 여럿이면 정해 둔 aggregation을 거쳐 i번째 completion이 받은 값이다.",
          },
          {
            symbol: "\\overline r,s_r",
            name: "group 통계",
            description: "같은 prompt reward의 평균과 표준편차다.",
          },
          {
            symbol: "\\widehat A_i",
            name: "relative advantage",
            description:
              "Group 평균보다 높은 completion은 양수, 낮은 completion은 음수가 된다.",
          },
        ]}
        assumptions={[
          "Reward는 sequence 단위로 주어지고, group 안의 completion은 같은 prompt를 공유한다.",
          "reward가 모두 같으면 분별할 신호가 없으므로 zero-std group의 비율을 따로 추적한다.",
        ]}
        interpretation="GRPO는 절대 난도를 맞히는 value function 대신 같은 문제의 후보끼리 견준다. Group이 전부 맞거나 전부 틀리면 update에 쓸 상대 정보가 거의 없다."
      />
      <div className="not-prose my-4">
        <CodeViewButton
          label="TRL GRPOTrainer — advantage 계산"
          onClick={() => onCodeRef("grpo-advantage", codeRefs["grpo-advantage"])}
        />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>행동의 상대적 이점을 구한 뒤 정책을 얼마나 바꿀지 정한다</h3>
      </div>

      <ClipSurrogateViz />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-8">
          Rollout을 만든 old policy와 update할 policy의 token probability 비율을 쓰면, probability가 이미 크게 달라진 token이 update를 지배하지 않게 clipping할 수 있다.
        </p>
        <p className="leading-8">
          Reference policy에 대한 KL penalty도 고를 수 있다. 다만 지금 TRL의 기본 <code>beta</code>는 0이므로 “GRPO에는 늘 KL이 들어간다”고 일반화하면 안 된다. DeepSeek-R1이 보고한 설정과 library default는 구분해야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="Relative advantage를 policy token의 update로 어떻게 전달하는가?"
        idea={
          <>
            새 policy와 rollout policy의 probability ratio에 advantage를 곱하고, ratio를 신뢰 구간 밖으로 밀어 얻는 추가 이득은 clip한다. 아래 식은 token 하나의 핵심 surrogate이며, 전체 loss는 유효한 completion token에 대해 aggregation한다.
          </>
        }
        formula={String.raw`\begin{aligned}
u_{i,t}&=\rho_{i,t}\widehat A_i\\
c_{i,t}&=\operatorname{clip}(\rho_{i,t},1-\epsilon,1+\epsilon)\widehat A_i\\
\ell_{i,t}&=\min(u_{i,t},c_{i,t})
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
u_{i,t}&=\underbrace{\rho_{i,t}}_{\text{새/rollout 확률비}}\underbrace{\widehat A_i}_{\text{completion 신호}}\\
c_{i,t}&=\underbrace{\operatorname{clip}(\rho_{i,t},1-\epsilon,1+\epsilon)}_{\text{신뢰 구간 안 ratio}}\widehat A_i\\
\ell_{i,t}&=\underbrace{\min(u_{i,t},c_{i,t})}_{\text{보수적인 쪽 선택}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}u_{i,t}=\underbrace{\rho_{i,t}}_{\substack{\text{새/rollout}\\[2pt]\text{확률비}}}\;\underbrace{\widehat A_i}_{\substack{\text{completion}\\[2pt]\text{신호}}}\\[9pt]c_{i,t}\\[8pt]=\underbrace{\operatorname{clip}(\rho_{i,t},1-\epsilon,1+\epsilon)}_{\text{신뢰 구간 안 ratio}}\widehat A_i\\[9pt]\ell_{i,t}=\underbrace{\min(u_{i,t},c_{i,t})}_{\text{보수적인 쪽 선택}}\end{gathered}`}
        operations={[
          { expression: String.raw`\rho_{i,t}\widehat A_i`, annotation: ["completion의 advantage를 그 안의", "모든 token에 같은 부호로 전달하고", "확률비만큼 키우거나 줄인다"] },
          { expression: String.raw`\operatorname{clip}(\rho_{i,t},1-\epsilon,1+\epsilon)`, annotation: ["ratio를 1±ε 밖으로 밀어도", "이득이 더 늘지 않게 자른다"] },
          { expression: String.raw`\min(u_{i,t},c_{i,t})`, annotation: ["둘 중 작은 값을 써서 한 rollout", "batch로 policy가 멀리 가지 않게 함", "구현 loss는 이 값의 음수"] },
        ]}
        terms={[
          {
            symbol: "\\rho_{i,t}",
            name: "policy ratio",
            description:
              "πθ(token|prefix)를 rollout old policy의 확률로 나눈 값이다.",
          },
          {
            symbol: "\\widehat A_i",
            name: "sequence advantage",
            description:
              "해당 completion의 reward에서 만든 신호가 completion token에 전달된다.",
          },
          {
            symbol: "\\epsilon",
            name: "clip radius",
            description:
              "rollout batch 하나로 policy ratio를 얼마나 멀리 움직일지 제한한다.",
          },
          {
            symbol: "\\ell_{i,t}",
            name: "token surrogate",
            description:
              "최대화할 clipped contribution이며, 구현 loss에서는 음수를 취한다.",
          },
          {
            symbol: "u_{i,t},c_{i,t}",
            name: "원래 항과 clipped 항",
            description:
              "Policy ratio를 그대로 쓴 contribution과, trust region으로 제한한 contribution이다.",
          },
        ]}
        assumptions={[
          "update iteration을 여러 번 도는 동안 rollout policy와 training policy가 달라질 수 있는 clipped 형태다.",
          "Length normalization, KL term, importance-sampling correction은 구현과 loss_type에 따라 달라진다.",
        ]}
        interpretation="GRPO라는 이름이 같아도 advantage scaling, token aggregation, clip, KL 설정이 다르면 update는 달라진다. 그러니 알고리즘 이름보다 실제 trainer version과 config를 기록한다."
      />
      <div className="not-prose my-4">
        <CodeViewButton
          label="TRL GRPOTrainer — clipped surrogate loss"
          onClick={() => onCodeRef("grpo-clipped-loss", codeRefs["grpo-clipped-loss"])}
        />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>긴 풀이에서는 손실을 정규화하는 방식도 학습에 영향을 준다</h3>
      </div>

      <LossAggregationViz />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-8">
          처음의 sample-level aggregation이 response length bias를 만들 수 있다는 후속 분석이 나오자, DAPO는 group 전체의 active token 수로 나누는 token-level aggregation을, Dr. GRPO는 고정한 최대 길이로 나누는 방식을 내놓았다. 지금의 TRL 문서도 여러 <code>loss_type</code>을 구분하므로, 과거 recipe와 최신 default를 같은 GRPO로 뭉뚱그리지 않는다.
        </p>

        <h3>응답을 만들 때와 학습할 때 계산한 확률이 다를 수 있다</h3>
        <p className="leading-8">
          vLLM이 sampling한 token의 log-probability와 training framework가 다시 계산한 값은 kernel, precision, 구현 차이 때문에 어긋나기 쉽다. 그러면 이름은 on-policy라도 실제 update에는 distribution mismatch가 생긴다.
        </p>
        <p className="leading-8">
          지금 TRL은 이 차이와 importance-sampling ratio를 metric으로 보여 주고 correction option도 둔다. Reward curve만 보지 말고 sampler와 trainer의 log-probability 차이를 함께 본다.
        </p>
      </div>

      <div
        id="paper-dapo"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          후속 핵심 논문 · DAPO와 long-CoT loss
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          DAPO가 문제 삼은 것은 original GRPO의 sample별 길이 정규화였는데, 이 정규화가 긴 completion의 token contribution을 다르게 만든다는 것이다. 논문은 전체 active token으로 loss를 정규화하고 dynamic sampling과 clip 설계를 함께 제안했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          현재 TRL 문서가 <code>dapo</code>를 기본 loss type으로 두는 것은 library의 지금 선택이다. DeepSeekMath 원 논문의 GRPO와 같은 objective로 보면 안 되며, DAPO 결과도 논문의 model·task·system 조건 안에서 읽어야 한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://arxiv.org/abs/2503.14476"
          target="_blank"
          rel="noreferrer"
        >
          DAPO의 token-level normalization과 ablation 보기
        </a>
      </div>

      <div
        id="standard-trl-grpo"
        className="not-prose my-8 scroll-mt-24 border-l border-border pl-4"
      >
        <p className="text-xs font-bold text-foreground">
          공식 문서 · 현재 TRL GRPOTrainer
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          현재 공식 문서는 <code>loss_type</code>, reward scaling, KL coefficient, token 또는 sequence importance sampling, vLLM correction을 각각 설정값으로 드러낸다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          “GRPO를 썼다”는 기록만으로는 실행을 재현할 수 없으므로, 설치한 TRL commit과 설정을 run artifact로 함께 남긴다. 공식 문서가 뒷받침하는 범위는 지금 API의 의미까지이며, 특정 조합의 품질이 낫다고 보장하는 benchmark는 아니다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://huggingface.co/docs/trl/grpo_trainer"
          target="_blank"
          rel="noreferrer"
        >
          현재 loss type과 vLLM mismatch 설정 보기
        </a>
      </div>
    </section>
  );
}
