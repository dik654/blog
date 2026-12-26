import ShortExplainer from "@/components/viz/ShortExplainer";
import { ENS_BLEND } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import BlendingViz from "./viz/BlendingViz";

export default function Blending() {
  return (
    <section id="blending" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Blending은 계산을 덜어 내는 대신 base 학습 데이터와 meta 근거를 나눠 쓴다</h2>
      <ShortExplainer spec={ENS_BLEND} />
      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          blending은 training data에서 holdout 하나를 따로 떼어 낸다. base model은 나머지로 학습하고 그 holdout prediction으로
          combiner를 배운다. OOF matrix를 만들 필요가 없으니 구현은 단순하다. 대신 base model은 더 적은 데이터를 보고, meta-model은 holdout 하나의
          분포와 seed에 휘둘리기 쉽다.
        </p>
        <p>
          미래를 예측하는 문제라 마지막 calibration window가 자연스럽거나, site/group 경계 덕에 meta holdout을 분명히 만들 수 있다면 이 비용은 치를 만하다.
          다만 holdout을 보면서 base model·window·weight를 거듭 고르면 그 구간도 search data가 된다. 최종 평가는 더 나중 기간이나 별도
          group에서 한다.
        </p>
        <p>
          마지막 2개월을 blend window로 쓴다고 해 보자. base model은 그보다 앞선 시점의 feature와 그때 이미 확정된 label만 본다. 이 model이 2개월
          구간에 낸 unseen prediction으로 meta-model을 학습하고, window와 weight를 다시 고르지 않은 채 더 나중의 final period에서 평가한다.
        </p>
        <p>
          entity가 기간을 가로지른다면 group 경계도 함께 지켜야 한다. artifact에는 base cutoff와 label availability cutoff를 남기고, blend
          시작·종료일, final period, data revision까지 적어야 drift와 label delay를 다시 재현할 수 있다.
        </p>
      </div>

      <ExplainedFormula
        question="전체 n개 행에서 α 비율을 blend holdout으로 남기면 base와 meta는 각각 몇 행을 볼까?"
        idea={<>겹치지 않는 두 집합으로 나누므로 base fit은 (1−α)n개, combiner fit은 αn개를 쓴다. α는 두 추정 오차 사이를 곧바로 맞바꾸는 손잡이다.</>}
        formula={String.raw`\begin{aligned}
          D&=D_{\mathrm{base}}\sqcup D_{\mathrm{blend}} \\
          |D_{\mathrm{base}}|&=(1-\alpha)n \\
          |D_{\mathrm{blend}}|&=\alpha n
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          D&=\underbrace{D_{\mathrm{base}}\sqcup D_{\mathrm{blend}}}_{\text{서로 겹치지 않는 두 집합}} \\
          |D_{\mathrm{base}}|&=\underbrace{(1-\alpha)n}_{\text{base model이 보는 행 수}} \\
          |D_{\mathrm{blend}}|&=\underbrace{\alpha n}_{\text{combiner가 보는 행 수}}
        \end{aligned}`}
        operations={[
          { expression: String.raw`D_{\mathrm{base}}\sqcup D_{\mathrm{blend}}`, annotation: ["한 행이 base fit과 combiner fit에 함께 들어가지 않게 나눈다."] },
          { expression: String.raw`(1-\alpha)n`, annotation: ["전체 n개에서 blend 비율 α만큼을 뺀 행을 base model 학습에 쓴다."] },
          { expression: String.raw`\alpha n`, annotation: ["남겨 둔 αn개의 unseen prediction으로 combiner를 학습한다."] },
        ]}
        terms={[
          { symbol: "alpha", name: "blend fraction", description: "전체 개발 데이터 가운데 combiner 학습 전용으로 남기는 비율." },
          { symbol: "D_base", name: "base training set", description: "base model의 parameter를 fit하는 행 집합." },
          { symbol: "D_blend", name: "combiner training set", description: "fit을 마친 base model의 unseen prediction과 target으로 combiner를 fit하는 집합." },
          { symbol: "disjoint union", name: "no row overlap", description: "한 행이 두 집합에 동시에 들어가지 않는다는 뜻." },
        ]}
        assumptions={[
          "row가 아니라 group/time이 독립 단위라면 그 단위로 disjoint split한다.",
          "preprocessing과 base fit은 blend holdout을 쓰지 않는다.",
          "α의 선택과 holdout seed도 validation decision이므로 따로 final data가 필요하다.",
        ]}
        interpretation="n=10,000, α=.2면 base는 8,000행, combiner는 2,000행을 본다. α를 키우면 meta 근거는 늘지만 base learner의 데이터는 줄어든다."
      />

      <div className="not-prose my-8"><BlendingViz /></div>
    </section>
  );
}
