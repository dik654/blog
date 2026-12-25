import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import BankCoverageViz from "./viz/BankCoverageViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function BankCapacity() {
  return (
    <section id="bank-capacity" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">참조 뱅크가 몇 명을 공급하고 의도와 어떻게 저울질하는가</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          문장으로 인물을 늘리기 어려우면 정체성을 이미지로 직접 넣는 길이 남습니다. IP-Adapter는 텍스트용 어텐션과 이미지용 어텐션을 분리한 결합 방식으로 이미지 프롬프트를 받고, 기반 모델은 고정한 채 어댑터만 붙입니다.
        </p>
        <p className="leading-7">
          이때 서로 다른 인물 수의 상한은 뱅크에 든 서로 다른 얼굴 수 K입니다. 100명이 필요한데 K가 50이면 아무리 뽑아도 50을 넘을 수 없고, 뽑는 방식이 무작위이면 상한에도 못 미칩니다.
        </p>
      </div>
      <BankCoverageViz />

      <CalculationWalkthrough
        title="계산 장부 · 뱅크 50명에서 100장을 무작위로 뽑으면 몇 명이 나오나"
        question="서로 다른 얼굴 50장이 든 뱅크에서 중복을 허용해 100번 뽑으면 서로 다른 인물은 평균 몇 명인가요?"
        scope="설명용 가정입니다. K = 50, 뽑는 횟수 100, 모든 얼굴이 같은 확률. 실제 뱅크는 선택 규칙이 있을 수 있습니다."
        steps={[
          { label: "한 얼굴이 한 번도 안 뽑힐 확률", expression: "(1 − 1/50)^100", result: "0.133", reason: "0.98를 100번 곱한 값입니다." },
          { label: "한 얼굴이 한 번 이상 뽑힐 확률", expression: "1 − 0.133", result: "0.867", reason: "여집합입니다." },
          { label: "서로 다른 인물 수의 기댓값", expression: "50 × 0.867", result: "43.4명", reason: "얼굴마다 확률이 같으므로 K에 곱합니다. 상한 50에 못 미칩니다." },
        ]}
        conclusion="뱅크 50명(가정)에서 100번 무작위로 뽑으면 약 43.4명입니다. 필요한 인물 수보다 뱅크를 크게 잡고 중복 없이 써야 합니다."
      />
      <div className={PROSE}>
        <p className="leading-7">
          그래서 뱅크에서는 중복 없이 순서대로 쓰는 방식이 낫고, 100명이 필요하면 뱅크를 100명 이상으로 키워야 합니다. 뱅크가 만든 얼굴을 다시 뱅크에 넣어 키우면 그 얼굴이 서로 달랐는지 먼저 판정해야 합니다.
        </p>
        <p className="leading-7">
          저울은 이미지 조건의 세기입니다. 세기를 올리면 뱅크 얼굴을 더 닮지만 의도 문장(포즈·표정·장면)을 덜 따르고, 내리면 반대입니다. 세기를 몇 단계로 쓸어 가며 얼굴 유사도와 의도 일치도를 한 표에 놓고 원하는 교점을 고릅니다.
        </p>
        <p className="leading-7">
          의도 일치도는 사람이 보거나, 이미지-텍스트 유사도처럼 독립된 측정으로 잽니다. 뱅크를 만든 모델과 같은 모델로 재면 같은 편향이 두 번 들어갑니다.
        </p>
      </div>
    </section>
  );
}
