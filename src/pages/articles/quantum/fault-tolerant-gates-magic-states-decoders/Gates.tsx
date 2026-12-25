import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import SurgeryViz from "./viz/SurgeryViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(compute) → 3(surgery) → 4(wall). 숫자는 ../fault-tolerant-gates-magic-states-decoders.tsx 머리 주석(2026-12 기준 논문 보고값과 설명용 가정). */
export default function Gates() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 논리 큐비트를 잘 보관하는 것과 그 위에서 계산하는 것은 다른 문제입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            자원 추정서의 표 한 줄을 받았다고 해 봅시다. 논리 큐비트 1,537개, Toffoli 65억 개, 주기 1 마이크로초. 앞 글은 논리 큐비트 하나를 오류에서 지키는 법까지였고, 이 표는 그 1,537개가 서로 게이트를 주고받으며 65억 번 계산한다고 요구합니다.
          </p>
          <p className="leading-7">
            문제는 부호 안에 든 정보에는 물리 큐비트를 함부로 만질 수 없다는 점입니다. 하나라도 직접 건드리면 검사가 그것을 오류로 읽고 고쳐 버리거나, 건드린 오류가 부호 전체로 번집니다. 계산하려면 부호를 깨지 않는 연산 방법이 따로 있어야 합니다.
          </p>
          <p className="leading-7">
            이 글은 그 방법 셋을 순서대로 봅니다. 패치를 붙였다 떼는 격자 수술, 같은 자리 큐비트끼리 거는 횡단 게이트, 부호 안에서 못 거는 T를 매직 상태로 대신하는 방법입니다. 마지막으로 이 모든 것을 옆에서 따라가는 고전 디코더가 왜 마이크로초 예산에 묶이는지 봅니다.
          </p>
          <p className="leading-7">
            먼저 <Link to="/cs/quantum/quantum-error-correction-surface-code">표면 부호 글</Link>의 격자·거리·Λ를, <Link to="/cs/quantum/quantum-gates-and-reversible-circuits#clifford-t">게이트 글의 Clifford와 T</Link>를 읽었다고 가정합니다. 수치는 2026-12 기준 논문 보고값이고, 설명용으로 직접 세운 값에는 가정이라고 적었습니다.
          </p>
        </div>
        <ContentBoundary article="fault-tolerant-gates-magic-states-decoders" />
      </section>

      <section id="compute" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 부호 안의 큐비트에는 부호가 허락하는 연산만 걸 수 있습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표면 부호 패치 하나는 논리 큐비트 하나입니다. 패치의 정보는 데이터 큐비트 수백 개의 얽힘 전체에 분산되어 있고, 어느 한 물리 큐비트도 그 정보를 혼자 갖지 않습니다. 그래서 논리 연산은 물리 큐비트 하나하나가 아니라 패치 전체에 걸린 측정이나 같은 자리끼리의 연산으로 만듭니다.
          </p>
          <p className="leading-7">
            이 글에서 쓰는 도구는 두 종류입니다. 하나는 패치 사이의 관계(공동 패리티)를 재서 연산을 만드는 측정이고, 다른 하나는 두 패치의 같은 자리 물리 큐비트에 같은 게이트를 한꺼번에 거는 횡단 게이트입니다. 어느 쪽도 한 패치 안의 오류 하나가 다른 큐비트로 번지지 못하게 설계되어 있습니다.
          </p>
        </div>
      </section>

      <section id="surgery" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 패치를 붙였다 떼면 두 논리 큐비트의 공동 패리티가 측정됩니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            격자 수술은 이웃한 두 패치의 맞닿은 변 사이에 새 검사를 켜서 두 패치를 잠시 하나의 큰 패치로 합쳤다가, 그 검사를 끄고 다시 가르는 방법입니다. 합쳐진 동안 새로 켜진 검사의 값은 두 논리 큐비트의 Z 값이 같은지(공동 패리티)를 알려 줍니다.
          </p>
          <p className="leading-7">
            이 측정은 두 값을 각각 알려 주지 않고 같은지만 알려 줍니다. 반복 부호에서 정보를 건드리지 않고 이웃끼리 같은지만 재던 것과 같은 원리이고, 평면 칩에서 이웃끼리만 연결되어도 되는 점이 표면 부호와 잘 맞습니다. 공동 패리티 측정 몇 번을 이어 붙이면 논리 CNOT이 됩니다.
          </p>
        </div>
        <SurgeryViz />
        <CalculationWalkthrough
          title="계산 장부 · 공동 패리티가 만드는 얽힘"
          question="두 논리 큐비트가 모두 |+⟩일 때 Z 패리티를 재면 어떤 상태가 남나요?"
          scope="논리 큐비트 둘의 상태만 다루고 물리 검사는 그리지 않습니다. 합치는 시간은 거리 d 주기이고, 주기 1 µs는 2025년 추정서의 가정입니다."
          steps={[
            {
              label: "시작 상태",
              expression: "|+⟩|+⟩ = ½(|00⟩+|01⟩+|10⟩+|11⟩)",
              result: "네 칸의 진폭이 모두 ½",
              reason: "둘 다 |0⟩과 |1⟩이 같은 크기로 섞인 상태입니다. 게이트 글의 H를 건 |0⟩입니다.",
            },
            {
              label: "패리티 같음",
              expression: "|00⟩과 |11⟩만 남기고 다시 규격화",
              result: "(|00⟩+|11⟩)/√2",
              reason: "같음이 나오면 Z 값이 다른 |01⟩과 |10⟩의 진폭이 사라지고, 남은 둘로 벨 상태가 됩니다.",
            },
            {
              label: "패리티 다름",
              expression: "|01⟩과 |10⟩만 남기고 다시 규격화",
              result: "(|01⟩+|10⟩)/√2",
              reason: "다름이 나와도 얽힌 상태이고 고전 장치가 결과를 기록해 두었다가 이후 연산에서 보정합니다.",
            },
            {
              label: "걸리는 시간",
              expression: "d = 25 주기 × 1 µs",
              result: "약 25 µs(설명용 근사)",
              reason: "합친 동안 검사를 d번 반복해야 측정 오류를 거를 수 있다는 근사입니다. 정확한 주기 수는 구현에 따라 다릅니다.",
            },
          ]}
          conclusion="두 값 각각을 읽지 않고 공동 패리티만 재서 얽힘을 만들고, 이것이 논리 CNOT의 재료입니다."
          caveats={["벨 상태를 얻는 것과 CNOT 전체를 만드는 것은 다릅니다. 실제 CNOT은 보조 패치와 이어 붙인 측정 순서가 필요합니다.", "25 µs는 이 글이 세운 근사이고 논문에서 읽은 값이 아닙니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 방법의 비용은 속도입니다. 초전도 큐비트의 물리 게이트가 수십 나노초 규모인데 논리 CNOT 하나가 위 근사처럼 수십 마이크로초이면 논리 연산은 물리 연산보다 수백 배 느린 셈입니다. 자원 추정서의 벽시계 시간은 대부분 이 속도에서 나옵니다.
          </p>
        </div>
      </section>

      <section id="wall" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 횡단 게이트는 빠르지만 T는 만들지 못합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            횡단 게이트는 같은 종류의 부호 블록 둘을 겹쳐 놓고 같은 자리의 물리 큐비트끼리 게이트를 거는 방법입니다. 큐비트 하나의 오류가 한 쌍 안에서만 머물러 부호 안으로 번지지 않고, 한 주기에 끝납니다. 큐비트를 옮길 수 있는 중성 원자나 이온 장치에서 특히 쓰기 쉽습니다.
          </p>
          <p className="leading-7">
            그러나 한 부호만으로 횡단 게이트가 모든 연산을 이룰 수 없다는 정리가 알려져 있습니다. 표면 부호에서는 Clifford 연산 일부는 되고 위상을 45도 돌리는 T 게이트는 안 됩니다. 자원 추정서가 세는 Toffoli는 T 계열이라 이 벽 너머에 있습니다.
          </p>
          <p className="leading-7">
            T가 없으면 Clifford만 있는 회로가 되고, 그 회로는 고전 컴퓨터가 효율적으로 따라 계산할 수 있습니다. 양자컴퓨터가 필요한 부분이 바로 이 벽 너머라는 뜻이므로 부호 안에 T를 넣는 방법이 결함 허용 계산의 핵심 비용이 됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
