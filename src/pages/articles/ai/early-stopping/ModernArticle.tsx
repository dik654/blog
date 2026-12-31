import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import LossTrajectoryCounterViz from "./viz/LossTrajectoryCounterViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ES_ARTIFACT, ES_STOP } from "./viz/sectionHeads.shorts";
import { EarlyStoppingMechanismViz } from "../regularization-practice/viz/ModernRegularizationViz";
import {
  RegularizationFamilyLocator,
  RegularizationFamilyMapReturn,
} from "../shared/RegularizationFamilyLocator";

export default function EarlyStoppingArticle() {
  return <div className="space-y-16">
    <RegularizationFamilyLocator current="early-stopping" />
    <section id="overview" data-teach-level="big-picture" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Early stopping, 학습법이 아니라 trajectory에서 checkpoint를 고르는 상태 기계</h2>
      <EarlyStoppingMechanismViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          다섯 번의 validation loss가 .42, .38, .39, .40, .41이라고 하자. Minimum improvement δ=0, patience P=2이고 counter가 P를 넘으면 멈춘다. Eval 2의 .38이 best이고 eval 5에서 bad counter가 3이 되어 멈추는데, 이때 반환할 것은 eval 5가 아니라 eval 2 snapshot이다.
        </p>
        <h3>언제 멈추고 어느 시점의 모델로 돌아갈까</h3>
        <ol>
          <li>Eval 3의 .39는 이전 best .38보다 좋아진 값일까?</li>
          <li>P=2이면 두 번째 bad event인 eval 4에서 바로 멈출까?</li>
          <li>학습을 eval 5에서 멈췄으니 eval 5 checkpoint를 반환할까?</li>
        </ol>
        <p>
          세 답은 모두 <strong>아니요</strong>다. Loss는 낮을수록 좋고, 이 계약은 <code>c&gt;P</code>에서 멈춘다. Stop event와 best artifact 선택은 서로 다른 상태 전이다.
        </p>
      </div>
      <ContentBoundary article="early-stopping" />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>
        Validation event, best metric, minimum improvement, bad-event counter, patience를 따로 기록해 두어야 언제 멈췄고 무엇을 반환했는지 재생할 수 있다.
      </p></div>
      <TermBreakdown title="상태 기계의 다섯 값" items={[
        { term: "Validation event", description: "정해진 cadence에서 checkpoint 하나를 평가한 사건이다.", example: "매 1000 update마다 val loss를 계산한다." },
        { term: "Best metric b", description: "지금까지 선택 방향에서 가장 좋았던 값이다.", example: "Loss를 최소화한다면 b=.38이다." },
        { term: "Minimum improvement δ", description: "Noise를 개선으로 착각하지 않도록 요구하는 최소 차이다.", example: "δ=.01이면 .375는 .38−.01=.37보다 낮지 않으므로 개선으로 세지 않는다." },
        { term: "Bad-event counter c", description: "충분한 개선이 없었던 evaluation이 연속된 횟수다.", example: ".39,.40이면 c=2다." },
        { term: "Patience P", description: "Stop 전까지 허용하는 bad event 수다.", example: "P=2이고 c=3이면 stop한다.", boundary: "Update 수가 아니라 evaluation 횟수다." },
      ]} />
    </section>
    <section id="state-machine" data-teach-level="mechanism" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">검증 손실이 충분히 줄면 최솟값을 저장하고 횟수를 0으로 돌린다</h2>
      <LossTrajectoryCounterViz />
      <ExplainedFormula question="Validation event마다 state는 어떻게 바뀔까?" idea={<p>
            검증 손실이 지금까지 기록한 최솟값(best)보다 δ를 초과해 줄어야 개선으로 본다. 개선되면 새 최솟값을 저장하고 연속으로 개선하지 못한 횟수(counter)를 0으로 돌린다. 그 밖의 경우에는 최솟값을 유지하고 횟수만 1 늘린다.
          </p>} formula={String.raw`I_j=[m_j<b_{j-1}-\delta]`} annotatedFormula={String.raw`\begin{aligned}I_j&=\underbrace{\mathbf 1[m_j<b_{j-1}-\delta]}_{\text{noise를 넘는 실제 개선인지 판정}}\\b_j&=\begin{cases}\underbrace{m_j}_{\text{새 best를 기록}},&I_j=1\\\underbrace{b_{j-1}}_{\text{이전 best 유지}},&I_j=0\end{cases}\\c_j&=\begin{cases}\underbrace{0}_{\text{개선했으므로 기다림 초기화}},&I_j=1\\\underbrace{c_{j-1}+1}_{\text{개선 없는 event를 누적}},&I_j=0\end{cases}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}I_j=\underbrace{\mathbf 1[m_j<b_{j-1}-\delta]}_{\substack{\text{noise를 넘는}\\[2pt]\text{실제 개선인지 판정}}}\\[9pt]b_j=\begin{cases}\underbrace{m_j}_{\text{새 best를 기록}},&I_j=1\\[7pt]\underbrace{b_{j-1}}_{\text{이전 best 유지}},&I_j=0\end{cases}\\[9pt]c_j=\begin{cases}\underbrace{0}_{\substack{\text{개선했으므로}\\[2pt]\text{기다림 초기화}}},&I_j=1\\[7pt]\underbrace{c_{j-1}+1}_{\substack{\text{개선 없는}\\[2pt]\text{event를 누적}}},&I_j=0\end{cases}\end{gathered}`} operations={[
        { expression: String.raw`m_j<b_{j-1}-\delta`, annotation: ["새 loss가 이전 best보다", "최소 개선폭 이상 낮은지 판정"] },
        { expression: String.raw`c_{j-1}+1`, annotation: ["연속 비개선 횟수를", "evaluation event마다 하나 누적"] },
      ]} terms={[
        { symbol: "m_j", name: "Current validation metric", description: "j번째 evaluation에서 관측한 loss다." },
        { symbol: "b_j", name: "Best metric", description: "j번째 event까지의 선택 기준 최적값이다." },
        { symbol: "c_j", name: "Bad-event counter", description: "개선 없는 evaluation이 연속된 횟수다." },
      ]} assumptions={["Loss를 minimize하는 방향이다.", "Evaluation cadence와 metric definition은 고정한다.", "첫 evaluation에는 비교할 이전 best가 없으므로 그 값을 그대로 best b로 두고 counter는 0에서 시작한다(가정)."]} interpretation=".42,.38,.39,.40,.41에서 δ=0이면 eval2가 best이고 이후 counter가 1,2,3으로 늘어난다." />
    </section>
    <section id="stop-and-restore" data-teach-level="mechanism" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Stop event, last 대신 best artifact를 복원하라는 신호</h2>
      <ShortExplainer spec={ES_STOP} />
      <ExplainedFormula question="언제 멈추고 어느 checkpoint를 반환할까?" idea={<p>
            counter가 patience를 넘으면 더는 update를 진행하지 않는다. 반환 index는 stop index가 아니라 metric이 가장 좋았던 evaluation을 가리킨다.
          </p>} formula={String.raw`j_{\mathrm{stop}}=\min\{j:c_j>P\},\quad j^*=\arg\min_k m_k`} annotatedFormula={String.raw`\begin{aligned}j_{\mathrm{stop}}&=\underbrace{\min\{j:c_j>P\}}_{\text{허용 비개선 횟수를 처음 넘은 event}}\\j^*&=\underbrace{\arg\min_{k\le j_{\mathrm{stop}}}m_k}_{\text{stop 이전 metric이 가장 좋았던 artifact}}\\\theta_{\mathrm{return}}&=\underbrace{\theta_{j^*}}_{\text{last가 아니라 immutable best를 복원}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}j_{\mathrm{stop}}=\underbrace{\min\{j:c_j>P\}}_{\substack{\text{허용 비개선 횟수를}\\[2pt]\text{처음 넘은 event}}}\\[9pt]j^*=\underbrace{\arg\min_{k\le j_{\mathrm{stop}}}m_k}_{\substack{\text{stop 이전 metric이}\\[2pt]\text{가장 좋았던 artifact}}}\\[9pt]\theta_{\mathrm{return}}=\underbrace{\theta_{j^*}}_{\substack{\text{last가 아니라}\\[2pt]\text{immutable best를 복원}}}\end{gathered}`} operations={[
        { expression: String.raw`\min\{j:c_j>P\}`, annotation: ["condition을 만족한 후보 중", "가장 이른 stop event를 선택"] },
        { expression: String.raw`\arg\min_k m_k`, annotation: ["평가한 checkpoint들을 비교해", "loss가 가장 낮은 index를 선택"] },
      ]} terms={[
        { symbol: "P", name: "Patience", description: "허용하는 연속 비개선 event 수다." },
        { symbol: "j*", name: "Best evaluation index", description: "반환할 immutable snapshot의 index다." },
        { symbol: "θreturn", name: "Returned parameters", description: "새 process에서도 복원할 수 있는 best model state다." },
      ]} assumptions={["Best event마다 durable snapshot을 저장한다.", "Metric direction과 tie rule은 고정한다."]} interpretation="P=2이면 eval5에서 c=3으로 stop하지만 반환하는 것은 eval2 checkpoint다." />
    </section>
    <section id="artifact" data-teach-level="failure" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Best artifact에 model과 함께 묶어야 하는 재현용 state</h2>
      <ShortExplainer spec={ES_ARTIFACT} />
      <TermBreakdown title="복원 기록" items={[
        { term: "Model state", description: "선택된 evaluation의 immutable parameter snapshot이다." },
        { term: "Optimizer·scheduler state", description: "Resume까지 한다면 moment, LR clock, scaler도 같은 trajectory를 이어 가야 한다." },
        { term: "Data contract", description: "Preprocessing, label mapping, validation manifest digest를 저장한다." },
        { term: "선택 기록", description: "Metric, direction, δ, patience, cadence, best/stop index를 남긴다." },
      ]} />
      <div id="paper-early-stopping" className="not-prose mt-8 scroll-mt-24"><CitationBlock source="Prechelt — Early Stopping — but when?" citeKey={1} type="paper" href="https://pubmed.ncbi.nlm.nih.gov/12662814/">여러 stopping criterion의 generalization과 training-time trade-off를 비교한다. 특정 patience 값이 현대 모델의 보편 default라는 뜻은 아니다.</CitationBlock></div>
    </section>
    <RegularizationFamilyMapReturn current="early-stopping" />
  </div>;
}
