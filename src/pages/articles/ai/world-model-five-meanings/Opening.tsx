import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { WORLD_MODEL_FIVE_SHORT } from "./viz/five.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → common-form → output-place. 숫자는 ../world-model-five-meanings.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 회의에서 세 사람이 월드 모델을 말하는데 서로 다른 것을 떠올립니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            회의에서 한 사람은 게임 화면을 키보드로 조작하며 실시간으로 그려 내는 모델을, 한 사람은 로봇이 움직이기 전에 결과를 미리 굴려 보는 예측기를, 한 사람은 언어 모델 안에 세상의 판이 들어 있느냐는 논쟁을 월드 모델이라 부릅니다.
          </p>
          <p className="leading-7">
            세 사람 모두 틀리지 않았습니다. 같은 낱말이 서로 다른 모델 다섯 갈래에 붙어 있어서, 월드 모델이 됐다 안 됐다는 말다툼이 대개 서로 다른 것을 두고 벌어집니다.
          </p>
          <p className="leading-7">
            같은 요청 하나로 차이를 봅니다. 컵을 왼쪽으로 민다는 요청을 다섯 갈래의 모델에 주면 내놓는 것이 숫자 묶음, 표현 벡터, 영상, 3D 점 구름, 문장으로 전부 다릅니다.
          </p>
        </div>
        <ShortExplainer spec={WORLD_MODEL_FIVE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글은 입구 글입니다. 다섯 갈래를 가르는 질문 셋을 세우고, 각 갈래가 어느 글에서 다뤄지는지 지도를 그립니다. 갈래 하나하나의 작동 원리는 뒤 글에 맡깁니다.
          </p>
          <p className="leading-7">
            강화학습 쪽 전이 모델과 상상 속 학습은 <Link to="/cs/ai/model-based-rl-imagination">상상 속에서 배운다</Link>가, 표현을 예측해 계획하는 갈래는 <Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link> 글이 맡습니다. 이 글은 두 글을 읽기 전에 어느 자리에 서 있는지 알려 주는 용도입니다.
          </p>
        </div>
        <ContentBoundary article="world-model-five-meanings" />
      </section>

      <section id="common-form" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 다섯 갈래가 나누는 것은 하나입니다: 본 것과 행동을 받아 아직 안 본 것을 냅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            다섯 갈래를 한 줄로 합치면 이렇습니다. 지금까지 본 것과 앞으로 할 행동을 받아, 아직 보지 못한 무언가를 내놓는 모델입니다. 이 식은 어느 갈래에서도 같고, 아직 보지 못한 무언가가 무엇이냐에서 갈립니다.
          </p>
          <p className="leading-7">
            이 공통점이 중요한 이유는 월드 모델의 쓸모가 여기서 나오기 때문입니다. 행동을 실제로 하기 전에 결과를 얻을 수 있으면 실패해도 비용이 없고, 후보를 여럿 비교할 수 있습니다.
          </p>
          <p className="leading-7">
            반대로 이 공통점만으로는 갈래를 구별할 수 없습니다. 그림을 그려 내는 모델도, 점수만 내는 모델도, 문장을 내는 언어 모델도 이 한 줄에 다 들어갑니다. 갈림은 세 축에서 생깁니다.
          </p>
        </div>
      </section>

      <section id="output-place" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 첫째 축은 출력의 자리입니다: 픽셀, 잠재 벡터, 점수, 3D, 그리고 출력이 아닌 내부 표현</h2>
        <div className={PROSE}>
          <p className="leading-7">
            출력은 다섯 곳에 놓입니다. 영상 생성형은 다음 프레임의 픽셀을 내고, 강화학습의 전이 모델은 작은 숫자 묶음(잠재 벡터)과 보상 추정을 내며, 표현 예측 갈래는 다른 시점 장면의 표현 벡터를 냅니다.
          </p>
          <p className="leading-7">
            3D 생성형은 점 구름이나 메시 같은 명시적 3D 자료구조를 냅니다. 마지막으로 언어 모델은 출력이 문장일 뿐이라, 세계 상태가 있다면 출력이 아니라 내부 활성값 어딘가에서 찾아야 하는 연구 질문입니다.
          </p>
          <p className="leading-7">
            강화학습 쪽에서는 한 갈래가 더 있습니다. 화면을 다시 그리지 않고 보상과 가치 같은 점수만 내는 모델이 있어, 출력이 숫자 하나뿐이어도 월드 모델이라 부릅니다. 이 갈래는 상상 속 학습 글에서 한 번 소개하고 이후 글에서 따로 다룹니다.
          </p>
          <p className="leading-7">
            출력의 자리는 곧 쓰임을 정합니다. 사람 눈이 보는 출력은 예뻐야 하고 늦으면 안 되지만, 계획기나 학습 알고리즘이 쓰는 출력은 예쁠 필요가 없고 계획에 필요한 차이만 담으면 됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
