import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import BankCoverageViz from "./viz/BankCoverageViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function BankCapacity() {
  return (
    <section id="bank-capacity" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">참조 뱅크가 몇 명을 공급하고 의도와 어떻게 저울질하는가</h2>
        <BankCoverageViz />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          문장으로 인물을 늘리기 어려우면 정체성을 이미지로 직접 넣는 길이 남는다. IP-Adapter는 텍스트용 어텐션과 이미지용 어텐션을 나눠 결합하는 방식으로 이미지 프롬프트를 받으며, 기반 모델은 고정한 채 어댑터만 붙인다.
        </p>
        <p className="leading-7">
          이때 서로 다른 인물 수의 상한은 뱅크에 든 서로 다른 얼굴의 수 K다. 100명이 필요한데 K가 50이면 아무리 뽑아도 50을 넘을 수 없고, 중복을 허용해 무작위로 뽑으면 평균은 상한보다 작다.
        </p>
      </div>

      <CalculationWalkthrough
        title="계산 장부 · 뱅크 50명에서 100장을 무작위로 뽑으면 몇 명이 나오나"
        question="서로 다른 얼굴 50장이 든 뱅크에서 중복을 허용해 100번 뽑으면, 서로 다른 인물은 평균 몇 명일까?"
        scope="설명용 가정이다. K = 50, 뽑는 횟수 100, 모든 얼굴이 같은 확률. 실제 뱅크에는 선택 규칙이 있을 수 있다."
        steps={[
          { label: "한 얼굴이 한 번도 안 뽑힐 확률", expression: "(1 − 1/50)^100", result: "0.133", reason: "0.98을 100번 곱한 값이다." },
          { label: "한 얼굴이 한 번 이상 뽑힐 확률", expression: "1 − 0.133", result: "0.867", reason: "여집합이다." },
          { label: "서로 다른 인물 수의 기댓값", expression: "50 × 0.867", result: "43.4명", reason: "얼굴마다 확률이 같으므로 K를 곱한다. 상한 50에 못 미친다." },
        ]}
        conclusion="뱅크 50명(가정)에서 중복을 허용해 100번 뽑으면 서로 다른 인물은 평균 약 43.4명이다. 필요한 인물 수보다 뱅크를 크게 잡고 중복 없이 써야 한다."
      />
      <div className={PROSE}>
        <p className="leading-7">
          그래서 뱅크에서는 중복 없이 순서대로 쓰는 방식이 낫고, 100명이 필요하면 뱅크를 100명 이상으로 키워야 한다. 뱅크가 만든 얼굴을 다시 뱅크에 넣어 키우려면 그 얼굴이 서로 달랐는지부터 판정해야 한다.
        </p>
        <p className="leading-7">
          저울에 올리는 것은 이미지 조건의 세기다. 세기를 올리면 뱅크 얼굴을 더 닮지만 의도 문장(포즈·표정·장면)을 덜 따르고, 내리면 반대가 된다. 세기를 몇 단계로 쓸어 가며 얼굴 유사도와 의도 일치도를 한 표에 놓고 원하는 교점을 고른다.
        </p>
        <p className="leading-7">
          의도 일치도는 사람이 보거나 이미지-텍스트 유사도처럼 독립된 측정으로 잰다. 뱅크를 만든 모델과 같은 모델로 재면 같은 편향이 두 번 들어간다.
        </p>
      </div>
    </section>
  );
}
