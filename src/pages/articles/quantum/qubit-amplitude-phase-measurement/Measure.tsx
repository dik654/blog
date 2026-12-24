import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(basis) → 5(collapse). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Measure() {
  return (
    <>
      <section id="basis" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 기저를 바꿔 재기: 재기 전에 구를 돌립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            측정 장치는 보통 한 방향만 읽습니다. 0과 1을 구분하는 북극과 남극의 축이 그 방향이고, 이 축 위의 두 상태를 기준 상태라는 뜻에서 기저라 부릅니다. 다른 방향을 읽고 싶으면 장치를 바꾸는 대신 상태를 돌립니다.
          </p>
          <p className="leading-7">
            적도 앞뒤 점을 구별하고 싶다면 H 게이트로 구를 돌려 앞뒤 축을 북남 축에 눕힌 뒤 재면 됩니다. 앞 절들의 &ldquo;H 뒤에 재기&rdquo;가 바로 앞뒤 축으로 재는 일이었습니다. 어느 축으로 재느냐가 어느 정보를 꺼내느냐를 정합니다.
          </p>
          <p className="leading-7">
            확률은 화살표 끝이 고른 축 위에서 얼마나 높은지로 정해집니다. 높이를 z라 하면 북극 쪽 결과의 확률은 (1+z)÷2입니다. 북극에서 60도 내려온 점이면 z는 cos 60도, 즉 0.5이므로 확률은 0.75이고, 처음 식 cos²(θ÷2)와 같은 값입니다.
          </p>
          <p className="leading-7">
            한 번 재서는 이 확률을 알 수 없습니다. 같은 상태를 N번 준비해 재면 0의 비율은 실제 확률 p 주변에서 √(p(1−p)÷N)만큼 흔들립니다. p가 0.75이고 N이 100이면 흔들림은 약 0.043이라 &ldquo;75% 안팎, 4%포인트 정도 오차&rdquo;로 읽습니다.
          </p>
        </div>
      </section>

      <section id="collapse" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 재고 나면 무엇이 남나: 한 번 재면 상태가 바뀝니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            측정은 읽기만 하는 연산이 아닙니다. 확률에 따라 결과 하나를 내놓고, 큐비트는 그 결과에 해당하는 상태로 바뀝니다. 0이 나왔으면 북극에, 1이 나왔으면 남극에 떨어지고, 이어서 같은 축으로 다시 재면 같은 결과가 나옵니다.
          </p>
          <p className="leading-7">
            그러면 앞뒤 축에 있던 정보는 어떻게 될까요. 아래 계산이 보이듯 북남 축으로 한 번 재는 순간 앞뒤 축의 정보가 지워집니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 상태 A를 중간에 한 번 재면"
          question="항상 0이 나오던 상태 A(H 뒤에 재면)를, H 앞에서 한 번 재고 나면 결과가 어떻게 달라지나요?"
          scope="설명용 가정입니다. 상태 A는 (0.71, 0.71)이고 H 게이트는 합과 차를 √2로 나눕니다. 중간 측정은 북남 축으로 한 번 재는 것입니다."
          steps={[
            {
              label: "중간에 재지 않을 때",
              expression: "H(0.71, 0.71) = ((0.71+0.71)÷1.414, 0) = (1, 0)",
              result: "항상 0",
              reason: "두 진폭의 같은 부호가 더해져 0 쪽에 몰립니다.",
            },
            {
              label: "중간에 재면 결과는",
              expression: "0.71² ≈ 0.5, 0.71² ≈ 0.5",
              result: "0 또는 1이 반반",
              reason: "북남 축으로 재면 둘 중 하나가 무작위로 정해집니다.",
            },
            {
              label: "0이 나온 경우",
              expression: "상태는 (1, 0)으로 바뀌고 H를 걸면 (0.71, 0.71)",
              result: "다시 재면 반반",
              reason: "재고 난 상태는 북극이고 북극은 앞뒤 축에서 반반입니다.",
            },
            {
              label: "1이 나온 경우",
              expression: "상태는 (0, 1)이고 H를 걸면 (0.71, −0.71)",
              result: "다시 재면 반반",
              reason: "남극도 앞뒤 축에서 반반이라 처음의 규칙성이 어느 쪽으로도 남지 않습니다.",
            },
          ]}
          conclusion="중간에 재지 않으면 항상 0이던 결과가, 한 번 재고 나면 반반이 됩니다."
          caveats={[
            "측정이 상태를 바꾸는 것은 의식 때문이 아니라 큐비트가 측정 장치와 얽혀 고전 신호를 내는 물리 과정이기 때문입니다.",
            "환경이 원치 않게 큐비트를 건드리는 일도 같은 효과이고, 이를 결어긋남이라 부릅니다. 오류 정정이 막아야 하는 것이 이것입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 성질이 보안과 계산 양쪽의 바탕입니다. 몰래 재면 흔적이 남는다는 점은 <Link to="/cs/crypto/quantum-key-distribution">양자 키 분배</Link>가 쓰는 원리이고, 큐비트를 재서 상태를 알아내 복사할 수 없다는 점은 다음 글의 복제 불가로 이어집니다.
          </p>
          <p className="leading-7">
            이 장 전체를 한 줄로 줄이면 이렇습니다. 상태는 크기와 위상을 가진 진폭 두 개이고, 측정은 고른 축에서 크기의 제곱만 읽으며, 읽고 나면 그 축 위의 한 점만 남습니다. 위상은 읽히지 않는 대신 다음 게이트에서 쓰입니다.
          </p>
        </div>
      </section>
    </>
  );
}
