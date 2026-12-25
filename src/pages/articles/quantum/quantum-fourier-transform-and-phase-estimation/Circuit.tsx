import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PHASE_READOUT_SHORT } from "./viz/phase-readout.shorts";
import PhaseReadoutSpreadViz from "./viz/PhaseReadoutSpreadViz";
import QftCircuitViz from "./viz/QftCircuitViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: B(circuit) → 5(phase-estimation) → 6(precision). 숫자는 ../quantum-fourier-transform-and-phase-estimation.tsx 머리 주석. */
export default function Circuit() {
  return (
    <>
      <section id="circuit" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 회로는 H와 점점 작아지는 조건부 회전의 계단입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            앞 절의 바늘 계산을 큐비트 n개에 그대로 하면 칸이 2ⁿ개이므로 식이 폭발합니다. 그런데 QFT의 결과는 큐비트마다 독립인 곱으로 쪼개져, 게이트 몇백 개로 만들 수 있습니다.
          </p>
          <p className="leading-7">
            입력이 숫자 x일 때 출력 큐비트 k(k=1, 2, 3, …)는 |0⟩과 |1⟩이 같은 크기이고, |1⟩ 쪽 바늘이 x/2ᵏ 바퀴 돈 상태입니다. 정수 바퀴는 제자리로 돌아오는 회전이라 소수부만 남습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출력 큐비트</th>
                <th className="py-2 pr-3">바늘 바퀴 수</th>
                <th className="py-2 pr-3">x=5(이진 101)일 때</th>
                <th className="py-2">각도</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">k=1</td>
                <td className="py-2 pr-3">x/2</td>
                <td className="py-2 pr-3">2.5 → 소수부 0.5</td>
                <td className="py-2">180°</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">k=2</td>
                <td className="py-2 pr-3">x/4</td>
                <td className="py-2 pr-3">1.25 → 소수부 0.25</td>
                <td className="py-2">90°</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">k=3</td>
                <td className="py-2 pr-3">x/8</td>
                <td className="py-2 pr-3">0.625</td>
                <td className="py-2">225°</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 각도를 회로로 만드는 규칙은 x를 비트로 쪼개 쓰면 보입니다. x의 j번째 비트(자리값 2ʲ)는 k번째 큐비트의 바늘을 2ʲ/2ᵏ 바퀴 돌립니다. j=k이면 1/2바퀴로 H가 하는 일이고, j가 k보다 크면 정수 바퀴라 사라집니다.
          </p>
          <p className="leading-7">
            그래서 남는 일은 j가 k보다 작은 낮은 비트들이 주는 1/4, 1/8, 1/16바퀴를 더하는 것뿐이고, 이것이 비트 하나가 켜졌을 때만 거는 조건부 회전(90°, 45°, 22.5°, …)입니다. 큐비트마다 H 하나와 아래 비트들의 조건부 회전이 계단 모양으로 이어집니다.
          </p>
        </div>
        <QftCircuitViz />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">큐비트 수 n</th>
                <th className="py-2 pr-3">H</th>
                <th className="py-2 pr-3">조건부 회전 n(n−1)/2</th>
                <th className="py-2">고전 FFT 연산 n·2ⁿ</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">3</td>
                <td className="py-2">24</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">30</td>
                <td className="py-2 pr-3">30</td>
                <td className="py-2 pr-3">435</td>
                <td className="py-2">약 3.2 × 10¹⁰</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2,048</td>
                <td className="py-2 pr-3">2,048</td>
                <td className="py-2 pr-3">2,096,128</td>
                <td className="py-2">2,048 × 2²⁰⁴⁸(계산 불가)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표의 가정은 둘입니다. 큐비트 순서를 맞추는 SWAP 몇 개는 세지 않았고, 고전 FFT 칸은 2ⁿ개 배열 전체를 계산한다는 조건이라 읽어낼 수 없는 결과를 만드는 일과 같은 비교가 아닙니다. 아주 작은 회전(22.5°보다 훨씬 작은 각)은 빼도 오차가 작아서 실제 회로는 더 적게 쓸 수 있습니다.
          </p>
          <p className="leading-7">
            정리하면 QFT는 n²에 비례하는 싼 연산이고, Shor의 비용 대부분은 다음 글에서 보는 다른 곳에 있습니다. 그럼 같은 구조로 게이트가 돌린 각도를 읽는 위상 추정으로 갑니다.
          </p>
        </div>
      </section>

      <section id="phase-estimation" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 위상 추정: 회전각을 이진 소수로 읽습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            어떤 게이트 U가 특정 상태에 걸리면 그 상태는 그대로이고 위상만 φ바퀴 돕니다(φ는 0과 1 사이의 분수). 위상은 직접 잴 수 없으므로 세는 큐비트로 옮겨 오고 역 QFT로 비트열로 바꾸는 것이 위상 추정입니다.
          </p>
          <p className="leading-7">
            세는 큐비트 j(j=0, 1, 2, …)는 U를 2ʲ번 건 것을 제어합니다. 그러면 큐비트 j에는 φ·2ʲ바퀴의 위상이 되차여 오고, 그 값이 φ를 이진수로 썼을 때 한 자릿수씩에 해당합니다.
          </p>
        </div>
        <ShortExplainer spec={PHASE_READOUT_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · T 게이트의 각도 읽기"
          question="U가 T 게이트이고 대상 상태가 |1⟩일 때 세는 큐비트 3개로 φ를 읽으면 무엇이 나오나요?"
          scope="T는 |1⟩에 45°(= 1/8바퀴)를 줍니다. 세는 큐비트 j는 T를 2ʲ번 거는 것을 제어합니다. 잡음은 없다고 둡니다."
          steps={[
            {
              label: "각도 읽을 값",
              expression: "φ = 45° / 360°",
              result: "1/8 = 이진 0.001",
              reason: "한 바퀴를 1로 보면 45°는 1/8이고, 이진 소수로는 소수점 아래 셋째 자리가 1입니다.",
            },
            {
              label: "큐비트별 위상",
              expression: "φ·2⁰, φ·2¹, φ·2²",
              result: "1/8, 1/4, 1/2바퀴",
              reason: "T, T²(= S, 90°), T⁴(= Z, 180°)를 거는 것과 같습니다.",
            },
            {
              label: "QFT 출력과 비교",
              expression: "x=1이면 x/2ᵏ, k=1, 2, 3",
              result: "1/2, 1/4, 1/8바퀴",
              reason: "앞 절의 표와 같은 세 값이고 큐비트 순서만 거꾸로입니다. 위상 추정은 QFT가 숫자 x를 만드는 패턴을 되돌려 x를 읽습니다.",
            },
            {
              label: "역 QFT 뒤 측정",
              expression: "x = φ · 2³ = 1/8 × 8",
              result: "001",
              reason: "φ가 3비트로 딱 떨어지므로 다른 값이 나올 확률이 0입니다.",
            },
          ]}
          conclusion="세 큐비트로 재면 항상 001이 나오고, 이를 8로 나눈 1/8이 각도입니다."
          caveats={["큐비트 순서(어느 쪽이 높은 자리인지)는 회로도마다 반대로 그리므로 비트열을 읽을 때 규약을 확인합니다.", "대상 상태가 U의 고유 상태일 때의 계산입니다. 고유 상태가 아니면 아래의 Shor 연결처럼 고유 상태 중 하나가 무작위로 골라집니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            Shor와는 이렇게 이어집니다. U를 y를 a·y mod N으로 보내는 연산으로 두면 고유 위상이 s/r 꼴(r은 a의 주기, s는 0과 r−1 사이의 정수)입니다. 입력 상태 1은 이 고유 상태들의 균등한 겹침이라 측정 때 s가 무작위로 하나 골라집니다.
          </p>
          <p className="leading-7">
            그래서 위험 글의 256칸 예는 이 구조를 풀어 쓴 것입니다. 측정값 m을 칸 수로 나눈 m/256이 s/4에 가까운 값으로 나옵니다. 연분수로 분모 r을 복원하는 방법과 비용은 <Link to="/cs/quantum/shor-algorithm-circuit-and-cost">Shor 글</Link>에서 계산합니다.
          </p>
        </div>
      </section>

      <section id="precision" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 정밀도: φ가 눈금 사이에 있으면 가까운 둘로 갈립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            읽고 싶은 φ가 3비트 눈금(0, 1/8, 2/8, …)에 정확히 놓이는 일은 드뭅니다. 눈금 사이 한가운데인 φ=1/16일 때 3비트 회로의 측정 확률을 앞 절과 같은 방식으로 계산하면 아래와 같습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">측정값 y</th>
                <th className="py-2 pr-3">000</th>
                <th className="py-2 pr-3">001</th>
                <th className="py-2 pr-3">010</th>
                <th className="py-2">나머지 다섯</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">확률(φ=1/16)</td>
                <td className="py-2 pr-3">0.411</td>
                <td className="py-2 pr-3">0.411</td>
                <td className="py-2 pr-3">0.051</td>
                <td className="py-2">합 약 0.13</td>
              </tr>
            </tbody>
          </table>
        </div>
        <PhaseReadoutSpreadViz />
        <div className={PROSE}>
          <p className="leading-7">
            가장 가까운 두 눈금(0과 1/8)에 각각 0.411이 모이므로 합이 0.82이고, 한 번에 이 둘 중 하나를 얻는 확률이 높지만 틀린 값이 나올 확률도 약 0.18 남습니다. φ가 어디에 있든 가장 가까운 눈금 하나를 얻을 확률은 4/π² ≈ 0.405 이상이라고 알려져 있고, 위 0.411은 그 하한 바로 위입니다.
          </p>
          <p className="leading-7">
            정밀도를 올리는 방법은 둘입니다. 세는 큐비트를 한 개 늘리면 눈금 간격이 절반이 되어 원하는 자릿수를 얻고, 몇 개 더 두면 마지막 자리가 틀릴 확률이 줄어듭니다. 필요한 추가 개수의 식은 교과서에 있고 이 글에서는 원문을 열어 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            대가는 가장 높은 자리가 U를 2^(t−1)번 걸어야 한다는 점입니다. t비트를 얻으려면 게이트 호출이 약 2ᵗ번에 비례하므로, U를 한 번 거는 비용이 큰 문제(Shor의 모듈러 곱셈)에서는 U를 반복해서 다시 만드는 대신 a를 제곱해 둔 값 a, a², a⁴, …로 바로 곱하는 방식을 씁니다.
          </p>
        </div>
      </section>
    </>
  );
}
