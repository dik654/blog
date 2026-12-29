import { READ, SIGN } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUBIT_PHASE_SHORT } from "./viz/phase.shorts";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(case). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 바로 재면 반반인 두 상태를 어떻게 구별할까?</h2>
        <ShortExplainer spec={QUBIT_PHASE_SHORT} />

        <div className={PROSE}>
          <p className="text-lg leading-8">
            양자 회로 두 개를 만들어 각각 큐비트 하나를 준비한 뒤 바로 측정한다고 가정하자. 각 회로를 100번씩 실행하면 어느 회로에서든 0이 50번 안팎, 1이 50번 안팎 나온다.
          </p>
          <p className="leading-7">
            두 회로가 준비한 상태를 계산해 보면 A는 (+0.71, +0.71), B는 (+0.71, −0.71)이다. 0.71은 1÷√2를 반올림한 값이다. 둘째 숫자의 부호가 다른데도 측정 결과의 비율이 같다면 그 부호는 어디에 쓰일까?
          </p>
          <p className="leading-7">
            측정하기 전에 H 게이트를 한 번 거치면 차이가 드러난다. H 게이트는 두 숫자의 합과 차를 각각 √2로 나눠 새로운 두 숫자로 바꾼다. 3절에서는 이 연산을 다른 숫자에 적용해 직접 계산한다.
          </p>
        </div>

        <div className={PROSE}>
          <p className="leading-7">
            두 상태를 바로 재면 0과 1이 반반이지만 H 게이트를 거치면 A에서는 항상 0, B에서는 항상 1이 나온다. 큐비트를 &ldquo;0과 1을 동시에 가진 것&rdquo;이라고만 외우면 이 차이를 설명하기 어렵다. 큐비트 하나를 준비할 때 쓰는 두 숫자의 역할부터 살펴보자.
          </p>
          <p className="leading-7">
            큐비트가 둘 이상 엮이는 경우는 얽힘 편에서 다룬다. 여기서 본 결과가 암호에 어떻게 쓰이는지는 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자컴퓨터와 암호 위험</Link> 글에서 이어진다.
          </p>
        </div>
        <ContentBoundary article="qubit-amplitude-phase-measurement" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 진폭은 두 개지만 한 번 측정하면 한 비트가 나온다</h2>
        <ShortExplainer spec={READ} />

        <div className={PROSE}>
          <p className="leading-7">
            큐비트 하나의 상태를 두 숫자로 적는다. 첫째 숫자는 측정 결과 0에, 둘째 숫자는 1에 대응한다. 이 두 숫자를 각각 진폭이라고 한다.
          </p>
          <p className="leading-7">
            진폭에는 음수와 복소수도 쓸 수 있다. 진폭의 크기를 제곱하면 해당 결과가 나올 확률이 된다. 예를 들어 0.8과 −0.8은 크기가 같으므로 둘 다 같은 확률을 준다.
          </p>
          <p className="leading-7">
            한 번 측정하면 0이나 1 중 하나가 나온다. 두 진폭을 그대로 읽어 낼 수는 없다. 같은 상태를 여러 번 새로 준비해 측정하면 각 결과가 나온 비율로 확률을 어림할 수 있다.
          </p>
          <p className="leading-7">
            여기서는 복소수를 &ldquo;길이와 각도를 가진 화살표&rdquo;로 생각하면 된다. 복소수가 낯설면 <Link to="/cs/ai/math-complex-numbers-oscillations#complex-plane">복소수·회전·Euler 공식</Link>의 복소평면 절을, 길이를 재는 방법이 낯설면 <Link to="/cs/ai/math-vectors-inner-products#norm">벡터·내적·norm</Link>의 길이 절을 먼저 살펴보자.
          </p>
        </div>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 진폭이 0.6과 0.8이면 확률은 36%와 64%다</h2>
        <ShortExplainer spec={SIGN} />

        <div className={PROSE}>
          <p className="leading-7">
            큐비트 하나의 상태를 (α, β)로 적자. α는 결과 0에, β는 결과 1에 대응하는 진폭이다. 0과 1이 나올 확률의 합이 1이므로 두 진폭의 크기를 제곱해 더하면 1이 돼야 한다.
          </p>
          <p className="leading-7">
            (α, β) = (0.6, 0.8)이라고 가정하자. 0.6을 제곱하면 0.36이고 0.8을 제곱하면 0.64다. 합이 1이므로 상태를 올바르게 적었다. 바로 재면 0이 나올 확률은 36%, 1이 나올 확률은 64%다.
          </p>
        </div>
        <CalculationWalkthrough
          title="(0.6, 0.8)과 (0.6, −0.8)에 H 게이트 적용하기"
          question="두 상태를 바로 재면 확률은 똑같이 36%와 64%다. H 게이트를 먼저 거치면 어떻게 달라질까?"
          scope="설명을 위한 가정이다. H 게이트는 (α, β)를 ((α+β)÷√2, (α−β)÷√2)로 바꾼다. √2는 약 1.414다. 아래에서는 계산 결과를 반올림해 적었다."
          steps={[
            {
              label: "바로 재기",
              expression: "0.6² = 0.36, 0.8² = 0.64, (−0.8)² = 0.64",
              result: "두 상태 모두 36% : 64%",
              reason: "측정 확률은 진폭 크기의 제곱이라 부호가 사라진다.",
            },
            {
              label: "첫째 상태에 H",
              expression: "((0.6+0.8)÷1.414, (0.6−0.8)÷1.414) ≈ (0.990, −0.141)",
              result: "0이 0.98, 1이 0.02",
              reason: "두 진폭을 더하면 크기가 커져 0이 나올 가능성이 커진다. 0.990² ≈ 0.98, 0.141² ≈ 0.02다.",
            },
            {
              label: "둘째 상태에 H",
              expression: "((0.6−0.8)÷1.414, (0.6+0.8)÷1.414) ≈ (−0.141, 0.990)",
              result: "0이 0.02, 1이 0.98",
              reason: "둘째 진폭이 −0.8이면 합과 차의 자리가 바뀐다. 이번에는 1이 나올 가능성이 크다.",
            },
            {
              label: "차이",
              expression: "0.98 − 0.02",
              result: "두 상태에서 0이 나올 확률의 차이는 96%포인트",
              reason: "처음에는 두 상태에서 0이 나올 확률이 같았다. H를 거치자 부호 하나가 만든 차이가 96%포인트로 드러났다.",
            },
          ]}
          conclusion="바로 재면 같은 두 상태가 H 게이트 뒤에는 98% 대 2%와 2% 대 98%로 갈린다."
          caveats={[
            "0.6과 0.8은 손으로 계산하기 쉽게 고른 가정이다. 실제 장치가 이 값을 정확히 만든다고 보장할 수는 없다.",
            "0이 나올 확률이 98%여도 100번 재서 매번 정확히 98번이 나올 필요는 없다. 실제 횟수는 기댓값인 98번 안팎에서 달라진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            진폭 앞의 마이너스 부호를 &ldquo;음수인 확률&rdquo;로 읽으면 안 된다. 부호는 다음 연산에서 두 진폭이 서로 보탤지 지울지를 가른다. 이제 방향을 둘로만 나누던 부호에서 여러 각도로 넓혀 보자.
          </p>
        </div>
      </section>
    </>
  );
}
