import { REF_COUPLING } from "./viz/sections.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function ReferenceCoupling() {
  return (
    <section id="reference-coupling" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">참조 조건에는 인물과 자세가 함께 들어 있다</h2>
        <ShortExplainer spec={REF_COUPLING} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          참조 이미지를 잠재 표현으로 인코딩해 조건에 이어 붙이는 방식이 있다. 출발점이 아니라 조건으로 쓰는 것이라, 샘플링을 완전한 노이즈에서 시작해도 인물이 유지된다. Animate Anyone 논문의 ReferenceNet이 이 계열이며, 초록은 세부 외형을 공간 어텐션으로 합쳐 일관성을 지킨다고 설명한다.
        </p>
        <p className="leading-7">
          같은 논문은 움직임을 따로 맡는 pose guider를 둔다. 외형 쪽 장치와 자세 쪽 장치를 나눠 설계했다는 점이 이 글의 질문과 닿는다. 다만 초록만으로는 두 장치가 얼마나 완전히 분리되는지 알 수 없어서 그 정도는 주장하지 않는다.
        </p>
        <p className="leading-7">
          문제는 조건에 인물뿐 아니라 그 인물이 취한 자세까지 들어 있다는 점이다. 참조 속 자세가 정면이면, 측면을 요구해도 조건이 자세를 붙잡을 수 있다. 이 현상의 크기는 모델과 참조에 따라 다르므로 아래처럼 재야 한다.
        </p>
      </div>
      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">직접 재야 하는 것: 신호를 하나씩 끄기</h3>
        <p className="leading-7">
          원인을 가리는 가장 싼 방법은 제거 실험이다. 프롬프트, 시드, 모델은 그대로 두고 의심되는 신호 하나만 껐다 켜며 비교한다. 참조 조건을 끄면 몸이 요청대로 도는지, 켜면 얼마나 묶이는지가 실행 한 쌍으로 보인다.
        </p>
        <p className="leading-7">
          세 가지를 기록한다. 몸과 머리의 회전 각도(자세 추정기로 어깨선과 얼굴 방향을 따로), 정체성 유사도, 시드 간 변동이다. 머리 각도와 몸 각도를 따로 재야 "머리만 돈다"를 숫자로 가릴 수 있다.
        </p>
        <p className="leading-7">
          문구를 바꾸면 각도가 움직이는지도 한 쌍으로 본다. 문구를 바꿨는데 각도 변화가 시드 간 변동 안에 있다면 문장의 문제가 아니다. 그래서 시드를 여러 개 돌려 변동의 폭부터 알아 두어야 한다.
        </p>
        <p className="leading-7">
          비교 상대도 정해야 한다. 참조 없이 말로만 같은 인물을 그리게 한 대조군이 있어야 참조 조건이 정체성에 얼마나 기여하는지 보인다. 정체성 유사도의 판정 임계값은{" "}
          <Link to="/cs/ai/generative-measurement-controls#threshold-choice">계측기 검증</Link>에서 정한 방식을 쓴다.
        </p>
      </div>
    </section>
  );
}
