import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import NumericPath from "../../world-systems/NumericPath";
import { MomentumMemoryViz } from "../optimizers/viz/ModernOptimizerViz";
import { codeRefs } from "./codeRefs";
import { momentumOptimizerTree } from "./fileTree";
import EmaWeightViz from "./viz/EmaWeightViz";
import MomentumTraceViz from "./viz/MomentumTraceViz";
import NesterovBranchViz from "./viz/NesterovBranchViz";
import OvershootViz from "./viz/OvershootViz";
import {
  FIRST_MOVES,
  RESUME,
  BUFFER_AND_RATE,
  PAIRS,
  SOURCE,
} from "./viz/MomentumSteps.shorts";

export default function MomentumOptimizerArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">1. 기울기가 음수로 바뀌어도 값이 줄어드는 이유</h2>
        <ShortExplainer spec={FIRST_MOVES} />
        <p className="leading-8">
          모델이 고칠 값 하나가 3에서 출발한다. 학습 중에 잰 오차의 기울기가 차례로 1, 1, −1이라고 하자(가정).
          <Link to="/cs/ai/optimizers#sgd-update">이번 기울기만 쓰는 규칙</Link>대로라면 처음 두 번은 값을 줄이고 세 번째에는 늘린다.
          그런데 직전까지 쌓인 기록을 90%씩 남기면 세 번째에도 값이 줄어든다. 왜 그럴까?
        </p>
        <p className="leading-8">
          기록을 0에서 시작해 매번 90%만 남기고 새 기울기를 더하면 1→1.9→0.71로 바뀐다.
          마지막에 −1을 더해도 앞의 두 번이 남긴 몫이 더 큰 셈이다. 매번 기록의 0.1배를 빼니 모델이 고칠 값도 3→2.9→2.71→2.639로 계속 줄어든다(가정).
        </p>
        <p className="leading-8">
          이렇게 기울기를 하나의 기록에 모아 다음 이동에 쓰는 방법을 모멘텀(momentum)이라고 한다.
          같은 세 기울기를 실제 코드에 넣어도 방향을 뒤늦게 바꿀까? 두 번째 계산에서 학습을 멈췄다가 다시 시작한다고 생각해 보자.
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>직전 기록을 남길 비율이 β=0.9이면 기울기 1, 1, −1에 따라 기록이 1→1.9→0.71로 바뀔까?</li>
          <li>기록에 곱할 수가 η=0.1이라면 모델이 고칠 값은 3→2.9→2.71→2.639로 움직일까?</li>
          <li>모델이 고친 값만 저장해도 중단 전과 똑같이 다음 이동을 재현할 수 있을까?</li>
        </ol>
        <p className="leading-8">
          순서대로 <strong>예, 예, 아니요</strong>다. 2.71만 봐서는 앞의 두 기울기가 얼마나 남았는지 알 수 없다.
          같은 길을 이어 가려면 그 값과 짝을 이루는 기록도 저장해야 한다.
        </p>
        <ContentBoundary article="momentum-optimizer" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">2. 직전 기록의 90%를 남기면</h2>
        <NumericPath
          title="세 번째 기울기 −1이 들어온 순간(가정)"
          steps={[
            { label: "직전 기록", value: "1.9" },
            { label: "90%만 남기기", value: "1.71" },
            { label: "기울기 −1 더하기", value: "0.71" },
            { label: "2.71에서 0.071 빼기", value: "2.639" },
          ]}
        />
        <p className="leading-8">
          현재 값 2.71과 직전 기록 1.9가 남아 있을 때 기울기 −1이 들어왔다. 둘 중 어디에 −1을 더할까?
          1.9에 0.9를 곱해 1.71을 남긴 다음 −1을 더하면 새 기록은 0.71이다.
        </p>
        <p className="leading-8">
          이제 현재 값을 고칠 차례다. 0.71의 0.1배인 0.071을 2.71에서 빼면 2.639가 된다.
          같은 크기의 기록 하나를 고쳐 가며 쓰면 지난 기울기를 일일이 다시 읽을 필요가 없다.
          그럼 처음부터 기록을 남기지 않았다면 어디에 도착했을까?
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">3. 기울기 1, 1, −1을 두 규칙에 넣어 보자</h2>
        <MomentumTraceViz />
        <p className="leading-8">
          위쪽 그림에서 회색 막대는 이전 기록 중 남긴 몫이다. 첫 번째는 0.9×0+1=1이고, 두 번째는 0.9×1+1=1.9다.
          세 번째 기울기 −1은 보라색 화살표처럼 아래를 향한다. 그래도 0.9×1.9−1=0.71이라 0까지 내려가지는 못한다.
        </p>
        <p className="leading-8">
          아래 두 수직선에서 이번 기울기만 쓴 쪽은 3→2.9→2.8→2.9로 움직인다(가정).
          두 번째에 벌어진 간격이 세 번째에는 더 커진다. 다만 두 규칙의 차이를 보려고 비교에 쓸 기울기를 미리 정해 두었다.
          한 함수 위에서 서로 다른 경로를 따라가도 같은 기울기를 얻는다고 주장할 수는 없다.
        </p>
        <p className="leading-8">
          부호가 매번 바뀌면 어떨까? 기울기를 1, −1, 1로 바꾸면 기록은 1, −0.1, 0.91이 된다(가정).
          둘째에는 앞서 남긴 0.9와 새 기울기 −1이 일부 상쇄된다. 셋째에는 직전 기록에서 −0.09가 남아 새 기울기 1의 영향을 줄인다.
        </p>
      </section>

      <section id="parts" data-teach-level="1" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">4. 학습을 재개할 때 2.71만 저장해도 될까?</h2>
        <ShortExplainer spec={RESUME} />
        <p className="leading-8">
          처음 예에서 두 번째 계산을 마치고 2.71만 저장했다면 세 번째 계산을 그대로 이어 갈 수 없다.
          직전 기록 1.9를 함께 불러와야 새 기록이 0.71이 된다. 실수로 기록을 0부터 다시 쌓으면 −1만 남고,
          2.71에서 음수를 빼는 바람에 2.639로 줄어들 값이 오히려 2.81로 늘어난다.
        </p>
        <p className="leading-8">
          모델이 고칠 값이 여러 개라면 각각의 기록이 따로 있다. 값의 순서만 바꾸고 기록은 이전 순서로 불러오면 다른 값에 쌓였던 기울기를 쓰게 된다.
          그래서 숫자를 모두 저장했더라도 어떤 값과 어떤 기록이 짝을 이루는지 모르면 같은 이동을 재현하지 못한다.
        </p>
        <p className="leading-8">
          이번 기울기는 그때그때 새로 구하지만, 값과 기록은 다음 계산으로 이어진다.
          그렇다면 직전 기록의 90%를 남기는 데는 어떤 장단점이 있을까?
        </p>
      </section>

      <section id="why-memory" data-teach-level="2" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">5. 방향을 오래 기억하면 어떤 일이 생길까?</h2>
        <MomentumMemoryViz />
        <p className="leading-8">
          폭이 좁은 골짜기를 따라 내려간다고 생각해 보자. 좌우로 작은 흔들림이 번갈아 나타나도 골짜기를 따라가는 쪽은 기울기의 부호가 같다고 하자. 그러면 좌우로 흔들리는 잡음은 일부 상쇄되고 같은 방향의 기울기는 쌓인다.
          하지만 골짜기가 꺾여 이제 반대로 가야 할 때도 지난 기울기는 남아 있다.
        </p>
        <p className="leading-8">
          첫 예의 0.9를 0으로 바꾸면 직전 기록이 사라져 이번 기울기가 곧 새 기록이 된다.
          반대로 비율을 1에 가깝게 잡으면 오래전에 구한 기울기까지 더 오래 남는다.
          흔들림을 줄이는 데 유리할 수 있지만 그만큼 방향을 바꾸는 데도 시간이 걸린다.
        </p>
        <p className="leading-8">
          그렇다고 0.9를 쓰면 잘 학습한다는 보장은 없다.
          기록에 곱해 실제 이동 거리를 정하는 0.1과 오차 곡선이 휘는 정도까지 함께 살펴야 한다. 두 수가 계산에서 맡는 일부터 구분해 보자.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">6. 모멘텀 버퍼와 학습률의 역할</h2>
        <ShortExplainer spec={BUFFER_AND_RATE} />
        <p className="leading-8">
          0.9는 지난 기울기를 얼마나 남길지 정하는 감쇠율 β다. 그만큼 남긴 기록에 이번 기울기를 더한 값이 모멘텀 버퍼 v다.
          세 번째 계산에서 v는 0.71이지만 실제로 빼는 값은 학습률 η를 곱한 0.071이다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm leading-6 [&_th]:py-2 [&_td]:py-2 [&_td]:pr-2 [&_tr]:border-b">
            <thead><tr><th scope="col">하는 일</th><th scope="col">이름과 기호</th><th scope="col">첫 사례</th></tr></thead>
            <tbody>
              <tr><td>학습하면서 고치는 값</td><td>매개변수 θ (parameter)</td><td>3→2.9</td></tr>
              <tr><td>현재 위치에서 구한 오차 변화율</td><td>기울기 g (gradient)</td><td>1, 1, −1</td></tr>
              <tr><td>직전 기록을 남기는 비율</td><td>감쇠율 β (decay)</td><td>0.9</td></tr>
              <tr><td>지금까지 쌓인 기울기</td><td>모멘텀 버퍼 v (momentum buffer, velocity)</td><td>1, 1.9, 0.71</td></tr>
              <tr><td>버퍼 값에 곱해 이동 거리를 정하는 수</td><td>학습률 η (learning rate)</td><td>0.1</td></tr>
              <tr><td>오래된 값의 비중을 지수적으로 줄이는 평균</td><td>지수 이동 평균 (exponential moving average, EMA)</td><td>지난 값에 β를 거듭 곱한다.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="leading-8">
          여기서 v는 아직 η를 곱하지 않아 기울기와 같은 단위다. 어떤 문헌에서는 실제 이동량을 속도(velocity)라고 부르기도 한다.
          이름만 보고 식을 섞지 않으려면 무엇을 저장하는지부터 살펴야 한다. 새 기울기는 그대로 더할까, 일정 비율만 더할까?
        </p>
      </section>

      <section id="ema" data-teach-level="3" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">7. 기울기를 더할 때와 평균을 낼 때의 차이</h2>
        <EmaWeightViz />
        <p className="leading-8">
          그림 왼쪽 끝의 막대를 1로 놓으면 한 번 전의 막대는 0.9다.
          오른쪽으로 한 칸 갈 때마다 0.9를 한 번 더 곱한다. 여기서 두 번째 장면으로 넘어가면 모든 막대의 높이가 10분의 1로 줄어든다.
          정규화한 지수 이동 평균(EMA)에서는 새 기울기에도 1−β를 곱하기 때문이다.
        </p>
        <ExplainedFormula
          question="β=.9일 때 10번 전 기울기의 상대 가중치와 평균에 실제로 곱해지는 계수는 어떻게 다를까?"
          idea={
            <p>
              직전 평균을 구한 식을 한 번씩 거슬러 대입해 보자. 처음 들어올 때 1−β를 곱한 기울기는
              그 뒤 j번의 갱신을 거치면서 β를 j번 더 곱한 만큼 남는다.
            </p>
          }
          formula={String.raw`\begin{aligned}m_t&=\beta m_{t-1}+(1-\beta)g_t\\m_t&=(1-\beta)\sum_{j=0}^{t-1}\beta^jg_{t-j}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}r_t&=\underbrace{\beta m_{t-1}}_{\text{남긴 몫}}\\n_t&=\underbrace{(1-\beta)g_t}_{\text{새 몫}}\\m_t&=\underbrace{r_t+n_t}_{\text{새 평균}}\\&=(1-\beta)\sum_{j=0}^{t-1}\beta^jg_{t-j}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}m_t&=\beta m_{t-1}+(1-\beta)g_t\\&=(1-\beta)\sum_{j=0}^{t-1}\beta^jg_{t-j}\\[8pt]r_t&=\underbrace{\beta m_{t-1}}_{\text{직전 평균에서 남긴 몫}}\\n_t&=\underbrace{(1-\beta)g_t}_{\text{새 기울기의 몫}}\\m_t&=\underbrace{r_t+n_t}_{\text{두 몫을 더한 평균}}\end{aligned}`}
          operations={[
            { expression: String.raw`\beta m_{t-1}`, annotation: "직전 평균에 β를 곱해 과거 기울기의 비중을 줄인다." },
            { expression: String.raw`(1-\beta)g_t`, annotation: "남은 비율 1−β만큼 이번 기울기를 반영한다." },
            { expression: String.raw`r_t+n_t`, annotation: "두 몫을 합치면 이번 평균 하나로 지난 기울기를 모두 요약할 수 있다." },
            { expression: String.raw`\beta^jg_{t-j}`, annotation: "j번 전 기울기의 상대 가중치는 β를 j번 곱한 값이다." },
          ]}
          terms={[
            { symbol: String.raw`m_t`, name: "지수 이동 평균", description: "t번째 갱신을 마쳤을 때의 정규화한 평균이다." },
            { symbol: String.raw`\beta`, name: "감쇠율", description: "직전 평균에서 남길 몫을 정하는 0 이상 1 미만의 수다." },
            { symbol: String.raw`g_t`, name: "기울기", description: "t번째 갱신에 쓰는 기울기다." },
            { symbol: "j", name: "지난 횟수", description: "이번 기울기는 j=0이고, 처음에 구한 기울기는 j=t−1이다." },
          ]}
          assumptions={[
            "0≤β<1인 고정된 β를 쓰고, 합으로 펼칠 때는 처음 평균을 0으로 둔다.",
            "새 기울기에 1−β를 곱하는 방식으로 정규화한다.",
            "옵티마이저가 같은 간격으로 매개변수를 갱신한다고 보고 갱신 횟수로 시간을 센다.",
          ]}
          interpretation="10번 전 기울기의 상대 가중치는 .9¹⁰≈.349다. 그 기울기에 실제로 곱하는 계수를 구하려면 처음에 곱한 1−β까지 반영해야 한다."
        />
        <p className="leading-8">
          10번 전 기울기의 상대 가중치를 더 정확히 계산하면 0.9¹⁰≈0.348678이다. 실제 계수는 0.1×0.9¹⁰≈0.034868이 된다.
          최근 K개만 남기는 단순 평균이라면 K=10일 때 이 기울기는 이미 빠졌을 것이다.
          지수 이동 평균에서는 더 오래된 기울기도 비중이 작아질 뿐 0이 되지는 않는다.
        </p>
        <p className="leading-8">
          처음의 기울기 1, 1, −1을 넣으면 평균 m은 0.1, 0.19, 0.071이 된다.
          β가 고정이고 두 기록을 모두 0에서 시작했으니 매번 새로 더한 항에 똑같이 1−β가 붙는다.
          그 인수를 밖으로 꺼내면 m=(1−β)v다. β=0.9인 예에서 m은 정확히 v의 0.1배다.
        </p>
        <p className="leading-8">
          v 대신 m을 넣고 학습률 η=0.1을 그대로 쓰면 이동 거리도 10분의 1로 줄어든다.
          같은 경로를 따라가려면 m에 곱할 학습률을 η/(1−β)=1로 키워야 한다.
          β가 변하거나 초기 상태가 다르면 이 단순한 비례 관계를 그대로 쓸 수 없다.
        </p>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">8. 매개변수와 버퍼를 한 쌍으로 추적하기</h2>
        <ShortExplainer spec={PAIRS} />
        <p className="leading-8">
          다시 기울기를 그대로 더하는 방식으로 돌아와 매개변수 θ와 버퍼 v를 한 쌍으로 읽어 보자.
          처음의 (3, 0)이 한 번 갱신하면 (2.9, 1)로, 두 번 갱신하면 (2.71, 1.9)로 바뀐다.
          세 번째 기울기는 −1이지만 v는 0.71로 여전히 양수다. 그래서 θ에서 0.1배만큼 빼고 나면 (2.639, 0.71)이 남는다.
        </p>
        <AlgorithmBlock
          title="기울기 하나를 읽을 때마다 버퍼와 매개변수를 차례로 고치는 의사코드"
          input={["θ=3, v=0, β=.9, η=.1, 기울기 목록 [1,1,−1] (가정)"]}
          steps={[
            { code: "각 g마다 v ← .9v + g", note: "0으로 시작한 버퍼가 1, 1.9, 0.71로 바뀐다." },
            { code: "θ ← θ − .1v", note: "마지막에는 2.71에서 0.071을 뺀다." },
            { code: "(θ, v)를 함께 저장", note: "차례로 (2.9, 1), (2.71, 1.9), (2.639, .71)이 남는다." },
          ]}
          output="θ=2.639, v=0.71. 마지막 기울기가 음수여도 θ는 줄어든다."
        />
        <p className="leading-8">
          그렇다면 새 기울기가 0일 때는 멈출까? 직전 v가 남아 있으면 새 v는 그 값의 0.9배라서 매개변수는 여전히 움직일 수 있다.
          이번 자료에서 기울기가 0이라는 사실만으로 매개변수가 멈췄다고 볼 수 없는 이유다.
        </p>
      </section>

      <section id="velocity" data-teach-level="5" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">9. PyTorch가 버퍼를 갱신하는 순서</h2>
        <ShortExplainer spec={SOURCE} />
        <p className="leading-8">
          지금까지는 기울기의 부호가 바뀌는 순간을 봤다. 세 번째 기울기까지 1로 두면 버퍼에 얼마가 쌓일까?
          이 값을 먼저 구해 두면 코드에서 마지막에 −1을 넣었을 때 어느 줄에서 결과가 달라지는지 알 수 있다.
        </p>
        <ExplainedFormula
          question="기울기가 1, 1, 1이고 β=.9라면 왜 버퍼 값은 1, 1.9, 2.71이 될까?"
          idea={
            <p>
              직전 버퍼에서 β만큼 남긴 값에 이번 기울기를 그대로 더한다.
              이때 정규화하지 않은 버퍼 값에 학습률을 곱해 매개변수에서 빼므로 버퍼의 부호와 반대 방향으로 움직인다.
            </p>
          }
          formula={String.raw`\begin{aligned}v_t&=\beta v_{t-1}+g_t\\\theta_{t+1}&=\theta_t-\eta v_t\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}r_t&=\underbrace{\beta v_{t-1}}_{\text{남긴 몫}}\\v_t&=\underbrace{r_t+g_t}_{\text{새 버퍼}}\\\theta_{t+1}&=\underbrace{\theta_t-\eta v_t}_{\text{다음 위치}}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}r_t&=\underbrace{\beta v_{t-1}}_{\text{직전 버퍼에서 남긴 몫}}\\v_t&=\underbrace{r_t+g_t}_{\text{이번 기울기를 더한 버퍼}}\\\theta_{t+1}&=\underbrace{\theta_t-\eta v_t}_{\text{버퍼와 반대 방향으로 이동}}\end{aligned}`}
          operations={[
            { expression: String.raw`\beta v_{t-1}`, annotation: "β를 곱해 지난 기울기의 영향을 줄인다." },
            { expression: String.raw`r_t+g_t`, annotation: "남겨 둔 값에 이번 기울기를 그대로 더해 버퍼를 갱신한다." },
            { expression: String.raw`\theta_t-\eta v_t`, annotation: "현재 매개변수에서 새 버퍼와 학습률의 곱을 뺀다." },
          ]}
          terms={[
            { symbol: String.raw`v_t`, name: "모멘텀 버퍼", description: "t번째 기울기까지 누적한 기록이다." },
            { symbol: String.raw`\eta`, name: "학습률", description: "버퍼 값에 곱해 이동 폭을 정한다." },
            { symbol: String.raw`\theta_t`, name: "매개변수", description: "이번에 고칠 값이다. 이 식에서는 갱신 직전 위치에 t를 붙인다." },
          ]}
          assumptions={[
            "처음 버퍼는 0으로 두고 새 기울기에 1−β를 곱하지 않는다.",
            "갱신할 때마다 β와 η를 정해 둔다.",
            "앞선 위치에서 기울기를 구하는 Nesterov 방식은 여기서 쓰지 않는다.",
          ]}
          interpretation="v₁=1, v₂=.9×1+1=1.9, v₃=.9×1.9+1=2.71이다. 같은 크기의 기울기가 같은 방향으로 이어지면 버퍼 값이 커진다."
        />
        <p className="leading-8">
          반대로 기울기가 +1, −1, +1로 번갈아 나오면 어떨까? 직전 기록의 0.9배와 새 기울기의 부호가 달라 두 값이 일부 상쇄된다.
          7절에서처럼 β를 고정하고 둘 다 0에서 시작하면 평균은 계속 버퍼의 1−β배다.
          어떤 식을 썼는지와 그때의 학습률을 함께 기록해야 이동 폭을 비교할 수 있다.
        </p>
        <CodeViewButton onClick={() => sidebar.open("velocity-update", codeRefs["velocity-update"])} />
        <p className="leading-8 [overflow-wrap:anywhere]">
          PyTorch v2.8.0의 <code>torch/optim/sgd.py</code>에서 <code>_single_tensor_sgd</code>의 354–375행을 보자.
          원문은 리비전 <code>ba56102387ef21a3b04b357e5b183d48f0afefc7</code>으로 고정했다.
          설정은 <code>weight_decay=0</code>과 <code>dampening=0</code>이다.
          <code>nesterov=False</code>와 <code>maximize=False</code>로 두고 학습률은 스칼라 <code>lr=0.1</code>을 쓴다.
        </p>
        <p className="leading-8 [overflow-wrap:anywhere]">
          버퍼가 아직 없으면 358행에서 <code>grad</code>를 복사한다. 첫 기울기 g=1이라면 buf=1이다. 0에서 시작해 0.9×0+1을 계산해도 같은 값이 나온다.
          두 번째부터는 361행에서 <code>buf.mul_(momentum).add_(grad, alpha=1 - dampening)</code>으로 버퍼를 갱신한다.
          세 번째 기울기를 다시 −1로 두면 버퍼 값은 1→1.9→0.71로 바뀐다.
        </p>
        <p className="leading-8 [overflow-wrap:anywhere]">
          366행은 <code>grad</code>에 방금 갱신한 <code>buf</code>를 넣는다.
          그래서 375행의 <code>param.add_(grad, alpha=-lr)</code>에 넘기는 값은 param=2.71, grad=0.71, lr=0.1이다.
          세 번째 기울기는 −1이었지만 여기서 빼는 양은 0.071이라 최종적으로 2.639가 저장된다.
        </p>
        <p className="leading-8">
          다만 <code>dampening</code>이 0이 아니면 361행에서 새 기울기에 곱하는 계수가 달라진다.
          첫 버퍼는 이 줄을 거치지 않으므로, 처음부터 식에 0을 대입해 계산한 결과와 같은지 따로 확인해야 한다.
          또 366행 대신 364행을 실행하면 버퍼가 같아도 매개변수가 움직일 방향은 달라진다.
        </p>
      </section>

      <section id="nesterov" data-teach-level="6" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">10. Nesterov를 켜면 왜 반대로 움직일까?</h2>
        <NesterovBranchViz />
        <p className="leading-8">
          방향을 뒤늦게 바꾸는 게 문제라면, 직전 기록대로 조금 더 간 자리에서 기울기를 먼저 구해 보면 어떨까?
          이렇게 앞을 내다보는 방식을 네스테로프 모멘텀(Nesterov momentum)이라고 한다.
        </p>
        <ExplainedFormula
          question="앞을 내다볼 때도 왜 학습률 η가 필요할까?"
          idea={
            <p>
              v는 아직 학습률을 곱하지 않은 기록이다. 직전 기록에서 남긴 몫에 η를 곱해야
              매개변수를 얼마나 옮겨 기울기를 구할지 알 수 있다.
            </p>
          }
          formula={String.raw`\begin{aligned}v_t&=\beta v_{t-1}+\nabla f(\theta_{t-1}-\eta\beta v_{t-1})\\\theta_t&=\theta_{t-1}-\eta v_t\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}x_t&=\underbrace{\theta_{t-1}-\eta\beta v_{t-1}}_{\text{미리 볼 위치}}\\v_t&=\beta v_{t-1}+\underbrace{\nabla f(x_t)}_{\text{그곳의 기울기}}\\\theta_t&=\underbrace{\theta_{t-1}-\eta v_t}_{\text{새 위치}}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}x_t&=\underbrace{\theta_{t-1}-\eta\beta v_{t-1}}_{\text{지난 기록으로 미리 볼 위치}}\\v_t&=\beta v_{t-1}+\underbrace{\nabla f(x_t)}_{\text{앞에서 구한 기울기}}\\\theta_t&=\underbrace{\theta_{t-1}-\eta v_t}_{\text{새 버퍼로 옮긴 위치}}\end{aligned}`}
          operations={[
            { expression: String.raw`\theta_{t-1}-\eta\beta v_{t-1}`, annotation: "남아 있는 방향으로 얼마나 더 갈지 계산한다." },
            { expression: String.raw`\nabla f(x_t)`, annotation: "미리 옮겨 본 위치에서 오차 함수 f의 기울기를 구한다." },
            { expression: String.raw`\theta_{t-1}-\eta v_t`, annotation: "갱신하기 전 위치에서 새 버퍼에 맞춰 이동한다." },
          ]}
          terms={[
            { symbol: String.raw`x_t`, name: "미리 볼 위치", description: "앞을 내다보는 식에서 기울기를 구하는 자리다." },
            { symbol: String.raw`v_t`, name: "모멘텀 버퍼", description: "앞에서 구한 기울기까지 더한 기록이다." },
            { symbol: String.raw`\theta_t`, name: "매개변수", description: "이 식에서는 갱신을 마친 위치에 t를 붙인다." },
          ]}
          assumptions={["앞을 내다보는 방식(look-ahead)의 한 가지 표기다. 버퍼에 학습률 η를 미리 곱해 저장하지 않는다."]}
          interpretation="두 위치를 구할 때 모두 η가 들어간다. PyTorch의 변수와 비교하려면 어느 위치에서 기울기를 구했는지부터 맞춰야 한다."
        />
        <CodeViewButton label="Nesterov 분기의 실제 원문" onClick={() => sidebar.open("nesterov-formulation", codeRefs["nesterov-formulation"])} />
        <p className="leading-8 [overflow-wrap:anywhere]">
          PyTorch v2.8.0은 위 식을 한 줄씩 그대로 옮기지 않았다. 361행에서 <code>buf</code>를 갱신한 뒤
          <code>nesterov=True</code>이면 364행의 <code>grad.add(buf, alpha=momentum)</code>으로 최종 방향을 정한다.
          여기서 순전파와 역전파를 한 번 더 하지는 않는다. 두 표기는 매개변수의 정의와 기울기를 구하는 위치가 다르다. 양쪽의 θ를 같은 값으로 놓고 한 번의 계산에 두 식을 섞으면 안 된다.
        </p>
        <p className="leading-8">
          그림에서 같게 둔 것은 세 번째 갱신 직전의 상태뿐이다. param=2.71, buf=1.9, 이번 grad=−1이면 두 분기 모두 새 buf가 0.71이다(가정).
          Nesterov를 켜면 −1+0.9×0.71=−0.361이 최종 방향이 된다. 이 음수에 학습률을 곱해 빼면 다음 param은 2.71−0.1×(−0.361)=2.7461이다.
        </p>
        <p className="leading-8">
          일반 모멘텀은 2.639로 내려갔는데 Nesterov는 2.7461로 올라갔다.
          처음부터 Nesterov로 세 번 학습했을 때의 경로를 뜻하지는 않는다. 경로가 달라지면 다음 기울기를 구할 위치도, 거기서 구한 기울기도 달라질 수 있다.
          어느 쪽이 더 나았는지 알려면 오차가 가장 작은 자리가 어디인지도 알아야 한다.
        </p>
      </section>

      <section id="damping-boundary" data-teach-level="7" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl font-bold">11. 최솟값을 지나칠 때</h2>
        <OvershootViz />
        <p className="leading-8">
          첫 예에서는 방향을 늦게 바꿨다는 것만 알 수 있었다. 최솟값을 지나쳤는지는 오차 함수와 현재 위치를 알아야 판단할 수 있다.
          그림처럼 f(θ)=θ²/2에서 θ=0.1이고 직전 v=2라고 하자(가정). β=0.9, η=0.1이면 현재 기울기는 0.1이고, 새 v는 1.9다.
          다음 θ는 0.1에서 0.19를 뺀 −0.09이므로 오차가 가장 작은 위치 0을 지나친다.
        </p>
        <p className="leading-8">
          오차 곡선이 가파르게 휘면 최솟값을 지나치기 쉽다. 학습률을 바꾼 뒤에도 지난 방향은 한동안 남을 수 있다.
          한 번 지나쳤다고 해서 학습이 나빠졌다는 뜻일까? 한 번의 이동만으로는 판단하기 어렵다. 모멘텀을 쓴다고 안장점을 벗어나거나 최솟값으로 수렴한다는 보장도 없다.
        </p>
        <p className="leading-8">
          모멘텀을 쓰지 않는 확률적 경사 하강법(SGD)과 비교해 보자. 초기값과 자료 순서부터 같아야 한다. 한 번 갱신할 때 쓰는 전체 표본 수와 총 갱신 횟수도 맞춘다.
          그 뒤 손실이 어떻게 변했는지, 매번 얼마나 멀리 움직였는지(갱신량의 노름)를 비교한다. 검증 자료에서도 오차가 줄었는지 함께 살필 일이다.
        </p>
        <div id="paper-polyak" className="scroll-mt-24">
          <CitationBlock
            source="Some Methods of Speeding Up the Convergence of Iteration Methods"
            citeKey={1}
            href="https://doi.org/10.1016/0041-5553(64)90137-5"
          >
            Polyak은 반복 계산이 최솟값에 천천히 다가가는 문제를 다뤘다. 앞선 반복에서 얻은 값까지 써서 수렴을 앞당기는 방법들을 분석했다.
            분석 대상은 같은 입력에 같은 결과가 나오는 결정론적 반복법이다. 결론을 적용하려면 논문에서 정한 목적함수와 반복 규칙, 매개변수 조건이 맞아야 한다.
            현대 심층 신경망은 확률적으로 학습한다. 이때 β=.9가 늘 최선이라거나 최솟값을 지나칠 일이 없다고 보장할 수는 없다.
          </CitationBlock>
        </div>
        <p className="leading-8">
          학습을 중단했다가 이어 가려면 매개변수와 그에 맞는 버퍼를 짝지어 저장한다. β와 학습률 η의 변경 일정, 지금까지의 갱신 횟수와 다음 자료 순서도 함께 남긴다.
          이 체크포인트를 불러온 뒤의 첫 이동을 중간에 끊지 않은 실행과 비교해 보자.
        </p>
        <p className="leading-8">
          다음 이동이 다르면 잘못 복원한 상태로 학습을 계속하지 않는다. 매개변수와 버퍼의 짝이 맞는지, 빠진 값이 있는지, 계산 정밀도가 달라졌는지 확인한다.
          문제가 있다면 제대로 복원되는 체크포인트로 돌아간다.
        </p>
        <p className="leading-8">
          모멘텀은 지난 기울기의 방향을 한 값에 모았다.
          <Link to="/cs/ai/adam-optimizer">다음 글의 Adam</Link>은 기울기를 제곱한 값도 따로 모아 매개변수마다 이동 폭을 조절한다.
        </p>
        <h3 className="text-xl font-semibold">다음 이동을 예측해 보자</h3>
        <ol className="list-decimal space-y-3 pl-6">
          <li>세 번째 기울기가 −1인데도 매개변수가 2.71에서 2.639로 줄어드는 이유는 무엇일까? (답: 8절)</li>
          <li>β=0.9로 정규화한 EMA를 버퍼 대신 쓰고 η를 그대로 두면 이동 거리는 어떻게 달라질까? (답: 7절)</li>
          <li>같은 세 번째 갱신 직전 상태에서 Nesterov를 켜면 왜 새 매개변수가 2.7461이 될까? (답: 10절)</li>
        </ol>
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: momentumOptimizerTree }}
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
