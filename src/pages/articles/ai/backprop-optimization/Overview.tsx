import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import BackpropTensorViz from "./viz/BackpropTensorViz";
import NumericPath from "../../world-systems/NumericPath";
import ScoreWiringViz from "./viz/ScoreWiringViz";
import { OVERVIEW_HEAD_SHORT, BLACKBOX_HEAD_SHORT, PARTS_HEAD_SHORT, WHY_HEAD_SHORT, NAMES_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Overview() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="space-y-6">
        <h2 className="text-2xl font-bold">1. 오답 하나가 공유 값마다 다른 수정 신호를 보낸다</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <p className="leading-8">두 선택지 중 정답은 둘째인데, 계산한 답은 첫째에 2/3, 둘째에 1/3을 배정했다고 하자. 이 답은 입력의 두 숫자 1과 2에 공통 곱셈 값들을 적용해 만들었다. 어떤 곱셈 값을 얼마나 바꾸면 이번 오차가 줄어들까 (가정)?</p>
        <p className="leading-8">입력 1에 붙은 둘째 선택지의 곱셈 값을 조금 늘리면 둘째 점수가 그만큼 늘지만, 입력 2에 붙은 값을 같은 폭으로 늘리면 둘째 점수는 두 배로 늘어난다. 마지막 오차는 하나뿐이어도 각 값의 변화가 답에 닿는 길은 서로 다르다.</p>
        <p className="leading-8">이 글은 마지막 오차를 각 입력·공유 값·더하는 값에 대한 변화율로 돌려보낸다. 같은 작은 배열을 손으로 계산한 뒤 1986년 원문의 국소 식과 실제 공식 코드에 다시 넣어 확인한다.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="space-y-6">
        <h2 className="text-2xl font-bold">2. 답과 오차를 만든 뒤 같은 계산을 반대로 따라간다</h2>
        <ShortExplainer spec={BLACKBOX_HEAD_SHORT} />
        <p className="leading-8">입력 (1,2)를 두 선택지의 점수로 바꾼다. 첫 점수는 약 0.693147, 둘째는 0이다. 이 점수들을 양수 2와 1로 바꾸고 합 3으로 나누면 답은 (2/3,1/3)이다 (가정). 둘째가 정답이므로 둘째에 배정한 1/3을 기준으로 오차를 센다.</p>
        <NumericPath title="한 자료가 지나가는 순서" steps={[{label:"입력",value:"(1,2)"},{label:"두 점수",value:"(ln 2,0)"},{label:"배정한 비율",value:"(2/3,1/3)"},{label:"정답 둘째의 오차",value:"ln 3 ≈1.098612"}]} />
        <p className="leading-8">뒤로 돌아올 때는 두 점수에 대한 변화율을 먼저 구한다. 그다음 점수를 만든 곱셈 값, 더한 값, 처음 입력 각각으로 나누어 보낸다. 그 변화율을 보고 실제 공유 값을 바꾸는 일은 이후 단계의 몫이다.</p>
      </section>
      <section id="case" data-teach-level="0" className="space-y-6">
        <h2 className="text-2xl font-bold">3. 같은 크기로 고쳐도 입력 2에 붙은 값은 점수를 두 배 움직인다</h2>
        <ScoreWiringViz />
        <p className="leading-8">첫 선택지의 곱셈 값은 입력 1에 ln2, 입력 2에 0을 붙인다. 둘째 선택지는 둘 다 0이다. 추가로 더하는 값도 0이다. 따라서 첫 점수는 1×ln2+2×0=ln2, 둘째는 1×0+2×0=0이다 (가정).</p>
        <p className="leading-8">둘째 선택지에서 입력 2에 붙은 곱셈 값만 0에서 0.001로 바꾸면 둘째 점수가 0.002 늘어나지만, 입력 1에 붙은 값을 같은 0.001만큼 바꾸면 점수는 0.001만 늘어난다. 어느 공유 값의 민감도인지 구별해야 하는 이유다.</p>
        <p className="leading-8">둘째 점수가 0.002일 때 같은 오차 규칙으로 계산하면 오차는 약 1.097279이다. 처음 1.098612와의 차이를 공유 값 변화 0.001로 나누면 약 −1.332889이다 (가정). 음수는 그 공유 값을 조금 늘리는 방향에서 오차가 줄었다는 뜻이며, 뒤에서 구할 정확한 국소 변화율 −4/3에 가까운 값이다.</p>
        <p className="leading-8">이 작은 변화 검사는 설명용이다. 공유 값이 많아질수록 하나마다 전체 계산을 다시 하는 방법은 비싸진다. 앞서 계산한 입력과 뒤에서 온 변화율을 재사용하면 모든 공유 값의 답을 함께 얻을 수 있다.</p>
      </section>
      <section id="parts" data-teach-level="1" className="space-y-6">
        <h2 className="text-2xl font-bold">4. 공유 곱셈 값과 자료마다 다른 입력은 무엇이 다를까?</h2>
        <ShortExplainer spec={PARTS_HEAD_SHORT} />
        <p className="leading-8">입력의 두 숫자는 이번 자료의 값이고, 네 곱셈 값은 다른 자료에도 반복해서 쓰는 공통 값이다. 선택지마다 더하는 두 숫자도 모든 자료가 함께 쓴다. 한 자료가 만든 변화율을 구한 뒤에는 같은 공통 값에 닿은 다른 자료의 기여를 합해야 한다.</p>
        <p className="leading-8">두 선택지의 점수에서 돌아온 신호를 네 공유 값에 똑같이 복사하면 안 된다. 입력 1에 붙은 값은 신호에 1을 곱하고, 입력 2에 붙은 값은 2를 곱한다. 반대로 입력 쪽으로 돌아갈 때는 그 입력이 쓰인 두 선택지의 공유 값을 각각 곱해 합한다.</p>
        <p className="leading-8">더하는 값은 각 점수에 1배로 들어간다. 따라서 해당 점수의 신호가 그대로 더하는 값의 기여가 된다. 여러 자료에 같은 더하는 값을 썼다면 자료별 기여를 합해 하나의 값에 돌려준다.</p>
        <p className="leading-8">이 과정에서 입력과 공유 값을 바꾸면 안 된다. 중간에 공유 값을 덮어쓴 뒤 앞쪽 변화율을 계산하면, 처음 답을 만들 때와 다른 숫자로 되짚게 된다. 모든 경로의 기여를 구한 뒤에 실제 이동을 결정한다.</p>
      </section>
      <section id="why-reuse" data-teach-level="2" className="space-y-6">
        <h2 className="text-2xl font-bold">5. 연산의 크기는 여전히 중요하지만 입력마다 전체 계산을 반복할 필요는 없다</h2>
        <ShortExplainer spec={WHY_HEAD_SHORT} />
        <p className="leading-8">이번에는 네 공유 값에 대한 답이 필요하지만, 두 점수에서 받은 변화율을 한 번 계산한 뒤 입력 1과 2에 재사용할 수 있다. 큰 신경망에서도 각 연산의 주변 규칙을 뒤에서 온 기여와 결합하는 원리는 같다.</p>
        <p className="leading-8">비용이 단지 층 수에 비례한다고 말하면 틀린다. 같은 층 하나라도 입력과 출력 폭이 커지면 곱셈 수와 저장량이 커지고, 역방향 계산도 그 배열 크기에 맞는 행렬 연산을 해야 한다. 핵심은 일반적인 연산에서 원래 순방향 계산과 비교할 만한 규모로 많은 공유 값의 변화율을 함께 얻는다는 점이다.</p>
        <p className="leading-8">오차를 자료 전체의 합으로 정의할지 평균으로 정의할지도 먼저 정해야 한다. 같은 자료 두 개를 복제하면 합 오차의 변화율은 두 배가 되지만 평균 오차의 변화율은 그대로다. 똑같은 모델과 입력이어도 마지막에 무엇을 미분했는지가 다르면 크기가 달라진다.</p>
        <p className="leading-8">이번에는 자료 하나의 오차를 쓴다. 배열의 각 칸이 무엇을 뜻하는지와 합산 축을 고정한 뒤 이름을 붙이고 전체 계산을 써 보자.</p>
      </section>
      <section id="names" data-teach-level="3" className="space-y-6">
        <h2 className="text-2xl font-bold">6. 이미 본 값과 두 작업의 이름</h2>
        <ShortExplainer spec={NAMES_HEAD_SHORT} />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr><th>먼저 본 역할</th><th>실제 이름</th><th>이번 사례</th></tr></thead>
            <tbody>
              <tr><td>이번 자료의 입력</td><td>Input X</td><td>[[1,2]]</td></tr>
              <tr><td>공유 곱셈 값·더하는 값</td><td>Weight W · bias b</td><td>네 가중치·두 bias</td></tr>
              <tr><td>비율로 바꾸기 전 점수</td><td>Logits Z</td><td>[[ln2,0]]</td></tr>
              <tr><td>답의 비율·원하는 비율</td><td>Prediction p · target y</td><td>(2/3,1/3) · (0,1)</td></tr>
              <tr><td>답과 정답을 비교한 오차</td><td>Scalar loss L</td><td>−ln(1/3)=ln3</td></tr>
              <tr><td>한 칸을 바꿀 때 오차의 변화율</td><td>Gradient</td><td>둘째 점수에−2/3</td></tr>
              <tr><td>계산을 되짚어 gradient를 만듦</td><td>Backpropagation</td><td>G→dW·db·dX</td></tr>
              <tr><td>공유 값별 오차 민감도를 알아내는 문제</td><td>Parameter credit assignment</td><td>입력 2의 둘째 곱셈 값에 −4/3</td></tr>
              <tr><td>Gradient로 실제 값을 갱신</td><td>Optimizer update</td><td>별도 이동 크기와 기록 사용</td></tr>
            </tbody>
          </table>
        </div>
        <p className="leading-8">여기서는 자료가 행이고 입력·출력 항목이 열인 표기를 쓴다. X는 1×2, W는 2×2, b는 길이 2이다. W=[[ln2,0],[0,0]]이며 첫 행은 입력 1, 둘째 행은 입력 2에 붙은 가중치다. 서로 다른 프레임워크의 weight 저장 방향은 실제 코드에서 다시 대조한다.</p>
        <p className="leading-8">여기서 credit assignment는 각 parameter의 국소 민감도를 구한다는 뜻이다. 최종 성능의 공로를 인과적으로 몇 퍼센트씩 나누는 계산은 아니다. 같은 parameter라도 현재 입력과 다른 parameter 값에 따라 gradient가 달라진다.</p>
        <BackpropTensorViz />
        <p className="leading-8">Backprop은 scalar loss에서 많은 입력의 미분을 구하는 reverse-mode 자동미분을 신경망에 적용한 계산이다. 실행 기록과 여러 경로의 기여 합은 <Link to="/cs/ai/reverse-mode-autodiff">같은 값이 두 번 쓰이는 작은 예</Link>에서 이어서 볼 수 있다.</p>
      </section>
    </div>
  );
}
