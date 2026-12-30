import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DPO_HEAD_SHORT } from "../dpo/viz/sectionHeads.shorts";

export default function DPO() {
  return (
    <section id="dpo" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        DPO는 두 응답 중 어느 쪽을 선호하는지 손실 함수에 직접 반영한다
      </h2>

      <ShortExplainer spec={DPO_HEAD_SHORT} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          Direct Preference Optimization(DPO)은 PPO-RLHF의 두 단계를 하나의
          pairwise classification loss로 바꾼다. 별도 reward model을 학습하고 그
          점수를 online으로 최대화하는 단계를 합친 것이다.
        </p>
        <p className="leading-7">
          출발점은 KL-regularized reward objective의 optimal policy를 reward에 대해
          다시 쓰는 것이다. 이 관계를 Bradley–Terry preference model에 대입하면
          prompt마다 생기는 partition function이 chosen과 rejected의 차이에서
          상쇄된다.
        </p>
      </div>

      <ExplainedFormula
        question="왜 Bradley–Terry 식에 대입하면 prompt마다 있는 partition function Z(x)가 사라질까?"
        idea={<>KL-regularized reward maximization(<code>E[r]−β·KL(π‖π_ref)</code>)의 optimal policy는 <code>π*(y|x) ∝ π_ref(y|x)·exp(r(x,y)/β)</code> 형태로 closed-form이다. 이를 r(x,y)에 대해 풀어 Bradley–Terry 식에 같은 prompt의 두 response로 각각 대입하면, 두 식에 똑같이 더해진 β·log Z(x) 항이 뺄셈에서 사라진다.</>}
        formula={String.raw`\pi^*(y\mid x)=\frac{1}{Z(x)}\pi_{ref}(y\mid x)\exp\!\Big(\frac{r(x,y)}{\beta}\Big)\ \Longrightarrow\ r(x,y)=\beta\log\frac{\pi^*(y\mid x)}{\pi_{ref}(y\mid x)}+\beta\log Z(x)`}
        annotatedFormula={String.raw`\begin{aligned}
\pi^*(y\mid x)&=\underbrace{\frac{1}{Z(x)}\pi_{ref}(y\mid x)\exp\!\Big(\frac{r(x,y)}{\beta}\Big)}_{\text{KL-regularized reward maximization의 closed-form 해}}\\
r(x,y)&=\underbrace{\beta\log\frac{\pi^*(y\mid x)}{\pi_{ref}(y\mid x)}+\beta\log Z(x)}_{\text{양변에 log를 취해 }r\text{에 대해 정리}}\\
r(x,y_+)-r(x,y_-)&=\underbrace{\beta\log\frac{\pi^*(y_+\mid x)}{\pi_{ref}(y_+\mid x)}-\beta\log\frac{\pi^*(y_-\mid x)}{\pi_{ref}(y_-\mid x)}}_{\text{같은 }x\text{의 두 response를 빼면 }\beta\log Z(x)\text{가 상쇄}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\pi^*(y\mid x)\\[5pt]=\underbrace{\begin{gathered}\frac{1}{Z(x)}\pi_{ref}(y\mid x)\\[5pt]\exp\!\Big(\frac{r(x,y)}{\beta}\Big)\end{gathered}}_{\substack{\text{KL-regularized reward}\\[2pt]\text{maximization의 closed-form 해}}}\\[10pt]r(x,y)\\[5pt]=\underbrace{\begin{gathered}\beta\log\frac{\pi^*(y\mid x)}{\pi_{ref}(y\mid x)}\\[5pt]+\beta\log Z(x)\end{gathered}}_{\text{양변에 log를 취해 }r\text{에 대해 정리}}\\[10pt]r(x,y_+)-r(x,y_-)\\[5pt]=\underbrace{\begin{gathered}\beta\log\frac{\pi^*(y_+\mid x)}{\pi_{ref}(y_+\mid x)}\\[5pt]-\beta\log\frac{\pi^*(y_-\mid x)}{\pi_{ref}(y_-\mid x)}\end{gathered}}_{\substack{\text{같은 }x\text{의 두 response를 빼면}\\[3pt]\beta\log Z(x)\text{가 상쇄}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\begin{gathered}\frac{1}{Z(x)}\pi_{ref}(y\mid x)\\[4pt]\exp(r(x,y)/\beta)\end{gathered}`, annotation: ["reward가 클수록 exp 항이 커지고", "Z(x)가 확률 합을 1로 정규화"] },
          { expression: String.raw`\beta\log\frac{\pi^*}{\pi_{ref}}+\beta\log Z(x)`, annotation: ["양변에 log를 취해 exp를 풀고", "r을 policy log-ratio로 표현"] },
          { expression: String.raw`r(x,y_+)-r(x,y_-)`, annotation: ["같은 x의 두 response를 빼서", "공통 partition function 항을 소거"] },
        ]}
        terms={[
          { symbol: String.raw`\pi^*`, name: "이론적 optimal policy", description: "실제로 이 형태를 direct로 계산하지는 않고, 존재를 증명하는 데만 쓴다." },
          { symbol: "Z(x)", name: "partition function", description: "모든 가능한 y에 대한 합이며 계산할 수 없지만 y에는 의존하지 않는다." },
          { symbol: "r(x,y)", name: "알 수 없는 true reward", description: "직접 관측할 수 없는 이상적인 reward function이다." },
        ]}
        assumptions={["Reward maximization objective가 E[r]−β·KL(π‖π_ref) 형태이다.", "Bradley–Terry model이 p(y+≻y−|x)=σ(r(x,y+)−r(x,y−))로 성립한다."]}
        interpretation="핵심은 Z(x)가 y가 아니라 x에만 의존한다는 점이다. 그래서 같은 prompt 안에서 두 response의 r을 빼면 항상 사라진다. 이론적 π*를 학습 가능한 π_θ로 바꾸면 아래 최종 DPO loss가 된다."
      />

      <ExplainedFormula
        question="Chosen·rejected pair만으로 reference 대비 policy의 선호 방향을 어떻게 학습할까?"
        idea={<>각 response의 log probability가 아니라 policy가 reference보다 그 response를 얼마나 더 선호하게 됐는지, 곧 log-ratio를 비교한다. Chosen의 relative log-ratio가 rejected보다 클수록 sigmoid 안의 margin이 커진다.</>}
        formula={String.raw`\begin{aligned}r_\theta(x,y)&=\log\frac{\pi_\theta(y\mid x)}{\pi_{ref}(y\mid x)}\\\Delta_\theta&=r_\theta(x,y_+)-r_\theta(x,y_-)\\\mathcal L_{DPO}&=-\mathbb E_{\mathcal D}\log\sigma(\beta\Delta_\theta)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
r_+(x)
 &=\underbrace{\log\frac{\pi_\theta(y_+\mid x)}{\pi_{ref}(y_+\mid x)}}_{\text{chosen의 reference 대비 상승량}}\\
r_-(x)
 &=\underbrace{\log\frac{\pi_\theta(y_-\mid x)}{\pi_{ref}(y_-\mid x)}}_{\text{rejected의 reference 대비 상승량}}\\
\Delta_\theta
 &=\underbrace{r_+(x)-r_-(x)}_{\text{chosen 방향의 상대 margin}}\\
\mathcal L_{DPO}
 &=\underbrace{-\mathbb E_{\mathcal D}\log\sigma(\beta\Delta_\theta)}_{\text{chosen label의 logistic loss}}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned} r_+(x)  &=\underbrace{\log\frac{\pi_\theta(y_+\mid x)}{\pi_{ref}(y_+\mid x)}}_{\substack{\text{chosen의 reference}\\[2pt]\text{대비 상승량}}}\\[8pt]r_-(x)  &=\underbrace{\log\frac{\pi_\theta(y_-\mid x)}{\pi_{ref}(y_-\mid x)}}_{\substack{\text{rejected의 reference}\\[2pt]\text{대비 상승량}}}\\[8pt]\Delta_\theta  &=\underbrace{r_+(x)-r_-(x)}_{\substack{\text{chosen 방향의}\\[2pt]\text{상대 margin}}}\\[8pt]\mathcal L_{DPO}  &=\underbrace{-\mathbb E_{\mathcal D}\log\sigma(\beta\Delta_\theta)}_{\substack{\text{chosen label의}\\[2pt]\text{logistic loss}}} \end{aligned}`}
        operations={[
          { expression: String.raw`\pi_\theta(y)/\pi_{ref}(y)`, annotation: ["Response의 절대 likelihood가 아니라", "reference에서 변한 비율을 계산"] },
          { expression: String.raw`r_+-r_-`, annotation: ["Chosen과 rejected의 이동량을 빼", "공통 prompt normalization을 상쇄"] },
          { expression: String.raw`\beta\Delta_\theta`, annotation: ["Relative margin의", "preference update 민감도를 조절"] },
          { expression: String.raw`-\log\sigma(\beta\Delta_\theta)`, annotation: ["Chosen margin이 음수인 pair를", "큰 손실로 교정"] },
        ]}
        terms={[
          { symbol: String.raw`\pi_\theta`, name: "trainable policy", description: "Preference pair로 update되는 model이다." },
          { symbol: String.raw`\pi_{ref}`, name: "reference policy", description: "보통 SFT checkpoint를 고정한 기준 model이다." },
          { symbol: String.raw`\Delta_\theta`, name: "relative preference margin", description: "Reference 대비 chosen 쪽으로 이동한 정도에서 rejected 쪽 이동을 뺀 값이다." },
          { symbol: String.raw`\beta`, name: "temperature·regularization scale", description: "DPO 유도에서 KL coefficient와 연결되지만 library별 convention을 확인해야 한다." },
        ]}
        assumptions={["같은 prompt의 chosen·rejected pair와 고정 reference log-probability를 사용한다.", "표준 유도는 KL-regularized reward maximization과 Bradley–Terry preference model을 전제로 한다."]}
        interpretation="DPO는 별도 scalar reward network와 training 중 online rollout을 제거한다. Reference, pair quality, offline support와 독립 평가까지 제거하는 방법은 아니다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>학습 과정이 단순해져도 남는 문제</h3>
        <p>
          DPO는 offline preference pair의 support 안에서 학습한다. 따라서 현재
          policy가 새롭게 생성하는 response를 그 자리에서 평가하지 않는다. Pair가
          noisy하거나 두 답의 품질 차이가 작으면 그 편향도 margin에 들어간다.
        </p>
        <p>
          Length·style shortcut도 같은 문제를 만든다. Reference checkpoint와 chat
          template, sequence log-prob의 length normalization을 바꾸면 같은 β에서도
          update scale이 달라질 수 있다. 이 설정은 학습 기록에 함께 남겨야 한다.
        </p>
        <p>
          <a href="https://arxiv.org/abs/2305.18290" target="_blank" rel="noreferrer">DPO 원 논문</a>의
          비교 결과는 summarization·single-turn dialogue와 sentiment control이라는
          실험 조건에서 읽어야 한다. 새로운 base model과 dataset에서도 PPO보다
          항상 우월하다는 일반 법칙으로 확장하지 않는다.
        </p>
      </div>

      <div
        id="paper-dpo"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · DPO</p>
        <h3 className="mt-2 text-base font-bold text-foreground">
          최적 정책을 나타내는 식에 보상을 담는다
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          KL-regularized reward maximization의 optimal policy를 reward에 대해 다시 쓴다. 이를 Bradley–Terry preference
          likelihood에 대입하면 prompt별 partition function이 chosen–rejected 차이에서 상쇄된다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          그래서 별도 reward network와 online rollout 없이 policy log-ratio를 직접 학습한다. 다만 preference model의 가정과
          reference policy는 그대로 남는다.
        </p>
      </div>
    </section>
  );
}
