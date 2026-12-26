import ShortExplainer from "@/components/viz/ShortExplainer";
import { MO_OVERVIEW, MO_WHY } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → why(2절). 숫자는 ../matrix-orthogonal-optimizers.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 토큰으로 손실을 더 내리고 싶을 때, AdamW를 바꿔도 될까</h2>
        <ShortExplainer spec={MO_OVERVIEW} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            학습 연산은 정해져 있고 토큰도 더 늘릴 수 없는데 손실을 조금 더 낮추고 싶다면 손댈 수 있는 곳이 옵티마이저다. 대규모 학습에서는 AdamW가 오래 기본값이었고, 그 자리를 가중치 행렬의 갱신을 직교화하는 방식(Muon)으로 바꿔 보려는 시도가 나왔다.
          </p>
          <p className="leading-7">
            이 방식을 대규모로 키워 본 한 보고는 399M~1.5B 파라미터의 밀집 모델에서 AdamW와 같은 성능에 학습 연산의 약 52퍼센트면 된다고 밝혔다(저자 평가, 연산 최적 학습 조건, AdamW 쪽 하이퍼파라미터는 격자 탐색). 반면 2026년 11월에는 이득의 상당 부분이 튜닝 차이라는 재검토와, 사전학습 데이터가 크면 미세조정에서 순위가 뒤집힌다는 보고가 나왔다.
          </p>
          <p className="leading-7">
            그래서 갱신을 직교화한다는 것이 무슨 뜻인지부터 작은 행렬로 따라가 보고, 실제로 쓸 때 붙는 조정들을 살핀 다음, 이득이 어디서 얼마나 확인됐는지를 양쪽 근거로 가려 보자. 어떤 옵티마이저가 쓰였는지와 얼마나 이득을 줬는지가 별개의 질문이라는 점은 끝까지 따라온다.
          </p>
          <p className="leading-7">
            알고 있어야 할 것은 <Link to="/cs/ai/momentum-optimizer">모멘텀</Link>과 <Link to="/cs/ai/adam-optimizer">Adam</Link>이 갱신을 어떻게 만드는지, 그리고 <Link to="/cs/ai/weight-decay">가중치 감쇠</Link>가 무엇인지다. 여기에 행렬이라는 시각 하나만 더하면 된다.
          </p>
        </div>
        <ContentBoundary article="matrix-orthogonal-optimizers" />
      </section>

      <section id="why" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 좌표를 하나씩 나누는 Adam은 행렬의 모양을 보지 않는다</h2>
        <ShortExplainer spec={MO_WHY} />
        <div className={PROSE}>
          <p className="leading-7">
            층 하나의 가중치는 행렬이고 그 기울기도 같은 모양의 행렬이다. 행렬은 특이값 분해(SVD)로 입력 방향들, 방향별 세기(특잇값), 출력 방향들의 곱으로 쓸 수 있는데, 모멘텀 SGD처럼 기울기를 그대로 쓰면 갱신의 세기가 특잇값에 비례한다. 특잇값이 큰 몇 방향이 갱신을 거의 다 차지하고 나머지 방향은 사실상 움직이지 않는다는 뜻이다.
          </p>
          <p className="leading-7">
            Adam은 이 문제를 좌표마다 다른 크기로 나눠서 푼다. 그런데 좌표를 따로 정규화하는 일과 방향별 세기를 고르게 하는 일은 같지 않다. 첫 걸음의 Adam 갱신은 거의 기울기의 부호만 남긴 행렬이라, 기울기가 [[3, 1], [1, 0.5]]이면 갱신은 모든 칸이 1인 행렬이 되고 이 행렬은 특잇값이 2와 0뿐이어서 한 방향만 남는다.
          </p>
          <p className="leading-7">
            직교화는 거꾸로 행렬 구조를 먼저 본다. 기울기의 특잇값을 모두 1로 바꾼 행렬, 곧 SVD에서 세기만 버리고 두 방향 묶음만 곱한 행렬을 갱신으로 쓰는 것이다. 모든 방향이 같은 크기로 움직이므로 드물게 쓰이는 방향이 큰 방향에 묻히지 않는다는 것이 직관인데, 정말 그런 이득이 나는지는 뒤에서 따로 따진다.
          </p>
          <p className="leading-7">
            다만 SVD를 매 걸음 계산하면 너무 비싸다. 그래서 행렬 곱 몇 번만으로 이 행렬을 근사하는 반복식이 쓰이며, 다음 절에서 작은 숫자로 그 한 걸음을 직접 계산한다.
          </p>
        </div>
      </section>
    </>
  );
}
