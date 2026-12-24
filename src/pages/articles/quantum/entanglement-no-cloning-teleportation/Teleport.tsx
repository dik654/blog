import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TELEPORT_SHORT } from "./viz/teleport.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(teleport). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Teleport() {
  return (
    <section id="teleport" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">9. 텔레포테이션: 벨 쌍 하나와 고전 2비트로 큐비트 하나를 옮깁니다</h2>
      <div className={PROSE}>
        <p className="leading-7">
          복제는 안 되지만 이동은 됩니다. 원본이 사라지는 대신 같은 상태가 다른 곳에 나타나게 하는 방법이 텔레포테이션이고, 필요한 재료는 미리 나눠 가진 벨 쌍 하나와 고전 비트 2개입니다. 양자 채널 없이도 옮길 수 있다는 점이 핵심입니다.
        </p>
        <p className="leading-7">
          보내는 쪽은 옮길 큐비트에서 자기 벨 쌍 반쪽으로 CNOT을 걸고, 옮길 큐비트에 H를 건 뒤 두 큐비트를 함께 잽니다. 결과는 두 비트이고 이 둘이 받는 쪽이 어떤 보정을 할지 정합니다.
        </p>
      </div>
      <ShortExplainer spec={TELEPORT_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          받는 쪽의 규칙은 간단합니다. 반쪽 큐비트의 측정 결과가 1이면 X를 걸고, 옮긴 큐비트의 측정 결과가 1이면 그다음에 Z를 겁니다. 네 개의 결과가 각각 ¼ 확률로 나오고 이 확률은 옮기는 상태와 무관합니다. 보내는 쪽이 얻은 두 비트만 봐서는 옮긴 상태를 알 수 없습니다.
        </p>
      </div>
      <CalculationWalkthrough
        title="계산 장부 · 상태 (0.6, 0.8)을 옮기는 경우"
        question="공동 측정 결과가 11일 때 받는 쪽 큐비트는 어떤 상태이고, 보정 뒤에는 어떻게 되나요?"
        scope="설명용 가정입니다. 옮길 상태는 (α, β) = (0.6, 0.8)이고 벨 쌍은 (00+11)÷√2입니다. 결과 두 비트는 (옮긴 큐비트의 결과, 반쪽의 결과) 순서로 적습니다. 상태 표기 (x, y)는 0과 1의 진폭입니다."
        steps={[
          {
            label: "결과별 받는 쪽 상태",
            expression: "00 → (α, β), 01 → (β, α), 10 → (α, −β), 11 → (−β, α)",
            result: "11이면 (−0.8, 0.6)",
            reason: "CNOT과 H 뒤에 표를 결과별로 묶으면 받는 쪽 큐비트에 남는 진폭이 이 네 개로 갈립니다.",
          },
          {
            label: "결과가 나올 확률",
            expression: "각 결과 ¼",
            result: "네 결과 모두 25%",
            reason: "네 경우의 크기가 모두 같아서, 옮기는 상태의 α와 β를 몰라도 결과는 무작위입니다.",
          },
          {
            label: "보정 X",
            expression: "반쪽의 결과가 1이므로 (−0.8, 0.6)의 두 진폭을 맞바꿈",
            result: "(0.6, −0.8)",
            reason: "X는 0과 1의 진폭을 맞바꾸는 연산입니다.",
          },
          {
            label: "보정 Z",
            expression: "옮긴 큐비트의 결과가 1이므로 1의 진폭 부호를 뒤집음",
            result: "(0.6, 0.8)",
            reason: "Z는 1의 진폭의 부호만 바꿉니다. 처음 상태가 돌아옵니다.",
          },
          {
            label: "보정 전 받는 쪽만 재면",
            expression: "(0.36 + 0.64 + 0.36 + 0.64) ÷ 4",
            result: "0이 나올 확률 0.5",
            reason: "네 결과의 상태를 섞어 평균하면 반반이라, 비트가 오기 전에는 받는 쪽이 정보를 얻지 못합니다.",
          },
        ]}
        conclusion="공동 측정 결과 11에서 (−0.8, 0.6)이 되고 X와 Z를 걸면 (0.6, 0.8)이 돌아옵니다."
        caveats={[
          "결과 두 비트는 순서가 있는 약속입니다. 어느 비트가 X이고 어느 비트가 Z인지는 구현마다 정해야 합니다.",
          "보정 뒤의 상태가 정확히 같다는 것은 이상적인 게이트를 가정한 것이며 실제 장치에서는 오류가 섞입니다.",
        ]}
      />
      <div className={PROSE}>
        <p className="leading-7">
          이것이 복제 불가와 부딪치지 않는 이유는 보내는 쪽의 공동 측정이 원본을 지우기 때문입니다. 상태는 한 곳에서 사라지고 다른 곳에서 나타나므로 두 곳에 동시에 있는 순간이 없습니다. 보낸 정보량으로 따져도, 연속적인 진폭 두 개를 고전 2비트만으로 보낸 것이 아니라 나머지 정보를 미리 나눠 가진 얽힘이 실어 나른 것입니다.
        </p>
        <p className="leading-7">
          빛보다 빠르게 전해지지도 않습니다. 2비트가 고전 채널로 도착하기 전의 받는 쪽 큐비트는 네 상태가 섞인 반반일 뿐이어서, 보정이 끝나야만 원래 상태가 됩니다.
        </p>
        <p className="leading-7">
          이 방법은 큐비트를 직접 보내기 어려운 곳에서 쓰입니다. 오류 정정 계산에서 특수한 상태를 게이트에 소비하는 방식과, 얽힘을 이어 붙여 거리를 늘리는 중계기의 바탕입니다. 이 글은 입력(벨 쌍과 2비트)과 출력(같은 상태)과 소모품(벨 쌍)까지만 다룹니다.
        </p>
      </div>
    </section>
  );
}
