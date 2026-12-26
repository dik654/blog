import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { VisionBackboneSelectionMapReturn } from "./VisionBackboneSelectionLocator";
import GateViz from "./viz/GateViz";

export default function DecisionGate() {
  return (
    <section id="decision-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">판단 순서를 고정하면 논쟁이 줄어든다</h2>
      <GateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          지금까지의 내용을 순서로 묶으면 이렇다. 질의 형태와 출력 형태를 먼저 적고, 그에 맞는 계열로 후보를 좁히고, 같은 조건에서 짧게 잰 다음, 교체 비용을 더해 결정한다. 이 순서를 지키면 "어느 모델이 더 좋은가"라는 답 없는 논쟁을 피할 수 있다.
        </p>

        <p className="leading-7">
          순서를 뒤집으면 흔한 함정에 빠진다. 모델부터 고르고 과제를 거기에 맞추면, 표현이 요구를 못 채울 때 미세조정 말고는 방법이 없다. 점수표부터 보면 그 점수를 만든 평가 조건이 내 조건과 다르다는 사실을 놓치게 되는 것이다.
        </p>

        <p className="leading-7">
          결정을 기록하는 일도 순서의 일부다. 왜 이 계열을 골랐고 어떤 숫자를 근거로 삼았는지 남겨 두면, 나중에 교체를 검토할 때 같은 실측을 반복해 비교할 수 있다. 근거 없이 바꾼 선택은 다음에 또 바꾸게 된다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          끝으로 이 글이 주장하지 않는 것을 적어 둔다. 계열별 강점은 논문마다 보고한 학습 목표와 평가 조건에서 나온 경향일 뿐, 특정 두 모델의 우열을 정한 값이 아니다. 도메인이 학습 분포에서 멀면 경향 자체가 뒤집힐 수 있고, 그때의 답은 표가 아니라 앞 절의 실측에 있다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="흔히 하는 세 가지 실수"
          preview="점수표를 그대로 옮기기, 여러 백본의 벡터를 이어 붙이기, 미세조정 결과로 표현 품질을 판단하기다."
        >
          <p className="leading-7">
            첫 번째는 공개 점수를 그대로 옮기는 것이다. 그 점수는 해당 평가 집합의 정답 정의와 전처리, 프롬프트 설정 위에서 나온 값이다. 내 데이터에서도 같은 순위가 재현되는지는 다른 문제다.
          </p>
          <p className="leading-7">
            두 번째는 여러 백본의 벡터를 이어 붙이는 것이다. 차원이 늘고, 거리 계산에서는 스케일이 큰 쪽이 지배하기 쉬우며, 부분마다의 정규화를 어떻게 맞출지가 또 하나의 조정 대상이 된다. 얻는 것보다 관리 비용이 큰 경우가 많다.
          </p>
          <p className="leading-7">
            세 번째는 미세조정 결과로 표현 품질을 판단하는 것이다. backbone까지 학습하면 그 결과는 표현이 아니라 초기값이 쓸모 있다는 주장이 된다. 두 주장은 다르며, 얼린 평가와 함께 보고해야 뜻이 있다. 이 구분은 <Link to="/cs/ai/dinov3-self-supervised-backbone#use-boundary">얼린 backbone 평가</Link>에서 정리했다.
          </p>
        </ProgressiveDetail>
      </div>
      <VisionBackboneSelectionMapReturn />
    </section>
  );
}
