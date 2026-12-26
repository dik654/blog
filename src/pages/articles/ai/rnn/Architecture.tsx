import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import M from "@/components/ui/math";
import RNNUnrollViz, { DirectionViz, WeightCountViz } from "./viz/RNNUnrollViz";
import StackedRnnGridViz from "./viz/StackedRnnGridViz";

export default function Architecture() {
  return (
    <section id="architecture" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 셀 하나를 시간 순서로 펼치면 무엇이 늘어날까?</h2>
      <RNNUnrollViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          입력이 세 개라서 셀을 세 번 호출했다. 매번 0.5와 0.8을 곱하고 편향 0을 더했다.
          입력이 하나 더 오면 같은 수를 다시 쓴다. <strong>입력이 늘면 그만큼 셀을 더 호출한다.</strong>
        </p>
        <p>
          셀에서 나와 그 셀로 돌아가는 화살표는 이번 상태를 다음 호출에 넘긴다는 뜻이다.
          길이가 <M>{"T"}</M>인 입력열을 따라 화살표를 펼치면 같은 셀을 T번 호출하는 유한한 계산 그래프가 된다.
          각 시점의 칸은 가중치 <M>{"W_{xh}, W_{hh}"}</M>와 편향 <M>{"b_h"}</M>를 공유한다.
        </p>
        <h3>입력에 숫자가 10개, 상태에 20개라면?</h3>
        <p>
          상태의 좌표 하나를 만들려면 입력 10개와 이전 상태 20개에 곱할 가중치가 필요하다.
          여기에 편향 하나를 더하면 좌표당 31개다. 같은 방식으로 좌표 20개를 만들면
          <strong>매개변수는 모두 620개</strong>다.
        </p>
      </div>

      <WeightCountViz />
      <ExplainedFormula
        question="입력열의 길이 T를 두 배로 늘리면 어떤 항이 두 배가 될까?"
        idea="한 셀의 매개변수는 한 번만 센다. 순전파에서는 매 시점 두 행렬을 각각 벡터에 곱하므로 한 번의 계산량에 T를 곱한다."
        formula={String.raw`N_{\text{params}}=HD+H^2+H,\qquad C_{\text{forward}}=\mathcal{O}\!\left(T(HD+H^2)\right)`}
        mobileFormula={String.raw`\begin{aligned}
N_{\rm params}&=HD+H^2+H\\[2pt]
C_{\rm forward}&=T\,\mathcal O(HD+H^2)
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
N_{\rm params}
 &=\underbrace{HD}_{\text{입력 가중치}}
 +\underbrace{H^2}_{\text{순환 가중치}}
 +\underbrace{H}_{\text{편향}}\\[3pt]
C_{\rm forward}
 &=\underbrace{T}_{\text{호출 횟수}}
   \,\underbrace{\mathcal O(HD+H^2)}_{\text{한 번의 계산량}}
\end{aligned}`}
        operations={[
          { expression: String.raw`HD+H^2+H`, annotation: ["두 행렬과 편향의 원소를 더해", "셀 하나의 매개변수 개수 계산"] },
          { expression: String.raw`T\,\mathcal O(HD+H^2)`, annotation: ["한 번의 계산량에 T를 곱해", "순전파 전체의 계산량 추정"] },
        ]}
        terms={[
          { symbol: "D", name: "입력 차원", description: "한 시점에 입력하는 벡터의 길이다." },
          { symbol: "H", name: "상태 차원", description: "이전 상태와 새 상태에 각각 들어 있는 숫자의 개수다." },
          { symbol: "T", name: "입력열 길이", description: "같은 셀을 호출하는 횟수다." },
        ]}
        assumptions={["편향 벡터가 하나인 기본 RNN 셀 한 개만 센다. 임베딩과 출력층의 매개변수는 제외한다.", "한 입력열을 처리하며 밀집 행렬의 모든 원소를 곱셈에 쓰는 경우의 계산량이다."]}
        interpretation="T를 두 배로 늘려도 셀의 매개변수 개수는 같다. 한 번에 드는 비용이 같다면 전체 순전파 계산량은 두 배가 된다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          그런데 기본 설정의 <code>RNNCell(10, 20)</code>을 열어 보면 학습하는 값이 640개다.
          PyTorch는 편향을 <code>bias_ih</code>와 <code>bias_hh</code> 두 벡터로 저장한다.
          두 벡터를 더해 편향 하나로 써도 순전파 식은 같지만, 따로 학습하는 값은 20개 더 많다.
        </p>
        <p>
          다음 상태를 계산하려면 매번 직전 상태를 기다려야 한다. 이 때문에 시간축을 따라 모든 계산을
          병렬로 처리하기 어렵고, 입력이 길어지면 마지막 결과가 나오기까지 걸리는 시간도 길어진다.
          상태만 넘기며 추론할 때는 직전 상태 하나만 있으면 된다.
        </p>
        <p>
          학습할 때는 사정이 다르다. 중간 결과를 다시 계산하지 않고 입력열 전체를 거슬러 미분하려면
          각 시점의 활성값을 저장해야 한다. 입력이 길수록 저장할 값도 많아진다.
        </p>
        <h3>층 하나를 더 쌓으면 어떤 값을 기다려야 할까?</h3>
      </div>

      <StackedRnnGridViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          두 층에 입력 네 개를 넣는다고 하자. 둘째 층에서 세 번째 상태를 만들려면
          왼쪽에서 오는 둘째 층의 두 번째 상태와 아래에서 오는 첫째 층의 세 번째 상태가 모두 필요하다.
          층마다 자기 가중치를 갖고, 같은 층에서는 시간에 걸쳐 그 가중치를 공유한다.
        </p>
        <p>
          층을 l, 시점을 t로 쓰면 위층의 한 칸은 <M>{"h_t^{(l)}"}</M>이다. 왼쪽에서 <M>{"h_{t-1}^{(l)}"}</M>을,
          아래에서 <M>{"h_t^{(l-1)}"}</M>을 받는다.
          그림의 오른쪽 위에서 왼쪽 아래 첫 은닉 상태까지 거슬러 가면 가로 세 칸과 세로 한 칸을 지난다.
          입력열을 늘려도 층을 더 쌓아도 역전파 경로가 길어질 수 있다.
        </p>
        <h3>세 번째 입력을 바꾸면 두 번째 출력도 달라질까?</h3>
      </div>

      <DirectionViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          인과적 RNN은 현재까지 도착한 입력만 쓴다. 세 번째 입력을 바꿔도 두 번째 상태는 그대로다.
          양방향 RNN은 문장을 양쪽에서 읽어 같은 위치의 두 상태를 합치는 모델이다.
          뒤에서 읽은 상태에는 세 번째 입력의 정보도 들어가므로 두 번째 출력이 달라질 수 있다.
        </p>
        <p>
          문장 전체를 받은 뒤 각 단어에 품사 같은 꼬리표를 붙이거나 문장을 벡터로 표현할 때는 양쪽 문맥을 쓸 수 있다.
          자기회귀 생성은 아직 나오지 않은 다음 토큰을 예측해야 한다.
          양방향 모델의 정확도가 높더라도 미래 입력을 기다릴 수 없는 실시간 처리에 그대로 쓸 수는 없다.
        </p>
        <h3>배포 전에 같은 입력을 두 번 넣어 보는 이유</h3>
        <p>
          먼저 입력과 상태의 실제 크기가 D와 H에 맞는지, 모든 시점이 같은 매개변수를 참조하는지 확인한다.
          그런 다음 1, 0, 1을 넣어 각 시점의 결과를 2절의 기준값과 대조한다.
          독립된 입력열을 시작할 때 상태를 초기화하지 않으면 앞 입력열의 흔적이 다음 결과에 섞인다.
        </p>
        <p>
          같은 입력열을 단독으로 실행한 뒤 다른 입력열과 한 배치에 넣고 결과를 비교하면 상태가 섞였는지 알 수 있다.
          두 모델에서 같은 문장의 같은 위치를 고르고, 그 뒤의 입력만 바꿔 현재 출력도 비교한다.
          인과적 모델에서 미래 입력 때문에 현재 출력이 달라지면 배포를 중단한다.
        </p>
        <p>
          결과가 나올 때까지 걸린 시간과 저장한 상태의 크기도 잰다.
          배포한 뒤에 검사에 실패하면 미리 검증한 버전으로 되돌린다.
        </p>
        <p>
          이제 같은 셀을 여러 번 호출해도 매개변수 개수가 그대로인 이유를 설명할 수 있다.
          <Link to="/cs/ai/rnn-language-model">순환 언어 모델</Link>에서는 현재 상태로 다음 토큰의 확률을 구한다.
          <Link to="/cs/ai/bptt">시간축 역전파</Link>에서는 같은 가중치가 여러 번 쓰인 자리를 거슬러 올라가 기울기를 더한다.
        </p>
        <h3>조건을 바꾸면 어떻게 될까?</h3>
        <ul>
          <li>두 번째 입력 0을 넣기 직전에 상태까지 0으로 바꾸면 새 상태는 얼마일까? (답: 2절)</li>
          <li>입력 길이를 3에서 6으로 늘리면 620개였던 매개변수와 셀 호출 횟수는 각각 얼마나 늘어날까? (답: 3절)</li>
          <li>문장의 마지막 단어만 바꿨는데 첫 단어의 예측이 달라진다면 어떤 방향의 연결을 의심할 수 있을까? (답: 3절)</li>
        </ul>
      </div>
    </section>
  );
}
