import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_PREDICT_SHORT } from "./viz/predict.shorts";
import { BLUR_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(공장 마당 카메라, 잎) → blur(잎 한 점 계산 0.5, 0.25, 0). 숫자는 ../jepa-predict-representations.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 다음 프레임을 맞히라고 했더니 잎이 회색 얼룩으로 번졌다</h2>
        <ShortExplainer spec={JEPA_PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            공장 마당을 비추는 카메라의 영상 한 시간으로 다음 프레임 예측 모델을 학습시킨다고 하자. 정답은 실제로 이어진 다음 프레임이라 사람이 라벨을 붙일 필요가 없고, 손실은 예측한 화면과 실제 화면의 픽셀 차이다. 구성만 보면 더없이 간단하다.
          </p>
          <p className="leading-7">
            걸리는 곳은 화면 구석의 나뭇잎이다. 바람에 흔들리는 잎이 다음 프레임에서 어디에 놓일지는 지난 프레임을 아무리 봐도 알 수 없다. 그래도 정답은 픽셀이라서, 모델은 잎의 가능한 위치를 전부 섞은 흐린 얼룩을 내놓거나 잎을 그리는 데 용량을 쏟는다.
          </p>
          <p className="leading-7">
            표현 예측(JEPA, 합동 임베딩 예측 구조)은 이 정답을 바꾼다. 가린 조각의 픽셀을 맞히는 대신, 그 조각을 인코더에 통과시켜 얻은 표현 벡터를 맞히게 한다. 표현을 만드는 쪽이 잎의 정확한 위치를 버려도 손실이 생기지 않으니, 맞힐 수 있는 구조만 남을 여지가 생긴다.
          </p>
          <p className="leading-7">
            그래서 먼저 잎 한 점이 왜 회색이 되는지 손으로 계산해 본다. 그다음 상자 넷이 데이터를 주고받는 방향, 무엇을 가릴지 정하는 설계, 영상으로 넓힐 때 달라지는 점, 복원이나 대조와 정답의 자리가 어떻게 다른지를 차례로 따라간다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            다섯 갈래 지도(<Link to="/cs/ai/world-model-five-meanings">월드 모델이라는 말이 가리키는 다섯 가지</Link>)에서 이 글은 출력이 표현 벡터인 갈래를 다룬다. 이 갈래의 사전학습에는 행동이 입력으로 들어가지 않는다는 점도 6절에서 확인한다.
          </p>
          <p className="leading-7">
            이어지는 세 글이 나머지를 맡는다. 모든 표현이 같아지는 붕괴를 막는 방법의 비교는 <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link>가 맡는다. 행동을 받는 예측기로 로봇 계획을 세우는 일은 <Link to="/cs/ai/jepa-action-conditioned-planning">행동 조건 계획</Link>, 후속 연구와 아직 보이지 않은 것의 정리는 <Link to="/cs/ai/jepa-followups-and-open-questions">후속과 열린 질문</Link>에 있다.
          </p>
        </div>
        <ContentBoundary article="jepa-predict-representations" />
      </section>

      <section id="blur" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 맞힐 수 없는 몫은 평균으로 남는다: 잎 한 점을 계산해 보면</h2>
        <ShortExplainer spec={BLUR_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            잎 한 점이 다음 프레임에서 밝기 0 아니면 1이고, 어느 쪽인지는 지난 프레임으로 알 수 없어 확률이 반반이라고 가정하자. 이 점을 픽셀 제곱 오차로 맞히는 모델은 0을 낼지 1을 낼지 0.5를 낼지 골라야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 잎 한 점의 제곱 오차"
          question="밝기가 0 또는 1로 반반일 때, 픽셀 예측과 표현 예측의 평균 손실은 각각 얼마인가?"
          scope="설명용 가정이다. 점 하나, 밝기 0과 1이 반반, 손실은 제곱 오차. 표현 예측 쪽은 인코더가 이 점을 잎 질감이라는 값 1 하나로 접는다고 둔다."
          steps={[
            {
              label: "1을 고르는 예측",
              expression: "(1/2)·(1−0)² + (1/2)·(1−1)²",
              result: "0.5",
              reason: "밝기가 0으로 나오면 오차 1, 1로 나오면 오차 0이고 둘이 반반이라 평균이 0.5다. 0을 고르는 예측도 같은 값이다.",
            },
            {
              label: "0.5를 고르는 예측",
              expression: "(1/2)·(0.5)² + (1/2)·(0.5)²",
              result: "0.25",
              reason: "어느 쪽이 나와도 오차가 0.5라서 제곱한 0.25가 평균이다. 이보다 낮추는 예측은 없다. 평균을 내는 것이 제곱 오차의 최선이다.",
            },
            {
              label: "잎 질감만 남긴 표현",
              expression: "(1−1)²",
              result: "0",
              reason: "밝기 0인 경우도 1인 경우도 표현이 값 1로 같아서 예측과 정답이 늘 일치한다. 맞힐 수 없던 몫이 표현에서 아예 사라졌다.",
            },
          ]}
          conclusion="픽셀로 맞히면 0.25는 모델이 아무리 좋아도 남는 바닥이고 예측은 회색이다. 표현이 잎의 밝기를 버리면 그 몫이 0이 된다."
          caveats={["실제 잎은 점 하나가 아니라 수천 개 픽셀이고, 위치와 모양이 함께 흔들린다. 이 계산은 방향만 보이는 가정이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 표에서 읽을 점은 둘이다. 하나는 흐려지는 이유가 모델의 게으름이 아니라 손실 자체의 성질이라는 것으로, 불확실한 정답에 제곱 오차를 쓰면 평균이 최적해가 된다. 다른 하나는 맞힐 수 없는 몫을 정답에서 빼는 길이 정답을 표현으로 바꾸는 것이라는 점이다.
          </p>
          <p className="leading-7">
            다만 공짜는 아니다. 손실 0이 된 까닭은 인코더가 밝기를 버렸기 때문인데, 무엇을 버릴지는 학습이 정한다. 버려도 되는 잎의 흔들림과 버리면 안 되는 물체의 위치를 손실이 구별해 주지는 않는다.
          </p>
          <p className="leading-7">
            극단으로 가면 인코더가 모든 것을 버려 항상 같은 값을 내는 해도 손실 0이다. 이 붕괴가 표현 예측의 가장 큰 약점이고, 막는 방법을 비교하는 일은 다음 글로 미룬다. 월드 모델 계획 글의 <Link to="/cs/ai/world-model-latent-planning#comparison">9절</Link>에 같은 현상의 작은 예가 있다.
          </p>
        </div>
      </section>
    </>
  );
}
