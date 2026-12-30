import ShortExplainer from "@/components/viz/ShortExplainer";
import { WARM_MAGNITUDE } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  WarmupCompositionViz,
  WarmupFailureBoundaryViz,
} from "../lr-scheduling/viz/ModernLrScheduleViz";
import {
  LearningRateFamilyLocator,
  LearningRateFamilyMapReturn,
} from "../shared/LearningRateFamilyLocator";
import WarmupClockSplitViz from "./viz/WarmupClockSplitViz";

export default function WarmupSchedulingArticle() {
  return (
    <div className="space-y-16">
      <LearningRateFamilyLocator current="warmup" />
      <section
        id="overview"
        data-teach-level="big-picture"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          Warmup은 시작 구간과 본 schedule을 이어 붙이는 계약이다
        </h2>
        <WarmupCompositionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Warmup</strong>은 처음 W updates 동안 learning rate를 start에서 peak까지 올린다.{" "}
            <strong>Main schedule composition</strong>은 남은 T−W updates를 local clock 0부터 다시 세어 경계값과 종료점을 맞춘다.
          </p>
        </div>
        <p className="font-semibold">
          처음 100번의 갱신과 그 뒤의 일정을 나눠 생각해 보자.
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            전체 1,000 updates 중 warmup이 100이면 main schedule 길이는
            900일까?
          </li>
          <li>Global update 100에서 main local cursor는 0일까?</li>
          <li>
            Warmup 뒤 길이 1,000짜리 cosine을 새로 붙이면 전체가 1,100 updates로
            밀릴까?
          </li>
        </ol>
        <p>
          답을 차례로 적으면 <strong>예, 예, 예</strong>순이다. 전체 budget과 구간별 local clock, 두 schedule이 만나는 값을 함께 고정한다.
        </p>
        <ContentBoundary article="warmup-scheduling" />
        <TermBreakdown
          title="Warmup 경계의 네 용어"
          items={[
            {
              term: "Warmup length W",
              description:
                "Peak LR에 도달하기까지 쓰는 optimizer update 수다.",
              example: "W=100이면 처음 100 updates가 rising phase다.",
              boundary: "100 micro-batches나 100 epochs를 뜻하지는 않는다.",
            },
            {
              term: "Peak boundary",
              description:
                "Warmup 끝값과 main schedule 첫 값이 만나는 지점이다.",
              example: "ηwarm(W)=S(0)=.001이다.",
              boundary: "두 값이 다르면 경계에서 LR가 갑자기 뛴다.",
            },
            {
              term: "Main local cursor k",
              description:
                "Global update에서 W를 뺀, 본 schedule 내부의 위치다.",
              example: "t=101, W=100이면 k=1이다.",
              boundary: "Global t를 그대로 cosine에 넣지 않는다.",
            },
            {
              term: "Relative update",
              description:
                "실제 parameter displacement를 parameter norm으로 정규화한 진단이다.",
              example: "‖Δθ‖=.05, ‖θ‖=50이면 ρ=.001이다.",
              boundary: "작을수록 학습 품질이 늘 좋아지는 metric은 아니다.",
            },
          ]}
        />
      </section>

      <section
        id="composition"
        data-teach-level="mechanism"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          Global clock을 warmup과 main의 local clock으로 나눈다
        </h2>
        <WarmupClockSplitViz />
        <ExplainedFormula
          question="T=1000, W=100이면 cosine main length는 왜 900일까?"
          idea={
            <p>
              Warmup이 전체 budget의 앞부분을 이미 썼기 때문에, main schedule은 global step에서 W를 뺀 cursor와 남은 길이 T−W를 쓴다.
            </p>
          }
          formula={String.raw`\begin{aligned}r_t&=t/W\quad(0\le t\le W)\\k&=t-W\\L&=T-W\\\eta_t&=S(k;L)\quad(t>W)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}r_t&=\underbrace{t/W}_{\text{warmup 안의 0–1 progress 계산}}\\k&=\underbrace{t-W}_{\text{global update에서 warmup offset 제거}}\\L&=\underbrace{T-W}_{\text{total budget에서 warmup 길이 차감}}\\\eta_t&=\underbrace{S(k;L)}_{\text{main local clock으로 LR 계산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}r_t=\underbrace{t/W}_{\substack{\text{warmup 안의}\\[2pt]\text{0–1 progress 계산}}}\\[9pt]k=\underbrace{t-W}_{\substack{\text{global update에서}\\[2pt]\text{warmup offset 제거}}}\\[9pt]L=\underbrace{T-W}_{\substack{\text{total budget에서}\\[2pt]\text{warmup 길이 차감}}}\\[9pt]\eta_t=\underbrace{S(k;L)}_{\substack{\text{main local clock으로}\\[2pt]\text{LR 계산}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`t/W`,
              annotation: [
                "global update를 warmup 길이로 나눠",
                "rising phase progress 생성",
              ],
            },
            {
              expression: String.raw`t-W`,
              annotation: [
                "global update에서 warmup offset을 빼",
                "main local cursor 생성",
              ],
            },
            {
              expression: String.raw`T-W`,
              annotation: [
                "total budget에서 warmup을 빼",
                "main schedule 길이 확정",
              ],
            },
            {
              expression: String.raw`S(k;L)`,
              annotation: [
                "local cursor와 남은 길이를 main 함수에 넣어",
                "경계 이후 LR 반환",
              ],
            },
          ]}
          terms={[
            {
              symbol: "W",
              name: "Warmup updates",
              description: "Rising phase의 길이다.",
            },
            {
              symbol: "T",
              name: "Total updates",
              description: "Warmup과 main을 모두 포함한 run budget이다.",
            },
            {
              symbol: "k",
              name: "Main local cursor",
              description: "Warmup 이후 0부터 시작하는 step이다.",
            },
            {
              symbol: "L",
              name: "Main length",
              description: "본 schedule에 남은 update 수다.",
            },
          ]}
          assumptions={[
            "0<W<T다.",
            "Warmup 끝값과 S(0;L)이 같다.",
            "Endpoint와 scheduler call convention은 framework에 맞춘다.",
          ]}
          interpretation="L=900이고 global t=100에서 k=0이다. Warmup 100 뒤에 T_max=1000 cosine을 붙이면 총 1100 updates가 되어 intended end가 밀린다."
        />
      </section>

      <section
        id="update-magnitude"
        data-teach-level="mechanism"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          Warmup 효과는 LR가 아니라 실제 displacement로 확인한다
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={WARM_MAGNITUDE} /></div>
        <ExplainedFormula
          question="Parameter norm 50, update norm .5이면 relative update는 왜 .01일까?"
          idea={
            <p>
              Optimizer가 만든 모든 update 항을 합친 실제 displacement의 norm을 update 직전 parameter norm으로 나눈다.
            </p>
          }
          formula={String.raw`\begin{aligned}\Delta_t&=\theta_{t+1}-\theta_t\\d_t&=\|\theta_t\|_2+\varepsilon\\\rho_t&=\|\Delta_t\|_2/d_t\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\Delta_t&=\underbrace{\theta_{t+1}-\theta_t}_{\text{실제 이동량}}\\n_t&=\underbrace{\|\Delta_t\|_2}_{\text{이동 크기}}\\d_t&=\underbrace{\|\theta_t\|_2+\varepsilon}_{\text{parameter 크기}}\\\rho_t&=\underbrace{n_t/d_t}_{\text{크기 정규화 update}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\theta_{t+1}-\theta_t`,
              annotation: [
                "update 후 parameter에서 전 값을 빼",
                "실제 displacement 복원",
              ],
            },
            {
              expression: String.raw`\|\Delta_t\|_2`,
              annotation: [
                "coordinate별 이동을 norm으로 모아",
                "update magnitude 계산",
              ],
            },
            {
              expression: String.raw`n_t/(\|\theta_t\|_2+\varepsilon)`,
              annotation: [
                "update norm을 parameter norm으로 나눠",
                "무차원 relative update 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\Delta_t`,
              name: "Actual displacement",
              description: "Optimizer·decay까지 반영된 parameter 차이다.",
            },
            {
              symbol: String.raw`n_t`,
              name: "Update norm",
              description: "Displacement의 L2 magnitude다.",
            },
            {
              symbol: String.raw`\rho_t`,
              name: "Relative update",
              description: "Parameter scale로 정규화한 진단값이다.",
            },
            {
              symbol: String.raw`\varepsilon`,
              name: "Denominator guard",
              description: "Zero-norm parameter에서 나눗셈을 안정화한다.",
            },
          ]}
          assumptions={[
            "같은 parameter group과 norm reduction을 비교한다.",
            "AMP skipped update는 Δ=0 event로 따로 표시한다.",
            "Decoupled weight decay를 포함할지 분리할지 명시한다.",
          ]}
          interpretation=".5/50=.01이다. Warmup 뒤에 ρ·loss spike·overflow가 줄었는지 함께 보되, 작은 ρ만으로 좋은 학습이라고 판단하지 않는다."
        />
      </section>

      <section
        id="failure-boundary"
        data-teach-level="failure"
        className="scroll-mt-20"
      >
        <h2 className="mb-4 text-2xl font-bold">
          Warmup은 잘못된 gradient를 고치지 않는다
        </h2>
        <WarmupFailureBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            NaN의 원인이 data corruption·normalization·loss scale·잘못된 parameter group·과도한 peak LR라면, W를 늘려도 증상이 늦게 나타날 뿐이다. Fixed fixture에서 no-warmup과 warmup의 gradient norm·relative update·overflow·loss를 비교하고 원인별 rollback을 둔다.
          </p>
        </div>
        <div id="paper-untuned-warmup" className="scroll-mt-24">
          <CitationBlock
            source="On the Adequacy of Untuned Warmup for Adaptive Optimization"
            citeKey={1}
            href="https://arxiv.org/abs/1910.04209"
          >
            <strong>문제:</strong> Adam warmup 필요성의 설명과 costly tuning.{" "}
            <strong>기여:</strong> Adaptive update magnitude 중심의 분석과
            simple untuned warmup 비교. <strong>전제:</strong> Adam·β₂와 논문의
            architecture·dataset·settings. <strong>근거 범위:</strong> 논문이
            비교한 practical experiments와 rule of thumb.{" "}
            <strong>한계:</strong> 제안한 길이가 모든 model·optimizer의 이론적 최적값이라는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
      <LearningRateFamilyMapReturn current="warmup" />
    </div>
  );
}
