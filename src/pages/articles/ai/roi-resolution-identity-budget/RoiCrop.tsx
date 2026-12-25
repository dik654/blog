import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CropBudgetViz from "./viz/CropBudgetViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function RoiCrop() {
  return (
    <section id="roi-crop" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">잘라 보낼 크기는 모델이 실제로 받는 예산으로 정합니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          대상을 크게 만들려면 편집할 영역만 잘라 보내고 결과를 원위치에 합성하면 됩니다. 단순해 보이는데 얼마나 넉넉하게 자를지에서 반직관적인 규칙이 나옵니다. 크게 자를수록 좋은 것이 아닙니다.
        </p>
        <p className="leading-7">
          모델마다 받아들이는 총 픽셀 예산이 정해져 있기 때문입니다. SDXL 논문은 여러 종횡비로 학습하도록 조건 방식을 설계했다고 밝히는데, 입력 크기를 다루는 방식은 모델 구현마다 다릅니다. 정해진 넓이에 맞춰 다시 샘플링하는 구현도 있고 미리 정한 해상도 집합 중 하나로 맞추는 구현도 있습니다.
        </p>
        <p className="leading-7">
          어느 쪽이든 예산을 넘겨 보내면 넘긴 만큼은 줄어서 들어갑니다. 잘라 보내는 목적이 대상을 키우는 것이었는데 줄어드는 순간 정반대가 됩니다.
        </p>
      </div>

      <CropBudgetViz />

      <CalculationWalkthrough
        title="계산 장부 · 예산을 넘긴 크롭에서 얼굴이 줄어드는 양"
        question="예산이 100만 픽셀인 모델에 400만 픽셀 크롭을 보내면 크롭 안의 얼굴은 몇 픽셀로 봅니까?"
        scope="설명용 가정입니다. 모델이 종횡비를 유지한 채 넓이를 예산에 맞춘다고 놓았습니다."
        steps={[
          { label: "넓이 비율", expression: "1,000,000 ÷ 4,000,000", result: "0.25 (가정)", reason: "예산이 크롭의 4분의 1입니다." },
          { label: "한 변의 배율", expression: "√0.25", result: "0.5 (가정)", reason: "넓이는 한 변의 제곱이므로 한 변은 비율의 제곱근만큼 줄어듭니다." },
          { label: "크롭 안 얼굴", expression: "320 × 0.5", result: "160픽셀 (가정)", reason: "크롭에서 320픽셀이던 얼굴이 모델이 보는 160픽셀이 됩니다." },
          { label: "예산에 맞게 다시 자른 경우", expression: "넓이 100만 이하로 자름", result: "얼굴 320픽셀 유지 (가정)", reason: "맥락 여유를 줄여 크롭을 예산 안으로 만들면 얼굴 픽셀은 줄지 않습니다." },
        ]}
        conclusion="예산을 넘기면 크롭 전체가 줄지만 여유를 줄여 다시 자르면 대상의 픽셀 수가 유지됩니다."
        caveats={["리사이즈 방식은 구현마다 다릅니다. 예산 값과 규칙은 쓰는 모델의 문서나 코드에서 확인해야 합니다."]}
      />

      <div className={PROSE}>
        <p className="leading-7 mt-8">
          규칙은 두 단계입니다. 먼저 대상 주변으로 맥락이 들어갈 만큼 여유를 두고 자릅니다. 그다음 그 크롭이 모델의 예산을 넘지 않는지 확인하고, 넘으면 크롭 전체를 축소하는 대신 여유를 줄여 다시 자릅니다.
        </p>
        <h3 className="mt-8 text-xl font-semibold">마스크 크기도 같은 축에 있습니다</h3>
        <p className="leading-7">
          부위만 고치는 편집에서 마스크가 넓으면 고칠 필요가 없는 얼굴 부위까지 재생성 범위에 들어가 인물이 흔들립니다. 반대로 물건을 다른 물건으로 바꾸는 편집은 마스크가 옛 물건에 딱 붙어 있으면 새 물건이 어디서 끝나야 하는지 모델이 볼 수 없어 넓혀야 합니다. 동작별 방향은{" "}
          <Link to="/cs/ai/masked-edit-verb-routing#mask-polarity">편집 동작과 모델 라우팅</Link>이 소유합니다.
        </p>
        <h3 className="mt-8 text-xl font-semibold">직접 재야 하는 것: 마스크와 여유</h3>
        <p className="leading-7">
          모델, 프롬프트, 시드, 노이즈 비율을 고정하고 마스크의 팽창 폭만 일정 간격으로 바꿔 같은 편집을 반복합니다. 마스크 밖 픽셀이 변한 정도, 마스크 안의 의도한 변화, 얼굴 정체성 유사도를 함께 기록하면 좁은 쪽이 좋은 동작과 넓은 쪽이 좋은 동작이 곡선에서 갈립니다.
        </p>
        <p className="leading-7">
          크롭 여유도 같은 방법으로 잽니다. 대상 둘레 여유를 단계적으로 바꾸면서 모델 예산 안인지 밖인지를 같이 표시하면, 예산을 넘는 순간 대상 픽셀이 줄고 결과가 나빠지는지 한 그래프에서 읽힙니다. 이 글은 그 결과를 주장하지 않고 설계만 적습니다.
        </p>
      </div>
    </section>
  );
}
