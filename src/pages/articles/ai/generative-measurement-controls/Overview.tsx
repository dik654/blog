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
      <h2 className="mb-6 text-2xl font-bold">두 방법의 점수 차이가 계측기의 흔들림보다 작을 수 있습니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          얼굴을 보존하는 편집 방법 두 가지를 비교한다고 해 봅시다. 얼굴 유사도로 재니 방법 A가 0.71, 방법 B가 0.66이 나왔습니다(설명용 가정). A가 낫다고 적기 전에 먼저 물을 것이 있습니다.
        </p>
        <p className="leading-7">
          0.05라는 차이가 방법 때문에 생긴 것인지, 계측기가 원래 그만큼 흔들리는 것인지는 점수 두 개만으로는 가려지지 않습니다. 그래서 답을 미리 아는 입력을 같은 계측기에 먼저 통과시킵니다.
        </p>
      </div>
      <ShortExplainer spec={MEASUREMENT_CONTROLS_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          이 글이 다루는 계측기는 둘입니다. 하나는 두 얼굴이 같은 사람인지 재는 얼굴 임베딩 유사도이고, 다른 하나는 편집이 마스크 밖을 건드렸는지 재는 픽셀 변화량입니다. 둘 다 널리 쓰이지만 대조군 없이 쓰면 조용히 틀립니다.
        </p>
        <p className="leading-7">
          대조군은 세 종류입니다. 서로 다른 사람 쌍은 우연히 나오는 높은 점수의 한계를, 같은 사진 두 장은 계측기가 최대값을 내는지를, 편집 없는 오토인코더 왕복은 픽셀 변화량의 바닥을 보여 줍니다.
        </p>
        <p className="leading-7">
          이 글은 어떤 장비에서 어떤 값이 나왔는지를 보고하지 않습니다. 대조군을 어떻게 설계하고, 문헌이 무엇을 말하며, 직접 재 볼 때 무엇을 고정해야 하는지를 다룹니다.
        </p>
        <ContentBoundary article="generative-measurement-controls" />
        <p className="leading-7">
          코사인 유사도 자체는 <Link to="/cs/ai/distributional-semantics#dimensionality">분포 의미론</Link>이, 비용을 반영한 임계값 선택은 <Link to="/cs/ai/cost-sensitive-thresholding#expected-cost">비용 민감 임계</Link>가, 오토인코더의 재구성 손실은 <Link to="/cs/ai/vae#vae-loss">VAE</Link>가 소유합니다.
        </p>
      </div>
    </section>
  );
}
