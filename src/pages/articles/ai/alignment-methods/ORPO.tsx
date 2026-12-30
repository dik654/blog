import ExplainedFormula from "@/components/ui/explained-formula";
import OrpoOddsGapViz from "../orpo/viz/OrpoOddsGapViz";

export default function ORPO() {
  return (
    <section id="orpo" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        ORPO는 모방과 선호 학습을 한 단계에서 진행한다
      </h2>
      <OrpoOddsGapViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">SFT는 chosen response를 모방하는 동안 rejected response를 명시적으로 낮추지 않는다. Odds Ratio Preference Optimization(ORPO)은 이 관찰에서 출발한다.</p>
        <p>Chosen의 negative log-likelihood에 두 응답의 generation odds를 벌리는 term을 더한다. 이 방식은 별도의 reference model과 후속 preference stage 없이 domain adaptation과 preference separation을 함께 수행한다.</p>
      </div>

      <ExplainedFormula
        question="Chosen likelihood를 높이는 SFT와 rejected 대비 preference margin을 한 objective에 어떻게 넣을까?"
        idea={<>Sequence probability pθ(y|x)를 odds p/(1−p)로 바꾸고, chosen odds와 rejected odds의 비를 log-sigmoid loss로 학습한다. 동시에 SFT term이 chosen token likelihood를 직접 높여 domain adaptation의 기준축을 지킨다.</>}
        formula={String.raw`\begin{aligned}p_\pm&=p_\theta(y_\pm\mid x)\\o_\pm&=\frac{p_\pm}{1-p_\pm}\\\Delta&=\log o_+-\log o_-\\L_O&=-\log\sigma(\Delta)\\L&=L_S+\lambda L_O\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
o_+(x)
 &=\underbrace{\frac{p_\theta(y_+\mid x)}{1-p_\theta(y_+\mid x)}}_{\text{chosen odds}}\\
o_-(x)
 &=\underbrace{\frac{p_\theta(y_-\mid x)}{1-p_\theta(y_-\mid x)}}_{\text{rejected odds}}\\
\Delta_{OR}
 &=\underbrace{\log o_+(x)-\log o_-(x)}_{\text{preference gap}}\\
\mathcal L_{ORPO}
 &=\underbrace{\mathcal L_{SFT}}_{\text{chosen 모방}}
  +\underbrace{\lambda[-\log\sigma(\Delta_{OR})]}_{\text{pair 분리}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}o_+(x) =\underbrace{\frac{p_\theta(y_+\mid x)}{1-p_\theta(y_+\mid x)}}_{\text{chosen odds}}\\[9pt]o_-(x) =\underbrace{\frac{p_\theta(y_-\mid x)}{1-p_\theta(y_-\mid x)}}_{\text{rejected odds}}\\[9pt]\Delta_{OR} =\underbrace{\log o_+(x)-\log o_-(x)}_{\text{preference gap}}\\[9pt]\mathcal L_{ORPO} =\underbrace{\mathcal L_{SFT}}_{\text{chosen 모방}}\\[8pt]{}+\underbrace{\lambda[-\log\sigma(\Delta_{OR})]}_{\text{pair 분리}}\end{gathered}`}
        operations={[
          { expression: String.raw`p/(1-p)`, annotation: ["해당 response와 그 밖의 outcome을", "상대 odds로 견준다"] },
          { expression: String.raw`\log o_+-\log o_-`, annotation: ["Odds의 비를 차이로 바꿔", "chosen/rejected margin을 계산한다"] },
          { expression: String.raw`-\log\sigma(\Delta_{OR})`, annotation: ["Chosen odds가 낮은 pair에", "더 큰 preference 벌점을 준다"] },
          { expression: String.raw`\mathcal L_{SFT}+\lambda\mathcal L_{OR}`, annotation: ["Chosen imitation은 지키면서", "pair separation을 같은 stage에 더한다"] },
        ]}
        terms={[
          { symbol: "p_\\theta(y\\mid x)", name: "sequence likelihood", description: "Token log-probability를 sequence 단위로 모은 값이며, length를 어떻게 처리하는지 밝혀야 한다." },
          { symbol: String.raw`\operatorname{odds}`, name: "generation odds", description: "해당 response의 확률과 그 밖의 response 확률의 비다." },
          { symbol: String.raw`\mathcal L_{SFT}`, name: "chosen NLL", description: "Chosen response 자체를 모방하는 supervised objective다." },
          { symbol: String.raw`\lambda`, name: "preference weight", description: "Data에 맞추는 일과 chosen–rejected 분리 사이의 비중을 정한다." },
        ]}
        assumptions={["같은 prompt의 chosen·rejected pair가 필요하므로 ORPO는 pair-free method가 아니다.", "sequence probability가 아주 작으면 odds를 log-space에서 안정적으로 계산해야 한다."]}
        interpretation="ORPO의 ‘한 단계’는 SFT와 preference optimization을 같은 training stage에서 한다는 뜻이다. Data preparation, pair audit, evaluation이 사라진다는 뜻은 아니다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>Reference forward를 제거하면 memory와 FLOP을 줄일 수 있지만 전체 memory가 정확히 절반으로 줄어드는 것은 아니다.</p>
        <p>Optimizer state와 activation은 trainable policy에 남고, packing·checkpointing·sharding에 따라 실제 절감률이 달라진다.</p>
        <p><a href="https://arxiv.org/abs/2403.07691" target="_blank" rel="noreferrer">ORPO 논문</a>의 주된 실험 범위는 125M~7B와 특정 preference dataset이다. 더 큰 model에서는 동일한 base·data·evaluation으로 다시 검증한다.</p>
      </div>

      <div
        id="paper-orpo"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · ORPO</p>
        <h3 className="mt-2 text-base font-bold text-foreground">
          선택한 응답을 모방하는 동시에 두 응답의 차이를 벌린다
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          SFT term은 chosen response의 token likelihood를 지키고 odds-ratio term은 rejected와의 상대 margin을 만든다. 여기서 “Monolithic”이 없애는 것은 별도의 SFT checkpoint와 그 뒤의 reference 기반 preference stage뿐이다. Data collection과 evaluation까지 하나로 묶는다는 말은 아니다.
        </p>
      </div>
    </section>
  );
}
