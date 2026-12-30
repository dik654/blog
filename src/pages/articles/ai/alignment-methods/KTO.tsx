import KtoUtilityViz from "../kto/viz/KtoUtilityViz";
import ExplainedFormula from "@/components/ui/explained-formula";

export default function KTO() {
  return (
    <section id="kto" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        KTO는 두 응답의 순위를 매기지 않고 응답별로 받은 두 종류의 평가를 쓴다
      </h2>
      <KtoUtilityViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          실제 제품 log에는 같은 prompt의 두 응답을 순위 매긴 기록보다, 응답 하나하나에 붙은 thumbs-up/down이 더 많이 쌓일 수 있다. Kahneman–Tversky Optimization(KTO)은 response마다 desirable이나 undesirable label만 있어도 학습할 수 있다.
        </p>
        <p className="leading-7">
          KTO는 policy와 reference의 log-ratio를 KL reference point와 견준다. 이름은 prospect theory에서 왔다. 구현의 핵심은 gain과 loss를 기준점 양쪽에서 비대칭으로 다루는 binary objective다.
        </p>
      </div>

      <ExplainedFormula
        question="Pair가 없는 desirable·undesirable label은 어떻게 reference 대비 policy update가 될까?"
        idea={<>Response의 policy/reference log-ratio를 암묵적 reward로 보고, batch에서 추정한 KL을 reference point z0로 둔다. Desirable이면 그 기준보다 높아질수록 utility가 커지고, undesirable이면 낮아질수록 커지도록 sigmoid 방향을 반대로 둔다.</>}
        formula={String.raw`\begin{aligned}r_\theta&=\log\pi_\theta(y\mid x)-\log\pi_{ref}(y\mid x)\\z_0&=D_{KL}(\pi_\theta\|\pi_{ref})\\z&=r_\theta-z_0\\v_D&=\lambda_D\sigma(\beta z),\quad v_U=\lambda_U\sigma(-\beta z)\\\mathcal L_{KTO}&=\mathbb E_{\mathcal D}[\lambda_y-v_y]\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
r_\theta
 &=\underbrace{\log\pi_\theta(y\mid x)-\log\pi_{ref}(y\mid x)}_{\text{response의 reference 대비 선호 변화}}\\
z_0
 &=\underbrace{D_{KL}(\pi_\theta\|\pi_{ref})}_{\text{batch의 gain·loss 기준점}}\\
z
 &=\underbrace{r_\theta-z_0}_{\text{기준점에서 떨어진 방향과 크기}}\\
v_D
 &=\underbrace{\lambda_D\sigma(\beta z)}_{\text{desirable은 위쪽 이동에 보상}}\\
v_U
 &=\underbrace{\lambda_U\sigma(-\beta z)}_{\text{undesirable은 아래쪽 이동에 보상}}\\
\mathcal L_{KTO}
 &=\underbrace{\mathbb E_{\mathcal D}[\lambda_y-v_y]}_{\text{class utility 부족분을 평균}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}r_\theta =\underbrace{\begin{gathered}\log\pi_\theta(y\mid x)\\[8pt]{}-\log\pi_{ref}(y\mid x)\end{gathered}}_{\substack{\text{response의 reference}\\[2pt]\text{대비 선호 변화}}}\\[9pt]z_0 =\underbrace{D_{KL}(\pi_\theta\|\pi_{ref})}_{\substack{\text{batch의 gain·loss}\\[2pt]\text{기준점}}}\\[9pt]z =\underbrace{r_\theta-z_0}_{\substack{\text{기준점에서 떨어진}\\[2pt]\text{방향과 크기}}}\\[9pt]v_D =\underbrace{\lambda_D\sigma(\beta z)}_{\substack{\text{desirable은}\\[2pt]\text{위쪽 이동에 보상}}}\\[9pt]v_U =\underbrace{\lambda_U\sigma(-\beta z)}_{\substack{\text{undesirable은}\\[2pt]\text{아래쪽 이동에 보상}}}\\[9pt]\mathcal L_{KTO} =\underbrace{\mathbb E_{\mathcal D}[\lambda_y-v_y]}_{\substack{\text{class utility}\\[2pt]\text{부족분을 평균}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\log\pi_\theta-\log\pi_{ref}`, annotation: ["현재 policy의 response 선호를", "reference 대비 log-ratio로 계산"] },
          { expression: String.raw`r_\theta-z_0`, annotation: ["평균 KL 이동을 빼", "gain과 loss의 기준점을 만듦"] },
          { expression: String.raw`\sigma(\beta z)`, annotation: ["Desirable example은", "기준 위로 갈수록 utility 증가"] },
          { expression: String.raw`\sigma(-\beta z)`, annotation: ["Undesirable example은 부호를 뒤집어", "기준 아래로 갈수록 utility 증가"] },
          { expression: String.raw`\lambda_y-v_y`, annotation: ["Class별 최대 weight에서 현재 utility를 빼", "부족한 방향만 학습"] },
        ]}
        terms={[
          { symbol: "r_\\theta", name: "implicit reward", description: "현재 policy가 reference보다 response y를 얼마나 더 선호하는지 나타내는 log-ratio다." },
          { symbol: "z_0", name: "reference point", description: "Policy와 reference의 KL을 batch에서 추정해 gain·loss의 기준으로 쓴다." },
          { symbol: String.raw`\lambda_D,\lambda_U`, name: "class weights", description: "Desirable·undesirable feedback의 비대칭과 class imbalance를 조절한다." },
          { symbol: String.raw`\beta`, name: "utility scale", description: "Reference point 주변에서 sigmoid가 얼마나 민감한지 정한다." },
        ]}
        assumptions={["example마다 binary label이 있지만 같은 prompt의 짝이 꼭 필요하지는 않다.", "표준 KTO는 reference model과 KL estimate를 쓰며, z0를 통한 gradient는 stop-gradient로 다룬다."]}
        interpretation="KTO는 pair를 모으는 비용을 줄일 수 있지만 binary log가 저절로 깨끗해지는 것은 아니다. 노출되지 않은 응답과 무응답을 실제 dislike와 구분하고, 사용자별 feedback propensity를 점검해야 한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>어떤 피드백을 모을 수 있는지에 따라 학습법을 고른다</h3>
        <p>
          Online exploration과 새 response 채점이 필요하면 PPO 계열부터 본다. 정제된 pairwise preference에는 DPO를, SFT와 preference를 한 stage로 묶을 때는 ORPO를, 따로따로 붙은 binary feedback에는 KTO를 후보로 둔다.
        </p>
        <p>
          이 분류는 첫 필터일 뿐이다. 마지막 선택은 base checkpoint와 data budget, decoding·judge 조건을 같게 두고 capability·preference·safety regression을 함께 비교해 내린다.
        </p>
        <p>
          <a href="https://arxiv.org/abs/2402.01306" target="_blank" rel="noreferrer">KTO 논문</a>은 1B~30B 실험에서 DPO와 겨룰 만한 결과와 심한 class imbalance 조건을 보고했다. 동시에 어떤 human-aware loss도 보편적으로 우월하지 않으며 setting에 맞는 inductive bias를 골라야 한다고 분명히 적었다. 이 제한을 빼고 “binary feedback이 pair보다 항상 낫다”로 요약하면 논문의 결론보다 센 주장이 된다.
        </p>
      </div>

      <div
        id="paper-kto"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · KTO</p>
        <h3 className="mt-2 text-base font-bold text-foreground">
          응답을 짝짓지 않고도 기준점 양쪽에서 두 종류의 평가를 학습한다
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Policy/reference log-ratio를 implicit reward로 보고 batch KL을 reference point로 쓴다. Desirable과 undesirable example은 utility의 방향이 서로 반대이며, 이 비대칭성이 prospect theory와 이어진다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          실제 제품 log에서는 exposure bias·class imbalance·사용자별 click propensity를 따로 다뤄야 한다. 그래야 논문이 가정한 깨끗한 label을 운영 환경으로 옮길 수 있다.
        </p>
      </div>
    </section>
  );
}
