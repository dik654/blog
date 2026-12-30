import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import TermBreakdown from "@/components/articles/term-breakdown";
import DistillationLearningFlowViz from "./viz/DistillationLearningFlowViz";
import TemperatureOddsViz from "./viz/TemperatureOddsViz";
import GapRecoveryViz from "./viz/GapRecoveryViz";
import KlDirectionViz from "./viz/KlDirectionViz";
import FeatureBridgeViz from "./viz/FeatureBridgeViz";
import ScopeTaxonomy from "./ScopeTaxonomy";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KD_LOSS, KD_RELEASE, KD_REVIEW } from "./viz/classic-sections.shorts";
import DistillationPathLocator, {
  DistillationMapReturn,
} from "./DistillationPathLocator";

export default function ClassicDistillationArticle() {
  return (
    <article>
      <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
        <header>
          <p className="text-sm font-semibold text-primary">
            무엇을 전달할지부터 정한다
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            증류는 teacher의 신호를 student의 학습 목표로 바꾸는 일이다
          </h2>
        </header>
        <DistillationLearningFlowViz mode="classic" />
        <p className="text-lg leading-8">
          Teacher를 통해서는 class logit이나 hidden feature를 관측할 수 있다. 다만 student가 그 신호를 그대로 담을 수는 없어서 공유 class 순서, temperature, layer·position 대응과 projection부터 정해 둔다. Distillation loss가 작아졌다고 정답 성능이 좋아진 것은 아니므로 hard label과 독립 test는 끝까지 남긴다.
        </p>
        <TermBreakdown
          title="Teacher model · student model · knowledge distillation이 가리키는 관계"
          description="이 글에서 거듭 쓰는 세 역할의 뜻이다."
          items={[
            {
              term: "Teacher model",
              description:
                "이미 학습을 마쳐 고정해 두고 참조만 하는 모델이다. Gradient를 받지 않고 student가 맞춰야 할 target만 만든다.",
              example: "(가정) 24층·1024차원의 대형 classifier가 teacher를 맡는다.",
              boundary:
                "Teacher가 크거나 유명하다고 student 품질이 보장되지는 않으며, teacher의 오류도 target에 그대로 남는다.",
            },
            {
              term: "Student model",
              description:
                "실제로 backprop을 받아 갱신되는 모델로, 대개 더 작고 배포 비용이 싸다.",
              example: "(가정) 12층·384차원 모델이 teacher의 판단을 student target으로 삼아 배운다.",
              boundary:
                "Student capacity가 너무 작으면 teacher signal을 아무리 잘 만들어도 담아낼 곳이 없다.",
            },
            {
              term: "Knowledge distillation",
              description:
                "Teacher가 보여 준 신호(logit·feature·sequence)를 student가 재현하도록 학습시키는 절차 전체를 말한다.",
              example:
                "이 글에서는 logit·feature 신호를 다루고, sequence 신호는 별도 글에서 이어 간다.",
              boundary:
                "Distillation loss만으로는 끝나지 않는다. 마지막 승인은 hard label과 독립 test가 한다.",
            },
          ]}
        />
        <DistillationPathLocator current="signal-interface" />
        <ContentBoundary article="knowledge-distillation" />
      </section>
      <section id="soft-target" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · soft target</p>
          <h2 className="mt-2 text-2xl font-bold">
            Temperature는 class 순서를 바꾸지 않고 probability 차이를 완만하게
            만든다
          </h2>
        </header>
        <TemperatureOddsViz />
        <p>
          Logit은 softmax를 거치기 전의 class score다. 큰 score 하나가 probability를 독차지하면 정답이 아닌 class들의 관계는 보이지 않는다. 모든 logit 차이를 같은 양수 T로 나누면 class odds가 완만해지고, teacher가 여우와 고양이를 자동차보다 비슷하게 봤다는 정보가 살아남는다.
        </p>
        <ExplainedFormula
          question="Temperature가 두 class의 teacher odds를 어떻게 바꾸는가?"
          idea={
            <>
              Logit을 T로 나눠 지수화한 뒤 합으로 정규화한다. 공통 분모를 약분하면 두 class의 차이만 T로 나뉘어 odds에 남는다.
            </>
          }
          formula={String.raw`q_i^{(T)}=\frac{e^{z_i/T}}{\sum_j e^{z_j/T}},\qquad \frac{q_i^{(T)}}{q_k^{(T)}}=e^{(z_i-z_k)/T}`}
          annotatedFormula={String.raw`\begin{aligned}a_i&=\underbrace{z_i/T}_{\text{logit 차이를 T로 축소}}\\[4pt]w_i&=\underbrace{e^{a_i}}_{\text{순서를 보존한 양수 weight}}\\[4pt]q_i^{(T)}&=\underbrace{w_i/\sum_jw_j}_{\text{합이 1인 soft target}}\\[4pt]q_i^{(T)}/q_k^{(T)}&=\underbrace{e^{(z_i-z_k)/T}}_{\text{class 상대 odds}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}a_i=\underbrace{z_i/T}_{\text{logit 차이를 T로 축소}}\\[9pt]w_i=\underbrace{e^{a_i}}_{\substack{\text{순서를 보존한}\\[2pt]\text{양수 weight}}}\\[9pt]q_i^{(T)}=\underbrace{w_i/\sum_jw_j}_{\text{합이 1인 soft target}}\\[9pt]q_i^{(T)}/q_k^{(T)}=\underbrace{e^{(z_i-z_k)/T}}_{\text{class 상대 odds}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`z_i/T`,
              annotation: [
                "모든 class score 차이를 같은 T로 줄여",
                "분포의 sharpness를 낮춤",
              ],
            },
            {
              expression: String.raw`e^{a_i}`,
              annotation: [
                "score 순서를 유지하며 양수 weight로 바꿔",
                "softmax 정규화 준비",
              ],
            },
            {
              expression: String.raw`w_i/\sum_jw_j`,
              annotation: [
                "class weight를 전체 합으로 나눠",
                "teacher probability 생성",
              ],
            },
            {
              expression: String.raw`e^{(z_i-z_k)/T}`,
              annotation: ["공통 분모를 약분해", "두 class의 상대 선호만 측정"],
            },
          ]}
          terms={[
            {
              symbol: "z_i",
              name: "teacher logit",
              description: "Class i가 softmax를 거치기 전에 받은 score다.",
            },
            {
              symbol: "T",
              name: "temperature",
              description: "양수이며 class odds가 얼마나 뾰족한지를 조절한다.",
            },
            {
              symbol: "w_i",
              name: "positive weight",
              description: "지수화를 마친 class weight다.",
            },
            {
              symbol: "q_i^{(T)}",
              name: "soft target",
              description: "Temperature를 적용한 teacher probability다.",
            },
          ]}
          assumptions={[
            "Teacher와 student는 같은 class 집합과 순서를 쓴다.",
            "T>0이며, training과 artifact의 convention을 함께 적어 둔다.",
            "Teacher의 오류와 calibration은 held-out slice를 따로 두어 평가한다.",
          ]}
          interpretation="Logit 차이가 4면 T=1에서 odds는 e⁴≈54.6이고 T=2에서는 e²≈7.4다. 순서는 그대로인데 작은 class에도 더 큰 신호가 남는다."
        />
        <p>
          Temperature가 실제로 얼마나 부드러워지는지는{" "}
          <a className="text-primary hover:underline" href="#paper-hinton-kd">
            Hinton et al.(2015)
          </a>{" "}
          원 논문의 MNIST 실험이 이를 보여 준다. Dropout을 쓴 큰 net은 test error가 67개, 정규화 없는 작은 net은 146개였다. 같은 작은 net에 다른 정규화는 두지 않고 T=20 soft target을 맞추는 과제만 정답 label 학습에 얹었더니 오류가 74개로 줄었다.
        </p>
        <p>
          Baseline 146개보다 훨씬 적은 74개까지 내려간 셈이다. class 순서만 지킨 채 완만해진 확률 속에도 teacher가 익힌 class 사이 관계가 담겨 있다는 뜻이다.
        </p>
        <GapRecoveryViz />
        <p>
          음성 인식 실험에서도 같은 모양이 나타난다. Baseline 단일 모델은 test frame accuracy 58.9%·WER 10.9%였는데 model 10개를 묶은 ensemble은 61.1%·10.7%까지 올라갔다. 이 ensemble의 soft target으로 distillation한 단일 모델이 60.8%·10.7%를 냈으니, ensemble이 만든 개선분의 80% 이상을 student 하나가 고스란히 가져간 것이다.
        </p>
      </section>
      <section id="hard-soft-loss" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · two anchors</p>
          <h2 className="mt-2 text-2xl font-bold">
            hard label과 soft target은 서로 다른 기준이 된다
          </h2>
        </header>
        <ShortExplainer spec={KD_LOSS} />
        <p>
          Teacher도 틀릴 수 있으니 soft target만 따라 하지는 않는다. Dataset label의 cross-entropy와 teacher에서 student로 향하는 forward KL을 α로 섞고, 큰 T에서 약해지는 soft gradient는 T²로 보정한다.
        </p>
        <ExplainedFormula
          question="Hard와 soft loss를 왜 함께 더하는가?"
          idea={
            <>
              Hard term은 ground truth를 놓치지 않게 붙들고, soft term은 teacher가 정답 아닌 class에 나눠 준 관계를 전한다. α는 두 목표 사이에서 실험으로 정하는 trade-off다.
            </>
          }
          formula={String.raw`\mathcal L=(1-\alpha)\operatorname{CE}(y,p_s)+\alpha T^2D_{\rm KL}(q_t^{(T)}\Vert p_s^{(T)})`}
          annotatedFormula={String.raw`\begin{aligned}L_h&=\underbrace{\operatorname{CE}(y,p_s)}_{\text{ground-truth anchor}}\\[4pt]L_t&=\underbrace{D_{\rm KL}(q_t^{(T)}\Vert p_s^{(T)})}_{\text{teacher 분포를 student가 덮도록}}\\[4pt]L&=\underbrace{(1-\alpha)L_h}_{\text{정답 비중}}+\underbrace{\alpha T^2L_t}_{\text{teacher 비중과 scale 보정}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}L_h=\underbrace{\operatorname{CE}(y,p_s)}_{\text{ground-truth anchor}}\\[9pt]L_t=\underbrace{D_{\rm KL}(q_t^{(T)}\Vert p_s^{(T)})}_{\substack{\text{teacher 분포를}\\[2pt]\text{student가 덮도록}}}\\[9pt]L=\underbrace{(1-\alpha)L_h}_{\text{정답 비중}}+\underbrace{\alpha T^2L_t}_{\substack{\text{teacher 비중과}\\[2pt]\text{scale 보정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{CE}(y,p_s)`,
              annotation: [
                "dataset label과 student probability를 비교해",
                "정답 방향의 anchor 생성",
              ],
            },
            {
              expression: String.raw`D_{\rm KL}(q_t\Vert p_s)`,
              annotation: [
                "teacher expectation으로 student 누락을 벌줘",
                "teacher class support 전달",
              ],
            },
            {
              expression: String.raw`(1-\alpha)L_h+\alpha T^2L_t`,
              annotation: [
                "두 gradient 목표를 weight해 더하고",
                "temperature로 줄어든 soft gradient를 보정",
              ],
            },
          ]}
          terms={[
            {
              symbol: "y",
              name: "hard label",
              description: "Dataset의 ground truth다.",
            },
            {
              symbol: "p_s",
              name: "student distribution",
              description: "Student가 낸 class probability다.",
            },
            {
              symbol: "q_t",
              name: "teacher distribution",
              description: "고정해 둔 soft target이다.",
            },
            {
              symbol: String.raw`\alpha`,
              name: "distillation weight",
              description: "Hard와 soft target 사이의 비중이다.",
            },
            {
              symbol: "T^2",
              name: "gradient scale compensation",
              description: "큰 T에서 약해진 gradient를 보정하는 고전 recipe다.",
            },
          ]}
          assumptions={[
            "Forward KL의 input·target 순서와 reduction을 고정한다.",
            "Teacher는 gradient를 멈춘 target이다.",
            "α와 T는 validation에서 함께 고른다.",
          ]}
          interpretation="α=0이면 supervised baseline이고 α=1이면 teacher만 흉내 낸다. 그 사이에서 얻은 개선은 agreement가 아니라 독립 test quality로 승인한다."
        />
        <ExplainedFormula
          question="Soft loss에 T²를 곱하는 근거는 무엇인가?"
          idea={
            <>
              Temperature softmax의 정확한 logit gradient에는 1/T가 한 번 들어간다. T가 크면 teacher와 student의 probability 차이도 대략 1/T로 줄기 때문에 전체 gradient는 약 1/T² 규모가 된다.
            </>
          }
          formula={String.raw`\frac{\partial L_t}{\partial z_{s,k}}=\frac{p_{s,k}^{(T)}-q_{t,k}^{(T)}}{T}=O\!\left(\frac1{T^2}\right)`}
          annotatedFormula={String.raw`\begin{aligned}
\frac{\partial L_t}{\partial z_{s,k}}&=\underbrace{\frac{p_{s,k}^{(T)}-q_{t,k}^{(T)}}{T}}_{\text{temperature softmax의 정확한 gradient}}\\[4pt]
p_{s,k}^{(T)}-q_{t,k}^{(T)}&=\underbrace{O(1/T)}_{\text{큰 T에서 centered logit 차이가 완만해짐}}\\[4pt]
\frac{\partial L_t}{\partial z_{s,k}}&=\underbrace{O(1/T^2)}_{\text{두 요인이 함께 줄이는 근사 규모}}\\[4pt]
T^2\frac{\partial L_t}{\partial z_{s,k}}&=\underbrace{O(1)}_{\text{hard loss와 비교할 scale을 대략 복원}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\frac{\partial L_t}{\partial z_{s,k}}=\underbrace{\frac{p_{s,k}^{(T)}-q_{t,k}^{(T)}}{T}}_{\substack{\text{temperature softmax의}\\[2pt]\text{정확한 gradient}}}\\[9pt]p_{s,k}^{(T)}-q_{t,k}^{(T)}=\underbrace{O(1/T)}_{\substack{\text{큰 T에서 centered}\\[2pt]\text{logit 차이가 완만해짐}}}\\[9pt]\frac{\partial L_t}{\partial z_{s,k}}=\underbrace{O(1/T^2)}_{\substack{\text{두 요인이 함께}\\[2pt]\text{줄이는 근사 규모}}}\\[9pt]T^2\frac{\partial L_t}{\partial z_{s,k}}=\underbrace{O(1)}_{\substack{\text{hard loss와 비교할}\\[2pt]\text{scale을 대략 복원}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`(p_s^{(T)}-q_t^{(T)})/T`,
              annotation: [
                "Temperature softmax CE를 student logit으로 미분해",
                "정확한 gradient를 얻음",
              ],
            },
            {
              expression: String.raw`p_s^{(T)}-q_t^{(T)}=O(1/T)`,
              annotation: [
                "큰 T에서 centered logit을 1차 전개해",
                "probability residual의 근사 규모를 얻음",
              ],
            },
            {
              expression: String.raw`O(1/T)\times 1/T`,
              annotation: [
                "Residual과 미분의 두 1/T 요인을 곱해",
                "soft gradient가 약 1/T²로 줄어듦을 확인",
              ],
            },
            {
              expression: String.raw`T^2L_t`,
              annotation: [
                "Soft loss에 T²를 곱해",
                "temperature를 바꿀 때 상대 scale을 대략 유지",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`z_{s,k}`,
              name: "student logit",
              description: "Class k가 softmax를 거치기 전에 받은 student score다.",
            },
            {
              symbol: String.raw`p_{s,k}^{(T)}`,
              name: "student soft probability",
              description: "Temperature T를 적용한 student probability다.",
            },
            {
              symbol: String.raw`q_{t,k}^{(T)}`,
              name: "teacher soft target",
              description: "같은 T를 적용한 teacher probability다.",
            },
            {
              symbol: String.raw`O(1/T^2)`,
              name: "large-T gradient scale",
              description: "정확한 등식이 아니라 T가 클 때의 근사 규모다.",
            },
          ]}
          assumptions={[
            "Teacher와 student의 logit을 class 방향으로 center한다.",
            "Centered logit이 T보다 작아 1차 전개가 통하는 큰 T 구간을 가정한다.",
            "T²는 scale 보정일 뿐 최적 α나 수렴까지 보장하지 않는다.",
          ]}
          interpretation="T가 1에 가깝거나 logit 차이가 T보다 크면 1/T² 근사는 정확하지 않다. 그러니 T²는 고전적인 scale 보정이지 모든 설정의 최적값을 정하는 법칙이 아니다."
        />
        <div className="not-prose grid gap-px border border-border bg-border sm:grid-cols-2">
          <section className="bg-background p-4">
            <p className="text-xs font-bold text-primary">Forward KL · qₜ ∥ pₛ</p>
            <p className="mt-2 break-keep text-sm leading-6">
              Teacher가 확률을 둔 class를 student가 빠뜨렸는지 teacher의 기댓값으로 본다.
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              (가정) q=(.5,.5), p=(.99,.01) → 약 1.61
            </p>
          </section>
          <section className="bg-background p-4">
            <p className="text-xs font-bold text-primary">Reverse KL · pₛ ∥ qₜ</p>
            <p className="mt-2 break-keep text-sm leading-6">
              Student가 확률을 둔 class를 teacher도 허용하는지 student의 기댓값으로 본다.
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              (가정) q=(.5,.5), p=(.99,.01) → 약 0.64
            </p>
          </section>
        </div>
        <KlDirectionViz />
        <p>
          분포가 같아도 두 값은 다르다. 고전 식의 forward KL은 teacher가 중요하게 본 class를 student가 놓치면 크게 벌주는데, 순서를 뒤집어 reverse KL을 쓰면 학습 목표 자체가 달라진다.
        </p>
        <div id="paper-hinton-kd">
          <CitationBlock
            source="Hinton et al. — Distilling the Knowledge in a Neural Network"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/1503.02531"
          >
            <p>
              <strong>문제:</strong> 비싼 ensemble의 behavior를 작은 model로 옮긴다.
            </p>
            <p>
              <strong>기여:</strong> Temperature soft target과 hard target을 함께 쓰는 방법을 제안한다.
            </p>
            <p>
              <strong>전제:</strong> Class interface를 공유하며, model과 dataset은 논문의 조건을 따른다.
            </p>
            <p>
              <strong>근거 범위:</strong> MNIST·speech·specialist ensemble 실험이다.
            </p>
            <p>
              <strong>말하지 않는 것:</strong> 작은 student라면 누구든 teacher quality를 지킨다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>
      <section id="feature-alignment" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · hidden bridge
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            feature를 비교하려면 좌표부터 맞춰야 한다
          </h2>
        </header>
        <FeatureBridgeViz />
        <p>
          (가정) Teacher는 24층·1024 channel이고 student는 12층·384 channel이어서 좌표계가 다르다. 그래서 어느 layer와 token끼리 짝지을지 정한 다음, student feature를 teacher dimension으로 보내는 projection을 두어야 한다. Shape가 같아진다고 뜻까지 같아지는 것은 아니다.
        </p>
        <ExplainedFormula
          question="서로 다른 hidden shape를 어떤 bridge로 비교하는가?"
          idea={
            <>
              Student hidden을 학습 가능한 projection으로 teacher channel에 맞춘 뒤, 짝지은 position의 차이를 평균한다.
            </>
          }
          formula={String.raw`L_{\rm feat}=\frac1{BLC_t}\left\|H_t^{(\ell_t)}-r_\phi(H_s^{(\ell_s)})\right\|_F^2`}
          annotatedFormula={String.raw`\begin{aligned}\widehat H_s&=\underbrace{r_\phi(H_s^{(\ell_s)})}_{\text{student를 teacher shape로 projection}}\\[4pt]\Delta&=\underbrace{H_t^{(\ell_t)}-\widehat H_s}_{\text{대응 layer·position의 차이}}\\[4pt]L_{\rm feat}&=\underbrace{\|\Delta\|_F^2/(BLC_t)}_{\text{비교 원소 수로 평균}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat H_s=\underbrace{r_\phi(H_s^{(\ell_s)})}_{\substack{\text{student를 teacher shape로}\\[2pt]\text{projection}}}\\[9pt]\Delta=\underbrace{H_t^{(\ell_t)}-\widehat H_s}_{\text{대응 layer·position의 차이}}\\[9pt]L_{\rm feat}=\underbrace{\|\Delta\|_F^2/(BLC_t)}_{\text{비교 원소 수로 평균}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`r_\phi(H_s)`,
              annotation: [
                "student channel·resolution을 변환해",
                "teacher feature와 뺄 수 있는 shape 생성",
              ],
            },
            {
              expression: String.raw`H_t-\widehat H_s`,
              annotation: [
                "고정한 layer·position끼리 빼",
                "representation discrepancy 생성",
              ],
            },
            {
              expression: String.raw`\|\Delta\|_F^2/(BLC_t)`,
              annotation: [
                "모든 유효 원소의 제곱 차이를 합하고",
                "원소 수로 나눠 loss scale 고정",
              ],
            },
          ]}
          terms={[
            {
              symbol: "H_t,H_s",
              name: "teacher and student features",
              description: "선택한 layer의 hidden tensor다.",
            },
            {
              symbol: String.raw`r_\phi`,
              name: "feature projection",
              description: "Student shape를 teacher shape에 맞춘다.",
            },
            {
              symbol: String.raw`\ell_t,\ell_s`,
              name: "layer pair",
              description: "서로 대응한다고 선언한 두 layer다.",
            },
            {
              symbol: "B,L,C_t",
              name: "normalization axes",
              description: "Batch, aligned position, teacher channel이다.",
            },
          ]}
          assumptions={[
            "Example과 token/spatial position이 정렬돼 있다.",
            "Padding은 mask로 뺀다.",
            "Projection을 export graph에 남기는지 밝혀 둔다.",
          ]}
          interpretation="384→1024 projection은 뺄셈을 가능하게 할 뿐 semantic alignment를 증명하지는 않는다. Output metric과 ablation을 함께 봐야 한다."
        />
        <div id="paper-fitnets">
          <CitationBlock
            source="Romero et al. — FitNets"
            citeKey={2}
            type="paper"
            href="https://arxiv.org/abs/1412.6550"
          >
            <p>
              <strong>문제:</strong> 얇은 student의 중간 단계 optimization을 돕는다.
            </p>
            <p>
              <strong>기여:</strong> Hint layer와 regressor를 두는 feature distillation을 제안한다.
            </p>
            <p>
              <strong>전제:</strong> 논문의 CNN, hint mapping, 두 단계 training이다.
            </p>
            <p>
              <strong>근거 범위:</strong> CIFAR·SVHN 계열 실험이다.
            </p>
            <p>
              <strong>말하지 않는 것:</strong> 아무 layer나 골라 raw MSE를 걸어도 늘 유리하다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>
      <ScopeTaxonomy />
      <section id="release-gate" className="mb-16 scroll-mt-20 space-y-5">
        <header>
          <p className="text-sm font-semibold text-primary">
            05 · release gate
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            승인은 student 혼자 낸 결과로 한다
          </h2>
        </header>
        <ShortExplainer spec={KD_RELEASE} />
        <p>
          Base·data·seed를 같게 두고 hard-label baseline과 비교하면서 teacher agreement, 독립 test quality, calibration, worst slice, student만 돌린 실제 runtime을 각각 다른 열에 남긴다. Teacher가 text만 내주는 경우라면{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/ai/sequence-distillation"
          >
            sequence distillation
          </a>
          쪽으로 넘어간다.
        </p>
      </section>
      <section id="review" className="mb-16 scroll-mt-20 space-y-5">
        <header>
          <p className="text-sm font-semibold text-primary">확인</p>
          <h2 className="mt-2 text-2xl font-bold">같은 사례를 다시 계산해 본다</h2>
        </header>
        <ShortExplainer spec={KD_REVIEW} />
        <ol className="list-decimal space-y-3 pl-6 leading-7">
          <li>Teacher logit 차이가 4일 때 T=2를 적용하면 두 class의 odds가 약 7.4가 되는 까닭은 무엇일까? (답: 01절)</li>
          <li>T²를 곱하는 이유를 정확한 등식이 아니라 큰 T 근사라고 불러야 하는 까닭은 무엇일까? (답: 02절)</li>
          <li>384차원 student feature를 1024차원 teacher feature에서 바로 뺄 수 없는 까닭, 그리고 projection을 거친 뒤에도 품질 검사가 필요한 까닭은 무엇일까? (답: 03절)</li>
        </ol>
      </section>
      <DistillationMapReturn current="signal-interface" />
    </article>
  );
}
