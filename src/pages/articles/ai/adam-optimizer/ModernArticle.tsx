import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import NumericPath from "../../world-systems/NumericPath";
import { AdamStateViz } from "../optimizers/viz/ModernOptimizerViz";
import { codeRefs } from "./codeRefs";
import { adamOptimizerTree } from "./fileTree";
import FactorOrderViz from "./viz/FactorOrderViz";
import LedgerTraceViz from "./viz/LedgerTraceViz";
import LerpLineViz from "./viz/LerpLineViz";
import ThetaPathViz from "./viz/ThetaPathViz";
import WeightShareViz from "./viz/WeightShareViz";
import { OVERVIEW, BLACK_BOX, PARTS, WHY, MOMENTS, CORRECTION, SOURCE, BOUNDARY } from "./viz/sectionHeads.shorts";

export default function AdamOptimizerArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">1. 기울기가 2에서 −2로 바뀌면 제자리로 돌아올까?</h2>
        <ShortExplainer spec={OVERVIEW} />
        <p className="leading-8">모델이 학습하면서 고칠 숫자 하나가 지금 3이다. 이 숫자를 조금 바꿀 때 오차가 얼마나 변하는지 나타내는 값이 기울기다. 처음에는 2, 다음에는 −2라고 하자(가정). 매번 그때의 기울기에 0.1을 곱해 빼면 3에서 2.8로 갔다가 다시 3으로 돌아온다.</p>
        <p className="leading-8">Adam은 앞서 본 기울기도 기억한다. 한쪽에는 부호를 그대로 남겨 방향을 기억하고, 다른 쪽에는 기울기를 제곱해 크기를 기록한다. 뒤에서 정할 비율로 계산하면 첫 이동은 약 −0.1, 둘째는 약 +0.005263이다(가정).</p>
        <p className="leading-8">기울기의 크기는 똑같은데도 3으로 돌아오지 못하고 약 2.9에서 2.905263까지만 움직인 셈이다(가정). 어디서 차이가 생겼을까? 첫 기울기 2가 남긴 두 값을 계산해 보자. 실제 프로그램에서도 두 값을 어디에 저장하고 어떻게 바꾸는지 짚어 볼 수 있다.</p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">2. 기울기 하나로 두 가지 평균을 구한다</h2>
        <ShortExplainer spec={BLACK_BOX} />
        <p className="leading-8">기울기 2를 그대로 쓰면 방향을 알려 주는 부호가 남는다. 제곱하면 4가 되는데, −2를 제곱해도 똑같이 4다. Adam은 한쪽에서는 기울기를, 다른 쪽에서는 기울기의 제곱을 이전 기록과 섞는다. 이때 지난 값을 남기는 비율이 양쪽에서 서로 다르다.</p>
        <p className="leading-8">두 기록을 0에서 시작하면 첫 기울기와 그 제곱은 각각 일부만 들어간다. 각각의 비중으로 나눠 원래 크기를 되찾은 다음, 방향 값을 제곱 평균의 제곱근으로 나눈다.</p>
        <NumericPath
          title="첫 기울기 2가 바꾸는 두 기록 (가정)"
          steps={[
            { label: "기울기", value: "2" },
            { label: "방향과 제곱", value: "0.2 · 0.004" },
            { label: "초기 비중 보정", value: "2 · 4" },
            { label: "방향 ÷ 제곱근", value: "2/√4 = 1", detail: "분모에 더할 작은 양수는 생략했다." },
          ]}
        />
        <p className="leading-8">실제 계산에서는 0으로 나누는 일을 막으려고 분모에 아주 작은 양수를 더한다. 따라서 나눈 결과는 1보다 조금 작다. 여기에 0.1을 곱해 3에서 빼면 첫 이동 뒤의 값이 약 2.9가 된다. 이제 −2가 들어오면 두 기록이 어떻게 바뀔까?</p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">3. 2와 −2가 남긴 방향과 두 번 더한 4</h2>
        <LedgerTraceViz />
        <p className="leading-8">방향 장부에는 직전 값의 0.9배와 새 기울기의 0.1배를 더해 적는다. 제곱을 기록하는 장부에는 직전 값의 0.999배와 새 기울기를 제곱한 값의 0.001배를 더한다. 초깃값은 둘 다 0이다. 이동량에 곱할 비율은 0.1, 분모에 더할 양수는 0.00000001로 둔다(가정).</p>
        <p className="leading-8">첫 기울기 2를 넣으면 방향 장부에는 0.1×2=0.2가, 제곱 장부에는 0.001×4=0.004가 남는다. 둘째 기울기 −2를 넣을 때는 이 두 값을 다시 꺼내 쓴다.</p>
        <p className="leading-8">방향 장부에서 첫 기울기의 몫은 0.9×0.2=0.18로 줄어든다. 여기에 0.1×(−2)를 더하면 −0.02밖에 남지 않는다. 반대로 −2도 제곱하면 4라서 제곱 장부는 0.999×0.004+0.001×4=0.007996으로 커진다.</p>
        <p className="leading-8">두 기울기는 거의 상쇄돼도 두 제곱은 더해지므로 두 번째에는 반대쪽으로 조금만 움직인다. 계산을 비교하려고 2와 −2를 가정했으며 특정 모델에서 이 값을 측정하지는 않았다.</p>
      </section>

      <section id="parts" data-teach-level="1" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">4. 2.9에서 학습을 이어 가려면</h2>
        <ShortExplainer spec={PARTS} />
        <p className="leading-8">첫 이동 직후에 학습을 멈췄다고 하자. 지금 값이 약 2.9이고 다음 기울기가 −2라는 사실만 알아서는 둘째 이동을 재현할 수 없다. 방향 장부에 0.2가 남아 있었다는 사실을 잊으면 앞서 구한 0.18을 어디서 가져올까?</p>
        <p className="leading-8">따라서 모델이 고칠 숫자와 함께 두 장부의 값, 실제로 갱신한 횟수를 저장한다. 처음 적어 둔 0의 영향이 얼마나 남았는지는 그 횟수로 계산한다. 현재 값과 새 기울기가 같아도 지난 기록이 다르면 이동량이 달라진다.</p>
        <p className="leading-8">고칠 숫자가 여러 개라면 각 숫자, 곧 좌표마다 장부 한 쌍을 따로 둔다. 한 좌표에서 큰 기울기가 나왔다고 모든 좌표의 분모를 똑같이 키우지는 않는다. 저장할 때도 어느 좌표의 장부인지 함께 남기는 이유다. 그 좌표에서 본 기울기의 크기를 분모에는 어떻게 반영할까?</p>
      </section>

      <section id="why-two-records" data-teach-level="2" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">5. 제곱 평균의 제곱근으로 나누는 이유</h2>
        <ShortExplainer spec={WHY} />
        <p className="leading-8">기울기를 제곱하면 단위도 달라진다. 제곱근을 구하면 기울기와 단위가 같아진다. 이제 방향 장부의 값이 평소 기울기에 비해 얼마나 큰지 비율로 나타낼 수 있다.</p>
        <p className="leading-8">예를 들어 보정한 방향 값을 2로 고정해 보자(가정). 보정한 제곱 평균이 4라면 비율은 약 1, 400이라면 약 0.1이다. 방향 값이 같으니 분모가 큰 쪽이 덜 움직인다. 하지만 모든 기울기를 두 배로 키우면 양쪽 장부가 함께 바뀐다. 기울기가 큰 좌표는 늘 덜 움직인다고 단정할 수 없다.</p>
        <p className="leading-8">그렇다면 앞서 말한 보정은 왜 필요할까? 첫 기울기 2가 방향 장부에 0.2로 남았다고 해서 실제 기울기가 작았다고 볼 수는 없다. 0에서 출발한 장부에 첫 기울기의 0.1배만 더했기 때문이다. 실제 기울기에 부여한 비중을 모두 더해 그 합으로 나누면 초기의 0이 끼친 영향을 걷어 낼 수 있다.</p>
        <WeightShareViz />
        <p className="leading-8">다음에는 첫 기울기의 비중 0.1이 0.9배로 줄어 0.09가 남고, 둘째 비중은 0.1이다. 합이 0.19이므로 방향 장부의 −0.02를 0.19로 나누면 약 −0.105263이 나온다.</p>
        <p className="leading-8">이렇게 보정해도 첫 기울기와 둘째 기울기의 비중이 같아지지는 않는다. 0.09 대 0.1의 비율을 유지하면서 합만 1로 맞춘다. 최근 기울기에 더 큰 비중을 두는 효과는 남고, 처음에 0을 채워 둔 효과만 사라진다.</p>
        <p className="leading-8">제곱 장부에서도 같은 방법으로 비중을 센다. 첫 비중 0.001은 다음에 0.999배가 되어 0.000999로 줄어든다. 여기에 둘째 비중 0.001을 더하면 0.001999다. 제곱 장부의 0.007996을 이 수로 나누면 4가 된다. 두 장부에 지난 값을 남기는 비율이 달라 같은 분모로 보정할 수 없다.</p>
        <p className="leading-8">보정으로 없던 정보까지 얻지는 못한다. 예를 들어 처음 뽑은 자료가 전체를 대표하지 못하더라도 이 계산으로는 알아낼 수 없다. 보정 대상은 두 장부를 0에서 시작한 영향뿐이다.</p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">6. 두 장부의 이름과 기호</h2>
        <AdamStateViz />
        <p className="leading-8">앞에서 3으로 시작한 값이 모델이 고치는 매개변수 θ다. 그 값을 바꿀 때 쓴 기울기는 g로 쓴다. Adam은 방향 장부 m과 제곱 장부 v를 보정한 뒤 좌표마다 이동량을 정한다.</p>
        <dl className="divide-y divide-border">
          {[
            ["학습 중 바꾸는 값", "매개변수 θ (parameter)", "θ=3"],
            ["오차의 변화율", "기울기 g (gradient)", "g=2"],
            ["부호를 남긴 기울기의 평균", "1차 원점 모멘트 m (first raw moment)", "0.2 → −0.02"],
            ["기울기를 제곱한 값의 평균", "2차 원점 모멘트 v (second raw moment)", "0.004 → 0.007996"],
            ["과거와 현재를 일정한 비율로 섞는 평균", "지수 이동 평균 (exponential moving average, EMA)", "β₁=.9, β₂=.999"],
            ["처음 0을 채운 영향 제거", "편향 보정 (bias correction)", "m̂=m/(1−β₁ᵗ)"],
            ["좌표마다 따로 조절하는 이동량", "대각 사전 조정 (diagonal preconditioning)", "m̂/(√v̂+ε)"],
            ["전체 이동 크기를 정하는 비율", "학습률 η (learning rate)", "η=.1"],
            ["분모에 더하는 작은 양수", "엡실론 ε (epsilon)", "ε=10⁻⁸"],
          ].map(([role, name, value]) => (
            <div key={name} className="grid min-w-0 gap-1 py-3 sm:grid-cols-[2fr_3fr] sm:gap-4">
              <dt className="font-semibold">{role}</dt>
              <dd>{name}<span className="mt-1 block text-sm tabular-nums text-muted-foreground">{value}</span></dd>
            </div>
          ))}
        </dl>
        <p className="leading-8">‘대각’이라는 말은 한 좌표의 이동량을 그 좌표의 기록으로 조절한다는 뜻이다. 좌표 사이의 곡률 관계까지 담은 헤세 행렬 전체의 역행렬을 구하지는 않는다. 먼저 각각의 기록에 어떤 기울기가 얼마나 남는지 식으로 살펴보자.</p>
      </section>

      <section id="moments" data-teach-level="3" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">7. m과 v에 기울기가 남는 방식</h2>
        <ShortExplainer spec={MOMENTS} />
        <ExplainedFormula
          question="첫 기울기 g=2에서 어떻게 m₁=.2, v₁=.004가 나올까?"
          idea={<p>두 장부 모두 지난 기록에서 남길 몫 r과 새로 더할 몫 n을 합친다. m에는 기울기의 부호를 남기고 v에는 기울기를 제곱해 더한다. 지난 기록을 남기는 비율은 두 장부에서 서로 다르다.</p>}
          formula={String.raw`\begin{aligned}r_t^m&=\beta_1m_{t-1}\\n_t^m&=(1-\beta_1)g_t\\m_t&=r_t^m+n_t^m\\r_t^v&=\beta_2v_{t-1}\\n_t^v&=(1-\beta_2)g_t^2\\v_t&=r_t^v+n_t^v\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            r_t^m&=\underbrace{\beta_1m_{t-1}}_{\text{이전 방향}}\\
            n_t^m&=\underbrace{(1-\beta_1)g_t}_{\text{새 기울기}}\\
            m_t&=\underbrace{r_t^m+n_t^m}_{\text{방향의 합}}\\
            r_t^v&=\underbrace{\beta_2v_{t-1}}_{\text{이전 제곱}}\\
            n_t^v&=\underbrace{(1-\beta_2)g_t^2}_{\text{새 기울기의 제곱}}\\
            v_t&=\underbrace{r_t^v+n_t^v}_{\text{두 몫의 합}}
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            r_t^m&=\underbrace{\beta_1m_{t-1}}_{\text{이전 방향에서 남긴 몫}}&
            n_t^m&=\underbrace{(1-\beta_1)g_t}_{\text{새 기울기의 몫}}\\
            m_t&=\underbrace{r_t^m+n_t^m}_{\text{부호까지 반영한 평균}}\\
            r_t^v&=\underbrace{\beta_2v_{t-1}}_{\text{이전 제곱 평균에서 남긴 몫}}&
            n_t^v&=\underbrace{(1-\beta_2)g_t^2}_{\text{새 기울기를 제곱한 몫}}\\
            v_t&=\underbrace{r_t^v+n_t^v}_{\text{두 몫을 더한 제곱 평균}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`\beta_1m_{t-1}`, annotation: "방향 장부에서 이전 값의 β₁배를 남긴다." },
            { expression: String.raw`(1-\beta_1)g_t`, annotation: "새 기울기에는 나머지 비중 1−β₁을 곱한다." },
            { expression: String.raw`r_t^m+n_t^m`, annotation: "두 몫의 부호가 다르면 더할 때 일부가 상쇄된다." },
            { expression: String.raw`\beta_2v_{t-1}`, annotation: "제곱 장부에서는 이전 값의 β₂배를 남긴다." },
            { expression: String.raw`(1-\beta_2)g_t^2`, annotation: "이번 기울기를 좌표마다 제곱한 뒤 1−β₂를 곱한다." },
            { expression: String.raw`r_t^v+n_t^v`, annotation: "제곱한 두 몫을 더할 때는 부호가 달라서 상쇄되는 일이 없다." },
          ]}
          terms={[
            { symbol: String.raw`g_t`, name: "이번 기울기", description: "t번째 갱신에 쓰는 기울기다." },
            { symbol: String.raw`m_t`, name: "1차 원점 모멘트", description: "부호를 유지한 기울기의 지수 이동 평균이다." },
            { symbol: String.raw`v_t`, name: "2차 원점 모멘트", description: "기울기를 제곱한 값의 지수 이동 평균이다." },
            { symbol: String.raw`\beta_1,\beta_2`, name: "감쇠 계수", description: "두 장부가 각각 지난 값을 얼마나 오래 기억할지 정한다." },
          ]}
          assumptions={[
            "초깃값은 m₀=v₀=0이다.",
            "기울기를 제곱할 때는 좌표마다 따로 계산한다.",
            "예시에서는 β₁=.9, β₂=.999로 고정한다.",
          ]}
          interpretation="첫 갱신에서 m₁=.1×2=.2이고 v₁=.001×4=.004다. v를 구할 때 기울기에서 평균을 빼지 않는다."
        />
        <CodeViewButton label="PyTorch에서 m과 v를 고치는 두 줄" onClick={() => sidebar.open("moment-update", codeRefs["moment-update"])} />
        <p className="leading-8">두 번째로 기울기 −2를 넣으면 m₂=−0.02, v₂=0.007996이다. v에는 기울기 자체를 제곱해 넣는다. 평균에서 얼마나 벗어났는지를 제곱한 값과는 어떻게 다를까? 매번 기울기가 2라면 보정한 v̂는 4지만 기울기가 평균 2에서 벗어난 적은 없으므로 분산은 0이다.</p>
        <p className="leading-8">그렇다고 v에서 m²을 빼면 곧바로 분산이 될까? m과 v에 쓰는 β가 달라 같은 시점의 기울기에도 서로 다른 가중치가 붙는다. v−m²을 계산해도 같은 가중치로 구한 제곱 평균에서 평균의 제곱을 뺀 값이 되지는 않는다.</p>
      </section>

      <section id="bias-correction" data-teach-level="3" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">8. 편향 보정에서 t는 무엇을 셀까?</h2>
        <ShortExplainer spec={CORRECTION} />
        <ExplainedFormula
          question="처음 갱신할 때 어떻게 m̂₁=g와 v̂₁=g²를 되찾을까?"
          idea={<p>0으로 시작한 장부에서 첫 기울기의 비중은 1−β뿐이다. 한 번 갱신할 때마다 처음의 0이 차지한 몫은 β배로 줄어 t번 뒤에는 βᵗ이 남는다. 나머지 1−βᵗ이 실제 기울기가 차지한 몫이므로 장부의 값을 이 수로 나눈다.</p>}
          formula={String.raw`\begin{aligned}\hat m_t&=m_t/(1-\beta_1^t)\\\hat v_t&=v_t/(1-\beta_2^t)\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            a_t&=\underbrace{1-\beta_1^t}_{\text{방향 비중}}\\
            \hat m_t&=\underbrace{m_t/a_t}_{\text{방향 보정}}\\
            b_t&=\underbrace{1-\beta_2^t}_{\text{제곱 비중}}\\
            \hat v_t&=\underbrace{v_t/b_t}_{\text{제곱 평균 보정}}
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            a_t&=\underbrace{1-\beta_1^t}_{\text{기울기에 준 비중의 합}}&
            \hat m_t&=\underbrace{m_t/a_t}_{\text{초기 0의 영향을 뺀 방향}}\\
            b_t&=\underbrace{1-\beta_2^t}_{\text{제곱에 준 비중의 합}}&
            \hat v_t&=\underbrace{v_t/b_t}_{\text{초기 0의 영향을 뺀 제곱 평균}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`1-\beta_1^t`, annotation: "방향 장부에서 처음 적은 0의 몫을 제외한다." },
            { expression: String.raw`m_t/a_t`, annotation: "기울기에 준 비중의 합으로 나눠 방향 값의 크기를 되찾는다." },
            { expression: String.raw`1-\beta_2^t`, annotation: "제곱 장부가 지난 값을 남기는 비율은 β₂이므로 따로 계산한다." },
            { expression: String.raw`v_t/b_t`, annotation: "기울기의 제곱에 준 비중의 합으로 나눠 제곱 평균을 보정한다." },
          ]}
          terms={[
            { symbol: String.raw`t`, name: "갱신 횟수", description: "최적화 알고리즘이 그 매개변수를 실제로 갱신한 횟수다." },
            { symbol: String.raw`\hat m_t`, name: "보정한 1차 모멘트", description: "0에서 시작한 영향을 보정한 방향 값이다." },
            { symbol: String.raw`\hat v_t`, name: "보정한 2차 모멘트", description: "0에서 시작한 영향을 보정한 제곱 평균이다." },
          ]}
          assumptions={[
            "갱신을 건너뛰었다면 t만 임의로 늘리지 않는다.",
            "각 장부의 감쇠 계수 β₁과 β₂를 각각 t제곱한다.",
            "자료를 뽑을 때 생긴 편향은 이 계산으로 보정하지 못한다.",
          ]}
          interpretation="t=1이면 m₁=(1−β₁)g이므로 1−β₁로 나누면 g가 남는다. 같은 방법으로 v₁을 1−β₂로 나누면 g²가 나온다."
        />
        <p className="leading-8">첫 갱신에서 m̂₁=0.2/0.1=2, v̂₁=0.004/0.001=4다. 둘째 갱신에서는 m̂₂=−0.02/(1−0.9²)=−0.105263…으로 바뀐다. 반면 v̂₂=0.007996/(1−0.999²)=4로 그대로다. 보정한 뒤에도 두 기울기가 방향 장부에서 거의 상쇄된 흔적이 남는다.</p>
        <p className="leading-8">자료 두 묶음에서 구한 기울기를 모아 한 번만 갱신했다면 t를 2로 세지 않는다. 매개변수에 기울기가 없거나 수치가 표현 범위를 넘어 갱신을 건너뛸 수도 있다. 이때는 실제 코드에서 언제 횟수가 늘어나는지 확인해야 한다. 이 횟수를 정확히 세어도 잘못 뽑은 자료나 편향된 정답까지 바로잡을 수는 없다.</p>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">9. 두 번째 이동이 약 0.005263에 그친 까닭</h2>
        <ThetaPathViz />
        <p className="leading-8">첫 갱신에서 보정한 방향은 2, 제곱 평균은 4다. 4의 제곱근에 10⁻⁸을 더하면 분모는 2+10⁻⁸이다. θ=3에서 0.1×2/(2+10⁻⁸)를 빼면 2.9000000005가 된다(가정).</p>
        <p className="leading-8">둘째 갱신에서는 분모가 여전히 2+10⁻⁸인데 방향 값이 −0.105263…으로 바뀐다. 나눈 뒤 학습률 0.1을 곱해도 음수이므로 이 값을 빼면 θ가 커진다. 약 0.0052631579를 더한 결과는 2.9052631584다(가정).</p>
        <AlgorithmBlock
          title="기울기 2와 −2를 차례로 반영하는 의사코드"
          input={["θ=3, m=v=0, t=0, β₁=.9, β₂=.999, η=.1, ε=10⁻⁸, g=[2,−2] (가정)"]}
          steps={[
            { code: "t ← t + 1", note: "실제로 갱신할 때마다 센다. 처음에는 t=1, 두 번째에는 t=2다." },
            { code: "m ← β₁m + (1−β₁)g", note: "방향 장부의 값이 0에서 0.2로, 다시 −0.02로 바뀐다." },
            { code: "v ← β₂v + (1−β₂)g²", note: "제곱 장부에는 0.004가 남고, 다음에는 0.007996이 남는다." },
            { code: "m̂ ← m/(1−β₁ᵗ)", note: "방향을 보정한 결과는 처음에 2, 다음에 약 −0.105263이다." },
            { code: "v̂ ← v/(1−β₂ᵗ)", note: "제곱 평균을 보정하면 두 번 모두 4다." },
            { code: "θ ← θ − ηm̂/(√v̂+ε)", note: "첫 갱신에서는 약 0.1을 빼고, 둘째 갱신에서는 약 0.005263을 더한다." },
          ]}
          repeatUntil="기울기 2와 −2를 순서대로 하나씩 꺼내 매번 위 계산을 반복한다."
          output="θ≈2.9000000005 → 2.9052631584. m, v, t도 함께 남긴다."
        />
        <p className="leading-8">여기서는 매개변수 자체를 추가로 줄이는 가중치 감쇠(weight decay)를 0으로 뒀다. <Link to="/cs/ai/weight-decay">AdamW</Link>에서는 매개변수를 줄이는 규칙을 두 장부로 이동량을 구하는 계산과 분리한다.</p>
      </section>

      <section id="source-moments" data-teach-level="5" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">10. PyTorch의 두 변수에 2와 −2를 넣어 보면</h2>
        <ShortExplainer spec={SOURCE} />
        <p className="leading-8">PyTorch v2.8.0의 <code>torch/optim/adam.py</code>에서 <code className="break-all">_single_tensor_adam</code>을 열어 보자. 비교에 쓴 코드는 리비전 <code className="break-all">ba56102387ef21a3b04b357e5b183d48f0afefc7</code>에 있다.</p>
        <p className="leading-8">매개변수는 실수 스칼라 하나고 가중치 감쇠는 0이다. <code>amsgrad=False</code>와 <code>capturable=False</code>를 쓰고, <code className="break-all">differentiable=False</code>와 <code>maximize=False</code>로 둔 경우를 따라간다.</p>
        <CodeViewButton label="447행과 464행에서 두 기록을 바꾸는 코드" onClick={() => sidebar.open("moment-update", codeRefs["moment-update"])} />
        <LerpLineViz />
        <p className="leading-8">447행의 <code className="break-all">exp_avg.lerp_(grad, 1−device_beta1)</code>는 저장한 평균과 이번 기울기 사이 거리의 0.1배만큼 기울기 쪽으로 옮긴다. 식으로 쓰면 m+0.1(g−m)=0.9m+0.1g다. 처음 (m,g)=(0,2)를 넣으면 0.2가 되고, 그다음 (0.2,−2)를 넣으면 −0.02가 된다.</p>
        <p className="leading-8">464행에서는 <code>exp_avg_sq</code>에 먼저 <code>beta2</code>를 곱한다. 이어서 <code className="break-all">addcmul_(grad,grad,value=1−beta2)</code>로 이번 기울기를 제곱한 값의 0.001배를 더한다. (v,g)=(0,2)에서 0.004가 남고 다음 (0.004,−2)에서 0.007996이 남는다.</p>
        <p className="leading-8"><code>exp_avg_sq</code>의 <code>sq</code>는 기울기를 제곱했다는 뜻이다. 평균을 빼서 구한 분산을 이 변수에 저장하지는 않는다. 이렇게 저장한 값을 그대로 꺼내 쓴다면, 앞서 계산한 편향 보정은 어디서 할까?</p>
      </section>

      <section id="preconditioning" data-teach-level="6" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">11. 제곱근을 보정한 뒤 ε를 더하는 분모</h2>
        <FactorOrderViz />
        <ExplainedFormula
          question="m̂가 같은데 v̂가 1인 좌표와 100인 좌표는 왜 이동량이 다를까?"
          idea={<p>보정한 제곱 평균의 제곱근을 분모에 쓴다. 큰 기울기가 자주 나타난 좌표라면 분모가 커지므로, 방향 값이 같을 때 그 좌표의 이동량은 작아진다.</p>}
          formula={String.raw`\begin{aligned}s_t&=\sqrt{\hat v_t}\\q_t&=s_t+\varepsilon\\d_t&=\hat m_t/q_t\\\theta_{t+1}&=\theta_t-\eta d_t\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            s_t&=\underbrace{\sqrt{\hat v_t}}_{\text{기울기의 단위}}\\
            q_t&=\underbrace{s_t+\varepsilon}_{\text{0이 아닌 분모}}\\
            d_t&=\underbrace{\hat m_t/q_t}_{\text{좌표별 비율}}\\
            \theta_{t+1}&=\underbrace{\theta_t-\eta d_t}_{\text{이동한 뒤의 값}}
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            s_t&=\underbrace{\sqrt{\hat v_t}}_{\text{기울기와 같은 단위로 복원}}\\
            q_t&=\underbrace{s_t+\varepsilon}_{\text{분모가 0이 되는 일을 방지}}\\
            d_t&=\underbrace{\hat m_t/q_t}_{\text{좌표마다 방향의 크기를 조절}}\\
            \theta_{t+1}&=\underbrace{\theta_t-\eta d_t}_{\text{학습률을 곱한 만큼 이동}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`\sqrt{\hat v_t}`, annotation: "제곱 평균의 제곱근을 구해 기울기와 단위를 맞춘다." },
            { expression: String.raw`s_t+\varepsilon`, annotation: "작은 양수를 더해 분모가 0이 되거나 지나치게 작아지는 일을 막는다." },
            { expression: String.raw`\hat m_t/q_t`, annotation: "부호를 남긴 방향 값을 그 좌표에서 구한 분모로 나눈다." },
            { expression: String.raw`\theta_t-\eta d_t`, annotation: "이 비율에 전체 학습률을 곱한 뒤 현재 매개변수에서 뺀다." },
          ]}
          terms={[
            { symbol: String.raw`\varepsilon`, name: "엡실론", description: "제곱근을 구한 뒤 분모에 더할 작은 양수다." },
            { symbol: String.raw`d_t`, name: "크기를 조절한 방향", description: "좌표마다 그동안 쌓인 기록을 반영한 방향 값이다." },
            { symbol: String.raw`\eta`, name: "학습률", description: "모든 좌표에서 이동량의 크기를 함께 조절한다." },
          ]}
          assumptions={[
            "제곱근과 나눗셈은 좌표별로 따로 계산한다.",
            "구현에 맞춰 ε를 넣는 위치와 수를 저장할 자료형을 고정한다.",
            "이 식에서는 손실의 기울기로 이동량을 구한다. 가중치 감쇠는 따로 다룬다.",
          ]}
          interpretation="m̂가 같고 ε를 무시하면 v̂=1인 좌표에서는 1로 나누고 v̂=100인 좌표에서는 10으로 나눈다. 두 번째 좌표의 이동량은 첫 번째의 1/10이다."
        />
        <CodeViewButton label="519~535행에서 보정한 값을 더하는 코드" onClick={() => sidebar.open("bias-correction-update", codeRefs["bias-correction-update"])} />
        <p className="leading-8">PyTorch의 519–524행에서는 1−β₁ᵗ과 1−β₂ᵗ을 구한다. 여기서 m을 보정하는 대신 학습률을 먼저 나눠 <code>step_size</code>에 η/(1−β₁ᵗ)을 넣는다. 533행에서 계산하는 분모는 <code className="break-all">sqrt(v)/sqrt(1−β₂ᵗ)+ε</code>다. 양의 실수에서는 <code>sqrt(v̂)+ε</code>와 같지만 정밀도가 유한한 실제 구현에서는 연산 순서도 확인해야 한다.</p>
        <p className="leading-8">두 번째 기록 t=2, m=−0.02, v=0.007996을 넣으면 <code className="break-all">step_size=0.1/0.19≈0.5263157895</code>이고 분모는 2+10⁻⁸이다. 535행의 <code className="break-all">param.addcdiv_(exp_avg,denom,value=−step_size)</code>는 θ에 약 −0.5263157895×(−0.02)/(2+10⁻⁸)을 더한다. 음수끼리 곱하므로 9절과 똑같이 약 0.0052631579가 늘어난다.</p>
        <p className="leading-8">ε를 <code>sqrt(v̂+ε)</code>처럼 제곱근 안에 넣으면 다른 규칙이 된다. 아예 빼면 m̂와 v̂가 모두 0일 때 0/0이 생긴다. 반대로 이전 m이 남아 있다면 이번 기울기가 0이어도 매개변수는 움직일 수 있다.</p>
      </section>

      <section id="release-boundary" data-teach-level="7" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">12. 한 번의 계산이 맞으면 수렴도 보장될까?</h2>
        <ShortExplainer spec={BOUNDARY} />
        <p className="leading-8">2.9052631584라는 값이 손계산과 일치하면 두 기울기를 반영한 계산을 확인한 셈이다. 학습을 계속해도 수렴할지, 검증 자료에서 어느 방법의 성능이 더 나을지는 그 값으로 알 수 없다. 두 방법의 학습 손실이 같아도 마찬가지다.</p>
        <div id="paper-adam" className="scroll-mt-24">
          <CitationBlock source="Adam: A Method for Stochastic Optimization" citeKey={1} href="https://arxiv.org/abs/1412.6980">
            <p>잡음이 심하거나 0인 성분이 많으면 좌표별 기울기의 크기 차이를 어떻게 다룰까? Adam의 저자들은 1차와 2차 원점 모멘트를 지수 이동 평균으로 구했다. 그런 다음 0에서 출발한 영향을 보정해 좌표마다 이동량을 조절했다.</p>
            <p>근거는 원 논문의 알고리즘과 공개 실험 결과다. 논문은 확률적 목적함수를 다루며, 온라인 볼록 최적화 분석에서는 기울기에 상한이 있다고 가정한다. 원래 수렴 증명에는 후속 연구가 지적한 문제가 있어 일반적인 수렴을 보장하는 근거로 쓸 수 없다.</p>
            <p>이 실험만으로 모든 비볼록 모델에서 기본 설정이 최선이라고 결론 내릴 수 없다. Adam이 확률적 경사 하강법(SGD)보다 늘 낫다고 볼 근거도 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-adam-convergence" className="scroll-mt-24">
          <CitationBlock source="On the Convergence of Adam and Beyond" citeKey={2} href="https://arxiv.org/abs/1904.09237">
            <p>Reddi 등은 과거의 기울기에 따라 이동량을 조절하다가 특정 볼록 문제에서도 수렴에 실패하는 예를 보였다. 이 반례를 바탕으로 장기 기억에 필요한 조건을 분석하고 변형 알고리즘을 제안했다.</p>
            <p>저자들이 이 반례에 쓴 문제는 온라인 볼록 최적화 문제다. 원래 수렴 주장이 어디서 깨지는지를 보여 줄 뿐, 실제 학습이 모두 발산한다고 단정하지는 않는다.</p>
          </CitationBlock>
        </div>
        <p className="leading-8">후속 논문의 반례에서는 드물게 나타나는 큰 기울기의 영향이 빠르게 줄어든다. 그사이 분모가 달라져 작은 반대 신호가 오히려 더 큰 이동을 일으킨다. 그 결과 장기 평균이 가리키는 방향과 실제 누적 이동 방향이 어긋나기도 한다. 앞서 2와 −2로 확인한 건 두 기록을 고치는 규칙뿐이다. 이 계산으로 수렴 반례까지 재현하지는 않았다.</p>
        <p className="leading-8">SGD와 공정하게 비교하려면 같은 초기값에서 같은 순서로 자료를 넣고 갱신 횟수도 맞춘다. 각 방법에 맞는 범위에서 학습률을 조절한 뒤 학습 오차와 검증 성능을 비교한다. 두 장부가 차지하는 메모리와 실제로 걸린 시간까지 함께 기록해야 성능을 얻는 데 든 비용도 알 수 있다.</p>
        <p className="leading-8">학습을 재개하려면 매개변수별 m과 v, 갱신 횟수(step)를 체크포인트와 실행 기록에 남긴다. β₁과 β₂, ε의 값도 필요하다. 두 평균을 저장한 자료형과 정밀도, 학습률이 바뀌는 일정도 함께 기록한다.</p>
        <p className="leading-8">자동 혼합 정밀도(AMP)로 학습하다 보면 갱신을 건너뛸 때도 있다. 이 처리와 기울기 크기를 제한하는 연산(gradient clipping)의 순서도 남긴다. 재개한 실행과 끊지 않은 실행에서 다음 매개변수와 두 장부를 비교한다. 어느 하나라도 다르면 그 상태로 계속 학습하지 않고 마지막으로 일치했던 상태로 돌아간다.</p>
        <ContentBoundary article="adam-optimizer" />
        <h3 className="text-xl font-semibold">다음 값을 예측해 보자</h3>
        <ol className="list-decimal space-y-3 pl-6">
          <li>2 다음에 −2가 들어오면 m에서는 두 기울기가 거의 상쇄되는데 왜 v는 계속 양수일까? (답: 7절)</li>
          <li>두 묶음의 기울기를 모아 처음으로 한 번 갱신했다면 보정에 t=1과 t=2 중 어느 쪽을 쓸까? (답: 8절)</li>
          <li>두 번째 갱신의 증가량 약 0.005263을 실제 <code>addcdiv_</code>의 입력값으로 어떻게 구할까? (답: 11절)</li>
        </ol>
      </section>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: adamOptimizerTree }}
        projectMetas={{
          torch: {
            id: "torch",
            label: "PyTorch · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </article>
  );
}
