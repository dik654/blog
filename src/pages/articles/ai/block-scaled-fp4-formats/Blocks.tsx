import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FP4_FORMAT_PARTS_SHORT } from "./viz/names.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(hand-quantize) → 4(bits) → 5(names). 숫자는 ../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자. */
export default function Blocks() {
  return (
    <>
      <section id="hand-quantize" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 네 값 블록을 두 방식의 배율로 양자화해 보기</h2>
        <div className={PROSE}>
          <p className="leading-7">
            블록에 값이 (0.02, 0.11, −0.30, 0.07)이라는 네 개가 들어 있다고 합시다(설명용 가정입니다). 배율을 어떻게 고르느냐에 따라 같은 블록의 오차가 달라지는지 아래 장부로 직접 따라갑니다. 첫 번째는 최댓값을 눈금의 끝 6에 맞추는 부동소수 배율이고, 두 번째는 OCP MX 사양의 변환 규칙이 요구하는 2의 거듭제곱 배율입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 블록, 두 배율"
          question="(0.02, 0.11, −0.30, 0.07)을 4비트 눈금(0, 0.5, 1, 1.5, 2, 3, 4, 6과 음수)에 넣으면 복원 오차가 어떻게 다를까요?"
          scope="설명용 가정입니다. 반올림은 가까운 눈금으로 하고(사양은 동률일 때 짝수 쪽을 요구하며, 이 예에는 동률이 없습니다), 부동소수 배율은 정확히 0.05로 저장된다고 봅니다. 실제 NVFP4의 배율은 8비트 부동소수(E4M3)로 한 번 더 반올림되어 0.0508 정도가 됩니다."
          steps={[
            {
              label: "① 부동소수 배율",
              expression: "0.30 ÷ 6",
              result: "배율 0.05",
              reason: "최댓값 0.30이 눈금의 끝 6에 정확히 놓입니다. 최댓값의 오차는 0입니다.",
            },
            {
              label: "① 나눠서 반올림",
              expression: "(0.02, 0.11, −0.30, 0.07) ÷ 0.05 = (0.4, 2.2, −6, 1.4)",
              result: "눈금 (0.5, 2, −6, 1.5)",
              reason: "0.4는 0과 0.5 중 0.5가 가깝고, 2.2는 2와 3 중 2가, 1.4는 1과 1.5 중 1.5가 가깝습니다.",
            },
            {
              label: "① 복원과 오차",
              expression: "(0.5, 2, −6, 1.5) × 0.05",
              result: "(0.025, 0.10, −0.30, 0.075), 오차 (0.005, 0.01, 0, 0.005)",
              reason: "오차 제곱합은 0.005² + 0.01² + 0 + 0.005² = 1.5 × 10⁻⁴입니다.",
            },
            {
              label: "② 2의 거듭제곱 배율",
              expression: "0.30 이하의 가장 큰 2의 거듭제곱 = 0.25, ÷ 4",
              result: "배율 0.0625",
              reason: "OCP 사양은 블록 최댓값 이하의 가장 큰 2의 거듭제곱을, 원소 형식이 표현하는 가장 큰 2의 거듭제곱(4비트 형식은 4)으로 나눈 값을 배율로 삼으라고 합니다. 2의 거듭제곱이라야 배율을 8비트 지수로만 담을 수 있습니다.",
            },
            {
              label: "② 나눠서 반올림",
              expression: "(0.02, 0.11, −0.30, 0.07) ÷ 0.0625 = (0.32, 1.76, −4.8, 1.12)",
              result: "눈금 (0.5, 2, −4, 1)",
              reason: "−4.8은 −4와 −6 중 −4가 가깝고(0.8 대 1.2), 1.76은 1.5보다 2에 0.24, 1.5에 0.26 떨어져 2로 갑니다. 최댓값이 6에 닿지 못합니다.",
            },
            {
              label: "② 복원과 오차",
              expression: "(0.5, 2, −4, 1) × 0.0625",
              result: "(0.031, 0.125, −0.25, 0.0625), 오차 (0.011, 0.015, 0.05, 0.0075)",
              reason: "오차 제곱합은 약 2.91 × 10⁻³으로 ①의 약 19배입니다. 가장 큰 값 −0.30이 −0.25가 되어 오차가 가장 큽니다.",
            },
          ]}
          conclusion="같은 네 값이라도 배율을 눈금의 끝에 맞추면 오차 제곱합이 1.5 × 10⁻⁴, 2의 거듭제곱으로만 고르면 약 19배인 2.91 × 10⁻³입니다."
          caveats={[
            "네 값 한 블록의 예라서 모든 블록의 평균 차이가 19배라는 뜻이 아닙니다. 최댓값이 2의 거듭제곱에 가까운 블록에서는 두 방식의 차이가 거의 없습니다.",
            "표준 MX의 블록은 32개, NVFP4는 16개이고, 위 예는 두 형식의 배율 정의만 비교하려고 블록 크기를 같게 두었습니다.",
            "2의 거듭제곱 배율에서는 최댓값 ÷ 배율이 4~8 사이에 놓이므로 6을 넘는 블록 최댓값은 6으로 잘립니다. 위 예의 4.8은 잘리지 않는 경우입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            차이는 배율이 고를 수 있는 값이 얼마나 촘촘한가에서 나옵니다. 2의 거듭제곱 배율은 …, 0.03125, 0.0625, 0.125, …처럼 두 배씩 건너뛰어서, 최댓값을 배율로 나눈 값이 눈금 위 4 이상 8 미만 어딘가에 놓입니다. 4.8처럼 6 아래이면 최댓값이 눈금의 끝에 못 미쳐 거칠게 반올림되고, 7처럼 6을 넘으면 사양의 규칙대로 6으로 잘립니다.
          </p>
          <p className="leading-7">
            8비트 부동소수 배율은 가수 3비트가 있어서 두 배 사이를 여덟 칸으로 나누므로 최댓값을 눈금의 끝 6에 훨씬 가깝게 맞춥니다. 그 대가는 배율을 담는 그릇에 있습니다. 지수만 있는 8비트(E8M0)는 아주 넓은 크기 범위를 덮지만, 지수가 4비트뿐인 E4M3는 담을 수 있는 크기 범위가 훨씬 좁습니다. 이 좁은 범위를 메우는 장치가 뒤에 나오는 텐서 단위 배율이며, 다음 절에서 배율 저장 비용이 값당 비트로 얼마인지 셉니다.
          </p>
        </div>
      </section>

      <section id="bits" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 값당 4.25비트와 4.5비트, 27B 모델의 바이트</h2>
        <div className={PROSE}>
          <p className="leading-7">
            배율도 비트이니 값당 비트는 4에 배율 비트를 값의 개수로 나눈 만큼을 더한 값입니다. OCP 사양은 블록 하나가 배율 w비트에 원소 k개 × d비트를 더한 크기라고 적고, 배율을 원소와 같은 줄에 두든 따로 두든 배치는 정하지 않습니다. 표준 MX는 8 + 32 × 4 = 136비트를 값 32개가 나누므로 4.25비트이고, NVFP4는 8 + 16 × 4 = 72비트를 16개가 나누므로 4.5비트입니다.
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
            NVIDIA는 NVFP4가 FP16 대비 약 3.5배, FP8 대비 약 1.8배 메모리를 줄인다고 적었고(공급자 주장), 위 표의 3.56배와 16 ÷ 4.5 ≈ 1.8배가 같은 계산입니다. NVFP4에는 텐서 하나마다 32비트 배율이 하나 더 붙지만 4096 × 4096 행렬이면 값 16,777,216개 대 배율 1개라 반올림에도 안 잡힙니다. 같은 행렬의 블록 배율은 1,048,576개로 1MiB, 값은 8MiB입니다.
          </p>
          <p className="leading-7">
            그래서 블록을 절반으로 줄이는 대가는 값당 0.25비트(약 6%)입니다. 이 6%가 오차를 얼마나 줄이는지는 6절에서 이웃 이상치 예로 봅니다. 한편 FP8도 8비트로 끝나는 것이 아니라 DeepSeek-V3.2의 공개 설정은 가중치를 128 × 128 블록마다 2의 거듭제곱 배율(UE8M0)로 양자화한다고 밝혀, 8비트에서도 블록 배율이 이미 표준 관행임을 보여 줍니다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 이름 붙이기: 블록, 배율, 표준 형식과 제조사 형식</h2>
        <div className={PROSE}>
          <p className="leading-7">
            OCP(Open Compute Project)의 마이크로스케일링 사양 1.0(2023년 9월)은 AMD, Arm, Intel, Meta, Microsoft, NVIDIA, Qualcomm이 공동으로 낸 문서이고, 이 형식을 배율의 자료형, 블록 안 원소의 자료형, 블록 크기 세 부품의 조합으로 정의합니다. 원소와 배율의 자료형은 서로 독립이라 같은 구조에 INT8이나 FP8을 넣을 수도 있습니다.
          </p>
          <p className="leading-7">
            배율 자료형 E8M0는 지수만 있는 8비트로, 32비트 부동소수의 편향 지수와 같은 표현이고 무한대는 없으며 NaN 부호 하나만 예약합니다. 배율이 NaN이면 블록의 모든 값이 NaN입니다. 원소 쪽 4비트 형식은 부분 정규수(0에 가까운 아주 작은 수)를 지원하고 무한대와 NaN 부호가 없습니다.
          </p>
          <p className="leading-7">
            변환 규칙도 사양에 있습니다. 반올림은 가장 가까운 짝수(roundTiesToEven)를 반드시 지원해야 하고, 눈금 끝을 넘는 값은 최대 크기로 잘라(saturate) 부호를 유지합니다. 3절의 ② 규칙은 사양이 "최소한 지원해야 하는 의미"로 적은 알고리즘이고, 다른 알고리즘을 쓰는 것도 허용합니다.
          </p>
          <p className="leading-7">
            이 틀 위에서 두 이름이 갈립니다. MXFP4는 원소 E2M1, 배율 E8M0, 블록 32개로 짜였습니다(마이크로스케일링 논문의 표).
          </p>
          <p className="leading-7">
            NVFP4는 NVIDIA가 설계한 형식으로 원소는 같은 E2M1이지만 블록이 16개이고 블록 배율이 8비트 부동소수(E4M3)이며, 텐서 전체에 32비트 부동소수 배율을 하나 더 둡니다. 텐서 배율이 필요한 이유는 E4M3가 담을 수 있는 크기가 448 근처에서 끝나 블록 배율만으로는 텐서마다 다른 크기 범위를 감당하기 어렵기 때문으로 읽을 수 있습니다(소개 글은 두 겹이라고만 적습니다).
          </p>
        </div>
        <ShortExplainer spec={FP4_FORMAT_PARTS_SHORT} />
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
