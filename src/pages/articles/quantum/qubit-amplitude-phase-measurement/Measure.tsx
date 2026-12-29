import ShortExplainer from "@/components/viz/ShortExplainer";
import { AXIS, FIRST } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(basis) → 5(collapse). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Measure() {
  return (
    <>
      <section id="basis" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 측정할 기저를 바꾸려면 상태를 먼저 돌린다</h2>
        <ShortExplainer spec={AXIS} />

        <div className={PROSE}>
          <p className="leading-7">
            측정 장치는 보통 북극의 0과 남극의 1을 구별한다. 이렇게 기준이 되는 두 상태를 한데 묶어 기저라고 부른다. 다른 방향을 읽고 싶으면 측정하기 전에 상태를 돌린다.
          </p>
          <p className="leading-7">
            적도 앞뒤의 점을 구별하려면 H 게이트로 앞뒤 축을 북남 축에 맞춰 놓고 잰다. 지금까지 H를 거쳐 측정한 것은 앞뒤 축을 기준으로 잰 셈이다. 측정 방향을 고르면 어떤 정보를 꺼낼지도 정해진다.
          </p>
          <p className="leading-7">
            화살표 끝을 측정 축에 비췄을 때의 높이를 z라고 하자. 북극 쪽 결과가 나올 확률은 (1+z)÷2다. 북극에서 60도 내려온 점은 z가 cos 60도, 곧 0.5다. 따라서 확률은 0.75다. 6절의 cos²(θ÷2)로 계산해도 같은 값이 나온다.
          </p>
          <p className="leading-7">
            같은 상태를 N번 새로 준비해 재면 0이 나온 비율은 실제 확률 p 주변에서 흔들린다. 이 비율의 표준편차는 √(p(1−p)÷N)이다. p가 0.75이고 N이 100이면 약 0.043이다. 75% 안팎에서 흔들리는 정도가 약 4%포인트라는 뜻이다. 한 번 재서는 확률을 알 수 없다.
          </p>
        </div>
      </section>

      <section id="collapse" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. H 게이트 앞에서 한 번 더 재면 상태가 바뀐다</h2>
        <ShortExplainer spec={FIRST} />

        <div className={PROSE}>
          <p className="leading-7">
            이상적인 측정에서 결과 하나가 나오면 큐비트도 측정한 축 위의 해당 상태로 바뀐다. 북남 축으로 재서 0이 나오면 북극에, 1이 나오면 남극에 놓인다. 중간에 다른 연산이 없다면 같은 축으로 다시 재도 같은 결과가 나온다.
          </p>
          <p className="leading-7">
            처음에 A와 B를 구별해 주던 앞뒤 축의 정보는 어떻게 될까? 북남 축으로 한 번 측정하면 그 차이가 사라진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="상태 A를 중간에 한 번 측정하기"
          question="상태 A에 H를 적용하고 재면 항상 0이 나온다. H 앞에서 한 번 더 재면 어떻게 달라질까?"
          scope="설명을 위한 가정이다. 상태 A를 반올림해 (0.71, 0.71)로 적었다. H 게이트는 합과 차를 √2로 나눈다. 중간에 북남 축으로 한 번 측정한다고 하자."
          steps={[
            {
              label: "중간에 재지 않을 때",
              expression: "H(0.71, 0.71) ≈ ((0.71+0.71)÷1.414, 0) ≈ (1, 0)",
              result: "항상 0",
              reason: "두 진폭의 같은 부호가 더해져 0 쪽에 몰린다.",
            },
            {
              label: "중간에 재면 결과는",
              expression: "0.71² ≈ 0.5, 0.71² ≈ 0.5",
              result: "0 또는 1이 반반",
              reason: "북남 축으로 재면 둘 중 하나가 무작위로 정해진다.",
            },
            {
              label: "0이 나온 경우",
              expression: "상태는 (1, 0)으로 바뀌고 H를 걸면 (0.71, 0.71)",
              result: "다시 재면 반반",
              reason: "재고 난 상태는 북극이고 북극은 앞뒤 축에서 반반이다.",
            },
            {
              label: "1이 나온 경우",
              expression: "상태는 (0, 1)이고 H를 걸면 (0.71, −0.71)",
              result: "다시 재면 반반",
              reason: "남극도 앞뒤 축에서 반반이라 처음의 규칙성이 어느 쪽으로도 남지 않는다.",
            },
          ]}
          conclusion="중간에 재지 않으면 항상 0이던 결과가, 한 번 재고 나면 반반이 된다."
          caveats={[
            "큐비트가 측정 장치와 얽혀 고전 신호를 내는 과정에서 상태가 바뀐다. 이 변화는 관찰자의 의식과 무관하다.",
            "환경과 원치 않게 얽히면 위상 정보가 흐려지는 결어긋남이 생긴다. 오류 정정이 다뤄야 하는 현상이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            계산 도중에 재면 원래 상태의 정보가 사라질 수 있다. <Link to="/cs/crypto/quantum-key-distribution">양자 키 분배</Link>는 도중에 측정한 흔적이 남을 수 있다는 성질을 이용한다. 한 번 재서 원래 상태를 알아내 그대로 복사할 수 없다는 점은 얽힘 편의 복제 불가 원리로 이어진다.
          </p>
          <p className="leading-7">
            큐비트 하나의 순수 상태는 크기와 위상을 지닌 두 진폭으로 적는다. 측정 축을 고르면 각 진폭의 크기를 제곱한 값이 결과의 확률이 된다. 한 번 재고 나면 그 축 위의 한 점이 남는다. 두 진폭의 상대 위상이 궁금하다면 측정 전에 게이트로 확률의 차이를 만들어야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
