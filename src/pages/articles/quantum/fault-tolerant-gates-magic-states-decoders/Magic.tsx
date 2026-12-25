import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { FTQC_CONSUME_SHORT } from "./viz/consume.shorts";
import { FTQC_FACTORY_SHORT } from "./viz/factory.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(consume) → 6(distill) → 7(factory). 숫자는 ../fault-tolerant-gates-magic-states-decoders.tsx 머리 주석. */
export default function Magic() {
  return (
    <>
      <section id="consume" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. T를 직접 걸지 않고 미리 만든 매직 상태를 소비합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            T를 부호 안에서 못 건다면 T가 이미 한 번 걸린 특수한 상태를 따로 만들어 두고, 데이터와 그 상태를 Clifford 연산과 측정으로 엮어 효과를 옮깁니다. 이 특수한 상태가 매직 상태이고, 연산 하나에 상태 하나가 소모됩니다.
          </p>
          <p className="leading-7">
            매직 상태 |T⟩는 (|0⟩ + e^(iπ/4)|1⟩)/√2입니다. 데이터 a|0⟩+b|1⟩을 제어, 매직 상태를 표적으로 CNOT을 걸고 표적을 재면 두 결과 중 하나가 나옵니다. 결과가 0이면 a|0⟩+e^(iπ/4)b|1⟩, 곧 T가 걸린 상태가 데이터에 남아 있습니다.
          </p>
          <p className="leading-7">
            결과가 1이면 a가 위상 e^(iπ/4)를 받은 상태가 되어 T의 역(T†)이 걸린 것과 같습니다. 이때 S 게이트(위상 90도, Clifford)를 한 번 걸면 T와 같아지므로 고칠 수 있습니다. 확률은 반반이라 평균 절반은 보정 없이, 절반은 Clifford 보정 하나를 더해 끝납니다.
          </p>
        </div>
        <ShortExplainer spec={FTQC_CONSUME_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            중요한 점은 이 과정에서 부호 안에 걸리는 연산이 CNOT(격자 수술), 측정, S뿐이라 모두 Clifford이거나 측정이라는 것입니다. 부호가 허락하는 연산만으로 T를 얻었으므로, 어려운 일은 매직 상태 하나를 높은 품질로 만드는 일로 옮겨 갑니다. Toffoli도 전용 매직 상태를 소비하는 같은 방식으로 얻는다고 알려져 있으나, 추정서가 쓴 상태 구성은 이 글이 확인하지 못했습니다.
          </p>
        </div>
      </section>

      <section id="distill" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 품질이 낮은 상태 여럿을 모아 높은 품질 하나로 증류하거나 처음부터 키웁니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            매직 상태를 부호 안에 만드는 과정은 보호받지 못하므로 처음 품질은 물리 오류 수준(10⁻³)입니다. 계산에는 훨씬 낮은 오류가 필요하니 품질을 올려야 하고, 고전적인 방법은 증류입니다. 낮은 품질 15개를 넣어 검사를 통과하면 높은 품질 1개를 내놓는 15대1 증류가 대표적입니다.
          </p>
          <p className="leading-7">
            이 방식의 오류는 입력 오류 p의 세제곱에 비례해 줄고, 교과서의 계수는 35입니다. 이 글은 이 계수를 원문에서 직접 확인하지 못했으므로 설명용으로만 씁니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 15대1 증류 두 번"
          question="오류 10⁻³인 상태를 두 번 증류하면 오류와 입력 개수는 어떻게 되나요?"
          scope="출력 오류를 35p³으로 놓은 설명용 계산입니다. 계수 35는 교과서 값이고 이 글은 원문을 열어 확인하지 못했습니다. 증류 회로 자체의 오류와 실패로 버리는 몫은 넣지 않았습니다."
          steps={[
            {
              label: "한 번",
              expression: "35 × (10⁻³)³",
              result: "3.5×10⁻⁸",
              reason: "10⁻³이 10⁻⁹가 되고 계수 35가 곱해집니다. 입력 15개가 들었습니다.",
            },
            {
              label: "두 번",
              expression: "35 × (3.5×10⁻⁸)³",
              result: "약 1.5×10⁻²¹",
              reason: "(3.5×10⁻⁸)³ ≈ 4.3×10⁻²³에 35를 곱한 값입니다. 자릿수가 한 번에 세 배로 늘어납니다.",
            },
            {
              label: "입력 개수",
              expression: "15 × 15",
              result: "원료 225개",
              reason: "둘째 증류의 입력 15개가 각각 첫 증류의 출력 하나라서 원료가 225개 듭니다.",
            },
          ]}
          conclusion="증류는 품질을 거의 마음대로 올릴 수 있지만 원료 개수와 공간이 급히 늘어납니다."
          caveats={["한 번이면 3.5×10⁻⁸이라 10⁻¹² 목표에는 모자라고 두 번이면 지나칩니다. 실제 설계는 필요한 만큼의 목표에 맞춰 단을 고릅니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            다른 길은 재배입니다. 작은 부호에서 상태를 만들고 검사를 통과한 것만 남기며 부호를 키워 가는 방법으로, 실패하면 버리고 다시 시작합니다. 2024년 논문은 물리 오류 10⁻³에서 2×10⁻⁹까지 닿았다고 보고했고, 오류를 5×10⁻⁴로 반으로 줄이면 4×10⁻¹¹까지 내려간다고 적었습니다.
          </p>
          <p className="leading-7">
            이 두 숫자를 나누면 50배이고 노이즈가 절반이 되었으니 오류가 노이즈의 약 5.6제곱(2^5.6≈50)에 비례해 줄어든 셈입니다. 증류가 세제곱인 것과 비교하면 이 두 점만으로는 재배가 노이즈 감소에 더 민감하게 반응하는 것으로 읽힙니다. 저자들은 재배가 표면 부호 패치 하나 크기 안에서 되고 격자 수술 CNOT과 비슷한 수의 게이트를 쓴다고 적었습니다.
          </p>
          <p className="leading-7">
            그래서 2025년 RSA 추정서는 증류 대신 재배를 쓰는 쪽으로 공장의 크기를 줄여 물리 큐비트를 100만 미만으로 낮췄다고 설명합니다. 논문은 큐비트를 줄인 대가로 연산이 늘고 공장이 적어져 실행 시간이 길어졌다고 적었습니다. 이 거래는 18편에서 추정서를 읽을 때 다시 나옵니다.
          </p>
        </div>
      </section>

      <section id="factory" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 계산의 속도는 매직 상태 공장이 얼마나 빨리 상태를 내놓느냐가 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            공장은 계산 영역 옆에서 매직 상태를 만들어 내보내는 구역입니다. 계산이 T나 Toffoli를 만날 때마다 상태 하나를 가져가므로, 공장이 못 대면 계산은 기다립니다.
          </p>
        </div>
        <ShortExplainer spec={FTQC_FACTORY_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 공장 몇 개가 필요한가"
          question="Toffoli 65억 개를 12시간 남짓에 끝내려면 공장이 몇 개 필요한가요?"
          scope="2025년 추정서가 보고한 Toffoli 6.5×10⁹개와 한 번 실행 12.07시간을 씁니다. 공장 하나가 25 µs마다 상태 하나를 낸다는 값은 이 글의 설명용 가정이고 논문 값이 아닙니다."
          steps={[
            {
              label: "총 시간",
              expression: "12.07시간 × 3,600",
              result: "43,452초",
              reason: "한 번 실행이 약 12시간이라는 추정서의 본문 값입니다.",
            },
            {
              label: "필요 공급률",
              expression: "6.5×10⁹ ÷ 43,452초",
              result: "초당 약 1.5×10⁵개(6.7 µs마다 하나)",
              reason: "Toffoli 하나가 상태 하나라고 가정하고 평균 소비 속도를 구합니다.",
            },
            {
              label: "공장 하나",
              expression: "1 ÷ 25 µs",
              result: "초당 40,000개(가정)",
              reason: "가정한 공장 하나의 최대 출력입니다.",
            },
            {
              label: "공장 수",
              expression: "1.5×10⁵ ÷ 4×10⁴ = 3.7",
              result: "4개 이상",
              reason: "올림해 4개입니다. 공장이 하나뿐이면 같은 계산이 4배 가까이 길어집니다.",
            },
          ]}
          conclusion="계산에 필요한 연산 수와 원하는 시간이 정해지면 필요한 공장 수가 따라 나옵니다."
          caveats={["Toffoli 하나가 상태 하나인지, 공장 출력이 얼마인지는 설계마다 달라 이 값은 자릿수를 보기 위한 것입니다.", "논문이 적은 공장 개수와 출력 간격은 본문 뒷부분을 읽지 못해 쓰지 않았습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산이 보여 주는 구조는 단순합니다. 공장을 늘리면 시간이 줄고 큐비트가 늘며, 공장을 줄이면 반대가 됩니다. 2025년 추정서가 2019년 추정서(약 8시간)보다 실행이 길어진 주된 이유로 Toffoli 증가와 공장 감소를 든 것이 이 거래입니다.
          </p>
        </div>
      </section>
    </>
  );
}
