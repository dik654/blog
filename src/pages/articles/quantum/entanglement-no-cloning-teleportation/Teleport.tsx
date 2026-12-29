import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TELEPORT_SHORT } from "./viz/teleport.shorts";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(teleport). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Teleport() {
  return (
    <section id="teleport" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">9. 벨 쌍 하나와 고전 2비트로 큐비트 하나의 상태를 옮긴다</h2>
      <ShortExplainer spec={TELEPORT_SHORT} />

      <div className={PROSE}>
        <p className="leading-7">
          한쪽의 큐비트가 원래 상태를 잃고 다른 쪽의 큐비트가 그 상태를 이어받게 하는 방법을 텔레포테이션이라고 한다. 두 사람이 벨 쌍 하나를 미리 나눠 가졌다면 옮길 큐비트를 양자 채널로 직접 보낼 필요가 없다. 그 뒤에 건너가는 정보는 고전 비트 2개다.
        </p>
        <p className="leading-7">
          보내는 쪽은 옮길 큐비트를 기준으로 자기 몫의 벨 쌍에 CNOT을 건다. 이어서 옮길 큐비트에 H를 걸고 두 큐비트를 함께 잰다. 받는 쪽은 이때 나온 두 비트로 어떤 보정을 할지 정한다.
        </p>
      </div>

      <div className={PROSE}>
        <p className="leading-7">
          결과를 (옮길 큐비트, 벨 쌍의 반쪽) 순서로 적자. 받는 쪽은 둘째 비트가 1이면 X를 걸고, 그다음 첫째 비트가 1이면 Z를 건다. 네 결과는 각각 ¼의 확률로 나온다. 어떤 상태를 옮기든 확률은 같으므로 두 비트를 읽어도 원래 진폭을 알 수 없다.
        </p>
      </div>
      <CalculationWalkthrough
        title="계산 장부 · 상태 (0.6, 0.8)을 옮기는 과정"
        question="공동 측정 결과가 11일 때 받는 쪽의 큐비트는 보정 전후에 어떻게 달라질까?"
        scope="옮길 상태를 (α, β) = (0.6, 0.8)로, 벨 쌍을 (00+11)÷√2로 가정한다. 결과는 (옮길 큐비트의 값, 벨 쌍 반쪽의 값) 순으로 적는다. 상태 (x, y)에서 x는 0의 진폭, y는 1의 진폭이다."
        steps={[
          {
            label: "결과별 받는 쪽 상태",
            expression: "00 → (α, β), 01 → (β, α), 10 → (α, −β), 11 → (−β, α)",
            result: "11이면 (−0.8, 0.6)",
            reason: "CNOT과 H를 차례로 건 뒤 표를 공동 측정 결과별로 묶으면 받는 쪽에 남는 진폭이 네 가지로 나뉜다.",
          },
          {
            label: "결과가 나올 확률",
            expression: "각 결과 ¼",
            result: "네 결과 모두 25%",
            reason: "네 경우의 확률이 모두 같다. 입력 α와 β가 어떻게 달라져도 어느 결과가 나올지는 알 수 없다.",
          },
          {
            label: "보정 X",
            expression: "둘째 비트가 1이므로 (−0.8, 0.6)의 두 진폭을 맞바꾼다",
            result: "(0.6, −0.8)",
            reason: "X는 0과 1의 진폭을 맞바꾼다.",
          },
          {
            label: "보정 Z",
            expression: "첫째 비트가 1이므로 1의 진폭에 붙은 부호를 바꾼다",
            result: "(0.6, 0.8)",
            reason: "Z는 1의 진폭에 붙은 부호만 바꾼다. 이제 원래 상태와 같다.",
          },
          {
            label: "보정 전 받는 쪽만 재면",
            expression: "(0.36 + 0.64 + 0.36 + 0.64) ÷ 4",
            result: "0이 나올 확률 0.5",
            reason: "2비트가 도착하기 전에는 네 경우를 구별할 수 없다. 네 확률의 평균은 0.5라서 받는 쪽은 원래 상태에 관해 아무것도 알 수 없다.",
          },
        ]}
        conclusion="공동 측정에서 11이 나오면 받는 쪽에 (−0.8, 0.6)이 남는다. X를 거쳐 (0.6, −0.8)이 되고 Z를 거치면 (0.6, 0.8)로 돌아온다."
        caveats={[
          "두 비트의 순서는 약속이다. 구현할 때 어느 비트로 X와 Z를 각각 정할지 맞춰 둬야 한다.",
          "보정 뒤에 원래 상태와 정확히 같아지는 것은 이상적인 게이트를 가정한 결과다. 실제 장치에서는 오류가 생길 수 있다.",
        ]}
      />
      <div className={PROSE}>
        <p className="leading-7">
          보내는 쪽이 두 큐비트를 함께 잴 때 원래 상태가 사라지므로 양쪽에 원본과 복사본이 동시에 남지 않는다. 고전 2비트는 보정 방법을 알려 줄 뿐 연속적인 두 진폭의 값을 담지 않는다. 그래도 상태를 복원할 수 있는 이유는 미리 나눠 가진 얽힘을 함께 쓰기 때문이다.
        </p>
        <p className="leading-7">
          고전 채널로 2비트가 도착하기 전에는 받는 쪽에서 네 상태를 구별하지 못한다. 어느 방향으로 재도 두 값이 반반으로 나온다. 두 비트를 받아 필요한 보정을 마쳐야 상태를 복원할 수 있으므로 빛보다 빨리 전달할 수 없다.
        </p>
        <p className="leading-7">
          이 방법은 큐비트를 직접 보내기 어려울 때 쓰인다. 오류를 정정하며 계산할 때 특수한 상태를 소모해 게이트를 구현하는 방법에도, 얽힘을 이어 통신 거리를 늘리는 중계기에도 이 원리가 쓰인다. 여기서는 벨 쌍 하나를 소모하고 고전 2비트를 보내 같은 상태를 얻는 과정까지 다룬다.
        </p>
      </div>
    </section>
  );
}
