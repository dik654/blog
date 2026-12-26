import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import DenoiseStepsViz from "./viz/DenoiseStepsViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function DenoiseWindow() {
  return (
    <section id="denoise-window" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">노이즈 비율의 쓸 수 있는 구간은 모델마다 재서 정한다</h2>
        <DenoiseStepsViz />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          원본을 얼마나 남길지 정하는 노이즈 비율은 연속으로 돌리는 손잡이처럼 보인다. 조금 낮추면 조금 더 남고 조금 올리면 조금 더 바뀔 것 같다. 그러나 이 손잡이가 실제로 얼마나 매끄러운지는 모델마다 다를 수 있으니 재 봐야 한다.
        </p>
        <p className="leading-7">
          이 방식의 출처는 SDEdit다. 입력에 노이즈를 먼저 더한 뒤 확산 과정으로 되돌리는 방법인데, 논문은 이렇게 하면 사용자 입력에 대한 충실도와 결과의 사실감 사이의 균형이 자연스럽게 잡힌다고 말한다. 노이즈를 많이 더할수록 사실감 쪽으로, 적게 더할수록 입력에 충실한 쪽으로 간다고 읽을 수 있다. 곡선의 모양까지는 논문 초록이 말하지 않는다.
        </p>
        <p className="leading-7">
          그러니 중간값이 "조금 변환"이 되리라는 보장은 없다. 지시를 받아 편집하도록 학습한 모델은 구조가 달라서 같은 비율도 다르게 작동할 수 있는데, 그 차이가 얼마나 큰지는 이 글이 주장하지 않는다. 모델 종류별 성질은 직접 재 봐야 할 것으로 남긴다.
        </p>
      </div>


      <CalculationWalkthrough
        title="계산 장부 · 노이즈 비율이 남기는 단계 수"
        question="전체 50단계(가정)에서 노이즈 비율이 0.25와 0.40이면 실제로 몇 단계를 다시 그릴까?"
        scope="설명용 가정이다. 비율 s는 총 단계 가운데 뒤쪽 s만큼만 다시 그린다는 뜻으로 놓았으며, 실제 스케줄러의 올림·내림 규칙은 다를 수 있다."
        steps={[
          { label: "다시 그리는 단계", expression: "50 × 0.25, 50 × 0.40", result: "약 12단계, 20단계 (가정)", reason: "입력에 더하는 노이즈가 그만큼이고, 이 단계들을 거치며 세부가 새로 만들어진다." },
          { label: "원본이 남는 정도", expression: "1 − s", result: "0.75, 0.60 (가정)", reason: "비유일 뿐이며 정체성이 이 비율만큼 남는다는 뜻은 아니다." },
        ]}
        conclusion="비율을 단계 수로 바꾸는 계산은 단순하지만, 그 단계 수에서 정체성이 얼마나 남는지는 계산이 아니라 측정으로만 알 수 있다."
        caveats={["0.25와 0.40은 계산 예시일 뿐 어떤 모델의 쓸 수 있는 구간도 아니다."]}
      />

      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">직접 재야 하는 것: 구간 찾기</h3>
        <p className="leading-7">
          모델과 입력을 고정하고 노이즈 비율을 0에서 1까지 일정한 간격으로 훑는다. 같은 인물 여러 명과 시드 여러 개로 되풀이해 비율마다 정체성 유사도의 분포를 얻으면, 임계값 위에 머무는 비율의 범위가 쓸 수 있는 구간이다.
        </p>
        <p className="leading-7">
          해석이 되려면 세 가지를 함께 기록해야 한다. 정체성 유사도, 의도한 편집 변화(원하는 질감·스타일)가 일어난 정도, 아무 변화가 없는 실행의 비율이다. 중간값에서 변화는 일어나지 않고 원본이 부드러워지기만 한다면, 그 사실은 두 번째와 세 번째 지표에서만 드러난다.
        </p>
        <p className="leading-7">
          구간이 곡선인지 절벽인지는 이 훑기의 모양이 말해 준다. 어느 한 비율에서 유사도가 뚝 떨어지면 절벽인데, 모델을 고르는 기준은 구간의 폭과 그 안의 유사도 높이 두 가지다. 임계값을 정하는 방식은 따로 둔 글을 따르기로 한다.
        </p>
        <p className="leading-7">
          편집 동작을 어느 모델로 보낼지 정하는 표는{" "}
          <Link to="/cs/ai/masked-edit-verb-routing#routing-gate">편집 동작과 모델 라우팅</Link>에서 다룬다. 여기서는 그 표에 들어갈 값 가운데 노이즈 비율의 유효 구간을 재는 법만 다룬다.
        </p>
      </div>
    </section>
  );
}
