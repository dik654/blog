import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUBIT_PHASE_SHORT } from "./viz/phase.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(case). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 바로 재면 똑같은 두 상태가 있습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            양자 프로그래밍 도구로 회로 두 개를 만들어 각각 큐비트 하나를 준비하고 바로 측정했다고 해 봅시다(설명용으로 구성한 사례입니다). 두 회로 모두 100번 돌리면 0이 50번 안팎, 1이 50번 안팎 나옵니다.
          </p>
          <p className="leading-7">
            그런데 상태를 출력해 보면 숫자가 다릅니다. 한쪽은 (+0.71, +0.71)이고 다른 쪽은 (+0.71, −0.71)입니다. 측정 결과가 같은데 상태가 다르다면 그 차이는 어디에 쓰이는 걸까요.
          </p>
          <p className="leading-7">
            그림은 측정 앞에 H 게이트라는 연산을 하나 끼워 보는 실험입니다. H 게이트는 두 숫자의 합과 차를 새 숫자로 삼는 연산이고, 정확한 식은 3절에서 계산합니다. 먼저 결과만 따라가 보세요.
          </p>
        </div>
        <ShortExplainer spec={QUBIT_PHASE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 반반이던 두 상태가 H 게이트 뒤에는 항상 0과 항상 1로 갈렸습니다. 큐비트를 &ldquo;0과 1을 동시에 가진 것&rdquo;이라고만 외우면 이 차이가 설명되지 않습니다. 이 장은 그 차이를 만든 숫자의 정체를 큐비트 하나로 좁혀 따라갑니다.
          </p>
          <p className="leading-7">
            범위도 밝혀 둡니다. 여기서는 큐비트 하나만 다루고, 둘 이상이 엮이는 일은 다음 글이 맡습니다. 이 글의 결과가 암호에 어떻게 닿는지는 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자컴퓨터와 암호 위험</Link> 글이 다룹니다.
          </p>
        </div>
        <ContentBoundary article="qubit-amplitude-phase-measurement" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 큐비트 하나는 숫자 두 개이고, 재면 비트 하나가 나옵니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            장치 안을 열지 않고 입출력만 보면 큐비트는 단순합니다. 준비할 때 넣는 것은 숫자 두 개이고, 측정할 때 나오는 것은 0 또는 1 하나입니다. 숫자 두 개는 각각 0이 나올 가능성과 1이 나올 가능성에 대응합니다.
          </p>
          <p className="leading-7">
            이 두 숫자를 진폭이라 부릅니다. 진폭은 확률 자체가 아니라 제곱해서 확률을 만드는 재료이고, 그래서 음수나 복소수도 될 수 있습니다. 이 점이 보통의 확률 분포와 가장 크게 다릅니다.
          </p>
          <p className="leading-7">
            측정은 한 번에 비트 하나만 꺼냅니다. 숫자 두 개가 들어 있어도 읽을 수 있는 것은 0 또는 1 하나이므로, 확률을 알아내려면 같은 상태를 여러 번 준비해 반복해서 재야 합니다.
          </p>
          <p className="leading-7">
            복소수가 낯설다면 <Link to="/cs/ai/math-complex-numbers-oscillations#complex-plane">복소수·회전·Euler 공식</Link>의 복소평면 절을, 길이를 재는 방법이 낯설다면 <Link to="/cs/ai/math-vectors-inner-products#norm">벡터·내적·norm</Link>의 길이 절을 먼저 보세요. 이 글은 복소수를 &ldquo;길이와 각도를 가진 화살표&rdquo;로만 씁니다.
          </p>
        </div>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 진폭 두 개와 확률: 0.6과 0.8이면 36%와 64%입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트 하나의 상태는 숫자 쌍 (α, β)입니다. α는 0이 나올 진폭이고 β는 1이 나올 진폭이며, 조건은 두 진폭의 크기를 제곱해 더하면 1이라는 것 하나뿐입니다. 이 조건은 확률의 합이 1이어야 한다는 요구와 같습니다.
          </p>
          <p className="leading-7">
            작은 예로 (α, β) = (0.6, 0.8)을 잡습니다(가정). 0.6의 제곱 0.36과 0.8의 제곱 0.64를 더하면 1이므로 올바른 상태이고, 측정하면 0이 36%, 1이 64%로 나옵니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 진폭 (0.6, 0.8)과 (0.6, −0.8)에 H 게이트를 걸면"
          question="두 상태는 바로 재면 같은 36%와 64%인데, H 게이트를 먼저 걸면 결과가 어떻게 달라지나요?"
          scope="설명용 가정입니다. H 게이트는 (α, β)를 ((α+β)÷√2, (α−β)÷√2)로 바꾸는 연산이고 √2는 약 1.414입니다. 숫자는 모두 손으로 검산할 수 있습니다."
          steps={[
            {
              label: "바로 재기",
              expression: "0.6² = 0.36, 0.8² = 0.64, (−0.8)² = 0.64",
              result: "두 상태 모두 36% : 64%",
              reason: "측정 확률은 진폭 크기의 제곱이라 부호가 사라집니다.",
            },
            {
              label: "첫째 상태에 H",
              expression: "((0.6+0.8)÷1.414, (0.6−0.8)÷1.414) = (0.990, −0.141)",
              result: "0이 0.98, 1이 0.02",
              reason: "두 진폭이 같은 방향으로 더해져 0 쪽으로 몰립니다. 0.990² ≈ 0.98, 0.141² ≈ 0.02입니다.",
            },
            {
              label: "둘째 상태에 H",
              expression: "((0.6−0.8)÷1.414, (0.6+0.8)÷1.414) = (−0.141, 0.990)",
              result: "0이 0.02, 1이 0.98",
              reason: "−0.8의 부호 하나가 합과 차의 자리를 바꿔 1 쪽으로 몰립니다.",
            },
            {
              label: "차이",
              expression: "0.98 − 0.02",
              result: "확률이 96%포인트 뒤바뀜",
              reason: "처음 확률은 같았는데 부호 하나가 다음 연산 뒤의 확률을 완전히 바꿨습니다.",
            },
          ]}
          conclusion="바로 재면 같은 두 상태가 H 게이트 뒤에는 98% 대 2%와 2% 대 98%로 갈립니다."
          caveats={[
            "0.6과 0.8은 계산이 깔끔해지도록 고른 가정이고, 장치가 이 값을 정확히 만든다는 뜻이 아닙니다.",
            "실제로는 100번을 재도 98번이 정확히 나오지 않고 반올림한 기댓값 근처에서 흔들립니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 진폭의 부호는 &ldquo;음수인 확률&rdquo;이 아니라 다음 연산에서 더해질지 지워질지를 정하는 정보입니다. 부호는 각도의 가장 단순한 경우일 뿐이고, 다음 절은 이 각도를 연속값으로 넓힙니다.
          </p>
        </div>
      </section>
    </>
  );
}
