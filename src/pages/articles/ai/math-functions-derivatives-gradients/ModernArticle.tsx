import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BLACKBOX_HEAD_SHORT, CASE_HEAD_SHORT, PICTURE_HEAD_SHORT, NEED_HEAD_SHORT, NAMES_HEAD_SHORT, DERIVATIVE_HEAD_SHORT, SOURCE_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import ChainRateViz from "./viz/ChainRateViz";
import SecantTangentViz from "./viz/SecantTangentViz";
import SquareErrorViz from "./viz/SquareErrorViz";
import BranchSumViz from "./viz/BranchSumViz";
import SubgradientLinesViz from "./viz/SubgradientLinesViz";

const MIT_DIFFERENTIATION = "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/1.-differentiation/";
const MATRIX_CALCULUS = "https://arxiv.org/abs/1802.01528";
const OPENSTAX_DERIVATIVE = "https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative";
const OPENSTAX_CHAIN = "https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule";
const PYTORCH_AUTOGRAD = "https://docs.pytorch.org/docs/2.8/notes/autograd.html#gradients-for-non-differentiable-functions";

export default function DerivativeChainRuleArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" className="space-y-6">
        <h2 className="text-2xl font-bold">1 · 값을 조금 바꾸면 결과는 얼마나 달라질까</h2>
        <SecantTangentViz />
        <p className="text-lg leading-8">
          계산 결과를 바꾸려면 어떤 입력을 얼마나 움직여야 할까. 모델의 숫자를 고치는 학습도 이 질문에서 출발한다. 지금 값 주변에서 입력의 작은 변화가 출력에 몇 배로 전달되는지
          알면, 결과를 처음부터 다시 계산하기 전에 움직일 방향과 크기를 어림할 수 있다.
        </p>
        <p>
          앞 글에서 두 계산을 이었다면 이번에는 그 연결 위를 지나가는 작은 변화를 따라간다. 한 점 주변의 전달 비율과 멀리 움직였을 때의 실제 변화는 구별해야 하는데, 그래야
          미분값이 있다는 사실을 정확한 예측으로 부풀리지 않는다.
        </p>
        <p>출발점은 가까운 두 입력의 결과를 견주는 일이다. 먼저 계산을 밖에서 관찰해 보자.</p>
        <p className="font-semibold">3절과 8절의 계산을 따라가기 전에 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>f(x)=x²의 x=3에서 간격을 줄인 변화율은 6으로 모일까?</li><li>3에서 0.1만큼 움직일 때 직선 예측은 9.6이고 실제 값은 9.61일까?</li><li>x=3의 미분값 6만 알면 아무리 멀리 움직여도 실제 값을 정확히 예측할 수 있을까?</li></ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. 미분은 한 점 주변의 1차 변화율이고, 유한한 이동에는 곡률에서 생기는 오차가 남는다.</p>
        <ContentBoundary article="math-functions-derivatives-gradients" />
      </section>
      <section id="black-box" data-teach-level="B" className="space-y-6">
        <h2 className="text-2xl font-bold">2 · 3과 3.1을 넣었을 때 입력 차이와 결과 차이</h2>
        <ShortExplainer spec={BLACKBOX_HEAD_SHORT} />
        <p>숫자를 하나 받아 제곱해서 돌려주는 장치가 있다. 3을 넣으면 9가 나오고 3.1을 넣으면 9.61이 나온다. 시작값을 0.1 늘렸더니 결과는 0.61 늘었다. 이 두 입력을 확인 지점으로 고른다(가정).</p>
        <p>결과의 차이 0.61만으로는 민감도를 견주기 어렵다. 입력을 0.1 움직였는지 1 움직였는지에 따라 같은 0.61의 뜻이 달라지기 때문이다. 결과 차이를 입력 차이로 나누면 0.61/0.1=6.1이라는 같은 기준의 비율이 된다.</p>
        <p>이 비율은 3에서 3.1까지 움직인 구간 전체를 요약한다. 정확히 3 근처의 비율을 알려면 움직이는 폭을 더 줄여야 한다.</p>
      </section>
      <section id="case" data-teach-level="0" className="space-y-6">
        <h2 className="text-2xl font-bold">3 · 간격을 줄이면 7, 6.1, 6.01이 6으로 모인다</h2>
        <ShortExplainer spec={CASE_HEAD_SHORT} />
        <p>기준값 3은 그대로 두고 옆 값을 4, 3.1, 3.01로 옮겨 보자(가정). 제곱한 결과는 16, 9.61, 9.0601이다. 기준 결과 9를 빼고 입력 간격 1, 0.1, 0.01로 나누면 7, 6.1, 6.01이 나온다.</p>
        <p>왼쪽에서도 같은 계산이 된다. 옆 값을 2.9, 2.99로 잡으면 5.9, 5.99를 얻는다(가정). 양쪽에서 간격을 줄일수록 비율이 6에 가까워지지만, 오른쪽에서 가까워진다는 사실만으로 양쪽의 행동이 같다고 단정하지는 않는다.</p>
        <p>계산이 두 번 이어지면 변화도 두 번 거친다. 앞 글의 2→7→49를 다시 쓰고 시작값만 2.01로 늘리면 2.01→7.03→49.4209다(가정). 처음의 변화 0.01이 중간에서 0.03이 되고 마지막에 0.4209가 되는 셈이다. 한 구간에서 구한 비율이 연결 뒤에 어떻게 달라지는지도 이 숫자로 확인한다.</p>
      </section>
      <section id="picture" data-teach-level="1" className="space-y-6">
        <h2 className="text-2xl font-bold">4 · 빼고 나누고, 그다음 간격을 줄이는 순서</h2>
        <ShortExplainer spec={PICTURE_HEAD_SHORT} />
        <div className="grid gap-4 border-y border-border py-5 sm:grid-cols-3" aria-label="변화율을 구하는 흐름">
          <p><strong>얼마나 달라졌나?</strong><br />9.61−9=0.61</p>
          <p><strong>얼마나 움직였나?</strong><br />3.1−3=0.1</p>
          <p><strong>같은 기준으로 바꾸면?</strong><br />0.61/0.1=6.1</p>
        </div>
        <p>
          같은 절차를 더 작은 간격에도 적용한다. 가까운 두 점의 비교는 그대로 두고 점 사이의 거리만 줄이는 것이다. 간격을 처음부터 0으로 두면 차이도 0이 되어 0/0을 계산해야 한다.
        </p>
        <p>계산 순서는 정해졌다. 빼기와 나누기, 간격 줄이기가 왜 모두 필요한지 다음 절에서 따져 보자.</p>
      </section>
      <section id="need" data-teach-level="2" className="space-y-6">
        <h2 className="text-2xl font-bold">5 · 값 자체와 변화의 비율은 왜 다른 정보일까</h2>
        <ShortExplainer spec={NEED_HEAD_SHORT} />
        <p>9와 9.61에서 9를 빼는 것은 현재 크기를 지우고 이동이 만든 변화만 남기려는 것이다. 이어서 0.1로 나누는 것은 다른 이동 폭과 같은 기준으로 견주기 위해서다. 이렇게 얻은 6.1은 아직 짧은 구간 전체의 평균이다.</p>
        <p>간격을 줄이는 일은 그 평균을 한 점 주변의 성질로 바꿔 준다. 자동차가 2초 동안 6m 움직였다면 평균은 3m/s이지만(가정), 그 사이 매 순간 3m/s였다고 말하려면 더 많은 정보가 필요하다. 제곱 계산에서 구간 평균 6.1과 한 점 주변의 6을 구별하는 것도 같은 이유 때문이다.</p>
        <p>기준값도 고정해야 한다. 기준점과 옆 점을 매번 함께 바꾸면 서로 다른 위치에서 얻은 비율을 견주게 된다. 지금 알고 싶은 것은 특정 위치의 민감도라서 기준값 3은 그대로 두고 옆 값만 움직였다. 같은 규칙이라도 출발 위치가 바뀌면 전달 비율은 달라질 수 있다.</p>
        <p>두 번 이어지는 계산에서도 현재 위치를 잊으면 안 된다. 처음 넣은 값은 2지만 제곱하는 쪽이 받는 값은 7이다. 작은 변화가 얼마나 확대되는지 계산할 때도 각 계산이 실제로 받은 위치를 써야 하므로, 중간값을 적어 두는 일은 결과뿐 아니라 변화 예측에도 필요하다.</p>
        <p>움직인 폭까지 알아야 비율을 해석할 수 있다는 점이 잡혔다. 다음 절의 이름들은 이 세 연산(빼기, 나누기, 간격 줄이기)과 그 결과를 가리킨다.</p>
      </section>
      <section id="names" data-teach-level="3" className="space-y-6">
        <h2 className="text-2xl font-bold">6 · 차분몫에서 연쇄법칙까지, 작은 변화의 비율에 붙는 이름</h2>
        <ShortExplainer spec={NAMES_HEAD_SHORT} />
        <div className="overflow-x-auto"><table className="w-full min-w-[660px] text-sm"><thead><tr><th className="p-3 text-left">이미 한 일</th><th className="p-3 text-left">이름과 표기</th><th className="p-3 text-left">뜻</th></tr></thead><tbody>
          {[['입력 차이로 출력 차이를 나눈다', '차분몫(difference quotient)', '두 점 사이의 평균 변화율'], ['간격을 줄일 때 모이는 값을 본다', '극한(limit), h→0', 'h가 0에 가까워질 때의 행동'], ['양쪽 비율이 같은 값에 모인다', '미분계수(derivative), f′(x)', '한 점 주변의 변화율'], ['변화율로 가까운 결과를 예상한다', '국소 선형 근사', '현재 값에 1차 변화 예측을 더함'], ['연결된 전달 비율을 곱한다', '연쇄법칙(chain rule)', '같은 변화가 연속 단계를 거친 결과']].map(row => <tr key={row[0]} className="border-t border-border">{row.map(cell => <td key={cell} className="min-w-[190px] p-3 align-top">{cell}</td>)}</tr>)}
        </tbody></table></div>
        <p>
          입력은 x로 적는다. 입력 간격은 h이고 제곱 함수는 f(x)=x²다. f′(3)=6은 x=3에서의 미분계수이고, 각 x에 미분계수를 짝지은 f′(x)=2x는 도함수다.
        </p>
        <p>이 표기를 쓰면 앞에서 여러 번 한 빼기와 나누기를 식 하나로 정리할 수 있다.</p>
      </section>
      <section id="derivative" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">7 · 같은 제곱 계산을 끝까지 정리하면 6+h가 남는다</h2>
        <ShortExplainer spec={DERIVATIVE_HEAD_SHORT} />
        <p>
          x=3에서 f(3+h)−f(3)=(3+h)²−9=6h+h²이므로, h≠0일 때 h로 나누면 6+h가 남는다. h=1, 0.1, 0.01을 넣으면 앞에서 얻은 7, 6.1,
          6.01이 되고 h=−0.1, −0.01을 넣으면 5.9, 5.99가 된다. 양쪽 극한이 같은 6으로 모이니 f′(3)=6이다.
        </p>
        <ExplainedFormula
          question="x=3에서 제곱 함수의 기울기가 왜 6일까?"
          idea={<>먼저 두 함숫값을 빼서 출력 변화만 남긴다. 그 값을 입력 간격 h로 나누어 입력 1단위당 변화율로 바꾸고, 마지막으로 h를 0에 가깝게 보내 한 점의 변화율을 얻는다.</>}
          formula={String.raw`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}`}
          annotatedFormula={String.raw`\begin{aligned}q_h(x)&=\frac{\overbrace{f(x+h)-f(x)}^{\text{출력 변화만 분리}}}{\underbrace{h}_{\text{입력 변화 기준}}}\\[4pt]f'(x)&=\underbrace{\lim_{h\to0}q_h(x)}_{\text{한 점에서의 변화율}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}q_h(x)&=\frac{\overbrace{f(x+h)-f(x)}^{\text{출력 변화만 분리}}}{\underbrace{h}_{\text{입력의 변화량}}}\\[4pt]f'(x)&=\underbrace{\lim_{h\to0}q_h(x)}_{\text{한 점에서의 변화율}}\end{aligned}`}
          operations={[
            { expression: String.raw`f(x+h)-f(x)`, annotation: ["3에서 3+h로 옮긴 뒤 제곱값의 차를 구한다."], calculation: "(3 + h)² − 9 = 6h + h²" },
            { expression: String.raw`\frac{f(x+h)-f(x)}{h}`, annotation: ["간격 h가 0이 아닐 때만 나눌 수 있다."], calculation: "(6h + h²) ÷ h = 6 + h" },
            { expression: String.raw`\lim_{h\to0}`, annotation: ["왼쪽과 오른쪽에서 간격을 좁히면 같은 값에 다가간다."], calculation: "h → 0일 때 6 + h → 6" },
          ]}
          terms={[
            { symbol: "x", name: "기준 입력", description: "국소 변화율을 알고 싶은 위치다." },
            { symbol: "h", name: "입력 간격", description: "0은 아니지만 0에 가까워지는 두 입력의 차이다." },
            { symbol: String.raw`q_h(x)`, name: "차분몫", description: "간격 h에서 잰 평균 변화율이다." },
            { symbol: String.raw`f'(x)`, name: "미분계수", description: "h→0에서 남는 국소 변화율이다." },
          ]}
          assumptions={["해당 점의 양쪽 차분몫이 같은 유한값으로 가까워진다.", "입력과 출력에 단위가 있으면 미분계수의 단위는 출력 단위/입력 단위다."]}
          interpretation="3에서 3.01까지의 평균 변화율은 6.01이다. 간격을 0으로 좁혀 얻은 3에서의 미분계수는 6이다."
        />
        <p>
          한 점에서 함숫값이 정해지지 않아도 그 점에 다가갈 때의 극한은 있을 수 있다. 예를 들어 (x²−1)/(x−1)은 x=1에서 분모가 0이 된다.
          x=0.99와 1.01을 넣어 보면(가정) 각각 1.99와 2.01이 나온다. 두 값만으로는 극한을 정할 수 없다.
          x≠1이면 식은 언제나 (x−1)(x+1)/(x−1)=x+1로 정리된다. 따라서 x가 어느 쪽에서 1에 가까워져도 x+1은 2에 가까워진다. 극한은 2이고 원래 식은 여전히 x=1에서 정의되지 않는다.
        </p>
        <p>
          물리량을 미분하면 단위도 함께 나뉜다. 위치를 m, 시간을 s로 재면 변화율은 m/s 단위가 되고, 1s 동안 3m 이동했다면 구간 평균은 3m/s다. 순간 변화율은 그 구간을 해당
          시각 주변으로 줄여서 얻는다(가정).
        </p>
        <p>한 점의 비율을 구했으니 이제 그 6으로 가까운 결과를 예측하고 오차를 재 보자.</p>
      </section>
      <section id="local-linearity" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">8 · 9.6이라는 예측과 실제 9.61 사이에 남는 오차</h2>
        <SquareErrorViz />
        <p>3에서 0.1만큼 움직이면 변화 예측은 6×0.1=0.6이다. 현재 값 9에 더하면 9.6이지만 실제 제곱값은 9.61이다. 실제 변화 Δf는 9.61−9=0.61로, 변화 예측 0.6보다 (0.1)²=0.01만큼 크다.</p>
        <ExplainedFormula
          question="x=3 근처의 x² 값을 접선으로 얼마나 잘 예측할까?"
          idea={<>현재 값 9를 출발점으로 두고, 국소 기울기 6에 실제 입력 이동 Δx를 곱한 변화 예측을 더한다.</>}
          formula={String.raw`\begin{aligned}\Delta f&\approx f'(x)\Delta x\\f(x+\Delta x)&=f(x)+\Delta f\\&\approx f(x)+f'(x)\Delta x\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\Delta f&\approx\underbrace{f'(x)\Delta x}_{\substack{\text{접선의 기울기}\times\text{입력 이동}}}\\[4pt]f(x+\Delta x)&=f(x)+\Delta f\\&\approx\underbrace{f(x)}_{\text{현재 값}}+\underbrace{f'(x)\Delta x}_{\text{변화 예측}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}\Delta f\approx\underbrace{f'(x)\Delta x}_{\substack{\text{접선의 기울기}\\[2pt]\times\text{입력 이동}}}\\[5pt]f(x+\Delta x)=f(x)+\Delta f\\[2pt]\approx\underbrace{f(x)}_{\text{현재 값}}+\underbrace{f'(x)\Delta x}_{\text{변화 예측}}\end{gathered}`}
          operations={[
            { expression: String.raw`f'(x)\Delta x`, annotation: ["접선의 기울기에 입력의 변화량을 곱한다."], calculation: "6 × 0.1 = 0.6" },
            { expression: String.raw`f(x)+f'(x)\Delta x`, annotation: ["처음 제곱값에 예상 증가량을 더한다."], calculation: "9 + 0.6 = 9.6" },
          ]}
          terms={[
            { symbol: String.raw`\Delta x`, name: "작은 입력 이동", description: "접선 근사가 유효하다고 보는 국소 이동이다." },
            { symbol: String.raw`\Delta f`, name: "실제 변화", description: "입력을 옮긴 뒤의 함숫값에서 처음 값을 뺀 양이다. 이 예에서는 0.61이다." },
            { symbol: String.raw`f'(x)\Delta x`, name: "1차 변화 예측", description: "접선만 따라갔을 때 예상하는 출력의 변화량이다." },
            { symbol: String.raw`\approx`, name: "근사", description: "이동량이 충분히 작을 때 왼쪽 값을 오른쪽 식으로 어림한다." },
          ]}
          assumptions={["f가 x 근처에서 미분 가능하고 Δx가 충분히 작다.", "곡률이 크거나 Δx가 커지면 생략한 고차 항의 오차가 커진다."]}
          interpretation="f(x)=x², x=3, Δx=0.1이면 9.6을 예측하고 실제 9.61과는 0.01 차이가 난다."
        />
        <p>간격을 0.01로 줄이면 예측은 9.06, 실제는 9.0601이라 오차도 0.0001로 줄어든다. 반대로 간격을 1로 늘리면 예측 15와 실제 16의 차이가 1이다. 이 제곱 함수에서는 생략한 항이 정확히 (Δx)²라서 차이를 직접 계산할 수 있지만, 모든 함수의 오차가 같은 제곱식이라는 뜻은 아니다.</p>
        <p>한 번의 계산에서 작은 변화는 예측할 수 있다. 같은 생각을 2→7→49로 두 번 이어진 계산에 적용해 보자.</p>
      </section>
      <section id="chain-rule" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">9 · 변화가 두 번 이어지면 배율은 어떻게 이어질까</h2>
        <ChainRateViz />
        <p><Link className="font-semibold text-primary underline" to="/cs/ai/math-functions-composition#overview">두 함수를 잇는 그림</Link>의 윗줄은 2 → 7 → 49였다. 이 세 수는 기준으로 남겨 두고, 새 입력 2.01을 같은 순서로 계산해 어느 구간에서 변화가 커지는지 보자.</p>
        <p>u=3x+1, y=u²에서 x=2이면 u=7, y=49다. 첫 계산은 입력 변화에 정확히 3을 곱하고, 둘째 계산은 u=7 주변에서 제곱하므로 미분계수가 2×7=14다. 전체 배율은 14×3=42가 된다.</p>
        <ExplainedFormula
          question="x를 2에서 2.01로 바꾸면 y=(3x+1)²은 얼마나 늘어날까?"
          idea={<>입력 변화 0.01이 먼저 세 배가 된다. 제곱하는 단계는 7 근처에서 그 변화를 약 14배로 키운다. 같은 변화가 두 단계를 차례로 지나므로 3과 14를 곱한다.</>}
          formula={String.raw`\begin{aligned}u&=3x+1,\quad y=u^2\\\frac{dy}{dx}&=\frac{dy}{du}\frac{du}{dx}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\frac{du}{dx}&=\underbrace{3}_{x\to u\text{ 배율}}\\[6pt]\frac{dy}{du}&=\underbrace{2\times7}_{u=7\text{에서의 배율}}=14\\[6pt]\frac{dy}{dx}&=\underbrace{\frac{dy}{du}\cdot\frac{du}{dx}}_{\text{두 배율을 곱함}}=42\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}\frac{du}{dx}&=\underbrace{3}_{x\to u\text{ 배율}}\\[6pt]\frac{dy}{du}&=\underbrace{2\times7}_{u=7\text{에서}}=14\\[6pt]\frac{dy}{dx}&=\underbrace{\frac{dy}{du}\cdot\frac{du}{dx}}_{\text{두 배율의 곱}}=42\end{aligned}`}
          operations={[
            { expression: String.raw`\frac{du}{dx}`, annotation: ["x의 변화량에 3을 곱하면 u의 변화량이 된다."], calculation: "3 × 0.01 = 0.03" },
            { expression: String.raw`\frac{dy}{du}`, annotation: ["u가 7일 때의 기울기 14로 y의 증가량을 예측한다."], calculation: "14 × 0.03 = 0.42" },
            { expression: String.raw`\frac{dy}{du}\cdot\frac{du}{dx}`, annotation: ["두 배율을 먼저 곱하면 한 번에 같은 예측값을 얻는다."], calculation: "(14 × 3) × 0.01 = 0.42" },
          ]}
          terms={[
            { symbol: "u", name: "중간값", description: "안쪽 함수의 출력이자 바깥 함수의 입력이다." },
            { symbol: String.raw`du/dx`, name: "안쪽 미분계수", description: "x의 변화가 u에 전달되는 배율이다." },
            { symbol: String.raw`dy/du`, name: "바깥 미분계수", description: "u의 변화가 y에 전달되는 배율이다." },
          ]}
          assumptions={["안쪽 함수는 x에서, 바깥 함수는 u에서 미분 가능하다.", "계산 그래프가 갈라졌다 합쳐지면 서로 다른 경로의 기여는 곱한 뒤 합산한다."]}
          interpretation="x=2에서의 변화율은 42다. x가 0.01 늘면 y는 49에서 약 49.42로 늘어날 것으로 예상한다."
        />
        <p>입력이 0.01 늘 때 중간값은 0.03 늘어난다. 이 0.03이 다시 약 14배가 되므로 출력은 약 0.42 늘어난다. 3과 14를 더한 17을 쓰면 두 번째 계산에서 이미 세 배가 된 변화량을 놓친다.</p>
        <p>실제로는 49.4209−49=0.4209만큼 늘었다. 차이가 난 곳은 어디일까? 앞 절의 정사각형에서 한 변을 이번에는 7로 두자. 그림에서 넓이가 0.21인 띠 두 개를 붙이면 예측한 0.42가 된다. 두 띠 사이에 남은 작은 정사각형까지 채우면 0.03×0.03=0.0009가 더해진다.</p>
        <p>지금까지는 입력 하나를 0.01 늘렸다. 이번에는 두 수의 합과 곱을 구해 보자. (2, 3)에서 첫째 수를 0.01 늘리고 둘째 수를 0.02 줄이면 합과 곱은 각각 얼마나 달라질까? <Link className="font-semibold text-primary underline" to="/cs/ai/math-gradients-jacobians#jacobian">야코비안의 두 행</Link>에서 각 변화를 예측하고 실제 값과 비교한다.</p>
        <AlgorithmBlock title="한 경로의 변화율 계산 (의사코드)" input={['x=2, u=3x+1, y=u², 작은 변화 Δx=0.01']} steps={[{code:'u ← 3x+1 = 7; y ← u² = 49',note:'먼저 각 미분을 평가할 현재 위치를 구한다.'},{code:'b ← du/dx = 3; a ← dy/du = 2u = 14',note:'바깥 미분은 원래 입력 2가 아니라 중간값 7에서 계산한다.'},{code:'전체 미분 ← a×b = 42',note:'같은 변화가 두 구간을 차례로 지난다.'},{code:'예측 변화 ← 42×0.01 = 0.42'}]} output="미분계수 42, 변화 예측 0.42; 실제 변화 0.4209" />
        <p>왜 곱해지는지는 비율로도 확인할 수 있다. 중간 변화 Δu가 0이 아니면 Δy/Δx=(Δy/Δu)(Δu/Δx)이고, 두 함수가 해당 점에서 미분 가능할 때 각 비율의 극한을 취하면 배율의 곱이 남는다. Δu=0이 되는 입력까지 다루는 증명에서는 0으로 나누지 않도록 아래처럼 근사의 오차를 따로 둔다.</p>
        <ProgressiveDetail title="중간 변화가 0이어도 연쇄법칙이 성립하는 이유" preview="각 계산의 오차가 입력 변화보다 빠르게 줄어든다는 미분 가능성의 조건을 쓰면 0으로 나눌 필요가 없다.">
          <p>
            h=Δx, k=Δu라 하고 두 미분계수를 b와 a로 두자. 미분 가능하다는 것은 k=bh+h·ε(h), Δy=ak+k·δ(k)로 쓸 수 있고 h→0에서 ε(h)→0,
            k→0에서 δ(k)→0이라는 뜻이다. ε와 δ는 각 계산에서 남은 오차를 입력 변화로 나눈 값이며, 정확히 0인 입력에서는 0으로 연장해도 식은 같다.
          </p>
          <p>둘째 식에 첫째 식을 넣고 h≠0으로 나누면 Δy/h=a[b+ε(h)]+[b+ε(h)]δ(k)다. h가 줄면 k도 줄어 두 오차 항이 사라지고 ab가 남는다. 중간 변화 k가 0이어도 k로 나누지 않았으므로 결론은 같다.</p>
        </ProgressiveDetail>
        <BranchSumViz />
        <p>
          분기했다 합쳐지는 계산은 경로별 기여를 더한다. 같은 입력을 u=3x+1과 v=x²에 보내 y=u+v로 합치면 x=2에서 경로 배율은 3과 4다(가정). 같은 Δx가
          양쪽에 들어가므로 Δy≈3Δx+4Δx=7Δx이고, 한 경로 안에서는 곱하고 여러 경로가 합쳐질 때는 더한다.
        </p>
        <p>미분 가능성 조건을 빼면 이 계산은 성립하지 않는다. u=x, y=|u|를 x=0에서 보면 바깥 함수의 좌우 기울기가 −1과 1이라 곱할 미분값이 없다. 다음 절의 원문에서는 두 미분을 어느 위치에서 평가하는지 확인한다.</p>
      </section>
      <section id="source" data-teach-level="5-6" className="space-y-6">
        <h2 className="text-2xl font-bold">10 · 원문 식의 기준점과 중간값에 각각 3과 7을 넣는다</h2>
        <ShortExplainer spec={SOURCE_HEAD_SHORT} />
        <p><a href={OPENSTAX_DERIVATIVE} className="font-semibold text-primary underline">OpenStax Calculus Volume 1 §3.1 식 (3.2)</a>의 원문 표기는 <code>Q=[f(a+h)−f(a)]/h</code>다. 이 식의 a가 기준점이고, 같은 제곱 사례의 a=3, h=0.1을 넣으면 Q=(9.61−9)/0.1=6.1이 된다. 식 (3.4)는 이 차분몫의 h→0 극한이며, 바로 뒤 Example 3.2도 f(x)=x²의 x=3에서 6을 구한다.</p>
        <p><a href={OPENSTAX_CHAIN} className="font-semibold text-primary underline">같은 교재 §3.6 식 (3.17)</a>은 원문에서 <code>h′(x)=f′(g(x))g′(x)</code>다. 여기의 h는 합성 함수의 이름이라 앞 절의 입력 간격 h와 역할이 다르다. g(x)=3x+1, f(u)=u²와 x=2를 넣으면 f′(g(2))=f′(7)=14, g′(2)=3이어서 h′(2)=42다. 원문의 조건도 안쪽 g는 2에서, 바깥 f는 7에서 미분 가능해야 한다는 것이다.</p>
        <p><a href="https://explained.ai/matrix-calculus/#sec:1.4.5.1" className="font-semibold text-primary underline">Parr·Howard의 The Matrix Calculus You Need For Deep Learning, Single-variable chain rule 절</a>도 중간값을 따로 떼어 각 미분을 곱하는 절차를 설명한다. 이 사례에서는 중간값 7을 구한 뒤 배율 14와 3을 합친다. 이 튜토리얼의 역할은 표기와 계산 경로를 잇는 데 있고, 특정 학습 프로그램의 실행 결과를 보장하지는 않는다.</p>
        <div id="paper-differentiation"><CitationBlock source="MIT OpenCourseWare 18.01SC · Differentiation" citeKey={1} href={MIT_DIFFERENTIATION}><Evidence problem="평균 변화율에서 미분계수와 연쇄법칙까지 계산하는 문제" contribution="차분몫·극한·국소 선형 근사·연쇄법칙을 강의와 문제 모음으로 연결한다" assumptions="단변수 함수의 해당 미분 가능성 조건" scope="18.01SC 미분 단원의 정의·예제·문제" notClaim="모든 비매끄러운 최적화나 신경망 수렴을 보장하지 않는다" /></CitationBlock></div>
        <div id="paper-matrix-calculus"><CitationBlock source="The Matrix Calculus You Need For Deep Learning" citeKey={2} href={MATRIX_CALCULUS}><Evidence problem="딥러닝 독자가 스칼라·벡터 연쇄법칙 표기를 일관되게 읽기 어려운 문제" contribution="미분, 연쇄법칙, 행렬 미분의 표기 규약을 튜토리얼 형태로 정리한다" assumptions="명시된 분자 배치 규약과 미분 가능성" scope="딥러닝에 필요한 미적분 표기와 유도 사례" notClaim="새 정리가 아니며 특정 프레임워크 역전파의 완전한 명세도 아니다" /></CitationBlock></div>

        <p>미분 가능한 지점에서는 같은 답이 나온다. 다음 경계에서는 양쪽 비율이 서로 달라 한 값으로 모이지 않는다.</p>
      </section>
      <section id="nonsmooth" data-teach-level="7" className="space-y-6">
        <h2 className="text-2xl font-bold">11 · 모서리에서 코드가 고른 값은 유일한 미분값이 아니다</h2>
        <SubgradientLinesViz />
        <p>음수는 0으로 바꾸고 양수는 그대로 두는 ReLU를 0에서 살펴보자. 왼쪽에서 움직이면 출력 변화는 0이고 오른쪽에서는 입력과 같은 만큼 변한다. 좌우 기울기가 0과 1로 달라 표준 미분계수가 없다.</p>
        <p>
          이 모서리 아래에 놓이는 직선을 생각하면 가능한 기울기는 0부터 1까지다. 기울기 s인 직선 sx가 음수 쪽에서도 0 아래에 있으려면 s≥0이어야 하고,
          양수 쪽에서 x 아래에 있으려면 s≤1이어야 한다. 함수를 아래에서 받치는 이런 기울기를 부분기울기(subgradient), 가능한 집합을 부분미분집합(subdifferential)이라 부른다.
        </p>
        <ProgressiveDetail title="표준 미분, 가능한 기울기 집합, 구현 선택을 식으로 비교하면" preview="ReLU의 0에는 표준 미분이 없고 가능한 볼록 부분기울기는 [0,1]이다. PyTorch 문서의 선택 규칙은 그중 0을 사용한다.">
        <ExplainedFormula
          question="ReLU의 0에서 학습 코드는 어떤 값을 쓰고, 무엇을 주장하면 안 될까?"
          idea={<>왼쪽과 오른쪽의 서로 다른 기울기를 먼저 보존하고, 볼록 부분기울기 집합과 프레임워크가 고른 대표값을 구분한다.</>}
          formula={String.raw`\begin{aligned}\partial\operatorname{ReLU}(0)&=[0,1]\\\text{PyTorch choice}&=0\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}f'_{-}(0)&=\underbrace{0}_{\text{왼쪽 기울기}}\\[4pt]f'_{+}(0)&=\underbrace{1}_{\text{오른쪽 기울기}}\\[4pt]\partial\operatorname{ReLU}(0)&=\underbrace{[0,1]}_{\text{가능한 부분기울기}}\\[4pt]\operatorname{backward}(0)&=\underbrace{0}_{\text{코드가 택한 값}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}f'_{-}(0)=\underbrace{0}_{\text{왼쪽 기울기}}\\[4pt]f'_{+}(0)=\underbrace{1}_{\text{오른쪽 기울기}}\\[4pt]\partial\operatorname{ReLU}(0)=\underbrace{[0,1]}_{\substack{\text{가능한}\\[2pt]\text{부분기울기}}}\\[4pt]\operatorname{backward}(0)=\underbrace{0}_{\text{코드가 택한 값}}\end{gathered}`}
          operations={[
            { expression: String.raw`f'_{-}(0)\ne f'_{+}(0)`, annotation: ["왼쪽 기울기 0과 오른쪽 기울기 1이 달라 미분계수가 없다."] },
            { expression: String.raw`\partial\operatorname{ReLU}(0)=[0,1]`, annotation: ["원점에서 그래프를 아래쪽에서 받치는 직선의 기울기를 모은다."] },
            { expression: String.raw`[0,1]\to0`, annotation: ["PyTorch는 역전파에서 이 구간 중 크기가 가장 작은 0을 쓴다."] },
          ]}
          terms={[
            { symbol: String.raw`f'_{-},f'_{+}`, name: "좌·우 미분", description: "각 방향에서 0으로 접근한 기울기다." },
            { symbol: String.raw`\partial f(0)`, name: "부분미분집합", description: "볼록 부분기울기의 가능한 집합이다." },
            { symbol: "0", name: "구현의 선택", description: "이 글에서는 PyTorch 2.8 문서의 최소 크기 선택 규칙을 적용한다." },
          ]}
          assumptions={["[0,1] 해석은 볼록한 ReLU에 대한 볼록 해석의 부분기울기다.", "비볼록 비매끄러운 함수나 전체 최적화기의 수렴에는 같은 결론을 자동으로 적용하지 않는다."]}
          interpretation="코드가 기울기 0을 돌려줘도 원점에서 좌우 기울기는 여전히 다르다. 이때의 0은 역전파에 쓸 값으로 고른 부분기울기다."
        />
        </ProgressiveDetail>
        <p><a href={PYTORCH_AUTOGRAD} className="font-semibold text-primary underline">PyTorch 2.8 Autograd mechanics의 비미분 가능 함수 규칙 2</a>는 볼록 함수에서 크기가 가장 작은 부분기울기를 사용한다고 명시한다. ReLU의 0에 이를 적용하면 [0,1] 중 크기가 가장 작은 0을 고른다. 이는 문서 규칙을 적용한 결과이며, 모든 프로그램이 같은 경계값을 고른다는 주장은 아니다.</p>
        <p>|x|의 0도 왼쪽 기울기 −1과 오른쪽 기울기 1이 달라 표준 미분이 없다. u=x, y=|u|로 이어도 바깥 미분이 없어서 표준 연쇄법칙의 두 미분을 곱해 답을 정할 수 없다. 비볼록 함수나 전체 학습의 수렴으로 볼록 부분기울기의 결론을 그대로 넓히지도 않는다.</p>
        <p>여러 좌표의 작은 변화를 동시에 다루는 방법은 <a className="font-semibold text-primary underline" href="/cs/ai/math-gradients-jacobians">기울기와 야코비안</a>에서 이어진다. 각 좌표의 변화율을 묶어도 현재 점에서의 정보라는 한계는 그대로다.</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>제곱 함수의 x=3에서 입력 간격을 0.1에서 1로 키우면 직선 예측의 오차는 어떻게 달라질까? (답: 8절)</li>
          <li>2→7→49로 이어진 두 계산에서 바깥 미분을 2에서 구하면 왜 전체 배율 42가 나오지 않을까? (답: 9절)</li>
          <li>ReLU의 0에서 프로그램이 0을 반환하면 좌우 미분도 같아졌다고 말할 수 있을까? (답: 11절)</li>
        </ol>
      </section>
    </article>
  );
}

function Evidence({ problem, contribution, assumptions, scope, notClaim }: { problem: string; contribution: string; assumptions: string; scope: string; notClaim: string }) { return <div className="space-y-2"><p><strong>문제:</strong> {problem}</p><p><strong>핵심 아이디어:</strong> {contribution}</p><p><strong>중요 가정:</strong> {assumptions}</p><p><strong>근거 범위:</strong> {scope}</p><p><strong>일반화 금지:</strong> {notClaim}</p></div>; }
