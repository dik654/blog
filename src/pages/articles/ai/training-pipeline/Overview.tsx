import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import OverviewViz from "./viz/OverviewViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20" data-teach-level="1">
      <h2 className="mb-6 text-2xl font-bold">
        학습 파이프라인, batch 계산에서 재현 가능한 run까지
      </h2>
      <div className="not-prose my-8">
        <OverviewViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          PyTorch 학습의 중심 계산은 짧다. Batch를 model에 넣어 loss를 구하고 backward와 optimizer step을 실행하면 끝이다. 그런데 같은 코드가 어제는 잘 되다가 오늘은 다르게 도는 이유는 대개 이 네 줄 밖에 있다. 어떤 sample을 어떤 순서로 읽었는지, train과 validation에서 어떤 state가 바뀌었는지, 중단될 때 무엇을 저장했는지, 최종 metric을 어떤 분모로 집계했는지에 따라 run의 결과가 달라진다.
        </p>
        <p>
          그래서 한 run은 data snapshot과 split, transform을 입력 상태로 묶고, model과 optimizer, update clock은 실행 상태로 기록한다.
        </p>
        <p>
          RNG와 sampler 위치, checkpoint, metric, 실행 환경과 산출물 계보도 같은 실행에 속한다. 이 가운데 하나라도 잃으면 같은 설정을 다시 실행했다거나 장애 직전에서 이어 학습했다는 주장을 검증할 길이 없다.
        </p>
        <p>
          Forward·backpropagation과 optimizer의 수학은{" "}
          <Link to="/cs/ai/backprop-optimization">역전파 글</Link>과
          <Link to="/cs/ai/optimizers"> optimizer 글</Link>이 맡는다. 여기서 집중하는 것은 그 계산을 둘러싼 data·phase·resume·observation contract다.
        </p>
      </div>

      <ContentBoundary article="training-pipeline" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          먼저 sample이 batch가 되는 경로를 고정하고, 이어서 optimizer update가 일어나는 clock과 validation의 read-only 경계를 가른다. 그다음 best artifact와 resume checkpoint를 구분한 뒤, 끊지 않고 돌린 실행과 저장했다가 재개한 실행을 실제로 맞대 본다. 저장 파일이 있다는 사실만으로는 아직 복구된다는 증거가 되지 않는다.
        </p>
      </div>
    </section>
  );
}
