import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SHOR_COST_SHORT } from "./viz/cost-zoom.shorts";
import DlogGridViz from "./viz/DlogGridViz";
import ToffoliBarsViz from "./viz/ToffoliBarsViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(cost) → 5(estimates) → 5(dlog). 숫자는 ../shor-algorithm-circuit-and-cost.tsx 머리 주석. */
export default function Cost() {
  return (
    <>
      <section id="cost" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 비용은 거듭제곱 안에 있고 교재식으로 세면 1.7×10¹⁰입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            앞의 21 예에서는 거듭제곱이 6번 곱한 나머지를 찾는 일이라 가벼워 보입니다. 그러나 지수 a가 0부터 511까지 모두 겹쳐 있는 채로 2ᵃ mod 21을 계산해야 하고, 이 계산이 RSA-2048에서는 회로 대부분을 차지합니다.
          </p>
          <p className="leading-7">
            방법은 고전의 제곱-곱 방식과 같습니다. 지수의 비트 하나마다 그 비트가 1이면 g의 2ᵏ제곱(미리 계산해 둔 상수)을 곱하는 제어 곱셈을 하나씩 두므로, 비트가 겹쳐 있어도 모든 지수를 한 번에 처리합니다.
          </p>
        </div>
        <ShortExplainer spec={SHOR_COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 곱셈은 세 겹입니다. 지수의 비트 수만큼 제어 곱셈, 곱셈 하나가 n번의 덧셈, 덧셈 하나가 Toffoli 약 n개입니다. Toffoli는 두 비트가 모두 1일 때 셋째 비트를 뒤집는 게이트로, 자리 올림 계산에 필요합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 교재식 Toffoli 세기"
          question="2,048비트 수를 인수분해하는 거듭제곱 회로에는 Toffoli가 몇 개 필요한가요?"
          scope="지수 비트 2n개(n=2,048), 곱셈 하나가 n비트 덧셈 n번, 덧셈 하나가 Toffoli n−1 ≈ n개. 모듈러 줄이기와 제어 비용은 세지 않은 아래 한계입니다."
          steps={[
            {
              label: "덧셈 하나",
              expression: "n − 1 ≈ 2,048",
              result: "약 2,048개",
              reason: "n비트 덧셈은 자리 올림이 n자리라 Toffoli가 n에서 1을 뺀 만큼 듭니다(2025년 추정서 3.1절).",
            },
            {
              label: "곱셈 하나",
              expression: "n × 2,048 = 2,048 × 2,048",
              result: "4,194,304개",
              reason: "n비트 상수를 곱하려면 자릿수마다 한 번씩 더하는 덧셈이 n번입니다.",
            },
            {
              label: "지수 비트 2n개",
              expression: "4,096 × 4,194,304",
              result: "17,179,869,184 ≈ 1.7×10¹⁰",
              reason: "지수 비트마다 제어 곱셈이 하나이므로 곱셈이 2n번입니다. 곧 2n³입니다.",
            },
          ]}
          conclusion="n비트 정수의 인수분해는 n³에 비례해 늘고, 2,048비트에서 교재식 한계는 약 170억 개입니다."
          caveats={["모듈러 줄이기(N으로 나눈 나머지를 유지하는 일)를 넣으면 이 값은 몇 배로 늘어나는 것이 보통이라 이것은 아래 한계로만 읽습니다.", "지수를 2n비트로 둔 것은 교재식이고, 최근 추정서는 짧은 지수를 여러 번 쓰는 변형을 씁니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            n³이라는 구조가 중요한 이유는 비트가 두 배가 되면 비용이 여덟 배가 된다는 점입니다. 1,024비트에서 2,048비트로 키우면 교재식 값이 약 2.1×10⁹에서 1.7×10¹⁰으로 8배가 됩니다.
          </p>
        </div>
      </section>

      <section id="estimates" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 추정서의 Toffoli 수는 교재식보다 낮은 수십억 개대입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            실제 추정서들은 이 세기를 줄이는 기법을 씁니다. 지수 여러 비트를 한 번에 표에서 읽는 창 단위 계산, 큰 수 하나를 들고 있지 않고 작은 소수 여러 개로 나눈 나머지로 계산하는 나머지 수 체계, 짧은 지수를 여러 번 쓰는 변형이 이름이 나온 대표 기법입니다.
          </p>
          <p className="leading-7">
            이 글은 각 기법의 세부를 풀지 않고, 공개 초록과 본문에서 직접 확인한 숫자만 표로 모읍니다(2026-12 기준). 추정마다 가정이 달라서 한 줄씩 독립적으로 읽어야 합니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">시점</th>
                <th className="py-2 pr-3">논리 큐비트</th>
                <th className="py-2 pr-3">Toffoli</th>
                <th className="py-2">출처가 말하는 조건</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">2019 (저자 평가)</td>
                <td className="py-2 pr-3">3n + 0.002n·lg n ≈ 6,189</td>
                <td className="py-2 pr-3">0.3n³ + 0.0005n³·lg n ≈ 2.6×10⁹</td>
                <td className="py-2">초록의 식에 n=2,048을 넣은 계산. 오류 정정 비용은 별도</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2025-05 (저자 평가)</td>
                <td className="py-2 pr-3">1,399</td>
                <td className="py-2 pr-3">6.5×10⁹</td>
                <td className="py-2">큐비트를 줄이는 대신 연산이 늘어난 선택. 물리 100만 미만, 1주 미만</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2026-11 (저자 평가)</td>
                <td className="py-2 pr-3">1,450 / 2,050</td>
                <td className="py-2 pr-3">2.99×10⁹ / 1.35×10⁹</td>
                <td className="py-2">여러 소수가 같은 조회표 주소를 공유. 초록만 확인, 샘플 8회 평가</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ToffoliBarsViz />
        <div className={PROSE}>
          <p className="leading-7">
            2025년 값은 2019년 값보다 Toffoli가 약 2.5배 많고 논리 큐비트는 6,189개에서 1,399개로 줄었습니다. 큐비트를 아끼려고 연산을 늘린 선택이므로 어느 쪽이 더 낫다고 말할 수 없고, 같은 열을 비교하려면 장치 가정을 같게 맞춰야 합니다.
          </p>
          <p className="leading-7">
            2025년 추정서의 논리 큐비트는 표 5가 1,399, 본문 합계가 1,537(활성 최댓값 1,409)이며, 이 글은 표 5의 1,399을 씁니다.
          </p>
          <p className="leading-7">
            2026-11 논문의 저자는 2.99×10⁹와 1.35×10⁹이 같은 큐비트 상한에서 직렬 계산 모형보다 24.0%와 54.4% 낮다고 초록에 적었고, 이 감소율은 2025년 값에 대한 비교가 아닙니다. 독립 검토 결과는 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            이 값들을 물리 큐비트와 시간으로 바꾸는 일은 오류 정정 부호와 장치 가정의 몫입니다. 그 환산과 한 문장 비교의 위험은 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#comparison">위험 글의 9절</Link>이 이미 다루므로 여기서 다시 하지 않습니다.
          </p>
        </div>
      </section>

      <section id="dlog" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이산로그판: 같은 주기 찾기가 레지스터 둘로 바뀝니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Diffie–Hellman과 타원곡선 서명은 인수분해가 아니라 이산로그에 기댑니다. 이산로그는 g^x = h에서 x를 찾는 문제이고, Shor는 같은 주기 찾기로 이것도 풉니다.
          </p>
          <p className="leading-7">
            함수 f(a, b) = g^a · h^(−b)를 생각합니다. h = g^x이므로 f = g^(a − xb)이고, (a, b)를 (a + x, b + 1)로 옮겨도 값이 같습니다. 즉 f는 두 지수의 평면에서 (x, 1) 방향으로 주기를 가집니다.
          </p>
          <p className="leading-7">
            회로는 레지스터 둘 a, b를 중첩으로 만들고 f를 계산한 뒤 두 레지스터에 각각 QFT를 걸어 측정합니다. 나오는 쌍 (c, d)는 c·x + d가 군의 크기 r의 배수라는 관계를 만족하고, 이 식에서 x를 풉니다.
          </p>
        </div>
        <DlogGridViz />
        <CalculationWalkthrough
          title="계산 장부 · 7로 나눈 나머지에서의 이산로그"
          question="g=3, h=6일 때 3^x ≡ 6 (mod 7)의 x를 측정 쌍 (c, d)에서 어떻게 얻나요?"
          scope="7로 나눈 나머지의 곱셈군에서 3의 위수(군의 크기)는 r=6입니다(3, 2, 6, 4, 5, 1). 정답은 x=3(3³ = 27 = 6 mod 7)이고, 측정 쌍은 관계식을 만족하는 값으로 가정합니다."
          steps={[
            {
              label: "함수의 주기",
              expression: "f(a, b) = 3^a · 6^(−b) = 3^(a−3b)",
              result: "(a+3, b+1)이면 같은 값",
              reason: "6 = 3³이므로 a를 3 늘리고 b를 1 늘리면 지수 a−3b가 그대로입니다.",
            },
            {
              label: "측정 쌍 (1, 3)",
              expression: "1·x + 3 ≡ 0 (mod 6)",
              result: "x ≡ 3",
              reason: "c=1은 6과 서로소라 x가 하나로 정해집니다.",
            },
            {
              label: "측정 쌍 (5, 3)",
              expression: "5·x + 3 ≡ 0 (mod 6), 5×5 = 25 ≡ 1",
              result: "x ≡ 5×(−3) = −15 ≡ 3",
              reason: "5의 역원이 5라서 양변에 5를 곱해 x를 구하고, 같은 3이 나옵니다.",
            },
            {
              label: "측정 쌍 (2, 0)",
              expression: "2·x ≡ 0 (mod 6)",
              result: "x = 0 또는 3",
              reason: "c=2는 6과 약수 2를 공유해 후보가 둘입니다. 3⁰ = 1 ≠ 6이므로 3^x = 6을 만족하는 3이 답입니다.",
            },
          ]}
          conclusion="c가 군의 크기와 서로소이면 한 번에 x가 나오고, 아니면 후보 몇 개를 직접 검산해 가립니다."
          caveats={["측정 쌍이 실제로 어떤 확률로 나오는지는 두 레지스터의 QFT 계산이 정하며, 여기서는 관계식을 만족하는 쌍만 보였습니다.", "작은 군이라 3의 거듭제곱을 직접 보면 바로 풀립니다. 이 표는 구조를 보이는 용도입니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            타원곡선에서는 곱셈 자리에 점 덧셈이 들어가고 키가 256비트라 레지스터가 짧습니다. 위험 글의 9절이 인용한 2026년 추정은 논리 큐비트 1,200개 미만에 Toffoli 9천만 개 미만, 또는 1,450개 미만에 7천만 개 미만입니다.
          </p>
          <p className="leading-7">
            앞 표의 RSA-2048 값과 견주면 Toffoli가 2.99×10⁹ 대 9×10⁷로 약 33배, 6.5×10⁹ 대 9×10⁷로 약 72배 적습니다. 서로 다른 논문의 가정이라 정확한 배수가 아니라 자릿수로만 읽고, 같은 고전 보안 수준이어도 타원곡선이 양자 공격에는 먼저 닿는다는 방향만 가져갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
