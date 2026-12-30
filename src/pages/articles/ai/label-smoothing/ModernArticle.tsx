import ShortExplainer from "@/components/viz/ShortExplainer";
import { LS_TARGET } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { LabelSmoothingMechanismViz } from "../regularization-practice/viz/ModernRegularizationViz";
import LossTermsViz from "./viz/LossTermsViz";
import MixupSmoothingViz from "./viz/MixupSmoothingViz";
import {
  RegularizationFamilyLocator,
  RegularizationFamilyMapReturn,
} from "../shared/RegularizationFamilyLocator";

export default function LabelSmoothingArticle() {
  return <div id="overview" className="space-y-16">
    <RegularizationFamilyLocator current="label-smoothing" />
    <section id="problem" data-teach-level="big-picture" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">정답 확률 1을 0.925로 낮추고 나머지 세 class에 0.025씩 나눈다</h2>
      <LabelSmoothingMechanismViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          Class가 4개이고 두 번째 class가 정답인 sample 하나를 보자. One-hot target은 (0, 1, 0, 0), 모든 class를 똑같이 보는 uniform distribution은 (0.25, 0.25, 0.25, 0.25), smoothing strength ε는 0.1이다.
        </p>
        <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
        <ol>
          <li>두 번째 class의 최종 target probability가 그대로 1일까?</li>
          <li>정답이 아닌 세 class는 각각 0.025를 받을까?</li>
          <li>네 probability를 모두 더하면 여전히 1일까?</li>
        </ol>
        <p>
          답을 차례로 적으면 <strong>아니요, 예, 예</strong>순이다. One-hot의 90%를 남기고 uniform distribution의 10%를 더하므로 최종 target은 (0.025, 0.925, 0.025, 0.025)가 된다.
        </p>
      </div>
      <ContentBoundary article="label-smoothing" />
      <TermBreakdown title="Target을 이루는 네 용어" items={[
        { term: "Class count K", description: "Model logit과 target probability가 가지는 class 축의 길이다.", example: "K=4다." },
        { term: "One-hot target y", description: "정답 class만 1이고 나머지는 0인 distribution이다.", example: "두 번째 class면 (0,1,0,0)이다." },
        { term: "Uniform prior u", description: "모든 class에 1/K씩 같은 질량을 둔 distribution이다.", example: "(.25,.25,.25,.25)다.", boundary: "실제 annotator confusion model은 아니다." },
        { term: "Smoothing strength ε", description: "One-hot 질량 중 uniform prior로 옮길 비율이다.", example: "ε=.1이면 hard target 90%, uniform 10%다." },
      ]} />
    </section>
    <section id="target" data-teach-level="mechanism" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Class별로 두 distribution의 질량을 더한다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={LS_TARGET} /></div>
      <ExplainedFormula question="왜 target class는 .925가 되고 나머지는 .025가 될까?" idea={<p>One-hot을 (1−ε)만큼 남기고 uniform distribution을 ε만큼 더한다. Uniform의 1/K는 모든 class에 들어가므로 target class도 ε/K를 함께 받는다.</p>} formula={String.raw`\widetilde y=(1-\epsilon)y+\epsilon\mathbf1/K`} annotatedFormula={String.raw`\begin{aligned}u_k&=\underbrace{1/K}_{\text{class별 균등 몫}}\\y_{\mathrm{hard},k}&=\underbrace{(1-\epsilon)y_k}_{\text{원래 정답을 유지}}\\y_{\mathrm{uniform},k}&=\underbrace{\epsilon u_k}_{\text{균등 몫을 추가}}\\\widetilde y_k&=\underbrace{y_{\mathrm{hard},k}+y_{\mathrm{uniform},k}}_{\text{두 질량을 class별 결합}}\end{aligned}`} operations={[
        { expression: String.raw`(1-\epsilon)y_k`, annotation: ["원래 target distribution에서", "hard-target 비율을 보존"] },
        { expression: String.raw`\epsilon/K`, annotation: ["옮길 총 smoothing 질량을", "K개 class에 균등 분배"] },
        { expression: String.raw`(1-\epsilon)y_k+\epsilon/K`, annotation: ["class별 두 몫을 더해", "최종 probability target 생성"] },
      ]} terms={[
        { symbol: "K", name: "Class count", description: "Target probability vector의 길이다." },
        { symbol: "\\epsilon", name: "Smoothing strength", description: "Uniform prior로 옮기는 총 probability mass다." },
        { symbol: "ỹ", name: "Smoothed target", description: "합이 1인 최종 class probability vector다." },
      ]} assumptions={["Uniform label smoothing의 정의다.", "0≤ε<1이고 y의 합은 1이다."]} interpretation="K=4,ε=.1이면 target class는 .9+.025=.925, 나머지는 각각 .025이고 합은 1이다." />
    </section>
    <section id="loss" data-teach-level="mechanism" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Cross-entropy는 모든 class의 target 질량으로 log probability를 가중한다</h2>
      <LossTermsViz />
      <ExplainedFormula question="loss는 soft target을 어떻게 쓸까?" idea={<p>
            Model logit을 softmax probability로 바꾼 뒤, 각 class의 log probability에 smoothed target 질량을 곱해 더한다.
          </p>} formula={String.raw`\mathcal L=-\sum_k\widetilde y_k\log p_k`} annotatedFormula={String.raw`\begin{aligned}p_k&=\underbrace{\frac{e^{z_k}}{\sum_j e^{z_j}}}_{\text{logit을 합이 1인 model probability로 변환}}\\\mathcal L&=-\underbrace{\sum_{k=1}^{K}\widetilde y_k\log p_k}_{\text{target 질량으로 class별 surprise를 가중 평균}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}p_k=\underbrace{\frac{e^{z_k}}{\sum_j e^{z_j}}}_{\substack{\text{logit을 합이 1인}\\[2pt]\text{model probability로 변환}}}\\[9pt]\mathcal L=-\underbrace{\sum_{k=1}^{K}\widetilde y_k\log p_k}_{\substack{\text{target 질량으로 class별}\\[2pt]\text{surprise를 가중 평균}}}\end{gathered}`} operations={[
        { expression: String.raw`e^{z_k}/\sum_j e^{z_j}`, annotation: ["상대 logit을 양수로 바꾸고", "전체 합으로 나눠 probability 생성"] },
        { expression: String.raw`-\sum_k\widetilde y_k\log p_k`, annotation: ["target이 준 중요도로", "각 class의 negative log probability를 누적"] },
      ]} terms={[
        { symbol: "z_k", name: "Class logit", description: "Softmax 전의 model score다." },
        { symbol: "p_k", name: "Model probability", description: "Softmax 뒤 class k에 할당한 probability다." },
        { symbol: "L", name: "Soft-target cross-entropy", description: "Smoothed target과 model distribution의 mismatch다." },
      ]} assumptions={["Target probability의 합은 1이고 음수가 없다.", "Ignore index·class weight·reduction은 별도의 API 계약이다."]} interpretation="Off-target class의 -log p_k 항에도 작은 target 가중치(ε/K)가 붙는다. Logit gradient p_k−ỹ_k는 one-hot에서도 off-target에 p_k로 이미 있고, smoothing은 그 목표값을 0에서 ε/K로 옮긴다. 이것이 calibration 개선을 자동으로 보장하지는 않는다." />
    </section>
    <section id="composition" data-teach-level="failure" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Mixup과 함께 쓰면 기법 이름이 아니라 최종 target을 계산한다</h2>
      <MixupSmoothingViz />
      <ExplainedFormula question="Mixup 뒤에 smoothing을 적용하면 probability mass는 어디로 갈까?" idea={<p>
            두 one-hot target을 λ로 섞은 다음, 그 결과 전체를 다시 (1−ε)만큼 남기고 uniform ε/K를 더한다.
          </p>} formula={String.raw`\widetilde y=(1-\epsilon)(\lambda y_a+(1-\lambda)y_b)+\epsilon\mathbf1/K`} annotatedFormula={String.raw`\begin{aligned}y_{\mathrm{mix}}&=\underbrace{\lambda y_a+(1-\lambda)y_b}_{\text{두 sample target을 mix}}\\y_{\mathrm{kept}}&=\underbrace{(1-\epsilon)y_{\mathrm{mix}}}_{\text{mixed target을 유지}}\\y_{\mathrm{uniform}}&=\underbrace{\epsilon\mathbf1/K}_{\text{모든 class에 분배}}\\\widetilde y&=\underbrace{y_{\mathrm{kept}}+y_{\mathrm{uniform}}}_{\text{최종 soft target 결합}}\end{aligned}`} operations={[
        { expression: String.raw`\lambda y_a+(1-\lambda)y_b`, annotation: ["두 sample target을", "input mixing 비율과 같은 비율로 결합"] },
        { expression: String.raw`(1-\epsilon)y_{\mathrm{mix}}+\epsilon\mathbf1/K`, annotation: ["이미 soft한 target에도", "uniform smoothing을 한 번 더 적용"] },
      ]} terms={[
        { symbol: "λ", name: "Mixup coefficient", description: "두 sample과 두 target을 섞는 같은 비율이다." },
        { symbol: "y_a,y_b", name: "Source targets", description: "Mixup에 참여한 두 class distributions다." },
        { symbol: "ỹ", name: "Composed target", description: "두 regularizer를 순서대로 적용한 최종 distribution이다." },
      ]} assumptions={["Mixup 뒤에 label smoothing을 적용하는 순서다.", "Framework 구현과 class weighting 순서를 확인한다."]} interpretation="K=4,λ=.7,ε=.1이고 c1/c2를 섞으면 (.655,.295,.025,.025)다. Entropy와 class slice는 단독·조합 ablation으로 비교한다." />
      <div id="paper-label-smoothing" className="not-prose mt-8 scroll-mt-24"><CitationBlock source="Szegedy et al. — Rethinking the Inception Architecture" citeKey={1} type="paper" href="https://arxiv.org/abs/1512.00567">ImageNet classification recipe에서 uniform label smoothing을 제시한다. 모든 class imbalance·distillation·calibration 문제를 해결한다는 근거는 아니다.</CitationBlock></div>
    </section>
    <RegularizationFamilyMapReturn current="label-smoothing" />
  </div>;
}
