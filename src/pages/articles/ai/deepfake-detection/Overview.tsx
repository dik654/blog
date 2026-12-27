import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import DeepfakePathLocator from "./DeepfakePathLocator";
import EvaluationMapViz from "./viz/EvaluationMapViz";

export default function Overview() {
  return (
    <section id="overview" data-teach-level="1" className="mb-16 scroll-mt-20">
      <DeepfakePathLocator current="evaluation-map" />
      <h2 className="mb-6 text-2xl font-bold">파일 수보다 원본 영상의 경계가 먼저다</h2>
      <EvaluationMapViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          설명용 원본 영상 <code>clip-042</code>에는 <code>person-C</code>가 등장한다.
          이 영상에서 frame을 뽑고 얼굴을 자르고 JPEG로 다시 저장하면 파일은 여러 개가 되지만, 사람·배경·촬영 장비라는 증거는 여전히 같은 원본에서 온 것이다. 그러니 따라가야 할 것은 파일 하나가 아니라 <strong>원본과 파생본을 묶은 평가 단위</strong>이고, 이 묶음이 detector를 지나 어떤 조건의 오차와 주장으로 바뀌는지를 본다. 식별자와 loss는 설명을 위한 가정이다.
        </p>
        <p>
          그 길에서는 서로 다른 네 가지를 따로 물어야 한다. 파생본이 학습과 시험 사이에 새지 않았는지, 얼굴 전처리 실패가 결과에서 사라지지는 않았는지부터 본다. 어느 생성기와 코덱에서 오차가 커지는지, 그 측정으로 어디까지 말할 수 있는지도 따로 확인해야 한다. 분류기의 입력·학습·평가 기본 구조는
          <Link to="/cs/ai/image-classification-pipeline#overview"> 이미지 분류 지도</Link>를
          그대로 가져다 쓰고, 여기서는 디지털 포렌식 자료의 독립성과 주장 범위를 파고든다.
        </p>
      </div>
      <ContentBoundary article="deepfake-detection" />
    </section>
  );
}
