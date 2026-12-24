import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FACE_CONTROL_SHORT } from "./viz/control.shorts";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

/** 본문 대응: 장면 1~6이 이 글의 절 순서(winding-bug → shape-survival → seed-control → broken-not-different → negative-gate)와 같다. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3D 메쉬로 정한 얼굴형이 결과까지 전해졌는지 확인하는 순서</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          얼굴을 문장으로 묘사하면 모델이 학습한 평균 쪽으로 되돌아가기 쉽습니다. 그러면 형태를 3D 메쉬로 먼저 정하고 모델에는 사진으로 바꾸는 일만 맡기면 어떨까 하는 발상이 나옵니다(설명용 가정 사례입니다).
        </p>
        <p className="leading-7">
          합리적인 발상이지만 파이프라인 중간에 신호가 끊기는 자리가 여럿이라, 결과가 안 좋으면 어디서 끊겼는지를 가려야 합니다. 이 글은 그 점검 순서를 메쉬, 제어 맵, 결과, 대조군, 검출의 순으로 다룹니다.
        </p>
      </div>
      <ShortExplainer spec={FACE_CONTROL_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          순서에는 이유가 있습니다. 앞 단계가 깨져 있으면 뒤 단계의 숫자는 아무것도 말하지 못해서, 입력 쪽에서 출력 쪽으로 하나씩 확인하고 다음으로 넘어갑니다.
        </p>
        <p className="leading-7">
          실험 전에 합격 기준도 정해 둡니다. 예를 들어 극단적으로 다른 얼굴 네 개를 넣었을 때 결과 네 장이 모두 서로 다른 사람으로 판정되어야 한다는 식입니다. 결과를 본 뒤에 기준을 정하면 어떤 결과도 부분 성공으로 읽을 수 있습니다.
        </p>
        <ContentBoundary article="negative-result-3d-face-control" />
        <p className="leading-7">
          정체성 판정 임계값과 검출·인식의 구분은 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>이, 텍스트 축의 반응 차이는{" "}
          <Link to="/cs/ai/generative-identity-diversity#seed-null">정체성 다양성</Link>이 다룹니다.
        </p>
      </div>
    </section>
  );
}
