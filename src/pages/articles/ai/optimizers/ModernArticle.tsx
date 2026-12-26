import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ShortExplainer from "@/components/viz/ShortExplainer";
import NumericPath from "../../world-systems/NumericPath";
import { SgdUpdateViz } from "./viz/ModernOptimizerViz";
import WeightShareViz from "./viz/WeightShareViz";
import LedgerStateViz from "./viz/LedgerStateViz";
import PaddingDenominatorViz from "./viz/PaddingDenominatorViz";
import LossCurveStepViz from "./viz/LossCurveStepViz";
import CommonDenominatorViz from "./viz/CommonDenominatorViz";
import DeviceGridViz from "./viz/DeviceGridViz";
import ResumeCompareViz from "./viz/ResumeCompareViz";
import { NAMES, ESTIMATE, TRACE, UPDATE } from "./viz/steps.shorts";
import { codeRefs } from "./codeRefs";
import { transformersTree, sgdTree } from "./fileTree";

export default function OptimizersArticle() {
  const sidebar = useCodeSidebar();
  return (
    <>
      <article className="space-y-16">
        <section id="overview" data-teach-level="S" className="space-y-6">
          <h2 className="text-2xl font-bold">1. 두 번에 나눠 읽은 자료로 값을 한 번만 고치려면?</h2>
          <SgdUpdateViz />
          <p className="leading-8">
            모델이 학습하면서 고칠 숫자 θ가 지금은 3이다. 오차를 줄이려면 이 값을 어느 쪽으로 얼마나 바꿔야 할까?
            자료 8개를 한꺼번에 읽기 어려워 먼저 2개를 읽고 나머지 6개를 읽었다고 하자.
            두 묶음에서 오차를 더한 값은 각각 2와 18이다 (가정).
          </p>
          <p className="leading-8">
            θ를 조금 바꿀 때 오차가 얼마나 빠르게 변하는지도 계산해 보자. 이 변화율을 묶음별로 더하면 4와 28이다 (가정).
            여덟 자료에 같은 비중을 두면 평균 오차는 20/8=2.5, 평균 변화율은 32/8=4다.
            변화율의 0.1배만큼 움직이기로 하면 3에서 0.4를 빼서 2.6을 얻는다 (가정).
          </p>
          <p className="leading-8">
            자료를 나눠 읽었다고 해서 목표까지 달라지지는 않는다. 여덟 자료의 평균을 구하려면 두 묶음에서 변화율을 먼저 구하고,
            그 결과로 θ를 바꾸는 일은 마지막에 한 번만 해야 한다.
          </p>
          <p className="font-semibold">계산 순서를 바꾸면 어느 답이 달라질까?</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>자료가 2개와 6개인 두 묶음의 변화율 합 4와 28을 더해 8로 나누면 평균은 4일까?</li>
            <li>묶음마다 따로 낸 평균 2와 14/3을 반씩 섞어도 4가 될까?</li>
            <li>변화율에 곱할 수를 η=0.1로 두면 θ는 3에서 0.4를 빼 한 번만 2.6으로 바꿀까?</li>
          </ol>
          <p>
            답은 차례로 <strong>예, 아니요, 예</strong>다. 묶음 크기가 다르면 평균만 남겨서는 자료 하나의 비중을 알기 어렵다.
            같은 θ에서 구한 합과 그 합을 나눌 개수를 함께 남겨야 한다.
          </p>
          <ContentBoundary article="optimizers" />
        </section>

        <section id="black-box" data-teach-level="B" className="space-y-6">
          <h2 className="text-2xl font-bold">2. 둘째 묶음을 다 읽을 때까지 3을 그대로 두는 이유</h2>
          <NumericPath
            title="두 묶음에서 구한 변화율로 한 번만 갱신한다"
            steps={[
              { label: "두 묶음의 공통 시작값", value: "3" },
              { label: "변화율 합", value: "4 + 28" },
              { label: "8개로 나눈 평균", value: "4" },
              { label: "평균의 0.1배를 뺀 값", value: "2.6" },
            ]}
          />
          <p className="leading-8">
            첫 2개를 읽자마자 θ를 고치면 나머지 6개에서 구할 변화율은 이미 다른 지점의 기울기다.
            그래서 두 묶음 모두 3에서 오차와 변화율을 계산한다. 종류별로 합쳐 전체 자료 수 8로 나누면 평균을 얻는다.
            그렇게 얻은 변화율의 0.1배를 맨 마지막에 한 번만 뺀다.
          </p>
          <p className="leading-8">
            시작점을 맞췄다면 묶음별 평균을 미리 구해 두면 어떨까? 두 묶음의 크기가 다르면 이때도 문제가 생긴다.
          </p>
        </section>

        <section id="case" data-teach-level="0" className="space-y-6">
          <h2 className="text-2xl font-bold">3. 두 평균을 반씩 섞으면 왜 앞의 두 자료가 더 중요해질까?</h2>
          <WeightShareViz />
          <p className="leading-8">
            첫 묶음의 평균 오차는 2/2=1이고 둘째 묶음은 18/6=3이다. 두 평균을 반씩 섞으면 2가 나온다.
            자료마다 같은 비중을 뒀을 때의 2.5보다 작다. 앞의 두 자료가 전체 비중의 절반을 차지한 탓에
            뒤의 여섯 자료가 나머지 절반을 나눠 가졌기 때문이다.
          </p>
          <p className="leading-8">
            변화율도 마찬가지다. 묶음별 평균 4/2=2와 28/6=14/3을 반씩 섞으면 10/3이다.
            3에서 이 값의 0.1배를 빼면 약 2.666667이 나온다. 전체 평균 변화율 4를 썼을 때의 2.6과 다르다.
          </p>
          <p className="leading-8">
            결국 합계를 어떤 수로 나누느냐가 학습 목표를 바꾼 셈이다. 여기서 쓴 손실의 합과 변화율의 합은 계산을 설명하려고 가정한 값이다.
            특정 모델에서 이 수치를 직접 측정하지는 않았다.
          </p>
        </section>

        <section id="parts" data-teach-level="1" className="space-y-6">
          <h2 className="text-2xl font-bold">4. 현재 값과 변화율 합, 자료 수를 따로 기록한다</h2>
          <LedgerStateViz />
          <p className="leading-8">
            지금 값 3은 한 칸에 보관하고 다른 칸에는 변화율 4와 28을 더한다. 마지막 칸에는 그동안 읽은 자료 수 8을 적는다.
            합을 개수로 나눠 평균 4를 얻을 때까지 첫 칸은 그대로다. 3에서 0.4를 뺄 때 비로소 첫 칸을 바꾼다.
          </p>
          <p className="leading-8">
            앞 묶음을 다 읽었다고 첫 칸을 덮어쓰면 두 묶음의 변화율을 같은 함수의 같은 지점에서 구할 수 없다.
            두 묶음의 변화율을 다 더하고 나서 한 번만 값을 고치고, 다음 갱신을 시작할 때는 이전 합계를 지운다.
            그래야 방금 쓴 값을 다시 더하지 않는다.
          </p>
          <PaddingDenominatorViz />
          <p className="leading-8">
            분모 8을 구할 때는 저장한 파일 수 대신 같은 비중으로 채점하기로 한 자료를 센다.
            길이를 맞추려고 덧붙인 빈칸은 오차를 만들지 않는다. 빈칸까지 세면 분모만 커진다.
            그러면 같은 자료를 읽어도 빈칸을 얼마나 붙였느냐에 따라 이동량이 달라진다.
          </p>
          <p className="leading-8">
            반씩 섞는 게 맞을 때도 있다. 짧은 문장 하나와 긴 문장 하나에 같은 비중을 두려면 각 문장에서 평균을 낸 뒤 반씩 섞으면 된다.
            반면 채점할 위치마다 비중이 같아야 한다면 유효한 위치가 2개인 묶음과 6개인 묶음에 절반씩 주는 순간 목표가 바뀐다.
          </p>
          <p className="leading-8">
            그러니 2와 2.5 중 더 작은 수를 고르는 문제로 볼 수 없다. 무엇을 한 표로 셀지 정하고 나서 자료를 나누기 전과 후에 비중이 같은지 따져야 한다.
            처음 정한 목표는 여덟 위치에 같은 비중을 두는 것이었다.
          </p>
          <p className="leading-8">
            한 묶음에 채점할 항목이 하나도 없으면 그 묶음의 평균은 정의할 수 없다.
            다른 묶음까지 모아 유효한 항목이 남았는지 살피고, 전체 개수도 0이면 나눗셈과 갱신을 모두 건너뛰도록 정해 둔다.
          </p>
          <p className="leading-8">
            이제 평균을 구하는 순서는 분명하다. 그런데 평균 변화율을 정확히 구해도 한 번 움직인 뒤에 오차가 더 커질 때가 있다.
          </p>
        </section>

        <section id="why-step-size" data-teach-level="2" className="space-y-6">
          <h2 className="text-2xl font-bold">5. 방향이 맞는데도 오차가 커질 때</h2>
          <LossCurveStepViz />
          <p className="leading-8">
            변화율 4는 현재 값 3 근처에서 θ를 키우면 오차가 커진다는 뜻이다. 그래서 반대쪽으로 조금 움직여 2.6을 택했다.
            그런데 더 멀리 가는 동안 곡선의 기울기 자체가 바뀐다면 어떨까?
          </p>
          <p className="leading-8">
            오차를 (θ−1)²로 둔 별도 예에서도 θ=3일 때 변화율은 4다 (가정).
            변화율의 0.1배를 빼면 θ=2.6에서 오차가 2.56으로 줄지만, 2배를 빼면 θ=−5까지 가서 오차가 36으로 커진다.
            한 지점에서 변화율을 맞게 구했다는 사실만으로 전체 학습 결과까지 좋으리라고 볼 수는 없다.
          </p>
          <p className="leading-8">
            어느 쪽으로 움직일지와 얼마나 멀리 갈지는 따로 정한다. 두 묶음 예시로 돌아가 이 값들을 코드에서 어떤 이름으로 부르는지 짚어 보자.
          </p>
        </section>

        <section id="names" data-teach-level="3" className="space-y-6">
          <h2 className="text-2xl font-bold">6. 기울기 4와 이동량 −0.4는 어떻게 다른가?</h2>
          <ShortExplainer spec={NAMES} />
          <p className="leading-8">
            학습 중에 바꾸는 수를 매개변수(parameter)라고 한다. 오차를 점수로 나타내는 손실(loss)을 매개변수로 미분하면 기울기(gradient)를 얻는다.
            기울기의 몇 배만큼 움직일지 정하는 수가 학습률(learning rate)이다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-left text-sm leading-6 [overflow-wrap:anywhere]">
              <thead><tr><th>역할</th><th>이름</th><th>두 묶음 예시</th></tr></thead>
              <tbody>
                <tr><td>학습 중 바꾸는 값</td><td>매개변수 θ<br />Parameter</td><td>3→2.6</td></tr>
                <tr><td>손실을 매개변수로 미분한 값</td><td>기울기 g<br />Gradient</td><td>전체 평균 4</td></tr>
                <tr><td>기울기에 곱하는 수</td><td>학습률 η<br />Learning rate</td><td>0.1</td></tr>
                <tr><td>계산을 거슬러 올라가며 기울기를 구하는 과정</td><td>역전파<br />Backpropagation</td><td>같은 θ에서 기울기를 구한다.</td></tr>
                <tr><td>기울기와 내부 기록으로 이동량을 정하는 일</td><td>옵티마이저 갱신<br />Optimizer update</td><td>이동량 −0.4</td></tr>
                <tr><td>기울기의 반대 방향으로 η배만큼 이동하는 방법</td><td>확률적 경사하강법<br />SGD</td><td>3−.1×4</td></tr>
                <tr><td>여러 묶음의 기울기를 모아 한 번 갱신하는 방법</td><td>기울기 누적<br />Gradient accumulation</td><td>2개와 6개를 같은 θ에서 계산한다.</td></tr>
                <tr><td>한 번에 읽는 작은 묶음</td><td>마이크로배치<br />Micro-batch</td><td>유효 자료 2개 또는 6개</td></tr>
                <tr><td>실제로 값을 바꾼 횟수를 세는 기준</td><td>갱신 횟수<br />Update clock</td><td>역전파 두 번, 갱신 한 번</td></tr>
              </tbody>
            </table>
          </div>
          <p className="leading-8">
            옵티마이저가 다음 갱신에 쓰려고 남겨 두는 기록을 옵티마이저 상태(optimizer state)라고 한다.
            기본 SGD는 이전 방향을 따로 기록하지 않지만 모멘텀과 Adam은 매번 이 기록도 함께 바꾼다.
            매개변수마다 기울기에서 실제 이동량을 구하는 일반식은 9절에서 다룬다.
          </p>
          <p className="leading-8">
            이름을 붙여도 합을 먼저 구하고 값을 나중에 고친다는 순서는 그대로다.
            그런데 학습 자료가 여덟 개보다 훨씬 많다면 방금 구한 기울기 4는 어디까지 믿을 만할까?
          </p>
        </section>

        <section id="gradient-estimate" data-teach-level="3" className="space-y-6">
          <h2 className="text-2xl font-bold">7. 여덟 자료로 구한 기울기는 전체를 얼마나 잘 나타낼까?</h2>
          <ShortExplainer spec={ESTIMATE} />
          <p className="leading-8">
            이번에 고른 8개의 평균은 정확히 구했다. 그래도 전체 자료가 8개보다 많다면 이 평균으로 전체의 기울기를 추정한 셈이다.
            보통 학습할 때도 매번 자료를 전부 읽는 대신 이번에 뽑은 묶음(배치) 안에서 자료별 손실을 평균하고 그 기울기를 구한다.
          </p>
          <p className="leading-8">
            같은 θ라도 어떤 자료를 뽑았는지, 손실을 어떻게 합쳤는지에 따라 기울기 g가 달라진다.
            자료를 조금씩 변형하는 데이터 증강에 쓰는 난수의 시작값을 바꿔도 결과가 달라질 수 있다.
          </p>
          <p className="leading-8">
            옵티마이저만 바꿔 비교하려면 뽑은 자료를 다시 후보에 넣을지 정하고 자료별 가중치와 평균 방식도 같게 맞춘다.
            자료를 몇 바퀴 돌았는지 나타내는 에포크(epoch)만으로는 부족하다. 실제로 처리한 자료 수와 갱신 횟수,
            한 번 갱신할 때 모은 자료 수인 실효 배치 크기(effective batch size)도 함께 기록한다.
          </p>
          <p className="leading-8">
            『Deep Learning』 5.9절 식 (5.98)은 뽑은 자료 m′개의 기울기를 평균해 g를 구한다.
            m′=8이고 기울기 합이 32라면 g=4다. 가중치가 같은 독립적인 자료를 균등하게 뽑았을 때의 해석을
            임의로 가중치를 준 표본에 그대로 적용할 수는 없다.
          </p>
        </section>

        <section id="trace" data-teach-level="4" className="space-y-6">
          <h2 className="text-2xl font-bold">8. 오차 2.5와 기울기 4 중 무엇을 써서 3을 2.6으로 바꿀까?</h2>
          <ShortExplainer spec={TRACE} />
          <p className="leading-8">
            처음 고른 여덟 자료로 돌아가 보자. 첫 묶음의 오차 합은 2이고 기울기 합은 4다.
            둘째 묶음에서 오차 18과 기울기 28을 각각 더하면 오차 합은 20, 기울기 합은 32가 된다.
            두 합을 전체 개수 8로 나누면 평균 오차는 2.5이고 평균 기울기는 4다.
          </p>
          <p className="leading-8">
            2.5는 지금 얼마나 틀렸는지 나타내는 점수라서 매개변수에서 직접 빼지 않는다. 대신 뺄 값은 학습률과 기울기를 곱한 0.1×4=0.4다.
            이렇게 3→2.6으로 바뀌기까지 역전파를 두 번 했지만 매개변수는 한 번만 갱신했다. 두 횟수를 따로 세는 이유다.
          </p>
          <AlgorithmBlock
            title="크기가 다른 두 묶음으로 SGD를 한 번 실행하는 의사코드"
            input={["현재 θ=3, η=.1, 자료 수 2와 6, 기울기 합 4와 28 (가정)"]}
            steps={[
              { code: "각 묶음에서 같은 θ로 손실의 합을 미분", note: "두 묶음 모두 θ를 3으로 두고 기울기를 구한다." },
              { code: "총 기울기 G ← 4+28; 총 개수 N ← 2+6", note: "첫 2개에서 4를 얻고 다음 6개에서 28을 더해 합이 32가 된다." },
              { code: "g ← G/N = 4", note: "여덟 자료를 똑같이 반영하려면 32를 8로 나눈다." },
              { code: "θ ← θ − ηg = 2.6; 누적 기울기를 비움", note: "3에서 0.4를 빼고 나면 이번 기울기를 다시 쓰지 않는다." },
            ]}
            output="자료 8개의 평균으로 매개변수를 한 번 갱신한 결과 θ=2.6"
          />
          <p className="leading-8">
            마지막 줄에서만 θ가 바뀐다. 실제 프로그램에서는 어떤 연산으로 이 값을 바꿀까?
          </p>
        </section>

        <section id="update-contract" data-teach-level="5" className="space-y-6">
          <h2 className="text-2xl font-bold">9. PyTorch의 SGD 코드에 3, 4, 0.1을 넣어 보자</h2>
          <ShortExplainer spec={UPDATE} />
          <ExplainedFormula
            question="역전파로 구한 기울기가 어떻게 다음 매개변수 값으로 이어질까?"
            idea={
              <p>
                역전파로 기울기를 구하면 옵티마이저가 갱신 규칙 U에 기울기와 내부 기록을 넣어 이동량을 정한다.
                이 값에 부호까지 담아 두면 매개변수를 늘릴 때든 줄일 때든 덧셈 한 번으로 값을 바꿀 수 있다.
              </p>
            }
            formula={String.raw`\begin{aligned}g_t&=\nabla_\theta L_t(\theta_t)\\\Delta_t&=U(g_t,s_t)\\\theta_{t+1}&=\theta_t+\Delta_t\end{aligned}`}
            mobileFormula={String.raw`\begin{aligned}g_t&=\underbrace{\nabla_\theta L_t(\theta_t)}_{\text{기울기}}\\\Delta_t&=\underbrace{U(g_t,s_t)}_{\text{이동량}}\\\theta_{t+1}&=\underbrace{\theta_t+\Delta_t}_{\text{갱신}}\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}g_t&=\underbrace{\nabla_\theta L_t(\theta_t)}_{\text{현재 손실을 매개변수로 미분}}\\\Delta_t&=\underbrace{U(g_t,s_t)}_{\text{기울기와 상태로 이동량 계산}}\\\theta_{t+1}&=\underbrace{\theta_t+\Delta_t}_{\text{현재 값에 이동량 더하기}}\end{aligned}`}
            operations={[
              { expression: String.raw`\nabla_\theta L_t`, annotation: "이번 묶음의 손실을 매개변수로 미분해 현재 위치에서 기울기를 추정한다." },
              { expression: String.raw`U(g_t,s_t)`, annotation: "옵티마이저의 규칙에 기울기와 상태를 넣어 실제로 얼마만큼 움직일지 정한다." },
              { expression: String.raw`\theta_t+\Delta_t`, annotation: "현재 매개변수에 이동량을 더하면 다음 계산에 쓸 값이 나온다." },
            ]}
            terms={[
              { symbol: String.raw`\theta_t`, name: "매개변수", description: "t번째 갱신 직전의 모델 값이다." },
              { symbol: String.raw`L_t`, name: "손실 함수", description: "이번 묶음에서 매개변수 값에 따라 손실이 어떻게 달라지는지 나타낸다." },
              { symbol: String.raw`g_t`, name: "기울기 추정값", description: "현재 매개변수에서 이번 묶음의 손실 함수를 미분한 값이다." },
              { symbol: String.raw`s_t`, name: "옵티마이저 상태", description: "필요한 경우에만 쓰는 과거 기록으로, 모멘텀이나 모멘트의 추정값이 여기에 속한다." },
              { symbol: "U", name: "갱신 규칙", description: "옵티마이저가 부호를 포함한 이동량을 계산하는 방법이다." },
              { symbol: String.raw`\Delta_t`, name: "이동량", description: "이번 갱신에서 매개변수에 더할 값이다." },
            ]}
            assumptions={[
              "손실을 합칠 방법과 기울기의 부호를 미리 정해 둔다.",
              "갱신 도중 다른 곳에서 매개변수를 바꾸지 않는다.",
              "옵티마이저가 읽는 상태는 지금 고칠 매개변수의 기록이어야 한다.",
            ]}
            interpretation="기울기를 구하는 일과 값을 바꾸는 일을 나눠 보면 기울기 크기를 제한하는 클리핑이나 가중치 감쇠가 언제 적용되는지 알 수 있다. 자동 혼합 정밀도(AMP)로 학습할 때 갱신을 건너뛰는 지점도 같은 순서로 찾는다."
          />
          <div id="sgd-update" className="scroll-mt-24 space-y-6">
            <ExplainedFormula
              question="기본 SGD에서 θ=3, g=4, η=.1이면 왜 다음 θ가 2.6일까?"
              idea={
                <p>
                  기울기는 지금 위치에서 손실이 커지는 쪽을 가리킨다. 부호를 뒤집어 반대쪽을 향하게 한 뒤 학습률을 곱하면
                  현재 매개변수에 더할 이동량이 된다.
                </p>
              }
              formula={String.raw`\begin{aligned}\Delta_t&=-\eta g_t\\\theta_{t+1}&=\theta_t+\Delta_t\end{aligned}`}
              mobileFormula={String.raw`\begin{aligned}d_t&=\underbrace{-g_t}_{\text{반대 방향}}\\\Delta_t&=\underbrace{\eta d_t}_{\text{이동량}}\\\theta_{t+1}&=\underbrace{\theta_t+\Delta_t}_{\text{새 값}}\end{aligned}`}
              annotatedFormula={String.raw`\begin{aligned}d_t&=\underbrace{-g_t}_{\text{손실이 작아지는 쪽으로}}\\\Delta_t&=\underbrace{\eta d_t}_{\text{학습률을 곱해 거리 조절}}\\\theta_{t+1}&=\underbrace{\theta_t+\Delta_t}_{\text{현재 값에 이동량 더하기}}\end{aligned}`}
              operations={[
                { expression: String.raw`-g_t`, annotation: "기울기의 부호를 바꿔 현재 지점 근처에서 손실이 줄어드는 방향을 구한다." },
                { expression: String.raw`\eta d_t`, annotation: "반대 방향을 나타내는 값에 학습률을 곱해 실제 이동 거리를 정한다." },
                { expression: String.raw`\theta_t+\Delta_t`, annotation: "현재 값에 이동량을 더한 결과를 다음 매개변수로 저장한다." },
              ]}
              terms={[
                { symbol: String.raw`g_t`, name: "미니배치 기울기", description: "이번에 고른 묶음으로 추정한 손실의 미분값이다." },
                { symbol: String.raw`d_t`, name: "이동 방향", description: "이번 기울기와 크기는 같고 방향은 반대다." },
                { symbol: String.raw`\eta`, name: "학습률", description: "모든 좌표에 공통으로 곱해 이동 거리를 조절한다." },
                { symbol: String.raw`\Delta_t`, name: "SGD 이동량", description: "부호를 포함해 매개변수에 더할 값이다." },
              ]}
              assumptions={[
                "이번 갱신에 쓰는 학습률 η는 양수다.",
                "손실을 최소화하는 문제에서 g는 손실을 미분한 값으로 둔다.",
                "기본 SGD만 계산하므로 모멘텀, 가중치 감쇠, 클리핑은 포함하지 않는다.",
              ]}
              interpretation="−g=−4에 학습률을 곱하면 η(−g)=−.4다. 3+(−.4)=2.6이지만 한 번 움직일 때마다 손실이 줄거나 전역 최솟값에 수렴한다고 말하려면 별도 전제가 필요하다."
            />
            <p className="leading-8">
              매개변수가 여러 개라면 같은 계산을 좌표마다 반복한다. θ=(1,3), g=(4,−2), η=.1이면 이동량은 (−.4,.2)다.
              첫 값은 줄고 둘째 값은 늘어 새 θ는 (.6,3.2)가 된다 (가정).
            </p>
            <p className="leading-8">
              손실이 커졌다면 5절처럼 곡선이 많이 휘는 곳에서 학습률을 너무 크게 잡았는지부터 살핀다.
              이번에 뽑은 자료의 기울기가 전체와 크게 달랐을 수도 있다. 한 묶음의 손실만 보지 말고
              매개변수가 움직인 경로와 전체 자료 또는 검증 자료에서 잰 점수를 함께 비교한다.
            </p>
          </div>
          <p className="leading-8">
            PyTorch v2.8.0에서 확인한 커밋은 <code className="break-all">ba56102387ef21a3b04b357e5b183d48f0afefc7</code>이다.{" "}
            <code>_single_tensor_sgd</code>에서 모멘텀과 가중치 감쇠를 0으로 두고 최대화 옵션을 끈다. 학습률을 실수 하나로 주면
            375행의 <code>param.add_(grad, alpha=−lr)</code>를 실행한다.
          </p>
          <CodeViewButton label="PyTorch의 SGD 갱신 코드" onClick={() => sidebar.open("sgd-basic", codeRefs["sgd-basic"])} />
          <p className="leading-8">
            param=3, grad=4, lr=0.1이면 <code>add_</code>는 3에 −0.1×4를 더해 2.6을 저장한다.
            이 함수 안에서 손실을 다시 미분해 기울기 4를 만들지는 않는다. 모멘텀과 가중치 감쇠를 쓰거나 학습률을 텐서로 넘길 때는
            별도 분기가 있으므로 모든 호출을 이 한 줄로 설명할 수 없다.
          </p>
          <p className="leading-8">
            그렇다면 역전파에서 4를 얻으려면 각 묶음의 손실을 어떤 수로 나눠야 할까?
          </p>
        </section>

        <section id="effective-batch" data-teach-level="6" className="space-y-6">
          <h2 className="text-2xl font-bold">10. 두 묶음의 손실을 같은 분모로 나누는 이유</h2>
          <CommonDenominatorViz />
          <ExplainedFormula
            question="자료 4개씩 8번 계산하면 언제 실효 배치 크기가 32가 될까?"
            idea={
              <p>
                크기가 같은 마이크로배치마다 같은 매개변수로 기울기를 구해 평균한다.
                여덟 번 모두 계산한 뒤에야 매개변수를 딱 한 번 바꾼다.
              </p>
            }
            formula={String.raw`\begin{aligned}\bar g_t&=\frac1K\sum_{k=1}^{K}g_{t,k}\\B_{\rm eff}&=K B_{\rm micro}\end{aligned}`}
            mobileFormula={String.raw`\begin{aligned}G_t&=\underbrace{\sum_{k=1}^{K}g_{t,k}}_{\text{기울기 합}}\\\bar g_t&=\underbrace{G_t/K}_{\text{평균}}\\B_{\rm eff}&=\underbrace{K B_{\rm micro}}_{\text{총 자료 수}}\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}G_t&=\underbrace{\sum_{k=1}^{K}g_{t,k}}_{\text{같은 위치에서 기울기 합산}}\\\bar g_t&=\underbrace{G_t/K}_{\text{묶음 수로 나눠 평균 계산}}\\B_{\rm eff}&=\underbrace{K B_{\rm micro}}_{\text{한 번 갱신할 때 쓴 자료 수}}\end{aligned}`}
            operations={[
              { expression: String.raw`\sum_{k=1}^{K}g_{t,k}`, annotation: "매개변수를 고정하고 K개 묶음의 기울기를 더해 한 번의 갱신에 쓸 합을 구한다." },
              { expression: String.raw`G_t/K`, annotation: "합을 K로 나누면 전체 손실의 평균을 미분했을 때와 크기가 맞는다." },
              { expression: String.raw`K B_{\rm micro}`, annotation: "묶음마다 든 자료 수에 누적 횟수를 곱해 한 번 갱신할 때 몇 개를 썼는지 센다." },
            ]}
            terms={[
              { symbol: "K", name: "누적 횟수", description: "한 번 갱신하기 전에 역전파를 실행한 횟수다." },
              { symbol: String.raw`g_{t,k}`, name: "묶음별 기울기", description: "t번째 갱신에 쓸 k번째 묶음에서 평균 손실을 미분한 값이다." },
              { symbol: String.raw`G_t`, name: "누적 기울기", description: "K개 묶음에서 구한 기울기의 합이다." },
              { symbol: String.raw`\bar g_t`, name: "평균 기울기", description: "각 묶음의 비중이 같을 때 한 번의 갱신에 쓰는 평균이다." },
              { symbol: String.raw`B_{\rm micro}`, name: "마이크로배치 크기", description: "순전파와 역전파 한 번에 처리한 자료 수다." },
              { symbol: String.raw`B_{\rm eff}`, name: "실효 배치 크기", description: "한 번 갱신하기 위해 모은 자료 수다." },
            ]}
            assumptions={[
              "각 묶음의 유효 자료 수와 가중치가 같고 손실을 평균하는 기준도 같다.",
              "K회 누적하는 도중에는 optimizer.step을 호출하지 않는다.",
              "여러 장치에 자료를 나누는 데이터 병렬 방식이면 장치 수를 별도로 곱한다.",
            ]}
            interpretation="4×8=32이지만 32개를 한꺼번에 처리했을 때와 모든 결과가 같다고 볼 수는 없다. 배치 정규화(BatchNorm)의 상태나 드롭아웃에서 끄는 위치를 정하는 마스크, 자료 순서가 다를 수 있다."
          />
          <p className="leading-8">
            도중에 <code>optimizer.step</code>을 매번 호출하면 한 번에 쓸 평균을 구하기도 전에 매개변수가 달라진다.
            묶음이 8개라면 같은 지점에서 모아 한 번만 갱신하려던 계산이 서로 다른 지점에서 여덟 번 갱신하는 계산으로 바뀐다.
          </p>
          <p className="leading-8">
            처음의 2개와 6개로 돌아오면 묶음마다 유효한 자료 수가 같다는 전제가 깨진다.
            길이가 제각각인 문장이나 빈칸 없이 이어 붙인 문장을 처리할 때도 마찬가지다.
            각 묶음에서 <strong>그 안의 유효 토큰 수로만</strong> 나눠 평균을 낸 뒤 K개 평균을 똑같이 섞으면
            전부 한꺼번에 처리한 손실과 달라질 수 있다.
          </p>
          <p className="leading-8">
            손실 곡선은 멀쩡해 보여도 짧은 문장의 토큰이 긴 문장의 토큰보다 기울기에 더 큰 영향을 미친다.
            이 차이를 피하려면 나누기 전에 전체 유효 토큰 수부터 알아야 한다.
          </p>
          <p className="leading-8">
            Hugging Face Transformers에서는 역전파에 앞서 마이크로배치 K개를 먼저 모은다.
            한 번 갱신할 때 쓸 유효 토큰 수를 미리 세어 <code>num_items_in_batch</code>로 전달한다.{" "}
            <code>fixed_cross_entropy</code>는 각 묶음의 손실을 더한 뒤 이 공통 분모로 나눈다.
          </p>
          <div className="flex flex-wrap gap-2">
            <CodeViewButton label="fixed_cross_entropy에서 손실을 나누는 줄" onClick={() => sidebar.open("ga-fixed-cross-entropy", codeRefs["ga-fixed-cross-entropy"])} />
            <CodeViewButton label="_get_num_items_in_batch에서 유효 위치를 세는 줄" onClick={() => sidebar.open("ga-num-items-in-batch", codeRefs["ga-num-items-in-batch"])} />
          </div>
          <p className="leading-8">
            Transformers 커밋 <code className="break-all">469230357aab0f2b303b0d638c1f8d06edb14184</code>의{" "}
            <code>loss_utils.py</code> 32–46행을 보자. <code>num_items_in_batch</code>에 값이 있으면 교차 엔트로피 손실의 합을 그 수로 나눈다.
            첫 묶음은 2를 8로 나눠 0.25, 둘째 묶음은 18을 8로 나눠 2.25다. 더하면 2.5가 된다.
          </p>
          <p className="leading-8">
            두 손실 모두 같은 매개변수에서 구했으므로 미분값을 더해도 (4+28)/8=4가 된다.
            여기서 각 묶음의 교차 엔트로피 손실 합과 변화율은 코드에 넣어 계산하려고 가정한 수치다. 실제 모델을 실행해서 측정하지는 않았다.
          </p>
          <p className="leading-8">
            <code>num_items_in_batch</code>가 <code>None</code>이면 호출할 때마다 그 묶음의 평균을 낸다.
            이렇게 얻은 1과 3을 그대로 반씩 섞으면 2가 되므로 처음 목표였던 2.5를 얻지 못한다.
          </p>
          <CodeViewButton label="get_batch_samples에서 두 묶음을 먼저 모으는 줄" onClick={() => sidebar.open("ga-collect-window", codeRefs["ga-collect-window"])} />
          <p className="leading-8">
            <code>trainer.py</code> 2256–2271행은 정해 둔 최대 묶음 수까지 자료를 모은 뒤 유효 위치 수를 구한다.
            2297–2317행에서는 이미 옮겨 둔 정답이 있는지, 손실을 구할 때 정답 위치를 옮기는지에 따라 셀 위치를 고르고 −100은 제외한다.
            첫 사례의 2와 6도 이렇게 센 수다. 문자열 길이나 빈칸을 포함한 길이를 쓰지 않는다.
          </p>
          <p className="leading-8">
            공통 분모로 나눈 손실을 누적 횟수로 한 번 더 나누면 이번에는 값이 너무 작아진다.
            공통 분모 옵션만 켰다고 전체가 맞는다고 볼 수 없는 이유다.
            바깥 학습 반복문에서 추가로 나누는지, 분산 실행에서는 어느 지점에서 합을 구하고 평균을 내는지까지 확인해야 한다.
          </p>
        </section>

        <section id="release-boundary" data-calculation-explained data-teach-level="7" className="space-y-6">
          <h2 className="text-2xl font-bold">11. 학습을 다시 시작해도 같은 값에 도착할까?</h2>
          <ResumeCompareViz />
          <p className="leading-8">
            첫 2개를 읽고 학습을 멈췄다고 하자. 매개변수 3만 저장해 두면 그동안 더한 기울기 4와 자료 수 2가 사라진다.
            나머지 6개를 읽고 2.6에 도착하려면 멈춘 시점의 계산도 되살려야 한다.
          </p>
          <p className="leading-8">
            갱신할 때마다 어떤 버전의 매개변수를 썼고 기울기를 어떻게 합쳤는지 기록한다.
            마이크로배치 크기와 누적 횟수, 데이터 병렬 장치 수(world size)는 분모를 다시 계산하는 데 필요하다.
            학습률과 갱신 번호도 적고, 자동 혼합 정밀도(AMP) 때문에 갱신을 건너뛰었는지도 표시한다.
          </p>
          <p className="leading-8">
            모멘텀이나 Adam처럼 과거 기록을 쓰는 옵티마이저끼리 비교할 때도 갱신을 세는 기준과 학습 예산을 같게 잡는다.
            한꺼번에 계산한 경우와 누적한 경우를 비교하려면 같은 자료로 두 번 실행해 보자.
            손실을 합치는 방식부터 맞춘 뒤 배치 정규화 상태와 드롭아웃 마스크, 자료 순서가 달라지지 않았는지 확인한다.
          </p>
          <div id="paper-robbins-monro" className="scroll-mt-24">
            <CitationBlock source="A Stochastic Approximation Method" citeKey={1} href="https://doi.org/10.1214/aoms/1177729586">
              로빈스와 먼로는 잡음이 섞인 관측값을 거듭 얻어 방정식에서 아직 모르는 근을 어떻게 추정할지 연구했다.
              매번 움직이는 거리를 정하는 계수를 점차 줄이는 방법은 확률적 근사의 출발점이 됐다.
              이 논문의 이론은 변수 하나를 다루며, 회귀 함수와 잡음, 이동 크기가 논문에서 정한 조건을 만족해야 한다.
              오늘날 미니배치 SGD가 모든 비볼록 문제에서 수렴하거나 새 자료에도 잘 맞는다고 보장하지는 않는다.
            </CitationBlock>
          </div>
          <p className="leading-8">
            묶음의 겉보기 크기가 서로 달라도 각 평균이 대표하는 유효 개수와 가중치가 같을 때만 1/K씩 섞을 수 있다.
            처음처럼 자료가 2개와 6개라면 개수에 비례해 평균을 섞거나 공통 분모를 써야 한다.
            메모리에 맞춰 나눠 읽는다고 해서 자료마다 주는 비중까지 바꿀 이유는 없다.
          </p>
          <DeviceGridViz />
          <p className="leading-8">
            크기와 가중치가 같은 K개 묶음에서 각각 평균 손실을 구했다면 기울기 K개를 더해 K로 나누면 된다.
            장치가 여러 개일 때는 장치끼리 값을 주고받으면서 이미 평균을 냈는지도 따져야 한다.
          </p>
          <CalculationWalkthrough
            title="장치가 여럿일 때의 실효 배치"
            question="장치 4개가 자료를 2개씩 8회 읽으면 한 번의 갱신에 몇 개를 쓸까?"
            scope="네 장치가 같은 크기와 가중치의 묶음을 처리하고 한 번만 갱신한다 (가정)."
            steps={[
              { label: "한 장치가 처리한 자료", expression: "2개/회 × 8회/장치", result: "장치당 16개", reason: "한 장치에서 자료 2개씩 든 묶음을 8번 읽으며 기울기를 누적한다." },
              { label: "네 장치가 처리한 자료", expression: "16개/장치 × 4장치", result: "총 64개", reason: "네 장치에서 계산한 기울기를 한 번의 갱신에 함께 쓴다." },
            ]}
            conclusion="2개/회 × 8회/장치 × 4장치 = 64개다. 장치 사이에서 합과 평균 중 어느 쪽을 구했는지 확인해야 64개 자료의 평균을 정확히 계산할 수 있다."
          />
          <p className="leading-8">
            학습을 다시 시작할 때는 같은 매개변수와 다음 자료 순서부터 복원한다. 누적한 기울기와 유효 개수,
            학습률이 바뀌는 일정도 필요하다. 갱신 횟수와 건너뛴 기록까지 되살린 뒤 멈추지 않고 계속 학습했을 때와 다음 한 번의 이동을 대조한다.
          </p>
          <p className="leading-8">
            결과가 다르면 마지막으로 두 값이 일치했던 저장 시점으로 돌아간다.
            분모가 맞는지, 자료를 어디부터 다시 읽었는지 살피고 빠뜨린 기록을 찾는다.
          </p>
          <h3 className="text-xl font-semibold">계산 순서를 바꿔 결과를 예측해 보자</h3>
          <ol className="list-decimal space-y-3 pl-6">
            <li>첫 묶음 2개와 둘째 묶음 6개의 평균을 반씩 섞으면 오차가 왜 2.5 대신 2가 될까? (답: 3절)</li>
            <li>매개변수 3에서 뺄 값은 오차 2.5와 기울기 4 중 어느 쪽을 써서 어떻게 구할까? (답: 8절)</li>
            <li>공통 분모 8로 이미 나눈 두 손실을 누적 횟수 2로 다시 나누면 어떤 문제가 생길까? (답: 10절)</li>
          </ol>
        </section>
      </article>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ transformers: transformersTree, torch: sgdTree }}
        projectMetas={{
          torch: { id: "torch", label: "PyTorch v2.8.0", badgeClass: "border-border" },
          transformers: {
            id: "transformers",
            label: "transformers · Python",
            badgeClass: "bg-yellow-500/10 border-yellow-500 text-yellow-700",
          },
        }}
      />
    </>
  );
}
