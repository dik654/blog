import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FP4_FORMAT_PARTS_SHORT } from "./viz/names.shorts";
import { FP4_SCALE_SHORT } from "./viz/scale.shorts";
import { FP4_BITS_SHORT } from "./viz/bits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(hand-quantize) → 4(bits) → 5(names). 숫자는 ../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자. */
export default function Blocks() {
  return (
    <>
      <section id="hand-quantize" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 네 값 블록을 두 방식의 배율로 양자화해 보기</h2>
        <ShortExplainer spec={FP4_SCALE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            블록에 값 네 개 (0.02, 0.11, −0.30, 0.07)이 들어 있다고 하자(설명용 가정이다). 배율을 어떻게 고르느냐에 따라 같은 블록의 오차가 어떻게 달라지는지는 아래 장부로 직접 따라가면 보인다. 첫 번째는 최댓값을 눈금의 끝 6에 맞추는 부동소수 배율이고, 두 번째는 OCP MX 사양의 변환 규칙이 요구하는 2의 거듭제곱 배율이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 블록, 두 배율"
          question="(0.02, 0.11, −0.30, 0.07)을 4비트 눈금(0, 0.5, 1, 1.5, 2, 3, 4, 6과 음수)에 넣으면 복원 오차는 어떻게 다를까?"
          scope="설명용 가정이다. 반올림은 가까운 눈금으로 하고(사양은 동률일 때 짝수 쪽을 요구하는데, 이 예에는 동률이 없다), 부동소수 배율은 정확히 0.05로 저장된다고 본다. 실제 NVFP4의 배율은 8비트 부동소수(E4M3)로 한 번 더 반올림되어 0.0508 정도가 된다."
          steps={[
            {
              label: "① 부동소수 배율",
              expression: "0.30 ÷ 6",
              result: "배율 0.05",
              reason: "최댓값 0.30이 눈금의 끝 6에 정확히 놓여 최댓값의 오차는 0이다.",
            },
            {
              label: "① 나눠서 반올림",
              expression: "(0.02, 0.11, −0.30, 0.07) ÷ 0.05 = (0.4, 2.2, −6, 1.4)",
              result: "눈금 (0.5, 2, −6, 1.5)",
              reason: "0.4는 0과 0.5 가운데 0.5가 가깝고, 2.2는 2와 3 가운데 2가, 1.4는 1과 1.5 가운데 1.5가 가깝다.",
            },
            {
              label: "① 복원과 오차",
              expression: "(0.5, 2, −6, 1.5) × 0.05",
              result: "(0.025, 0.10, −0.30, 0.075), 오차 (0.005, 0.01, 0, 0.005)",
              reason: "오차 제곱합은 0.005² + 0.01² + 0 + 0.005² = 1.5 × 10⁻⁴이다.",
            },
            {
              label: "② 2의 거듭제곱 배율",
              expression: "0.30 이하의 가장 큰 2의 거듭제곱 = 0.25, ÷ 4",
              result: "배율 0.0625",
              reason: "OCP 사양은 블록 최댓값 이하의 가장 큰 2의 거듭제곱을 원소 형식이 표현하는 가장 큰 2의 거듭제곱(4비트 형식은 4)으로 나눠 배율로 삼으라고 한다. 배율이 2의 거듭제곱이라야 8비트 지수만으로 담을 수 있다.",
            },
            {
              label: "② 나눠서 반올림",
              expression: "(0.02, 0.11, −0.30, 0.07) ÷ 0.0625 = (0.32, 1.76, −4.8, 1.12)",
              result: "눈금 (0.5, 2, −4, 1)",
              reason: "−4.8은 −4와 −6 가운데 −4가 가깝고(0.8 대 1.2), 1.76은 2까지 0.24, 1.5까지 0.26이라 2로 간다. 최댓값은 6에 닿지 못한다.",
            },
            {
              label: "② 복원과 오차",
              expression: "(0.5, 2, −4, 1) × 0.0625",
              result: "(0.031, 0.125, −0.25, 0.0625), 오차 (0.011, 0.015, 0.05, 0.0075)",
              reason: "오차 제곱합은 약 2.91 × 10⁻³으로 ①의 약 19배다. 가장 큰 값 −0.30이 −0.25가 되어 여기서 오차가 가장 크다.",
            },
          ]}
          conclusion="같은 네 값이라도 배율을 눈금의 끝에 맞추면 오차 제곱합이 1.5 × 10⁻⁴이고, 2의 거듭제곱 가운데서만 고르면 약 19배인 2.91 × 10⁻³이다."
          caveats={[
            "네 값 한 블록의 예라서 모든 블록의 평균 차이가 19배라는 뜻은 아니다. 최댓값이 2의 거듭제곱에 가까운 블록에서는 두 방식의 차이가 거의 없다.",
            "한 블록에 표준 MX는 값 32개를, NVFP4는 16개를 담는다. 위 예는 두 형식의 배율 정의만 견주려고 블록 크기를 같게 두었다.",
            "2의 거듭제곱 배율에서는 최댓값 ÷ 배율이 4~8 사이에 놓이므로 6을 넘는 블록 최댓값은 6으로 잘린다. 위 예의 4.8은 잘리지 않는 경우다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            차이는 배율로 고를 수 있는 값이 얼마나 촘촘한가에서 나온다. 2의 거듭제곱 배율은 …, 0.03125, 0.0625, 0.125, …처럼 두 배씩 건너뛰기 때문에, 최댓값을 배율로 나눈 값은 눈금 위 4 이상 8 미만 어딘가에 놓일 수밖에 없다. 4.8처럼 6에 못 미치면 최댓값이 눈금의 끝까지 가지 못해 거칠게 반올림되고, 7처럼 6을 넘으면 사양의 규칙대로 6으로 잘린다.
          </p>
          <p className="leading-7">
            8비트 부동소수 배율은 가수가 3비트라서 두 배 사이를 여덟 칸으로 나누고, 최댓값을 눈금의 끝 6에 훨씬 가깝게 맞춘다. 그 대가를 치르는 곳이 배율을 담는 그릇이다. 지수만 있는 8비트(E8M0)는 아주 넓은 크기 범위를 덮지만, 지수가 4비트뿐인 E4M3는 담을 수 있는 크기 범위가 훨씬 좁다. 이 좁은 범위를 메우는 장치가 뒤에 나오는 텐서 단위 배율이고, 배율 저장 비용이 값당 몇 비트인지는 다음 절에서 센다.
          </p>
        </div>
      </section>

      <section id="bits" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 값당 4.25비트와 4.5비트, 27B 모델의 바이트</h2>
        <ShortExplainer spec={FP4_BITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            배율도 비트를 먹으니 값당 비트는 4에 배율 비트를 값의 개수로 나눈 몫을 더한 값이다. OCP 사양은 블록 하나의 크기를 배율 w비트에 원소 k개 × d비트를 더한 것으로 적되, 배율을 원소와 같은 줄에 둘지 따로 둘지는 정하지 않는다. 표준 MX는 8 + 32 × 4 = 136비트를 값 32개가 나누니 4.25비트이고, NVFP4는 8 + 16 × 4 = 72비트를 16개가 나누니 4.5비트다.
          </p>
        </div>
        <div className="my-6">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">형식</th>
                <th className="py-2 pr-3">값당 비트</th>
                <th className="py-2 pr-3">16비트 대비</th>
                <th className="py-2">27B 모델 가중치</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">BF16(16비트)</td>
                <td className="py-2 pr-3">16</td>
                <td className="py-2 pr-3">1배</td>
                <td className="py-2">27 × 10⁹ × 16 ÷ 8 = 54.0GB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">FP8</td>
                <td className="py-2 pr-3">8(배율 별도)</td>
                <td className="py-2 pr-3">2배</td>
                <td className="py-2">27.0GB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">표준 MX 4비트(MXFP4)</td>
                <td className="py-2 pr-3">4 + 8/32 = 4.25</td>
                <td className="py-2 pr-3">3.76배</td>
                <td className="py-2">14.3GB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">NVFP4</td>
                <td className="py-2 pr-3">4 + 8/16 = 4.5</td>
                <td className="py-2 pr-3">3.56배</td>
                <td className="py-2">15.2GB</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            NVIDIA는 NVFP4가 FP16 대비 약 3.5배, FP8 대비 약 1.8배 메모리를 줄인다고 적었는데(공급자 주장), 위 표의 값당 비트 수로 계산하면 16비트 대비 16 ÷ 4.5 ≈ 3.56배이고, FP8 대비 8 ÷ 4.5 ≈ 1.8배다. NVFP4에는 텐서 하나마다 32비트 배율이 하나 더 붙지만 4096 × 4096 행렬이면 값 16,777,216개에 배율 1개라 반올림에도 잡히지 않는다. 같은 행렬의 블록 배율은 1,048,576개로 1MiB, 값은 8MiB다.
          </p>
          <p className="leading-7">
            그러니 블록을 절반으로 줄이는 값은 값당 0.25비트(약 6%)다. 이 6%로 오차가 얼마나 줄어드는지는 6절의 이웃 이상치 예에서 본다. FP8도 8비트로 끝나지는 않아서, DeepSeek-V3.2의 공개 설정은 가중치를 128 × 128 블록마다 2의 거듭제곱 배율(UE8M0)로 양자화한다고 밝힌다. 8비트에서도 블록 배율은 이미 표준 관행인 셈이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 이름 붙이기: 블록, 배율, 표준 형식과 제조사 형식</h2>
        <ShortExplainer spec={FP4_FORMAT_PARTS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            OCP(Open Compute Project)의 마이크로스케일링 사양 1.0(2023년 9월)은 AMD, Arm, Intel, Meta, Microsoft, NVIDIA, Qualcomm이 함께 낸 문서로, 이 형식을 배율의 자료형, 블록 안 원소의 자료형, 블록 크기 세 부품의 조합으로 정의한다. 원소와 배율의 자료형이 서로 독립이라 같은 구조에 INT8이나 FP8을 넣을 수도 있다.
          </p>
          <p className="leading-7">
            배율 자료형 E8M0는 지수만 있는 8비트로, 32비트 부동소수의 편향 지수와 표현이 같고 무한대 없이 NaN 부호 하나만 예약한다. 배율이 NaN이면 블록의 모든 값이 NaN이 된다. 원소 쪽 4비트 형식은 부분 정규수(0에 가까운 아주 작은 수)를 지원하며 무한대와 NaN 부호가 없다.
          </p>
          <p className="leading-7">
            변환 규칙도 사양에 있다. 반올림은 가장 가까운 짝수(roundTiesToEven)를 반드시 지원해야 하고, 눈금 끝을 넘는 값은 최대 크기로 잘라(saturate) 부호를 지킨다. 3절의 ② 규칙은 사양이 "최소한 지원해야 하는 의미"로 적은 알고리즘이며, 다른 알고리즘을 쓰는 것도 허용한다.
          </p>
          <p className="leading-7">
            이 틀 위에서 두 이름이 갈린다. MXFP4는 한 블록에 E2M1 원소 32개와 E8M0 배율 하나를 둔다(마이크로스케일링 논문의 표).
          </p>
          <p className="leading-7">
            NVFP4는 NVIDIA가 설계한 형식이다. 원소는 똑같이 E2M1이지만 한 블록에 원소가 16개이고 블록 배율이 8비트 부동소수(E4M3)이며, 텐서 전체에 32비트 부동소수 배율을 하나 더 둔다. E4M3가 담을 수 있는 크기는 448 근처에서 끝나 블록 배율만으로는 텐서마다 다른 크기 범위를 감당하기 어려운데, 텐서 배율이 필요한 이유는 여기서 읽어 낼 수 있다(소개 글은 두 겹이라고만 적는다).
          </p>
        </div>
        <div className="my-6">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구분</th>
                <th className="py-2 pr-3">표준 MX 4비트(MXFP4)</th>
                <th className="py-2">NVFP4</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">값</td>
                <td className="py-2 pr-3">E2M1 (4비트)</td>
                <td className="py-2">E2M1 (4비트)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">블록 크기</td>
                <td className="py-2 pr-3">32</td>
                <td className="py-2">16</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">블록 배율</td>
                <td className="py-2 pr-3">E8M0, 2의 거듭제곱만</td>
                <td className="py-2">E4M3, 소수 배율 가능</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">텐서 배율</td>
                <td className="py-2 pr-3">없음</td>
                <td className="py-2">FP32 하나</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">값당 비트</td>
                <td className="py-2 pr-3">4.25</td>
                <td className="py-2">4.5</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">공개 주체</td>
                <td className="py-2 pr-3">여러 제조사의 공동 사양</td>
                <td className="py-2">한 제조사의 형식</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
