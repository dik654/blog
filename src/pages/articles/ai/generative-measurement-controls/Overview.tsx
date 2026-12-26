import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEASUREMENT_CONTROLS_SHORT } from "./viz/controls.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview. 점수(0.71·0.66)와 기준값은 모두 설명용 가정이며 실험 결과가 아니다. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">두 방법의 점수 차이가 계측기의 흔들림보다 작을 수 있다</h2>
        <ShortExplainer spec={MEASUREMENT_CONTROLS_SHORT} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          얼굴을 보존하는 편집 방법 두 가지를 비교한다고 해 보자. 얼굴 유사도를 쟀더니 방법 A는 0.71, 방법 B는 0.66이 나왔다(설명용 가정). A가 낫다고 적기 전에 먼저 물어야 할 것이 있다.
        </p>
        <p className="leading-7">
          0.05라는 차이가 방법에서 나온 것인지, 계측기가 원래 그만큼 흔들리는 것인지는 점수 두 개만으로 가릴 수 없다. 그래서 답을 미리 아는 입력을 같은 계측기에 먼저 통과시켜 본다.
        </p>
      </div>
      <div className={PROSE}>
        <p className="leading-7">
          이 글에서 다루는 계측기는 둘이다. 두 얼굴이 같은 사람인지 재는 얼굴 임베딩 유사도가 하나이고, 편집이 마스크 밖을 건드렸는지 재는 픽셀 변화량이 다른 하나다. 둘 다 널리 쓰이지만 대조군 없이 쓰면 조용히 틀린다.
        </p>
        <p className="leading-7">
          대조군은 세 종류다. 서로 다른 사람 쌍은 우연히 높게 나오는 점수가 어디까지인지를, 같은 사진 두 장은 계측기가 최대값을 내는지를, 편집 없이 오토인코더만 왕복한 결과는 픽셀 변화량의 바닥을 보여 준다.
        </p>
        <p className="leading-7">
          어떤 장비에서 어떤 값이 나왔는지는 이 글에서 보고하지 않는다. 대신 대조군을 어떻게 설계하는지, 문헌은 무엇을 말하는지, 직접 재 볼 때 무엇을 고정해야 하는지를 다룬다.
        </p>
        <ContentBoundary article="generative-measurement-controls" />
        <p className="leading-7">
          코사인 유사도 자체는 <Link to="/cs/ai/distributional-semantics#dimensionality">분포 의미론</Link>에서, 비용을 반영한 임계값 고르기는 <Link to="/cs/ai/cost-sensitive-thresholding#expected-cost">비용 민감 임계</Link>에서, 오토인코더의 재구성 손실은 <Link to="/cs/ai/vae#vae-loss">VAE</Link>에서 다룬다.
        </p>
      </div>
    </section>
  );
}
