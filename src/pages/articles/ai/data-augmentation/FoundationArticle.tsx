import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { AugmentationContractViz } from "./viz/ModernAugmentationViz";
import ExpectationAverageViz from "./viz/ExpectationAverageViz";
import TargetMapPairViz from "./viz/TargetMapPairViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DA_BOUNDARY } from "./viz/section-flows.shorts";

export default function DataAugmentationFoundationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Data augmentation은 사진을 불리는 일이 아니라 허용할 변화를 정하는 일이다</h2>
        <AugmentationContractViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            640×480 상품 사진의 box가 (80,120)–(240,360)이라고 하자. 사진을 좌우로 뒤집으면 상품은 그대로지만 box는 (400,120)–(560,360)으로 옮겨야 하고, 밝기만 바꾸면 좌표는 그대로다. 같은 source에서 나온 두 변화인데도 target을 다루는 규칙이 다르다.
          </p>
          <h3>세 가지를 먼저 짐작해 보기</h3>
          <ol>
            <li>사진만 좌우로 뒤집고 원래 box를 그대로 둬도 label-preserving pair일까?</li>
            <li>Augmented 파일을 네 장 저장하면 training objective가 정확히 네 배가 될까?</li>
            <li>Validation 성능이 오르는 동안에는 transform strength를 계속 높이는 것이 좋을까?</li>
          </ol>
          <p>
            세 답은 모두 <strong>아니요</strong>다. 첫 pair는 box가 어긋나고, training이 최적화하는 것은 파일 수가 아니라 sampling distribution의 expectation이다. 변환이 target의 의미를 깨기 시작하면 policy가 강해질수록 label noise가 늘어난다.
          </p>
        </div>
        <ContentBoundary article="data-augmentation" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>같은 상품을 조금 옆에서 찍거나 조명이 달라져도 상품 ID는 그대로지만, 숫자 6을 뒤집거나 신호등 색을 바꾸면 정답이 달라질 수 있다. Augmentation은 <strong>배포에서 생길 변화 중 target 의미를 보존하는 범위</strong>를 training에 넣는 모델링이다.</p>
          <p>Transform 이름부터 고르지 않는다. 무엇이 달라져도 되는지, 무엇은 반드시 같아야 하는지, target을 그대로 둘지 함께 바꿀지를 차례로 적는다.</p>
        </div>
        <TermBreakdown title="처음 구분할 세 용어" items={[
          { term: "Label-preserving transformation", description: "Input은 달라지더라도 지금 task의 target 의미는 유지되는 변화다.", example: "상품 분류에서 작은 crop과 밝기 변화.", boundary: "좌우 방향·색·시간이 target인 task라면 같은 변환을 허용하지 못할 수 있다." },
          { term: "Augmentation distribution", description: "Transform 종류만이 아니라 적용 확률·parameter 범위·순서까지 함께 정한 sampling policy다.", example: "확률 0.5 flip 뒤 ±10% brightness." },
          { term: "Target map", description: "Sampling한 parameter를 그대로 써서 class·box·mask·keypoint·soft label을 유효한 target으로 고치는 함수다.", example: "Image를 오른쪽으로 12px 옮기면 box의 x 좌표도 12px 이동." },
        ]} />
      </section>

      <section id="target-map" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">Input transform T와 target map τ는 receipt 한 장에 적는다</h2>
        <TargetMapPairViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Classification label은 그대로일 수 있어도 detection box와 segmentation mask는 그렇지 않다. image와 annotation에서 random angle을 따로 뽑으면 눈에는 그럴듯해도 정답이 어긋난 pair가 생긴다. 그래서 Receipt에는 source ID·transform revision·sampled parameter·target-map revision을 함께 담는다.
          </p>
        </div>
      </section>

      <section id="objective" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">허용한 변화는 training objective의 expectation이 된다</h2>
        <ExpectationAverageViz />
        <ExplainedFormula
          question="한 원본 sample이 transformation distribution 전체의 학습 신호가 되는 동안 각 연산은 무엇을 할까?"
          idea={<p>
            Policy에서 parameter ω를 뽑고, 같은 ω로 input과 target을 바꾼 뒤 loss를 계산한다. 마지막에는 sample과 transform randomness를 평균한다.
          </p>}
          formula={String.raw`\begin{aligned}x_i'&=T_{\omega}(x_i),\quad y_i'=\tau_{\omega}(y_i)\\L_i(\omega)&=\ell(f_\theta(x_i'),y_i')\\\bar L_i&=\mathbb E_{\omega\sim\mathcal A}[L_i(\omega)]\\\widehat R_{\rm aug}(\theta)&=\frac1N\sum_{i=1}^N\bar L_i\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\omega&\sim\underbrace{\mathcal A}_{\text{policy에서 parameter sampling}}\\x_i'&=\underbrace{T_\omega(x_i)}_{\text{sampled input 생성}}\\y_i'&=\underbrace{\tau_\omega(y_i)}_{\text{같은 parameter로 target 갱신}}\\L_i(\omega)&=\underbrace{\ell(f_\theta(x_i'),y_i')}_{\text{변환된 pair의 error 계산}}\\\bar L_i&=\underbrace{\mathbb E_{\omega\sim\mathcal A}[L_i(\omega)]}_{\text{transform randomness 평균}}\\\widehat R_{\rm aug}(\theta)&=\underbrace{\frac1N\sum_{i=1}^N\bar L_i}_{\text{training sample 평균}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\omega\sim\underbrace{\mathcal A}_{\substack{\text{policy에서}\\[2pt]\text{parameter sampling}}}\\[9pt]x_i'=\underbrace{T_\omega(x_i)}_{\text{sampled input 생성}}\\[9pt]y_i'=\underbrace{\tau_\omega(y_i)}_{\substack{\text{같은 parameter로}\\[2pt]\text{target 갱신}}}\\[9pt]L_i(\omega)=\underbrace{\ell(f_\theta(x_i'),y_i')}_{\text{변환된 pair의 error 계산}}\\[9pt]\bar L_i=\underbrace{\mathbb E_{\omega\sim\mathcal A}[L_i(\omega)]}_{\substack{\text{transform}\\[2pt]\text{randomness 평균}}}\\[9pt]\widehat R_{\rm aug}(\theta)=\underbrace{\frac1N\sum_{i=1}^N\bar L_i}_{\text{training sample 평균}}\end{gathered}`}
          operations={[
            { expression: String.raw`\omega\sim\mathcal A`, annotation: ["policy에서 한 transform parameter를 뽑아", "이번 training pair의 변화를 고정"] },
            { expression: String.raw`T_\omega(x_i)`, annotation: ["source input에 변화를 적용해", "model이 읽을 augmented input 생성"] },
            { expression: String.raw`\tau_\omega(y_i)`, annotation: ["같은 random parameter를 target에 적용해", "input과 정답의 의미를 동기화"] },
            { expression: String.raw`\frac1N\sum_i\mathbb E_\omega`, annotation: ["원본 sample과 transform 결과를 평균해", "허용 변화 전체에서 낮은 risk를 요구"] },
          ]}
          terms={[
            { symbol: String.raw`\mathcal A`, name: "Augmentation distribution", description: "Transform family·범위·확률·순서를 담은 policy다." },
            { symbol: String.raw`\omega`, name: "Sampled parameter", description: "이번 step에서 실제로 쓴 angle·crop·strength·mask다." },
            { symbol: String.raw`\tau_\omega`, name: "Target map", description: "Class·coordinate·probability target을 같은 parameter로 고친다." },
            { symbol: String.raw`\ell`, name: "Task loss", description: "변환한 input의 prediction과 유효한 target을 비교한다." },
          ]}
          assumptions={["Transformation policy가 실제 deployment의 변동을 근사한다.", "Input과 target이 같은 sampled parameter를 나눠 쓴다.", "Policy를 fit하고 sampling하는 일은 training split 안에서만 한다."]}
          interpretation="Augmentation이 바꾸는 것은 file count가 아니라 empirical risk다. Policy가 현실보다 넓으면 invariance 대신 label noise를 배운다."
        />
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">첫 release gate는 더 강한 policy가 아니라 label counterexample이다</h2>
        <div className="not-prose my-8"><ShortExplainer spec={DA_BOUNDARY} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            변환 전후에 target이 달라지는 fixture, annotation이 어긋나는 fixture, validation sample을 source로 쓴 fixture를 먼저 실패시킨다. transform strength와 probability tuning은 그다음이다.
          </p></div>
        <div id="paper-randaugment" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="Cubuk et al. — RandAugment" href="https://arxiv.org/abs/1909.13719">Operation 수와 공통 magnitude 두 값으로 augmentation search space를 줄인 방법이다. 결과는 논문의 dataset·model·operation set에서 나온 것이며, 두 parameter가 어떤 task의 label invariance든 저절로 찾아낸다는 뜻은 아니다.</CitationBlock></div>
      </section>
    </div>
  );
}
