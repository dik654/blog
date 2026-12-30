import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import LRStrategyViz from "./viz/LRStrategyViz";
import { TL_LR } from "./viz/sectionHeads.shorts";

export default function LRStrategy() {
  return (
    <section
      id="lr-strategy"
      className="mb-16 scroll-mt-20"
      data-teach-level="2"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Discriminative LR, 같은 gradient라도 layer마다 다른 이동량
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TL_LR} />
      </div>
      <div className="not-prose my-8">
        <LRStrategyViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Head는 막 random initialization한 상태이고 lower backbone은 이미 쓸 만한 representation을 갖췄으니, 둘이 같은 learning rate를 써야 할 이유가 없다.
        </p>
        <p>
          Param group을 lower·upper·head로 나눠 head에는 큰 후보 LR을, lower block에는 작은 후보 LR을 둘 수 있다. 다만 “층마다 10배”는 법칙이 아니므로, 실제 update가 parameter 크기에 견줘 얼마나 큰지를 잰다.
        </p>
      </div>
      <ExplainedFormula
        question="서로 scale이 다른 layer의 update 충격을 어떤 무차원 비율로 비교할까?"
        idea={
          <>
            Learning rate와 update direction norm의 곱을 현재 parameter norm으로 나눈다. 같은 η라도 gradient와 weight의 scale이 다르면 상대 이동량이 달라진다.
          </>
        }
        formula={String.raw`\rho_{\ell}=\frac{\|\Delta\theta_{\ell}\|_2}{\|\theta_{\ell}\|_2+\varepsilon}=\frac{\eta_{\ell}\|g_{\ell}\|_2}{\|\theta_{\ell}\|_2+\varepsilon}`}
        annotatedFormula={String.raw`\rho_{\ell}=\frac{\underbrace{\|\Delta\theta_{\ell}\|_2}_{\text{한 번 update 이동량}}}{\underbrace{\|\theta_{\ell}\|_2+\varepsilon}_{\text{현재 weight 크기}}}=\frac{\underbrace{\eta_{\ell}\|g_{\ell}\|_2}_{\text{LR과 방향 norm의 곱}}}{\|\theta_{\ell}\|_2+\varepsilon}`} mobileFormula={String.raw`\begin{gathered}\rho_{\ell}=\frac{\underbrace{\|\Delta\theta_{\ell}\|_2}_{\text{한 번 update 이동량}}}{\underbrace{\|\theta_{\ell}\|_2+\varepsilon}_{\text{현재 weight 크기}}}\\[8pt]=\frac{\underbrace{\eta_{\ell}\|g_{\ell}\|_2}_{\text{LR과 방향 norm의 곱}}}{\|\theta_{\ell}\|_2+\varepsilon}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\|\Delta\theta_{\ell}\|_2`,
            annotation: [
              "optimizer update 한 번에 layer ℓ의",
              "parameter가 움직인 거리",
            ],
          },
          {
            expression: String.raw`\|\theta_{\ell}\|_2+\varepsilon`,
            annotation: [
              "그 layer weight의 현재 크기로 나눠",
              "layer마다 다른 scale을 지운다",
              "ε은 norm이 0에 가까울 때의 바닥값",
            ],
          },
          {
            expression: String.raw`\eta_{\ell}\|g_{\ell}\|_2`,
            annotation: [
              "같은 이동량을 LR과 update 방향 norm의",
              "곱으로 다시 쓴 것",
              "같은 η라도 gradient가 크면 ρ가 큼",
            ],
          },
        ]}
        terms={[
          {
            symbol: "Δθ_ℓ",
            name: "one-update displacement",
            description:
              "Optimizer update 한 번에 layer parameter가 움직인 vector다.",
          },
          {
            symbol: "ρ_ℓ",
            name: "relative update ratio",
            description:
              "현재 parameter scale에 견준 update 크기로, dimensionless 진단값이다.",
          },
          {
            symbol: "ε",
            name: "numerical floor",
            description:
              "Norm이 아주 작은 새 parameter에서 분모가 0이 되는 것을 막는다.",
          },
          {
            symbol: "g_ℓ",
            name: "update direction",
            description:
              "Plain SGD에서는 layer ℓ의 gradient이고, Adam류에서는 optimizer가 정규화한 update 방향이다.",
          },
        ]}
        assumptions={[
          "두 번째 등호 ‖Δθ‖=η‖g‖는 momentum·weight decay가 없는 plain SGD에서만 정확하다. Adam류 optimizer라면 g를 raw gradient가 아니라 m̂/(√v̂+ε)처럼 정규화된 update 방향으로 읽어야 한다.",
          "Optimizer의 momentum·adaptive scaling·weight decay를 반영한 실제 Δθ를 쓰는 편이 정확하다.",
          "ρ가 작다고 해서 validation gain이나 representation 보존이 저절로 보장되지는 않는다.",
          "Layer별 histogram과 loss spike를 같은 optimizer-update clock에 맞춘다.",
        ]}
        interpretation="Unfreeze 직후 lower block의 ρ가 head보다 훨씬 크다면, 작은 LR·warmup이나 optimizer state 재설계를 검토할 근거가 된다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Warmup은 새 head·optimizer state·큰 effective batch가 만나는 초기 update의 충격을 누그러뜨리는 후보다. Peak 뒤에 linear·cosine decay를 쓰더라도 scheduler는 micro-batch가 아니라 optimizer update clock에 맞춰야 한다. Schedule 수식과 warm restart의 가정은{" "}
          <Link to="/cs/ai/lr-scheduling">learning-rate scheduling 글</Link>에서 이어서 다룬다.
        </p>
        <div
          id="paper-ulmfit-transfer"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">논문 읽기 · ULMFiT</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            ULMFiT은 AWD-LSTM language model transfer에서 discriminative fine-tuning, slanted triangular learning rate와 gradual unfreezing을 함께 제안했다. 이 recipe는 중요한 역사적 근거지만, 그 실험이 쓴 layer ratio와 순서를 지금의 모든 Transformer·vision backbone에 그대로 옮겨도 최적이라는 보장은 없다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://aclanthology.org/P18-1031/"
            target="_blank"
            rel="noreferrer"
          >
            논문의 세 fine-tuning 기법과 실험 범위 보기
          </a>
        </div>
      </div>
    </section>
  );
}
