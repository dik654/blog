import ShortExplainer from "@/components/viz/ShortExplainer";
import { WD_GROUPS } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { WeightDecayMechanismViz } from "../regularization-practice/viz/ModernRegularizationViz";
import {
  RegularizationFamilyLocator,
  RegularizationFamilyMapReturn,
} from "../shared/RegularizationFamilyLocator";
import SgdDecayStepViz from "./viz/SgdDecayStepViz";
import AdamL2VsAdamWViz from "./viz/AdamL2VsAdamWViz";

export default function WeightDecayArticle() {
  return <div className="space-y-16">
    <RegularizationFamilyLocator current="weight-decay" />
    <section id="overview" data-teach-level="big-picture" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Weight decay는 parameter를 줄이는 update 경로다</h2>
      <WeightDecayMechanismViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">먼저 current weight, data gradient, learning rate, decay coefficient를 따로 보자. Plain SGD에서는 L2 penalty와 direct shrink가 같은 식으로 정리되지만, adaptive optimizer에서는 두 경로가 달라진다.</p></div>
      <p className="font-semibold">가중치가 한 번 갱신될 때 얼마나 달라질지 예측해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>w=10, η=.1, λ=.02, data gradient=3이면 다음 값은 9.68일까?</li><li>Data gradient가 0이어도 direct decay를 적용하면 9.98로 줄까?</li><li>Adaptive optimizer 안에 L2 gradient를 넣는 것과 AdamW의 direct shrink는 항상 같은 update일까?</li></ol><p>답을 차례로 적으면 <strong>예, 예, 아니요</strong>순이다. Task gradient 경로와 parameter를 직접 줄이는 경로는 나눠서 계산한다.</p><ContentBoundary article="weight-decay" />
      <TermBreakdown title="Update를 이루는 네 값" items={[
        { term: "Weight w", description: "이번 step 직전의 trainable parameter다.", example: "한 scalar coordinate w=10을 추적한다." },
        { term: "Data gradient g", description: "Task loss가 weight를 어느 방향으로 바꾸려 하는지 나타낸다.", example: "g=3이면 positive direction을 줄이는 step이다." },
        { term: "Learning rate η", description: "한 update에서 gradient와 decay가 움직일 시간 간격이다.", example: "η=.1이다.", boundary: "Schedule이 바뀌면 누적 decay도 바뀐다." },
        { term: "Decay coefficient λ", description: "현재 weight에 비례해 줄이는 강도다.", example: "λ=.02이면 step shrink factor는 1−.002다." },
      ]} />
    </section>
    <section id="sgd-equivalence" data-teach-level="mechanism" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Plain SGD에서 L2 gradient는 multiplicative shrink로 정리된다</h2>
      <SgdDecayStepViz />
      <ExplainedFormula question="quadratic penalty는 왜 weight를 일정 비율로 줄일까?" idea={<p>L2 penalty를 미분하면 λw가 나온다. 이를 scalar learning rate의 SGD 식에 넣고 current weight 항끼리 묶으면 (1−ηλ)w가 된다.</p>} formula={String.raw`w^+=(1-\eta\lambda)w-\eta g`} annotatedFormula={String.raw`\begin{aligned}g_{\mathrm{L2}}&=\underbrace{\lambda w}_{\text{원점 방향 당김}}\\g_{\mathrm{total}}&=\underbrace{g+g_{\mathrm{L2}}}_{\text{task와 penalty 결합}}\\w^+&=\underbrace{(1-\eta\lambda)w}_{\text{weight 비율 축소}}\\&\quad-\underbrace{\eta g}_{\text{task gradient step}}\end{aligned}`} operations={[
        { expression: String.raw`\nabla_w\frac\lambda2\lVert w\rVert^2=\lambda w`, annotation: ["quadratic 크기 penalty를 미분해", "현재 weight 방향의 당김을 만듦"] },
        { expression: String.raw`(1-\eta\lambda)w`, annotation: ["현재 weight 항을 묶어", "step별 multiplicative shrink로 표현"] },
      ]} terms={[
        { symbol: "g", name: "Data gradient", description: "Ldata만 미분한 task update 방향이다." },
        { symbol: "η", name: "Learning rate", description: "Gradient와 decay를 step displacement로 바꾸는 scale이다." },
        { symbol: "λ", name: "Decay coefficient", description: "Weight 크기 penalty의 강도다." },
      ]} assumptions={["Plain SGD의 scalar learning rate를 쓴다.", "Momentum·adaptive preconditioning이 들어가기 전의 등가다."]} interpretation="w=10,η=.1,λ=.02,g=3이면 .998×10−.3=9.68이다. Data gradient가 0이어도 9.98로 줄어든다." />
    </section>
    <section id="adamw" data-teach-level="mechanism" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">AdamW는 task direction만 adaptive하게 만들고 shrink는 밖에 둔다</h2>
      <AdamL2VsAdamWViz />
      <ExplainedFormula question="Adam에 L2를 넣는 것과 AdamW의 direct decay는 왜 다를까?" idea={<p>λw를 Adam gradient 안에 넣으면 moment와 coordinate별 denominator가 penalty까지 바꿔 버린다. AdamW는 task gradient로 만든 adaptive direction과 같은 group의 direct shrink를 마지막에 합친다.</p>} formula={String.raw`w^+=(1-\eta\lambda)w-\eta\widehat m/(\sqrt{\widehat v}+\epsilon)`} annotatedFormula={String.raw`\begin{aligned}w_{\mathrm{decay}}&=\underbrace{(1-\eta\lambda)w}_{\text{direct shrink}}\\d_{\mathrm{task}}&=\underbrace{\frac{\widehat m(g)}{\sqrt{\widehat v(g)}+\epsilon}}_{\text{task 방향만 조정}}\\w^+&=\underbrace{w_{\mathrm{decay}}-\eta d_{\mathrm{task}}}_{\text{두 경로를 마지막에 결합}}\end{aligned}`} operations={[
        { expression: String.raw`(1-\eta\lambda)w`, annotation: ["모든 coordinate의 current weight에", "group 안에서 같은 shrink factor 적용"] },
        { expression: String.raw`\widehat m(g)/(\sqrt{\widehat v(g)}+\epsilon)`, annotation: ["task gradient의 방향과 scale만", "moment history로 precondition"] },
      ]} terms={[
        { symbol: "m̂", name: "Bias-corrected first moment", description: "Data gradient의 signed moving average다." },
        { symbol: "v̂", name: "Bias-corrected second moment", description: "Data gradient magnitude의 coordinate별 scale이다." },
        { symbol: "ε", name: "Numerical stabilizer", description: "작은 denominator로 나눌 때의 불안정을 막는다." },
      ]} assumptions={["Decoupled AdamW convention이다.", "Library별 λ·η 표기와 fused implementation은 따로 확인한다."]} interpretation="AdamW를 쓴다고 λ 조정이 필요 없어지지는 않는다. LR schedule과 update 수가 누적 shrink를 바꾸므로 recipe 전체를 기록한다." />
    </section>
    <section id="parameter-groups" data-teach-level="failure" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">마지막에는 parameter가 정확히 한 group에 속하는지 검사한다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={WD_GROUPS} /></div>
      <ExplainedFormula question="Decay와 no-decay 분류가 누락이나 중복 없이 닫혔는지 어떻게 확인할까?" idea={<p>두 집합을 합치면 모든 trainable parameter가 되어야 하고, 양쪽에 동시에 속하는 parameter는 없어야 한다.</p>} formula={String.raw`D\cup N=\Theta_{\mathrm{train}},\quad D\cap N=\varnothing`} annotatedFormula={String.raw`\begin{aligned}\underbrace{D\cup N}_{\text{두 group을 합침}}&=\underbrace{\Theta_{\mathrm{train}}}_{\text{누락 없는 전체}}\\\underbrace{D\cap N}_{\text{동시 소속 검사}}&=\underbrace{\varnothing}_{\text{중복 없음}}\end{aligned}`} operations={[
        { expression: String.raw`D\cup N`, annotation: ["두 group의 모든 member를 합쳐", "전체 trainable coverage를 확인"] },
        { expression: String.raw`D\cap N`, annotation: ["두 group에 동시에 든 member를 찾아", "중복 적용이 없음을 확인"] },
      ]} terms={[
        { symbol: "D", name: "Decay group", description: "Direct weight decay를 적용하는 parameter 집합이다." },
        { symbol: "N", name: "No-decay group", description: "Bias·normalization scale처럼 recipe가 제외한 집합이다." },
        { symbol: "Θtrain", name: "All trainable parameters", description: "requires-grad가 켜진 전체 parameter identity 집합이다." },
      ]} assumptions={["Parameter object identity로 비교한다.", "Resume 뒤의 optimizer group ordering과 state mapping도 검증한다."]} interpretation="이름 substring만으로 분류하면 custom module이 빠질 수 있다. Type·shape·explicit policy와 exact coverage assertion을 함께 둔다." />
      <div id="paper-adamw" className="not-prose mt-8 scroll-mt-24"><CitationBlock source="Loshchilov & Hutter — Decoupled Weight Decay Regularization" citeKey={1} type="paper" href="https://arxiv.org/abs/1711.05101">Adaptive gradient update와 direct weight shrinkage를 분리한다. 특정 λ나 no-decay group이 모든 architecture에 최적이라는 주장은 아니다.</CitationBlock></div>
    </section>
    <RegularizationFamilyMapReturn current="weight-decay" />
  </div>;
}
