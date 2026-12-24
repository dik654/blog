import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QEC_SYNDROME_SHORT } from "./viz/syndrome.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(spread) → 3(syndrome). 숫자는 ../quantum-error-correction-surface-code.tsx 머리 주석의 공유 숫자(2026-12 기준 논문 보고값). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 좋은 물리 게이트도 1,000번에 한 번 틀리는데 계산은 10¹⁵번을 버텨야 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            RSA-2048을 인수분해하는 회로를 짜서 큐비트 수를 추정해 달라는 일을 맡았다고 해 봅시다. 2025년의 한 추정서는 Toffoli 게이트 65억 개를 쓰는 회로를 물리 큐비트 897,864개 위에서 1주일 안에 돌린다고 적었습니다. 큐비트 하나하나는 게이트마다 1,000번에 한 번 꼴로 틀린다고 가정한 계산입니다.
          </p>
          <p className="leading-7">
            그 추정서가 논리 큐비트 하나에 요구한 목표는 한 주기에 틀릴 확률 10⁻¹⁵입니다. 물리 오류 10⁻³과 목표 10⁻¹⁵ 사이는 12자릿수 차이이고, 소자를 더 잘 만든다고 메울 수 있는 간격이 아닙니다. 오류가 나도 계산 결과가 맞도록 큐비트를 여러 개로 묶는 오류 정정이 필요합니다.
          </p>
          <p className="leading-7">
            이 글은 그 묶는 방법의 가장 단순한 형태인 3큐비트 반복 부호에서 시작해 표면 부호까지 이어집니다. 먼저 <Link to="/cs/quantum/entanglement-no-cloning-teleportation">복제 불가</Link>와 <Link to="/cs/quantum/quantum-gates-and-reversible-circuits">CNOT 같은 2큐비트 게이트</Link>를 읽었다고 가정합니다. 수치는 2026-12 기준의 논문 보고값입니다.
          </p>
          <p className="leading-7">
            범위도 먼저 밝힙니다. 이 글은 논리 큐비트를 오류에서 지키며 보관하는 일까지만 다룹니다. 부호 위에서 게이트를 거는 방법, 매직 상태, 실시간 디코더의 설계, 자원 추정서를 읽는 법은 이어지는 글의 몫입니다.
          </p>
        </div>
        <ContentBoundary article="quantum-error-correction-surface-code" />
      </section>

      <section id="spread" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 복사할 수 없으니 정보를 얽힘으로 퍼뜨립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            고전 컴퓨터의 오류 정정은 같은 비트를 세 번 적고 다수결을 합니다. 양자에서는 이 방식이 세 군데에서 막힙니다. 중첩 상태는 복제할 수 없고, 값을 읽으면 중첩이 깨지며, 오류도 비트 뒤집힘 하나가 아니라 위상이 0.3도 틀어지는 식으로 연속적입니다.
          </p>
          <p className="leading-7">
            그래서 복사 대신 얽힘으로 퍼뜨립니다. 정보를 담은 큐비트 하나가 진폭 α, β로 α|0⟩+β|1⟩ 상태일 때 CNOT 두 번으로 α|000⟩+β|111⟩을 만듭니다. 셋이 똑같은 상태를 갖는 것이 아니라 셋이 함께 0이거나 함께 1인 두 덩어리의 합입니다.
          </p>
          <p className="leading-7">
            이렇게 하면 한 큐비트가 뒤집혀도 셋 중 둘은 여전히 같은 편에 있습니다. 문제는 그 뒤집힘을 어떻게 알아내느냐이고, 값을 읽으면 α와 β가 깨지므로 값 말고 다른 것을 재야 합니다.
          </p>
        </div>
      </section>

      <section id="syndrome" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 값 대신 이웃 둘이 같은지만 재서 틀린 자리를 찾습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            데이터 큐비트 사이에 보조 큐비트를 두고, 보조를 0으로 시작해 데이터 둘에서 CNOT을 한 번씩 받게 하면 보조에는 두 데이터의 패리티(같으면 0, 다르면 1)가 모입니다. 그다음 보조만 측정합니다.
          </p>
          <p className="leading-7">
            000과 111 두 덩어리에서 이웃 둘은 모두 같으므로 어느 덩어리든 답이 0입니다. 같은 답을 주는 측정은 둘 중 어느 덩어리인지, 곧 α와 β에 대해 아무것도 알려 주지 않아 중첩이 깨지지 않습니다. 이 덕분에 값은 건드리지 않고 오류만 볼 수 있습니다.
          </p>
        </div>
        <ShortExplainer spec={QEC_SYNDROME_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 장치는 연속적인 오류도 디지털로 바꿉니다. 첫 큐비트가 작은 각도 θ만큼 뒤집히는 쪽으로 기울었다면 상태는 cosθ의 안 뒤집힌 부분과 sinθ의 뒤집힌 부분의 합입니다. 보조를 재는 순간 둘 중 하나로 정해지고, 뒤집힌 쪽이 나오면 한 번 되돌리면 됩니다.
          </p>
          <p className="leading-7">
            읽는 표는 짧습니다. 신드롬 (보조1, 보조2)가 (다름, 같음)이면 1번, (다름, 다름)이면 2번, (같음, 다름)이면 3번이 뒤집혔고 (같음, 같음)이면 문제없습니다. 둘 이상이 한꺼번에 뒤집히면 이 표는 엉뚱한 큐비트를 고쳐 버립니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 3큐비트 반복 부호의 이득"
          question="물리 오류가 1%일 때와 0.1%일 때, 3큐비트 반복 부호는 얼마나 틀릴까요?"
          scope="각 큐비트가 서로 독립으로 확률 p로 뒤집힌다고 가정합니다. 보조 큐비트·CNOT·측정의 오류는 넣지 않았습니다."
          steps={[
            {
              label: "잘못 고치는 사건",
              expression: "3p²(1−p) + p³",
              result: "두 개 이상이 동시에 뒤집힘",
              reason: "하나만 뒤집혔을 때는 고쳐지므로 둘 또는 셋이 뒤집힌 경우만 남습니다. 둘이 뒤집힐 방법이 3가지입니다.",
            },
            {
              label: "p = 1%",
              expression: "3×10⁻⁴×0.99 + 10⁻⁶",
              result: "2.98×10⁻⁴ ≈ 0.03%",
              reason: "고치지 않았을 때 1%이던 오류가 약 33분의 1로 줄어듭니다.",
            },
            {
              label: "p = 0.1%",
              expression: "3×10⁻⁶×0.999 + 10⁻⁹",
              result: "약 3×10⁻⁶ = 0.0003%",
              reason: "고치지 않았을 때 0.1%이던 오류가 약 333분의 1로 줄어듭니다.",
            },
            {
              label: "규모 비교",
              expression: "3p² 대 p",
              result: "p가 작을수록 이득이 커짐",
              reason: "부호의 실패는 p의 제곱으로 줄고 원래 오류는 p로 줄어서, p가 10배 줄 때 이득이 10배 더 커집니다.",
            },
          ]}
          conclusion="p가 1%면 0.03%, 0.1%면 0.0003%로 실패가 p의 제곱을 따라 줄어듭니다."
          caveats={[
            "보조 큐비트와 측정도 틀리므로 실제로는 한 번이 아니라 계속 반복해서 재고 시간 방향으로도 비교합니다.",
            "이 부호는 비트 뒤집힘만 잡습니다. 위상 뒤집힘은 다음 절에서 봅니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 이득이 p의 제곱이라는 점이 문턱의 씨앗입니다. p가 충분히 작을 때만 묶는 편이 이기고, 묶는 크기를 키우면 이득의 지수가 커집니다. 그 전에 반복 부호가 놓친 오류부터 해결해야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
