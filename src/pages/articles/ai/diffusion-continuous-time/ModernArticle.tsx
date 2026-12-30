import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  EvidenceFields,
  LearningHeader,
  LearningTerm,
} from "../diffusion-shared";
import ContinuousTransportViz from "./ContinuousTransportViz";
import FlowCrossingViz from "./viz/FlowCrossingViz";
import MarginalPathsViz from "./viz/MarginalPathsViz";
import SolverErrorViz from "./viz/SolverErrorViz";
import { REVERSE_SDE_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "../shared/DiffusionLearningLocator";

export default function ContinuousDiffusionArticle() {
  return (
    <article id="overview" className="space-y-16">
      <DiffusionLearningLocator current="continuous" />
      <section id="reverse-sde" className="space-y-6">
        <LearningHeader
          n="00"
          kicker="먼저 무작위 경로부터 정의한다"
          title="역방향 SDE에서 시간을 거꾸로 따라가려면 밀도가 높아지는 방향을 알아야 한다"
        />
        <ShortExplainer spec={REVERSE_SDE_HEAD_SHORT} />
        <p className="text-lg leading-8">
          <strong>SDE</strong>(확률미분방정식)는 상태를 움직이는 평균 방향인
          drift와, 매 순간 새로 들어오는 브라운 운동의 무작위성을 한 식에 적은
          변화 법칙이다. 정방향 확산이 확률 질량을 넓게 퍼뜨렸으니, 거꾸로
          모으려면 지금 밀도가 높은 쪽이 어디인지 알려 주는 점수(score)가
          있어야 한다.
        </p>
        <ContinuousTransportViz />
        <LearningTerm
          name="역방향 SDE(reverse-time SDE)"
          shape="정방향 drift − 확산²×점수 + 역방향 브라운 증분"
          meaning="마지막 잡음에서 데이터 분포 쪽으로 돌아오도록, 정방향 drift를 점수로 고친 무작위 동역학이다."
          example="f=0, g=1, score=−2이면 역방향 drift 계수 f−g²·score는 +2다. 다만 시간을 거꾸로(dt&lt;0) 적분하므로 표본은 점수가 가리키는 −x 방향, 곧 밀도가 높은 쪽으로 움직인다."
          boundary="참 점수와 연속 적분을 가정한 이론이다. 신경망이 근사한 점수와 유한한 step에서는 정확한 표본이라는 보장이 사라진다."
        />
        <ExplainedFormula
          question="역방향 drift에서는 왜 점수에 g(t)²을 곱해 빼야 할까?"
          idea="정방향 확산이 g² 크기로 밀도를 퍼뜨린 만큼, 역방향 과정은 현재 밀도의 기울기를 같은 분산 비율로 써서 확률의 흐름(probability current)을 되돌려야 한다."
          formula={String.raw`d x_t=\left[f(x_t,t)-g(t)^2\nabla_x\log p_t(x_t)\right]dt+g(t)d\bar W_t`}
          annotatedFormula={String.raw`\begin{aligned}
b_{\rm rev}&=\underbrace{f-g^2\nabla_x\log p_t}_{\substack{\text{정방향 drift에서}\text{점수 보정을 뺌}}}\\
n_t&=\underbrace{g\,d\bar W_t}_{\text{역방향 무작위 증분}}\\
d x_t&=\underbrace{b_{\rm rev}dt+n_t}_{\text{drift와 무작위성을 합성}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`g(t)^2\nabla_x\log p_t(x_t)`,
              annotation: [
                "밀도가 오르는 방향을 확산 분산 비율만큼 키워",
                "정방향 퍼짐을 되돌릴 보정을 만든다",
              ],
            },
            {
              expression: String.raw`f-g^2\nabla\log p_t`,
              annotation: [
                "정방향 drift에서 점수 보정을 빼",
                "역방향 확률 흐름을 구성한다",
              ],
            },
            {
              expression: String.raw`g(t)d\bar W_t`,
              annotation: [
                "역방향 시간에도 브라운 증분을 더해",
                "한 시각의 분포 안에서 무작위 경로를 뽑는다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`f`,
              name: "정방향 drift",
              description: "정방향 SDE에서 무작위가 아닌 평균 속도이다.",
            },
            {
              symbol: String.raw`g`,
              name: "확산 계수",
              description: "브라운 잡음의 순간 크기이다.",
            },
            {
              symbol: String.raw`p_t`,
              name: "시간 t의 분포",
              description:
                "시각 t에서 모든 원본 데이터를 평균한 밀도이다.",
            },
          ]}
          assumptions={[
            "SDE와 밀도가 시간 역전 정리가 요구하는 매끄러움 조건을 만족한다고 가정한다.",
            "표본은 마지막 잡음 분포에서 t=T→0 방향으로 뽑는다.",
          ]}
          interpretation="점수를 0으로 두면 퍼진 질량을 봉우리(mode) 쪽으로 모을 정보가 없다. 그래서 정방향 drift의 부호만 바꾸는 것으로는 부족하다."
        />
      </section>

      <section id="probability-flow" className="space-y-6">
        <LearningHeader
          n="01"
          kicker="무작위성을 속도로 옮긴다"
          title="확률 흐름 ODE(probability-flow ODE)는 같은 시간별 분포를 결정적인 경로로 실어 나른다"
        />
        <MarginalPathsViz />
        <LearningTerm
          name="확률 흐름 ODE(probability-flow ODE)"
          shape="drift = f − ½g² score · 브라운 항 없음"
          meaning="SDE에서 확산이 하던 일을 무작위 없는 속도로 옮겨, 각 시각의 밀도 변화를 맞춘 ODE이다."
          example="역방향 SDE의 점수 계수가 −g²이면 확률 흐름 ODE의 점수 계수는 −g²/2다."
          boundary="같은 것은 각 시각의 분포(time marginal)뿐이다. 같은 초기 잡음에서 출발한 입자의 궤적이나 유한한 step으로 얻은 표본까지 같은 것은 아니다."
        />
        <ExplainedFormula
          question="ODE에서는 점수 보정이 왜 절반이고 브라운 항은 왜 사라질까?"
          idea="SDE에서 밀도가 변하는 데에는 drift가 실어 나르는 몫과 확산이 퍼뜨리는 몫이 함께 들어 있다. 무작위 없는 연속 방정식(continuity equation) 하나로 같은 밀도 변화를 만들려면, 확산이 하던 기여를 절반만큼 점수 방향의 속도로 옮겨 놓아야 한다."
          formula={String.raw`\frac{d x_t}{dt}=f(x_t,t)-\frac{1}{2}g(t)^2\nabla_x\log p_t(x_t)`}
          annotatedFormula={String.raw`\begin{aligned}
c_t&=\underbrace{\frac12 g(t)^2\nabla_x\log p_t}_{\substack{\text{확산의 효과를}\text{점수 속도로 변환}}}\\
v_t&=\underbrace{f(x_t,t)-c_t}_{\text{결정적인 흐름 속도장}}\\
\frac{d x_t}{dt}&=\underbrace{v_t}_{\text{브라운 항 없는 경로}}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned} c_t&=\underbrace{\frac12 g(t)^2\nabla_x\log p_t}_{\substack{\text{확산의 효과를}\\[2pt]\text{점수 속도로 변환}}}\\ v_t&=\underbrace{f(x_t,t)-c_t}_{\text{결정적인 흐름 속도장}}\\ \frac{d x_t}{dt}&=\underbrace{v_t}_{\text{브라운 항 없는 경로}} \end{aligned}`}
          operations={[
            {
              expression: String.raw`\frac12 g(t)^2\nabla_x\log p_t`,
              annotation: [
                "확산 분산이 만든 밀도의 흐름을",
                "ODE 속도에 필요한 절반의 점수 보정으로 바꾼다",
              ],
            },
            {
              expression: String.raw`f-\frac12g^2\nabla\log p_t`,
              annotation: [
                "무작위 없는 두 속도를 합쳐",
                "같은 시간별 분포를 실어 나를 속도장을 정의한다",
              ],
            },
            {
              expression: String.raw`dx_t/dt`,
              annotation: [
                "브라운 증분 없이 미분만 적어",
                "초기 상태가 정해지면 경로가 하나로 정해진다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`dx_t/dt`,
              name: "확률 흐름의 속도",
              description:
                "입자 하나를 결정적으로 움직이는 순간 속도이다.",
            },
          ]}
          assumptions={[
            "점수와 밀도가 연속 방정식·Fokker–Planck 방정식으로 바꾸기에 충분히 매끄럽다고 가정한다.",
            "정확한 연속 동역학에서 시간별 분포가 같다는 것과 유한한 풀이기(solver)의 결과를 구분한다.",
          ]}
          interpretation="SDE와 ODE는 각 시각의 분포를 공유할 수 있지만, SDE에는 무작위성이 계속 들어오므로 경로 하나하나가 같아지지는 않는다."
        />
        <LearningTerm
          name="DDIM = 확률 흐름 ODE의 이산 Euler step"
          shape="x_{t-1} = sqrt(a_{t-1}) * x0_hat(x_t) + sqrt(1-a_{t-1}) * eps_theta(x_t,t)"
          meaning="DDPM 논문 이후 나온 DDIM(Song et al. 2020)은 위의 확률 흐름 ODE를 유한한 step으로 이산화한 결정적 sampler이다. 매 step 같은 잡음 z를 다시 뽑지 않고, x0를 먼저 추정한 뒤 그 추정치를 다음 잡음 수준으로 옮긴다."
          example="x0_hat(x_t) = (x_t - sqrt(1-a_t) * eps_theta(x_t,t)) / sqrt(a_t)로 x0를 먼저 복원하고, 그 값을 t-1 시점의 정방향 식에 다시 대입해 x_{t-1}을 만든다."
          boundary="DDPM의 확률적 샘플링(위 Sampling 알고리즘)은 매 step 새 잡음 z를 더하지만, DDIM은 z=0인 극한이라 같은 x_T에서 항상 같은 x0가 나온다. 그래서 step 수를 크게 줄여도(T=1000 대신 50) 품질이 덜 떨어진다."
        />
      </section>

      <section id="flow-matching" className="space-y-6">
        <LearningHeader
          n="02"
          kicker="점수 대신 속도를 직접 가르친다"
          title="플로 매칭(flow matching)은 고른 확률 경로의 움직임을 회귀로 배운다"
        />
        <FlowCrossingViz />
        <LearningTerm
          name="조건부 플로 매칭 목적식"
          shape="끝점 쌍 → 조건부 경로 xₜ → 목표 속도 uₜ"
          meaning="계산하기 쉬운 조건부 경로의 속도를 목표로 주면, 신경망은 같은 위치에서 가능한 속도들의 조건부 평균을 배우게 된다."
          example="직선 경로 xₜ=(1−t)x₀+tx₁의 목표 속도는 u=x₁−x₀다."
          boundary="경로와 양 끝점의 짝짓기(coupling)는 설계로 고르는 것이다. 점수 기반 SDE의 목적식이나 궤적과 저절로 같아지지 않는다."
        />
        <ExplainedFormula
          question="양 끝점을 직선으로 이으면 목표 속도가 왜 x₁−x₀가 될까?"
          idea="t에 곱해진 계수만 미분하면 된다. x₀의 계수는 −1, x₁의 계수는 +1이므로 두 끝점 사이의 변위가 그대로 일정한 속도가 된다."
          formula={String.raw`x_t=(1-t)x_0+t x_1,\qquad u_t=\frac{d x_t}{dt}=x_1-x_0`}
          annotatedFormula={String.raw`\begin{aligned}
a_t&=\underbrace{(1-t)x_0}_{\text{출발점 비중을 줄임}}\\
b_t&=\underbrace{t x_1}_{\text{도착점 비중을 늘림}}\\
x_t&=\underbrace{a_t+b_t}_{\text{직선 위 중간 state}}\\
u_t&=\underbrace{\frac{d x_t}{dt}=x_1-x_0}_{\text{일정한 endpoint displacement}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`(1-t)x_0+t x_1`,
              annotation: [
                "두 끝점에 합이 1인 비중을 줘",
                "중간 상태를 직선 위에 놓는다",
              ],
            },
            {
              expression: String.raw`d x_t/dt`,
              annotation: [
                "경로가 시간에 따라 변하는 비율을 구해",
                "신경망이 맞힐 순간 속도를 만든다",
              ],
            },
            {
              expression: String.raw`x_1-x_0`,
              annotation: [
                "도착점에서 출발점을 빼",
                "직선 전체에서 일정한 이동 방향을 얻는다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`x_0,x_1`,
              name: "짝지은 끝점",
              description: "고른 출발 표본과 도착 표본의 쌍이다.",
            },
            {
              symbol: String.raw`u_t`,
              name: "조건부 속도",
              description:
                "그 끝점 쌍의 경로를 움직이는 목표 속도장이다.",
            },
          ]}
          assumptions={[
            "끝점의 짝짓기와 보간 경로를 분명히 적어 둔다.",
            "경로가 미분 가능하고 목표 속도를 계산할 수 있어야 한다.",
          ]}
          interpretation="제곱 오차를 가장 작게 하는 답은 E[uₜ|xₜ,t]이다. 그래서 끝점 쌍 여러 개가 같은 xₜ를 지나면, 신경망이 내는 속도는 그 쌍들의 사후 평균(posterior average)이 된다."
        />
      </section>

      <section id="solver-budget" className="space-y-6">
        <LearningHeader
          n="03"
          kicker="연속 속도장을 유한한 계산으로 실행한다"
          title="학습한 속도장과 풀이기는 오차와 비용을 따로 가진다"
        />
        <SolverErrorViz />
        <LearningTerm
          name="학습한 속도장과 풀이기의 실행 계약"
          shape="학습한 속도장 + 시간 격자 + 갱신 규칙 + 허용 오차 → 유한한 표본"
          meaning="연속 동역학을 실제 텐서 갱신으로 바꾸는 시간 격자·풀이기(solver)·정밀도·오차 한도의 실행 약속이다."
          example="Euler 20 step은 보통 20 NFE이고, Heun 10 step은 예측(predictor)과 보정(corrector)을 한 번씩 해 20 NFE가 된다."
          boundary="고차 풀이기가 학습한 속도장의 근사 오차까지 없애 주지는 않으며, NFE가 같다고 실제 걸리는 시간(wall-clock)이 같다는 뜻도 아니다."
        />
        <LearningTerm
          name="신경망 호출 수(NFE, network function evaluations)"
          shape="비싼 디노이저·점수·속도 신경망의 실제 호출 횟수"
          meaning="sampler가 몇 step인지 대신, 학습한 속도장을 몇 번 평가했는지 세는 모델 호출 예산이다."
          example="Heun 4 step은 보통 8 NFE다. CFG의 두 갈래(조건을 넣은 예측과 넣지 않은 예측)를 따로 실행하면 실제 계산량 장부에 호출을 더 적어야 한다."
          boundary="신경망 크기·해상도·배치·정밀도·커널이 다르면 NFE만으로 지연 시간(latency)을 비교할 수 없다."
        />
        <ExplainedFormula
          question="표본 오차를 풀이기 오차 하나로 부르지 않고 속도장·이산화·계산 항으로 나누는 이유는 무엇일까?"
          idea="step을 더 작게 하면 수치 근사는 좋아지지만 잘못 배운 속도는 고쳐지지 않는다. 반대로 속도장이 정확해도 풀이기가 너무 거칠면 경로를 놓친다."
          formula={String.raw`E_{\rm sample}\ \lesssim\ E_{\rm field}+E_{\rm discretization}(h,p),\qquad C_{\rm model}=\mathrm{NFE}\times C_{\rm call}`}
          annotatedFormula={String.raw`\begin{aligned}
e_f&=\underbrace{E_{\rm field}}_{\text{학습한 속도장의 오차}}\\
e_h&=\underbrace{E_{\rm discretization}(h,p)}_{\text{유한한 풀이기의 오차}}\\
E_{\rm sample}&\lesssim\underbrace{e_f+e_h}_{\text{두 오차 원인을 나눠 더함}}\\
C_{\rm model}&=\underbrace{\mathrm{NFE}\times C_{\rm call}}_{\text{호출 수와 호출당 비용을 곱함}}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned} e_f&=\underbrace{E_{\rm field}}_{\text{학습한 속도장의 오차}}\\[7pt]e_h&=\underbrace{E_{\rm discretization}(h,p)}_{\text{유한한 풀이기의 오차}}\\[7pt]E_{\rm sample}&\lesssim\underbrace{e_f+e_h}_{\substack{\text{두 오차 원인을}\\[2pt]\text{나눠 더함}}}\\[7pt]C_{\rm model}&=\underbrace{\mathrm{NFE}\times C_{\rm call}}_{\substack{\text{호출 수와 호출당}\\[2pt]\text{비용을 곱함}}} \end{aligned}`}
          operations={[
            {
              expression: String.raw`E_{\rm field}+E_{\rm discretization}`,
              annotation: [
                "학습 오차와 적분 오차를 더해",
                "표본이 어긋나는 서로 다른 원인을 나눈다",
              ],
            },
            {
              expression: String.raw`E_{\rm discretization}(h,p)`,
              annotation: [
                "step 크기와 풀이기 차수를 넣어",
                "유한한 적분 오차의 조건을 기록한다",
              ],
            },
            {
              expression: String.raw`\mathrm{NFE}\times C_{\rm call}`,
              annotation: [
                "호출 횟수에 호출당 비용을 곱해",
                "모델 평가의 계산량 장부를 만든다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`h`,
              name: "Step 크기",
              description: "시간 격자에서 한 번 갱신하는 간격이다.",
            },
            {
              symbol: String.raw`p`,
              name: "풀이기 차수",
              description:
                "매끄러운 정확한 속도장에서 국소 근사가 좋아지는 정도를 나타내는 차수이다.",
            },
          ]}
          assumptions={[
            "오차 한계를 말할 때는 노름(norm)·매끄러움 조건·시간 구간을 함께 적는다.",
            "NFE 말고 메모리 이동과 scheduler의 부담은 따로 측정한다.",
          ]}
          interpretation="20-step Euler와 10-step Heun이 둘 다 20 NFE라도, 경로 오차와 실제 걸리는 시간이 같다고 결론 내릴 수 없다."
        />
        <div id="paper-score-sde">
          <CitationBlock
            source="Song et al. · Score-Based Generative Modeling through SDEs"
            citeKey={1}
            href="https://arxiv.org/abs/2011.13456"
          >
            <EvidenceFields
              problem="이산 점수 모델을 연속 동역학과 풀이기로 하나로 묶는 문제"
              contribution="정방향·역방향 SDE, 예측-보정(predictor-corrector) sampler와 확률 흐름 ODE"
              assumptions="SDE의 매끄러움 조건과 참 점수, 신경망 근사와 유한한 풀이기를 구분"
              scope="논문의 이미지 생성·가능도·역문제 실험"
              notClaim="SDE와 ODE의 경로가 같다거나, 유한한 NFE에서 정확한 표본을 보장한다고 주장하지 않는다"
            />
          </CitationBlock>
        </div>
        <div id="paper-flow-matching">
          <CitationBlock
            source="Lipman et al. · Flow Matching for Generative Modeling"
            citeKey={2}
            href="https://arxiv.org/abs/2210.02747"
          >
            <EvidenceFields
              problem="연속 normalizing flow를 ODE 시뮬레이션 없이 학습하는 문제"
              contribution="조건부 경로 속도의 회귀와 주변 속도장(marginal vector field)의 연결"
              assumptions="계산할 수 있는 경로·속도·짝짓기와 논문의 설정"
              scope="디퓨전 경로와 OT 경로의 가능도 및 표본 비교"
              notClaim="임의의 경로가 같은 직선성·품질·NFE를 보장한다고 주장하지 않는다"
            />
          </CitationBlock>
        </div>
        <div data-viz="continuous-diffusion-concepts">
          <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
            title="연속시간 생성의 개념 조합"
            description="먼저 동역학을 나누고, 마지막에 유한한 풀이기의 비용을 붙인다."
            steps={[
              { label: "무작위", detail: "역방향 SDE와 점수 보정" },
              {
                label: "결정적",
                detail: "시간별 분포가 같은 확률 흐름 ODE",
              },
              {
                label: "직접 속도장",
                detail: "조건부 속도 회귀",
              },
              { label: "실행", detail: "풀이기 오차와 NFE 장부" },
            ]}
          />
        </div>
        <ContentBoundary article="diffusion-continuous-time" />
      </section>
      <DiffusionLearningMapReturn current="continuous" />
    </article>
  );
}
