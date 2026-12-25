import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import BlendNormViz from "./viz/BlendNormViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function BlendRegression() {
  return (
    <section id="blend-regression" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">두 조건을 섞으면 왜 평균 쪽으로 끌리는지 확인하는 법</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          두 인물의 묘사나 임베딩을 섞어 중간 인물을 만들면 새 사람이 나올 것 같지만, 섞은 조건은 어느 쪽 학습 예시와도 닮지 않은 자리에 놓입니다. 모델은 그런 조건을 가까운 흔한 모양으로 해석하기 쉽습니다.
        </p>
        <p className="leading-7">
          BigGAN 논문의 절단 기법은 같은 현상을 의도적으로 씁니다. 생성기 입력의 분산을 줄이면 표본 충실도는 오르고 다양성은 줄어드는데, 입력이 분포 중심에 모일수록 결과가 평균 모양에 가까워지기 때문입니다.
        </p>
        <p className="leading-7">
          조건 벡터를 섞을 때도 크기가 줄어드는 것은 계산으로 보입니다. 두 단위 벡터의 코사인이 c이면 같은 비율로 섞은 벡터의 길이는 sqrt((1+c)/2)입니다.
        </p>
      </div>
      <BlendNormViz />

      <CalculationWalkthrough
        title="계산 장부 · 두 조건을 반반 섞으면 길이가 얼마나 줄어드나"
        question="서로 거의 직교하는 두 조건 벡터 a, b(길이 1)를 반반 섞으면 길이가 얼마가 되나요?"
        scope="설명용 가정입니다. 코사인 c = 0(가정), 비율 0.5. 실제 임베딩의 코사인은 모델마다 달라서 재 봐야 합니다."
        steps={[
          { label: "섞은 벡터", expression: "m = 0.5a + 0.5b", result: "m", reason: "두 조건의 가운데 점입니다." },
          { label: "길이의 제곱", expression: "0.25 + 0.25 + 2 × 0.25 × c", result: "0.5 (c = 0)", reason: "a·a = b·b = 1이고 a·b = c입니다." },
          { label: "길이", expression: "sqrt(0.5)", result: "0.707", reason: "섞으면 학습 때 보던 길이의 70퍼센트 남짓으로 줄어 분포 중심 쪽으로 옮겨 갑니다." },
        ]}
        conclusion="반반 섞은 조건은 길이가 0.707배(가정)로 줄어 분포 중심 쪽으로 옮겨 갑니다. 섞기가 새 인물을 주지 못할 수 있다는 첫 단서이며, 실제 코사인은 모델에서 재야 합니다."
      />
      <div className={PROSE}>
        <p className="leading-7">
          검증 설계는 두 끝점 묶음과 섞은 묶음의 쌍 유사도를 비교하는 것입니다. 섞은 묶음 안의 쌍이 끝점 묶음 안의 쌍보다 서로 더 닮고, 섞은 결과가 두 끝점 모두와 같은 거리면 평균으로 모인 것입니다.
        </p>
        <p className="leading-7">
          섞는 비율을 0에서 1까지 일정하게 바꾸며 한 사람에서 다른 사람으로 가는 곡선을 그리면 더 잘 보입니다. 가운데에서 쌍 유사도가 한쪽으로 뛰면 섞기는 연속 조절이 아니라 둘 중 하나로 갈라지는 스위치입니다.
        </p>
      </div>
    </section>
  );
}
