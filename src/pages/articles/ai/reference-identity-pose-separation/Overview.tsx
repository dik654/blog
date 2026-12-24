import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SIGNALS_SHORT } from "./viz/signals.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 쇼츠 6장면 전체. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">정체성과 포즈를 한 장치에 맡기면 둘 다 반만 됩니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          같은 인물을 정면, 측면, 후면에서 그려 달라고 했는데 참조 얼굴을 붙이자 측면 요청에도 몸이 정면을 향한다고 해 봅시다(설명용으로 구성한 가정 사례입니다). 문구를 아무리 바꿔도 소용이 없다면 문장이 아니라 신호의 구조를 의심할 차례입니다.
        </p>
        <p className="leading-7">
          같은 인물을 여러 각도에서 그리려면 누구인지와 어떤 자세인지를 동시에 통제해야 합니다. 두 정보를 한 신호에 실으면 한쪽을 지키려는 힘이 다른 쪽을 붙잡습니다. 아래 그림은 신호를 갈라 각자 한 가지 일만 맡기는 과정입니다.
        </p>
      </div>
      <ShortExplainer spec={SIGNALS_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          이 글은 실험 보고가 아니라 이런 질문을 가릴 때 실험을 어떻게 설계하는지와 공개 문헌이 말하는 것을 정리합니다. 어떤 세기와 구간에서 되는지는 모델 조합마다 달라서 숫자로 옮기지 않았습니다.
        </p>
      </div>
      <ContentBoundary article="reference-identity-pose-separation" />
      <div className={PROSE}>
        <p className="leading-7">
          정체성 판정 임계값과 탐지·인식의 구분은 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>이, 확산 편집의 구성 요소는{" "}
          <Link to="/cs/ai/latent-diffusion-guidance#pipeline">잠재 확산 파이프라인</Link>이 소유합니다.
        </p>
      </div>
    </section>
  );
}
