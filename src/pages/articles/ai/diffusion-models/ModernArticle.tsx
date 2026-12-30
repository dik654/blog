import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { diffusionModelsTree } from "./fileTree";
import {
  EvidenceFields,
  LearningHeader,
  LearningTerm,
} from "../diffusion-shared";
import DiffusionTrainingViz from "./DiffusionTrainingViz";
import BackboneContractViz from "./viz/BackboneContractViz";
import ClosedFormScaleViz from "./viz/ClosedFormScaleViz";
import CumulativeScheduleViz from "./viz/CumulativeScheduleViz";
import ElboChainViz from "./viz/ElboChainViz";
import EmaTrackViz from "./viz/EmaTrackViz";
import NoiseReparamViz from "./viz/NoiseReparamViz";
import ScheduleShapeViz from "./viz/ScheduleShapeViz";
import ScoreArrowViz from "./viz/ScoreArrowViz";
import { LOSS_HEAD_SHORT } from "./viz/lossHead.shorts";
import { SCHEDULE_HEAD_SHORT } from "./viz/scheduleHead.shorts";
import { SCORE_HEAD_SHORT } from "./viz/scoreHead.shorts";
import { TARGET_HEAD_SHORT } from "./viz/targetHead.shorts";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "../shared/DiffusionLearningLocator";

export default function DiffusionFoundationsArticle() {
  const sidebar = useCodeSidebar();
  return (
    <>
    <article id="overview" className="space-y-16">
      <DiffusionLearningLocator current="foundation" />
      <section id="corruption" className="space-y-6">
        <LearningHeader
          n="00"
          kicker="먼저 두 과정을 분리하기"
          title="확산 학습은 원본을 끝까지 망가뜨리는 반복이 아니다"
        />
        <DiffusionTrainingViz />
        <p className="text-lg leading-8">
          먼저 학습 쌍(training pair) 하나만 보자. 원본 <code>x₀</code>와 잡음
          수준 <code>t</code>, 가우시안(정규분포) 잡음 <code>ε</code>를 뽑아
          잡음 낀 입력 <code>xₜ</code>를 만들면 그것이 한 쌍이고, 신경망은 이 한
          장에서 예측 대상을 맞힌다. 반면 생성(sampling)은 잡음에서 출발해
          같은 신경망을 여러 번 부르는 일이다.
        </p>
        <LearningTerm
          name="학습과 생성의 계약(training–sampling contract)"
          shape="학습: (x₀,t,ε)→xₜ→예측 대상 · 생성: xT→…→x₀"
          meaning="학습용 잡음 쌍을 만드는 일과, 추론할 때 되돌리는 갱신을 여러 번 되풀이하는 일을 서로 다른 알고리즘으로 적어 두는 경계이다."
          example="학습 묶음에서는 t=700인 xₜ를 한 번에 만들지만, 생성에서는 풀이기(solver) 30 step을 차례로 실행할 수 있다."
          boundary="논문의 정방향 step 수 T, 생성기(sampler)의 step 수, 실제로 신경망을 부른 횟수 NFE(number of function evaluations)는 같은 숫자라고 가정하지 않는다."
        />
        <LearningTerm
          name="가우시안 정방향 확산(Gaussian forward diffusion)"
          shape="이전 신호를 조금 줄이고 독립인 가우시안 잡음을 더함"
          meaning="데이터 표본을 학습 전에 고정한 규칙으로 한 걸음씩 단순한 가우시안 사전분포(prior, 평균 0·분산 1의 정규분포) 쪽으로 보내는 손상 과정이다."
          example="βₜ=0.01이면 이전 상태의 배율(scale)은 √0.99이고 새로 더하는 잡음 분산(variance, 값이 흩어진 정도)은 0.01이다."
          boundary="실제 카메라 잡음을 관측해 만든 물리 모형이 아니라, 생성 학습을 위해 설계한 마르코프 과정(바로 앞 상태만 보고 다음 상태가 정해지는 연쇄)일 수 있다."
        />
        <ExplainedFormula
          question="정방향 한 step에서 이전 상태에는 √(1−βₜ), 잡음에는 √βₜ를 곱하는 이유는 무엇일까?"
          idea="독립인 두 항의 분산이 각각 1−βₜ와 βₜ가 되게 만들면 전체 배율은 보존한 채 신호는 조금 줄고 잡음은 조금 늘기 때문이다."
          formula={String.raw`x_t=\sqrt{1-\beta_t}\,x_{t-1}+\sqrt{\beta_t}\,\epsilon_t`}
          annotatedFormula={String.raw`\begin{aligned}
s_t&=\underbrace{\sqrt{1-\beta_t}\,x_{t-1}}_{\substack{\text{이전 신호를}\text{남긴 항}}}\\
n_t&=\underbrace{\sqrt{\beta_t}\,\epsilon_t}_{\substack{\text{새 가우시안}\text{잡음 항}}}\\
x_t&=\underbrace{s_t+n_t}_{\text{두 기여를 합성}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`\sqrt{1-\beta_t}\,x_{t-1}`,
              annotation: [
                "이전 상태에 남길 분산을 정한 뒤",
                "신호의 기여를 계산한다",
              ],
            },
            {
              expression: String.raw`\sqrt{\beta_t}\,\epsilon_t`,
              annotation: [
                "표준 가우시안을 잡음 배율만큼 늘려",
                "이번 step의 독립 손상을 만든다",
              ],
            },
            {
              expression: String.raw`\text{신호}+\text{잡음}`,
              annotation: ["독립인 두 항을 더해", "다음 잡음 낀 상태를 만든다"],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\beta_t`,
              name: "잡음 분산 증가분",
              description: "시각 t에서 새로 넣는 잡음의 분산이다.",
            },
            {
              symbol: String.raw`\epsilon_t`,
              name: "표준 가우시안 잡음",
              description: "평균 0, 분산 1인 독립 표본이다.",
            },
          ]}
          assumptions={[
            "εₜ는 xₜ₋₁과 독립인 표준 가우시안이다.",
            "0<βₜ<1이며 모든 방향에 같은 스칼라 일정(isotropic scalar schedule)을 쓴다.",
          ]}
          interpretation="βₜ는 잡음 제거기가 학습하는 가중치가 아니라 학습 쌍의 난이도를 정하는 일정(schedule)이다."
        />
      </section>

      <section id="schedule" className="space-y-6">
        <LearningHeader
          n="01"
          kicker="여러 step을 한 식으로 접기"
          title="누적 일정은 임의의 잡음 수준을 한 번에 만든다"
        />
        <ShortExplainer spec={SCHEDULE_HEAD_SHORT} />
        <CumulativeScheduleViz />
        <LearningTerm
          name="누적 잡음 일정(cumulative noise schedule)"
          shape="αₜ=1−βₜ · ᾱₜ=∏ₛ₌₁ᵗαₛ"
          meaning="step마다 남긴 신호 분산의 비율을 곱해, 원본 신호가 시각 t까지 얼마나 남았는지 나타낸다."
          example="β₁=0.1, β₂=0.2이면 ᾱ₂=0.9×0.8=0.72이고 잡음 분산은 0.28이다."
          boundary="가우시안은 합성해도 가우시안이라 닫힌 형태(closed form)가 나오는 것이다. 임의의 손상에서 같은 식이 나오지는 않는다."
        />
        <ClosedFormScaleViz />
        <ExplainedFormula
          question="α를 여러 번 곱하는 이유는 무엇이고, 마지막 잡음 배율에 √(1−ᾱₜ)를 쓰는 이유는 무엇일까?"
          idea="step마다 남는 신호 분산의 비율을 모두 곱하면 원본이 남긴 전체 분산이 된다. 전체 분산 1에서 그 몫을 빼면 누적 잡음 분산이 나온다."
          formula={String.raw`\bar\alpha_t=\prod_{s=1}^{t}(1-\beta_s),\qquad x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon`}
          annotatedFormula={String.raw`\begin{aligned}
\bar\alpha_t&=\underbrace{\prod_{s=1}^{t}(1-\beta_s)}_{\substack{\text{신호가 남는 비율}\text{누적 곱}}}\\
s_t&=\underbrace{\sqrt{\bar\alpha_t}x_0}_{\text{원본 신호 항}}\\
n_t&=\underbrace{\sqrt{1-\bar\alpha_t}\epsilon}_{\text{누적 잡음 항}}\\
x_t&=\underbrace{s_t+n_t}_{\text{두 항을 합성}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`\prod_{s=1}^{t}(1-\beta_s)`,
              annotation: [
                "step마다 신호가 남는 비율을 곱해",
                "t까지 남은 전체 신호 분산을 계산한다",
              ],
            },
            {
              expression: String.raw`1-\bar\alpha_t`,
              annotation: [
                "전체 분산 1에서 신호의 몫을 빼",
                "누적 잡음 분산을 계산한다",
              ],
            },
            {
              expression: String.raw`\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon`,
              annotation: [
                "신호와 잡음에 표준편차 배율을 곱해 더하면",
                "중간 전이 없이 잡음 낀 상태를 바로 뽑는다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\bar\alpha_t`,
              name: "누적 신호 분산",
              description: "원본의 분산이 시각 t까지 남는 비율이다.",
            },
            {
              symbol: String.raw`x_t`,
              name: "잡음 낀 상태",
              description: "고른 잡음 수준에서 신경망이 받는 입력이다.",
            },
          ]}
          assumptions={[
            "정방향 전이가 독립이고 모든 방향에 같은 가우시안이다.",
            "x₀와 ε를 독립으로 뽑는다.",
          ]}
          interpretation="ᾱₜ=0.64이면 신호 배율은 0.8, 잡음 배율은 0.6이다. x₀=2, ε=−1이면 xₜ=1.0이 된다."
        />
        <ScheduleShapeViz />
        <LearningTerm
          name="잡음 일정의 모양 선택 — linear와 cosine"
          shape="linear: βₜ가 t에 비례해 고르게 증가 / cosine: 누적 신호가 cos² 곡선을 따름"
          meaning="βₜ의 절대값이 아니라 모양이 학습 난이도의 분포를 정한다. 원래 DDPM(Denoising Diffusion Probabilistic Models, 잡음 제거 확산 확률 모형)의 linear 일정은 T에 닿기 전에 신호를 거의 다 없애서, 신호가 거의 남지 않은 끝 구간의 step들이 학습 신호를 낭비한다."
          example="linear 일정은 t가 T의 20%만 지나도 누적 신호가 이미 크게 떨어지지만, cosine 일정은 앞뒤 구간에서 더 완만하게 줄어 모든 잡음 수준이 고르게 학습된다."
          boundary="cosine 일정은 작은 offset(더해 주는 보정값)을 두어 t가 0에 가까울 때 βₜ가 0에 너무 붙는 것도 막는다. Nichol과 Dhariwal(Improved DDPM)의 실험 결과이며, 모든 데이터와 해상도에서 최적이라는 보장은 아니다."
        />
      </section>

      <section id="target" className="space-y-6">
        <LearningHeader
          n="02"
          kicker="신경망이 맞힐 양을 고르기"
          title="같은 잡음 낀 상태라도 예측 대상에 따라 최적화가 달라진다"
        />
        <ShortExplainer spec={TARGET_HEAD_SHORT} />
        <LearningTerm
          name="확산 예측 대상(prediction target)"
          shape="ε 예측 · x₀ 예측 · v(velocity, 속도) 예측 · 점수(score) 예측"
          meaning="신경망의 출력이 어떤 양을 직접 근사할지와 잡음 수준별 손실 가중치를 함께 고정하는 학습 계약이다."
          example="ε̂를 얻으면 x̂₀=(xₜ−σₜε̂)/αₜ로 바꿀 수 있다(여기서 αₜ는 1−βₜ가 아니라 √ᾱₜ, σₜ는 √(1−ᾱₜ)). 하지만 αₜ가 작으면 ε̂의 예측 오차도 σₜ/αₜ만큼 증폭된다."
          boundary="두 예측 대상이 대수적으로 서로 바뀌더라도 유한 정밀도, 가중치, 신경망 용량 아래에서는 같은 학습 문제가 되지 않는다."
        />
        <BackboneContractViz />
        <LearningTerm
          name="복원 신경망의 계약(backbone contract)"
          shape="(잡음 낀 텐서, 시간, 선택 조건) → 같은 모양의 예측 대상"
          meaning="U-Net이나 DiT(Diffusion Transformer, 트랜스포머로 만든 복원 신경망) 같은 구조 이름보다 먼저 고정해야 하는 텐서(tensor, 여러 축으로 놓은 숫자 배열)의 입출력 규격이다."
          example="B×4×64×64 잠재 텐서(latent, 그림을 압축한 표현)와 시간 B, 글 B×L×D를 받아 B×4×64×64 ε̂를 낸다."
          boundary="모든 확산 모형이 U-Net이나 교차 어텐션(cross-attention)을 쓰는 것은 아니다. 구조는 이 계약을 구현하는 한 방법일 뿐이다."
        />
        <ExplainedFormula
          question="예측 오차를 데이터·시간·잡음 전체에서 평균하는 이유는 무엇일까?"
          idea="신경망은 특정한 그림 한 장이나 한 가지 잡음 수준만 복원하는 함수가 아니라, 데이터 분포와 뽑힌 모든 난이도에서 다시 쓰이는 복원기여야 하기 때문이다."
          formula={String.raw`\mathcal L_\epsilon(\theta)=\mathbb E_{x_0,t,\epsilon}\left[\left\|\epsilon-\epsilon_\theta(x_t,t)\right\|_2^2\right]`}
          annotatedFormula={String.raw`\begin{aligned}
r&=\underbrace{\epsilon-\epsilon_\theta(x_t,t)}_{\text{정답과 예측의 차이(잔차)}}\\
e&=\underbrace{\lVert r\rVert_2^2}_{\text{잔차의 제곱 크기}}\\
\mathcal L_\epsilon(\theta)&=\underbrace{\mathbb E_{x_0,t,\epsilon}[e]}_{\substack{\text{데이터·시간·잡음을}\text{뽑아 평균}}}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned} r&=\underbrace{\epsilon-\epsilon_\theta(x_t,t)}_{\text{정답과 예측의 차이(잔차)}}\\ e&=\underbrace{\lVert r\rVert_2^2}_{\text{잔차의 제곱 크기}}\\ \mathcal L_\epsilon(\theta)&=\underbrace{\mathbb E_{x_0,t,\epsilon}[e]}_{\substack{\text{데이터·시간·잡음을}\\[2pt]\text{뽑아 평균}}} \end{aligned}`}
          operations={[
            {
              expression: String.raw`\epsilon-\epsilon_\theta(x_t,t)`,
              annotation: [
                "주입한 정답 잡음에서 예측을 빼",
                "표본별 잔차를 만든다",
              ],
            },
            {
              expression: String.raw`\|\epsilon-\widehat\epsilon\|_2^2`,
              annotation: [
                "잔차의 성분을 제곱해 합하면",
                "방향 없는 양수 오차가 된다",
              ],
            },
            {
              expression: String.raw`\mathbb E_{x_0,t,\epsilon}[\cdot]`,
              annotation: [
                "데이터·시간·잡음에 걸쳐 평균해",
                "전체 학습 목적함수를 정의한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\epsilon_\theta`,
              name: "잡음 예측기",
              description:
                "잡음 낀 입력과 시간을 읽어 더해진 잡음을 예측한다.",
            },
            {
              symbol: String.raw`t`,
              name: "잡음 수준",
              description: "일정에서 뽑은 복원 난이도이다.",
            },
          ]}
          assumptions={[
            "학습에서는 실제 ε를 알고 있다.",
            "표본을 뽑는 분포와 손실 가중치를 명시한다.",
          ]}
          interpretation="손실이 낮다고 해서 특정 생성기와 NFE에서 표본의 품질이 저절로 좋아지는 것은 아니다."
        />
      </section>

      <section id="loss-derivation" className="space-y-6">
        <LearningHeader
          n="03"
          kicker="L_simple이 어디서 나오는지 되짚기"
          title="잡음 예측 손실은 증거 하한을 재가중한 결과다"
        />
        <ShortExplainer spec={LOSS_HEAD_SHORT} />
        <p className="text-lg leading-8">
          앞 절의 <code>L_ε</code>는 직관으로 고른 목적함수가 아니다. 로그
          가능도(log-likelihood)를 직접 최적화할 수 없어서 증거 하한(evidence
          lower bound, ELBO)을 대신 최대화하고(곧 부호를 뒤집은 L_vlb를
          최소화하고), 그 하한을 역방향 step마다 가우시안 평균을 맞히는 문제로
          바꾼 뒤, 신경망이 평균 대신 잡음을 예측하도록 다시 표현(reparameterize)한
          결과가 바로 <code>L_ε</code>이다.
        </p>
        <ElboChainViz />
        <ExplainedFormula
          question="log p_θ(x₀)를 직접 최적화하지 못하면 어떤 대안을 쓸까?"
          idea="고정된 정방향 분포 q를 중요도 분포(importance distribution)로 써서 log p_θ(x₀)의 하한을 만든다. 베이즈 규칙(Bayes rule)으로 q(xₜ|x_{t-1})을 q(x_{t-1}|xₜ,x₀)로 바꿔 쓰면 곱이 서로 상쇄되어(telescoping) 부호를 뒤집은 손실이 T+1개 항의 합으로 정리된다. 아래 식에서는 정방향 경로에 대한 기댓값 기호를 생략했다."
          formula={String.raw`L_{\mathrm{vlb}}=D_{\mathrm{KL}}(q(x_T\mid x_0)\Vert p(x_T))+\sum_{t=2}^{T}D_{\mathrm{KL}}(q(x_{t-1}\mid x_t,x_0)\Vert p_\theta(x_{t-1}\mid x_t))-\log p_\theta(x_0\mid x_1)`}
          annotatedFormula={String.raw`\begin{aligned}
L_T&=\underbrace{D_{\mathrm{KL}}(q(x_T\mid x_0)\Vert p(x_T))}_{\text{학습 매개변수가 없는 사전분포 맞춤 항}}\\
L_{t-1}&=\underbrace{D_{\mathrm{KL}}(q(x_{t-1}\mid x_t,x_0)\Vert p_\theta(x_{t-1}\mid x_t))}_{\text{역방향 step마다 정답 사후분포와 모델을 맞추는 항}}\\
L_0&=\underbrace{-\log p_\theta(x_0\mid x_1)}_{\text{마지막 이산 복원 항}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}L_T\\[8pt]=\underbrace{D_{\mathrm{KL}}(q(x_T\mid x_0)\Vert p(x_T))}_{\substack{\text{학습 매개변수가 없는}\\[2pt]\text{사전분포 맞춤 항}}}\\[11pt]L_{t-1}\\[8pt]=\underbrace{\begin{gathered}D_{\mathrm{KL}}(q(x_{t-1}\mid x_t,x_0)\\[5pt]\Vert p_\theta(x_{t-1}\mid x_t))\end{gathered}}_{\substack{\text{역방향 step마다 정답 사후분포와}\\[2pt]\text{모델을 맞추는 항}}}\\[11pt]L_0=\underbrace{-\log p_\theta(x_0\mid x_1)}_{\text{마지막 이산 복원 항}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`D_{\mathrm{KL}}(q(x_T\mid x_0)\Vert p(x_T))`,
              annotation: [
                "정방향 q와 사전분포가 고정되어",
                "이 항에는 학습 매개변수가 없다",
              ],
            },
            {
              expression: String.raw`\begin{gathered}D_{\mathrm{KL}}(q(x_{t-1}\mid x_t,x_0)\\[4pt]\Vert p_\theta(x_{t-1}\mid x_t))\end{gathered}`,
              annotation: [
                "역방향 step마다 정답 사후분포와",
                "모델의 예측을 비교한다",
              ],
            },
            {
              expression: String.raw`-\log p_\theta(x_0\mid x_1)`,
              annotation: [
                "마지막에 연속값을 이산값으로 복원하는 일을",
                "별도의 복원 항으로 처리한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`q(x_{t-1}\mid x_t,x_0)`,
              name: "정답 역방향 사후분포",
              description:
                "정방향 사슬과 x₀를 알 때 계산할 수 있는 정답 역방향 분포이다.",
            },
            {
              symbol: String.raw`p_\theta(x_{t-1}\mid x_t)`,
              name: "학습하는 역방향 step",
              description: "신경망이 근사하는 역방향 분포이다.",
            },
            {
              symbol: "T",
              name: "정방향 전체 step 수",
              description: "정방향 사슬의 길이이자 역방향 합의 범위이다.",
            },
          ]}
          assumptions={[
            "정방향 q는 학습 매개변수가 없는 고정 가우시안 마르코프 사슬이다.",
            "T가 충분히 크고 잡음이 충분히 섞이면 q(x_T|x0)가 사전분포 N(0,I)에 가까워져 L_T가 작아진다.",
          ]}
          interpretation="L_T에는 학습 매개변수 θ가 없다. t=2…T의 L_{t−1}은 역방향 한 걸음에서 정답 사후분포와 모델을 비교한다. x₁에서 x₀를 복원하는 마지막 항 L₀에도 θ가 들어간다."
        />
        <LearningTerm
          name="닫힌 형태의 역방향 사후분포(closed-form reverse posterior)"
          shape="q(x_{t-1}|xₜ,x₀) = N(x_{t-1}; μ̃ₜ(xₜ,x₀), β̃ₜI)"
          meaning="정방향 사슬 전체가 가우시안이므로 베이즈 규칙으로 이 사후분포를 정확한 닫힌 형태로 계산할 수 있다. 두 가우시안의 곱은 다시 가우시안이기 때문이다."
          example="μ̃ₜ = (√ᾱ_{t-1}βₜ)/(1−ᾱₜ)·x₀ + (√αₜ(1−ᾱ_{t-1}))/(1−ᾱₜ)·xₜ, β̃ₜ = (1−ᾱ_{t-1})/(1−ᾱₜ)·βₜ"
          boundary="이 닫힌 형태는 정방향 과정이 정확히 가우시안 마르코프 사슬일 때만 성립한다."
        />
        <NoiseReparamViz />
        <ExplainedFormula
          question="모델이 평균 μ_θ 대신 잡음 ε_θ를 예측하도록 바꿔 쓰는 이유는 무엇일까?"
          idea="q(x_{t-1}|xₜ,x₀)와 p_θ(x_{t-1}|xₜ)를 같은 분산의 가우시안으로 두면 KL(KL 발산, 두 분포가 얼마나 다른지 재는 값)은 평균 차이의 제곱을 공통 분산의 두 배로 나눈 값이다. 닫힌 형태의 사후분포 평균을 xₜ와 ε만의 식으로 바꾸고 모델도 같은 꼴로 다시 짜면, 시각별 가중치와 잡음 예측 제곱 오차의 곱이 남는다."
          formula={String.raw`D_{\mathrm{KL}}=\frac{1}{2\sigma_t^2}\lVert\tilde\mu_t(x_t,x_0)-\mu_\theta(x_t,t)\rVert^2`}
          annotatedFormula={String.raw`\begin{aligned}
D_{\mathrm{KL}}&=\underbrace{\frac{1}{2\sigma_t^2}\lVert\tilde\mu_t-\mu_\theta\rVert^2}_{\text{같은 분산의 두 가우시안 KL은 평균차 제곱에 비례}}\\
\mu_\theta(x_t,t)&=\underbrace{\frac{1}{\sqrt{\alpha_t}}\Big(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta(x_t,t)\Big)}_{\text{모델이 평균 대신 잡음 }\epsilon_\theta\text{를 내도록 다시 구성}}\\
L_{t-1}&=\underbrace{w_t\,\mathbb E\big[\lVert\epsilon-\epsilon_\theta(x_t,t)\rVert^2\big]}_{\text{대입 뒤에 남는 항 — }w_t=1\text{로 두면 }L_\varepsilon}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}D_{\mathrm{KL}}=\underbrace{\frac{1}{2\sigma_t^2}\lVert\tilde\mu_t-\mu_\theta\rVert^2}_{\substack{\text{같은 분산의 두 가우시안}\\[2pt]\text{KL은 평균차 제곱에 비례}}}\\[12pt]\mu_\theta(x_t,t)\\[8pt]=\underbrace{\begin{gathered}\frac{1}{\sqrt{\alpha_t}}\Big(x_t\\[5pt]-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta(x_t,t)\Big)\end{gathered}}_{\substack{\text{모델이 평균 대신 잡음 }\epsilon_\theta\\[2pt]\text{를 내도록 다시 구성}}}\\[12pt]L_{t-1}\\[8pt]=\underbrace{w_t\,\mathbb E\big[\lVert\epsilon-\epsilon_\theta(x_t,t)\rVert^2\big]}_{\substack{\text{대입 뒤에 남는 항 —}\\[2pt]w_t=1\text{로 두면 }L_\varepsilon}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\frac{1}{2\sigma_t^2}\lVert\tilde\mu_t-\mu_\theta\rVert^2`,
              annotation: [
                "같은 분산의 두 가우시안 KL을",
                "평균 차이의 제곱을 2σₜ²로 나눠 구한다",
              ],
            },
            {
              expression: String.raw`x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta(x_t,t)`,
              annotation: [
                "모델 출력을 평균이 아니라",
                "잡음 예측값으로 다시 구성한다",
              ],
            },
            {
              expression: String.raw`w_t\,\lVert\epsilon-\epsilon_\theta(x_t,t)\rVert^2`,
              annotation: [
                "대입한 뒤 남는 가중 항에서",
                "가중치를 1로 두면 잡음 예측 손실이 된다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\tilde\mu_t`,
              name: "닫힌 형태의 사후분포 평균",
              description:
                "베이즈 규칙으로 얻은 q(x_{t-1}|xₜ,x₀)의 평균이며, xₜ와 ε만의 식으로 다시 쓸 수 있다.",
            },
            {
              symbol: String.raw`\sigma_t^2`,
              name: "역방향 step의 분산",
              description:
                "p_θ(x_{t-1}|xₜ)에 고정한 분산이며 보통 β̃ₜ 또는 βₜ를 쓴다.",
            },
            {
              symbol: "w_t",
              name: "t별 손실 가중치",
              description:
                "치환 뒤에 남는 βₜ²/(2σₜ²αₜ(1−ᾱₜ)) 꼴의 계수이다.",
            },
          ]}
          assumptions={[
            "p_θ(x_{t-1}|xₜ)의 분산을 학습하지 않고 상수로 고정한다.",
            "x₀=(xₜ−√(1−ᾱₜ)ε)/√ᾱₜ로 사후분포 평균 안의 x₀를 xₜ,ε로 치환한다.",
          ]}
          interpretation="L_ε(=L_simple)은 이 유도에서 저절로 나온 결과가 아니라 w_t를 전부 1로 둔 재가중치 버전이다. Ho 등은 이 재가중이 낮은 잡음 수준(작은 t)의 기여를 줄이고 더 어려운 큰 t에 집중하게 해서 표본 품질을 실제로 개선한다는 것을 실험으로 보였다."
        />
        <p className="text-sm leading-7 text-muted-foreground">
          여기까지가 이 손실이 맞는 이유이다. 아래 두 알고리즘은 지금까지의 식을
          그대로 코드로 옮긴 것이며, 위에서 정의한 기호(x₀, ᾱₜ, ε, ε_θ)를
          그대로 쓴다.
        </p>
        <EmaTrackViz />
        <AlgorithmBlock
          title="학습 — gradient step 한 번 (수렴할 때까지 반복)"
          input={["x₀ ~ 학습 데이터", "T, {β₁,…,β_T} (고정한 잡음 일정)"]}
          steps={[
            {
              code: "t ~ Uniform({1, …, T})",
              note: "이번 step에서 학습할 잡음 수준을 무작위로 고른다.",
            },
            {
              code: "ε ~ N(0, I)",
              note: "x₀와 같은 모양의 표준 가우시안 잡음을 뽑는다.",
            },
            {
              code: "ᾱ_t = ∏ˢ₌₁ᵗ(1−β_s)",
              note: "미리 계산해 둔 조회표(lookup table)에서 t번째 값을 읽으면 된다.",
            },
            {
              code: "x_t = √ᾱ_t · x₀ + √(1−ᾱ_t) · ε",
              note: "정방향 반복을 t번 실행하지 않고 닫힌 형태로 바로 계산한다.",
            },
            {
              code: "loss = ‖ε − ε_θ(x_t, t)‖²",
              note: "신경망이 예측한 잡음과 실제로 주입한 잡음의 평균제곱오차(MSE)이다.",
            },
            {
              code: "θ ← θ − η · ∇_θ loss",
              note: "일반적인 gradient step으로 신경망 매개변수를 갱신한다.",
            },
            {
              code: "θ_ema ← m · θ_ema + (1−m) · θ",
              note: "θ_ema는 θ와 별도의 버퍼(지수 이동 평균을 담는 사본)이다. m=0.999~0.9999가 흔한 값이며, 표본을 뽑을 때는 θ가 아니라 θ_ema를 쓴다. 매 step의 잡음이 많은 θ보다 여러 step을 평균한 θ_ema가 더 안정적인 표본을 만들기 때문이다.",
            },
          ]}
          output="학습된 θ_ema (표본 추출에 쓸 최종 가중치)"
          repeatUntil="손실이 수렴하거나 정해진 step 수에 닿을 때까지 1~7을 반복한다."
        />
        <CodeViewButton
          onClick={() => sidebar.open("add-noise", codeRefs["add-noise"])}
        />
        <AlgorithmBlock
          title="생성 — xT에서 x0까지 T번 반복"
          input={[
            "학습된 ε_θ, T, {β₁,…,β_T}",
            "x_T ~ N(0, I)",
          ]}
          steps={[
            {
              code: "for t = T, T−1, …, 1:",
              note: "마지막 잡음에서 출발해 역순으로 반복한다.",
            },
            {
              code: "  z ~ N(0, I)   (t=1이면 z=0)",
              note: "마지막 step에서는 추가 잡음을 넣지 않아야 x₀가 결정적으로 남는다.",
            },
            {
              code: "  x_{t-1} = (1/√α_t)·(x_t − (β_t/√(1−ᾱ_t))·ε_θ(x_t,t)) + σ_t·z",
              note: "위의 μ_θ 식으로 평균을 계산한 뒤 사후분포 분산만큼 잡음을 다시 더한다.",
            },
          ]}
          output="x₀ — 생성된 표본"
          repeatUntil="t=T부터 t=1까지 매 step 위 세 줄을 순서대로 실행한다."
        />
        <CodeViewButton
          onClick={() => sidebar.open("reverse-step", codeRefs["reverse-step"])}
        />
      </section>

      <section id="score" className="space-y-6">
        <LearningHeader
          n="04"
          kicker="잡음 예측을 방향 화살표로 읽기"
          title="가우시안 점수는 지금의 점을 조건부 중심 쪽으로 가리킨다"
        />
        <ShortExplainer spec={SCORE_HEAD_SHORT} />
        <ScoreArrowViz />
        <LearningTerm
          name="가우시안 잡음과 점수의 관계(noise–score identity)"
          shape="조건부 점수(score) = −ε / 잡음 표준편차"
          meaning="가우시안 로그 밀도를 잡음 낀 좌표로 미분하면, 현재 점이 조건부 중심에서 벗어난 방향의 반대쪽을 가리키는 화살표가 나온다."
          example="σₜ=0.5, ε=2이면 조건부 점수는 −4이다."
          boundary="주변(marginal) 점수는 xₜ가 주어졌을 때 가능한 x₀들의 사후분포 평균이며, 한 쌍의 조건부 점수와 같지 않다."
        />
        <ExplainedFormula
          question="점수에서 더해진 잡음에 마이너스를 붙이고 σₜ로 나누는 이유는 무엇일까?"
          idea="가우시안 로그 밀도는 중심에서 멀수록 제곱으로 작아진다. 미분하면 중심에서 벗어난 변위의 반대 방향이 나오고, 분산으로 나누어 잡음 수준에 맞는 크기로 정규화된다."
          formula={String.raw`\nabla_{x_t}\log q(x_t\mid x_0)=-\frac{x_t-\alpha_t x_0}{\sigma_t^2}=-\frac{\epsilon}{\sigma_t}`}
          annotatedFormula={String.raw`\begin{aligned}
d_t&=\underbrace{x_t-\alpha_t x_0}_{\text{중심에서 벗어난 변위}}\\
s_t&=\underbrace{-\frac{d_t}{\sigma_t^2}}_{\substack{\text{방향을 뒤집고}\text{분산으로 정규화}}}\\
&=\underbrace{-\frac{\epsilon}{\sigma_t}}_{\text{잡음 배율로 쓴 점수}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`x_t-\alpha_t x_0`,
              annotation: [
                "잡음 낀 점에서 조건부 중심을 빼",
                "현재 변위를 계산한다",
              ],
            },
            {
              expression: String.raw`-(x_t-\alpha_t x_0)`,
              annotation: [
                "변위의 방향을 뒤집어",
                "밀도가 커지는 중심 방향을 만든다",
              ],
            },
            {
              expression: String.raw`-\epsilon/\sigma_t`,
              annotation: [
                "변위를 잡음 표준편차로 나눠",
                "잡음 수준에 맞는 점수의 크기를 계산한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`q(x_t\mid x_0)`,
              name: "조건부 섭동 밀도",
              description:
                "깨끗한 표본 하나에서 잡음 낀 상태가 나올 밀도이다.",
            },
            {
              symbol: String.raw`\nabla_{x_t}\log q`,
              name: "조건부 점수",
              description:
                "잡음 낀 좌표에서 로그 밀도가 가장 빠르게 커지는 방향이다.",
            },
          ]}
          assumptions={[
            "조건부 섭동(perturbation, 잡음을 더해 흔드는 일)이 가우시안이다.",
            "σₜ>0이며 x₀를 조건으로 고정한다.",
            "이 절의 αₜ는 1−βₜ가 아니라 √ᾱₜ, σₜ는 √(1−ᾱₜ)이다.",
          ]}
          interpretation="잡음 예측기는 알려진 배율 변환을 거쳐 점수장(score field)을 제공한다. 다만 유한한 신경망의 오차와 주변 평균은 별도의 문제이다."
        />
        <div id="paper-ddpm">
          <CitationBlock
            source="Ho et al. · Denoising Diffusion Probabilistic Models"
            citeKey={1}
            href="https://arxiv.org/abs/2006.11239"
          >
            <EvidenceFields
              problem="다루기 쉬운 정방향 잡음 주입과 학습한 역방향 과정으로 표본을 생성하는 문제"
              contribution="가우시안 사슬·변분 하한·잡음 제거 점수 맞추기(denoising score matching)와 단순화한 잡음 예측의 연결"
              assumptions="논문의 가우시안 일정·매개변수화·U-Net·표본 추출 설정"
              scope="CIFAR-10과 LSUN의 가능도·FID와 보고된 표본의 범위"
              notClaim="모든 확산 모형이 1,000 step과 동일한 U-Net, 동일한 예측 대상을 쓴다는 뜻이 아님"
            />
          </CitationBlock>
        </div>
        <div id="paper-unet">
          <CitationBlock
            source="Ronneberger et al. · U-Net"
            citeKey={2}
            href="https://arxiv.org/abs/1505.04597"
          >
            <EvidenceFields
              problem="맥락과 정밀한 위치를 함께 얻어야 하는 분할(segmentation) 문제"
              contribution="수축·확장 경로와 같은 크기끼리 잇는 긴 건너뛰기 연결(skip)"
              assumptions="원래의 생의학 분할 구조"
              scope="논문의 현미경 데이터셋과 보고된 분할 결과"
              notClaim="원래의 U-Net이 시간 조건과 어텐션을 포함한 확산 복원 신경망과 같지는 않음"
            />
          </CitationBlock>
        </div>
        <div data-viz="diffusion-foundation-concepts">
          <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
            title="이산 확산의 최소 개념 사다리"
            description="두 과정을 분리하고, 가우시안 쌍을 만든 뒤, 예측 대상과 점수를 잇는다."
            steps={[
              {
                label: "계약",
                detail: "학습 쌍과 생성 반복을 분리",
              },
              { label: "손상", detail: "가우시안 신호와 잡음을 합성" },
              { label: "예측", detail: "ε·x₀·v 중 대상을 선택" },
              { label: "방향", detail: "잡음을 점수로 변환" },
            ]}
          />
        </div>
        <p className="leading-7">
          이제 점수를 연속 시간의 움직임으로 옮기는 일은{" "}
          <a
            className="font-semibold text-primary underline"
            href="/cs/ai/diffusion-continuous-time"
          >
            연속 시간 확산
          </a>
          글이 맡는다.
        </p>
        <ContentBoundary article="diffusion-models" />
      </section>
      <DiffusionLearningMapReturn current="foundation" />
    </article>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ diffusers: diffusionModelsTree }}
        projectMetas={{
          diffusers: {
            id: "diffusers",
            label: "HuggingFace diffusers · Python",
            badgeClass: "bg-violet-500/10 border-violet-500 text-violet-700",
          },
        }}
      />
    </>
  );
}
