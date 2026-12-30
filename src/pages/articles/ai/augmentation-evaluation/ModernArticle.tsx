import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { AugmentationEvaluationViz } from "../data-augmentation/viz/ModernAugmentationViz";
import CandidateScorecardViz from "./viz/CandidateScorecardViz";
import TtaInverseMapViz from "./viz/TtaInverseMapViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AE_CLEAN, AE_RELEASE } from "./viz/section-flows.shorts";

export default function AugmentationEvaluationArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">Augmentation 평가의 출발점, 실행 가능한 policy</h2><AugmentationEvaluationViz/><div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">“강한 augmentation 사용”이라는 말로는 아무것도 재현할 수 없다. Operation과 parameter 범위, 확률과 순서, input unit·target map·seed까지 artifact 하나로 고정해야 어떤 training distribution을 비교했는지 알 수 있다.</p></div><CandidateScorecardViz/><div className="prose prose-neutral max-w-none dark:prose-invert"><p>후보 A를 <code>flip p=.5 → brightness ±.1 → normalize v3</code>, seed 17로 고정했다고 하자. Baseline의 clean accuracy는 .84이고 후보 A는 .86이다. 그런데 고정 low-light slice는 .75에서 .71로 떨어진다. TTA 네 view를 켜면 .73까지 회복하지만 p95 latency는 12ms에서 31ms가 된다.</p><p>그림을 넘기기 전에 세 가지를 예측해 보자.</p><ol>
            <li>Clean이 .02 올랐다는 것만 보고 후보 A를 배포해도 될까?</li>
            <li>Low-light 평가를 매번 새 random transform으로 만든다면 .71의 원인은 model 탓일까, seed 탓일까?</li>
            <li>네 TTA prediction이 mask라면 좌표를 되돌리지 않고 곧바로 평균해도 될까?</li>
          </ol></div><TermBreakdown title="평가 전에 고정할 네 산출물" items={[
      {term:"Policy artifact",description:"Transform family·range·probability·order·revision을 담은 실행 config다."},
      {term:"Clean validation",description:"Training randomness를 넣지 않은 원본 preprocessing 기준선이다."},
      {term:"Robustness slice",description:"예상되는 deployment shift를 고정 fixture로 만든 별도의 평가 집합이다."},
      {term:"Release gate",description:"Paired gain·class slice·calibration·latency·rollback 조건을 모두 확인하는 결정 규칙이다."},
    ]}/><ContentBoundary article="augmentation-evaluation"/></section>

    <section id="clean-robust" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">서로 다른 질문에 답하는 clean 성능과 robustness 성능</h2>
        <ShortExplainer spec={AE_CLEAN} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Validation에 stochastic augmentation을 걸고 매번 새로 뽑으면 model quality에 transform의 난이도와 seed가 섞인다. Clean validation은 원래 task의 품질을, 고정한 low-light·blur·crop slice는 특정 shift에서의 robustness를 답한다. 두 metric은 column을 나누고 confidence interval과 함께 보고한다.</p></div></section>

    <section id="tta" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">TTA는 좌표를 되돌린 뒤 합치는 ensemble</h2><TtaInverseMapViz/><ExplainedFormula question="여러 augmented view의 spatial prediction을 왜 바로 평균하지 않고 inverse map부터 적용할까?" idea={<p>view마다 나온 mask·box·heatmap은 좌표가 서로 다르다. 먼저 각 output을 원래 input 좌표로 되돌리고 나서 같은 위치끼리 평균한다.</p>} formula={String.raw`\bar p(x)=\frac1K\sum_{k=1}^{K}T_k^{-1}\!\left(f_\theta(T_k(x))\right)`} annotatedFormula={String.raw`\begin{aligned}x_k&=\underbrace{T_k(x)}_{\text{k번째 label-preserving view 생성}}\\p_k&=\underbrace{f_\theta(x_k)}_{\text{각 view 좌표에서 prediction 계산}}\\p_k^{\rm base}&=\underbrace{T_k^{-1}(p_k)}_{\text{spatial output을 원래 좌표로 복원}}\\\bar p(x)&=\underbrace{\frac1K\sum_{k=1}^{K}p_k^{\rm base}}_{\text{같은 좌표의 K개 prediction을 평균}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}x_k=\underbrace{T_k(x)}_{\substack{\text{k번째 label-preserving}\\[2pt]\text{view 생성}}}\\[9pt]p_k=\underbrace{f_\theta(x_k)}_{\substack{\text{각 view 좌표에서}\\[2pt]\text{prediction 계산}}}\\[9pt]p_k^{\rm base}=\underbrace{T_k^{-1}(p_k)}_{\substack{\text{spatial output을}\\[2pt]\text{원래 좌표로 복원}}}\\[9pt]\bar p(x)=\underbrace{\frac1K\sum_{k=1}^{K}p_k^{\rm base}}_{\substack{\text{같은 좌표의 K개}\\[2pt]\text{prediction을 평균}}}\end{gathered}`} operations={[
      {expression:String.raw`T_k(x)`,annotation:["고정된 k번째 view를 만들어","추가 inference input 생성"]},
      {expression:String.raw`f_\theta(T_k(x))`,annotation:["각 view를 같은 model에 넣어","view 좌표의 prediction 생성"]},
      {expression:String.raw`T_k^{-1}(p_k)`,annotation:["flip·crop·scale을 역으로 적용해","모든 spatial output을 base 좌표에 정렬"]},
      {expression:String.raw`\frac1K\sum_k`,annotation:["정렬된 prediction을 더해 view 수로 나눠","ensemble probability 계산"]},
    ]} terms={[
      {symbol:String.raw`T_k`,name:"TTA view transform",description:"Release artifact에 고정한 k번째 inference transform이다."},{symbol:String.raw`T_k^{-1}`,name:"Output inverse map",description:"Box·mask·heatmap을 원래 coordinate system으로 되돌린다."},{symbol:"K",name:"View count",description:"Base view까지 포함해 실행하는 inference 횟수다."},{symbol:String.raw`\bar p(x)`,name:"Aligned ensemble prediction",description:"같은 coordinate와 class order에서 합친 최종 prediction이다."},
    ]} assumptions={["모든 TTA view가 target의 의미를 보존한다.","Spatial transform마다 output을 되돌리는 inverse map이 정의되어 있다.","추가되는 K회 inference의 latency·memory가 production budget에 들어 있다."]} interpretation="Classification probability는 좌표를 되돌릴 일이 없을 수 있지만, box·mask·keypoint는 정렬하지 않고는 평균할 수 없다. TTA는 공짜 data augmentation이 아니라 비용이 드는 ensemble이다."/></section>

    <section id="release" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">한 family씩 paired ablation, release는 receipt와 함께</h2>
        <ShortExplainer spec={AE_RELEASE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Split과 seed, training budget을 똑같이 둔 채 baseline과 후보 run을 짝짓는다. 후보에서는 transform family 하나만 바꾼다.</p><p>두 run의 clean, robustness, calibration, class slice, p95 latency를 항목별로 비교한다. 실패한 sample에는 source ID와 policy revision, sampled parameter, seed를 남겨 다시 돌려 볼 수 있게 한다.</p><p>한 metric이 좋아졌어도 forbidden slice나 latency budget이 깨지면 rollout하지 않는다.</p></div><div id="paper-augmix" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="Hendrycks et al. — AugMix" href="https://arxiv.org/abs/1912.02781">여러 augmentation chain을 혼합하고 consistency loss를 써서 image corruption robustness를 평가한다. 논문 corruption benchmark의 결과가 임의의 domain shift나 production TTA 비용까지 보장하지는 않는다.</CitationBlock></div></section>
  </div>;
}
