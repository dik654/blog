import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PERIOD_PEAKS_SHORT } from "./viz/period-peaks.shorts";
import QftPhasorViz from "./viz/QftPhasorViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(eight-cells) → B(offset). 숫자는 ../quantum-fourier-transform-and-phase-estimation.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 주기를 알려면 반복 간격을 한 자리의 숫자로 바꿔야 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            양자 회로가 2의 거듭제곱을 15로 나눈 나머지를 지수마다 계산해 두었다고 합시다. 지수를 0부터 세면 1, 2, 4, 8이 되풀이되고, 알고 싶은 것은 그 반복 간격 4입니다.
          </p>
          <p className="leading-7">
            이 상태를 그대로 재면 지수 하나가 무작위로 나올 뿐이라 간격이 보이지 않습니다. 간격을 한 번의 측정으로 읽히게 바꾸는 연산이 양자 푸리에 변환(QFT)입니다.
          </p>
          <p className="leading-7">
            이 글은 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#source">위험 글의 8절</Link>이 결과만 준 이 변환을 직접 계산해 봅니다. 왜 봉우리가 그 자리에 서는지, 회로가 몇 게이트인지, 같은 구조로 각도를 읽는 위상 추정까지 이어 갑니다.
          </p>
          <p className="leading-7">
            이 글을 읽기 전에 <Link to="/cs/quantum/interference-and-first-quantum-algorithms">간섭 글</Link>에서 진폭이 더해지고 지워지는 모습을, 복소수의 회전은 <Link to="/cs/ai/math-complex-numbers-oscillations">복소수와 진동</Link>에서 봐 두면 쉽습니다.
          </p>
        </div>
        <ShortExplainer spec={PERIOD_PEAKS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 요점은 둘입니다. 출력 칸 하나는 입력 칸마다 하나씩 있는 시곗바늘의 합이고, 반복 간격에 맞는 칸에서만 바늘이 겹칩니다. 그래서 반복은 봉우리가 됩니다.
          </p>
          <p className="leading-7">
            다음 절에서 같은 8칸을 숫자로 직접 더합니다. 이 변환은 이산 푸리에 변환과 같은 식이므로, 신호 처리의 <Link to="/cs/ai/fft#fourier">푸리에 변환</Link>을 아는 독자에게는 그 양자판입니다.
          </p>
        </div>
        <ContentBoundary article="quantum-fourier-transform-and-phase-estimation" />
      </section>

      <section id="eight-cells" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 8칸 손계산: 주기 2는 0번과 4번 봉우리가 됩니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            QFT는 N칸의 진폭 목록을 받아 같은 길이의 목록을 내놓습니다. y번 출력 칸은 입력 x번 칸의 진폭에 바늘 하나를 곱해 모두 더한 값이고, 바늘은 x·y/N 바퀴만큼 돌아 있으며 전체를 √N으로 나눕니다.
          </p>
          <p className="leading-7">
            N=8이고 입력의 0, 2, 4, 6번에 진폭 1/2이 있는 경우(주기 2)를 따라갑니다. 진폭 제곱의 합이 4 × 1/4 = 1이라 올바른 상태입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 8칸 QFT"
          question="입력 (½, 0, ½, 0, ½, 0, ½, 0)의 QFT 출력 4번 칸과 1번 칸은 얼마인가요?"
          scope="N=8, 바늘은 x·y/8 바퀴, 전체를 √8로 나눕니다. 입력의 0이 아닌 칸은 x=0, 2, 4, 6입니다."
          steps={[
            {
              label: "출력 4번 칸의 바늘",
              expression: "x·4/8 = x/2 바퀴, x=0, 2, 4, 6",
              result: "0, 1, 2, 3바퀴",
              reason: "정수 바퀴는 제자리로 돌아오는 회전이라 네 바늘이 모두 같은 방향(오른쪽)을 봅니다.",
            },
            {
              label: "출력 4번 칸의 합",
              expression: "(1/√8) × (½+½+½+½)",
              result: "2/√8 = 1/√2 ≈ 0.707",
              reason: "같은 방향이므로 진폭이 그대로 더해집니다. 확률은 (1/√2)² = ½입니다.",
            },
            {
              label: "출력 1번 칸의 바늘",
              expression: "x·1/8 바퀴, x=0, 2, 4, 6",
              result: "0, ¼, ½, ¾바퀴",
              reason: "각각 오른쪽, 위, 왼쪽, 아래를 봅니다.",
            },
            {
              label: "출력 1번 칸의 합",
              expression: "(1/√8) × ½ × (1 + i − 1 − i)",
              result: "0",
              reason: "마주 보는 바늘이 서로 지워 확률이 0입니다. 홀수 번 칸 1, 3, 5, 7이 모두 같은 이유로 0입니다.",
            },
            {
              label: "짝수 번 칸 2와 6",
              expression: "x·2/8 = x/4 바퀴, x=0, 2, 4, 6",
              result: "0, ½, 1, 3/2바퀴",
              reason: "오른쪽, 왼쪽, 오른쪽, 왼쪽이라 둘씩 지워져 0입니다. 살아남는 칸은 0번과 4번뿐입니다.",
            },
          ]}
          conclusion="입력 주기 2는 출력의 0번과 4번(= 8 ÷ 2의 배수) 봉우리가 되고, 각각의 확률은 ½입니다."
          caveats={["이 예는 모든 칸이 같은 진폭인 이상적 입력입니다. 주기가 칸 수의 약수가 아니면 봉우리가 퍼지고, 그 경우는 Shor 글의 연분수가 다룹니다.", "바늘 방향의 부호 규약(시계 방향인지)은 책마다 다르고 확률은 같습니다."]}
        />
        <QftPhasorViz />
        <div className={PROSE}>
          <p className="leading-7">
            일반화하면 입력이 간격 r로 반복될 때 출력은 N/r의 배수인 칸, 곧 0, N/r, 2N/r, … 의 r개 칸에만 남습니다. 위 예는 r=2, N/r=4라서 0번과 4번입니다.
          </p>
          <p className="leading-7">
            측정하면 이 봉우리 중 하나가 같은 확률로 나옵니다. 측정값 m을 N으로 나눈 m/N이 s/r 꼴이므로, 분수의 분모에서 주기 r을 읽는 것이 Shor가 쓰는 길입니다.
          </p>
        </div>
      </section>

      <section id="offset" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 입력을 밀어도 봉우리 자리는 같고 부호만 바뀝니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            실제 계산에서는 반복이 0번에서 시작한다는 보장이 없습니다. 위 입력을 한 칸 밀어 1, 3, 5, 7번에 진폭을 두면 출력은 어떻게 달라질까요.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출력 칸 y</th>
                <th className="py-2 pr-3">밀기 전 진폭</th>
                <th className="py-2 pr-3">밀린 뒤 진폭</th>
                <th className="py-2">확률(둘 다)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">0</td>
                <td className="py-2 pr-3">+1/√2</td>
                <td className="py-2 pr-3">+1/√2</td>
                <td className="py-2">½</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4</td>
                <td className="py-2 pr-3">+1/√2</td>
                <td className="py-2 pr-3">−1/√2</td>
                <td className="py-2">½</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">나머지 여섯 칸</td>
                <td className="py-2 pr-3">0</td>
                <td className="py-2 pr-3">0</td>
                <td className="py-2">0</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            y=4에서 바늘은 x/2바퀴이므로 x=1, 3, 5, 7이면 ½, 3/2, 5/2, 7/2바퀴로 모두 왼쪽을 봅니다. 같은 방향으로 겹친다는 점은 같고, 방향이 반대라 부호만 마이너스가 됩니다.
          </p>
          <p className="leading-7">
            이것이 시작점의 정보가 사라지는 이유입니다. 밀린 거리는 위상으로만 남고 측정은 위상을 보지 못하므로, 어느 칸에서 시작했는지와 무관하게 주기만 남습니다. 위험 글이 둘째 공간에서 1이 나온 경우만 골라도 된다고 한 근거도 이 성질입니다.
          </p>
          <p className="leading-7">
            다만 위상이 사라지는 것은 마지막 측정에서뿐입니다. 변환 도중에는 이 부호가 다른 경로와 간섭하므로, 회로를 설계할 때는 위상을 끝까지 정확히 유지해야 합니다. 그럼 이 변환을 게이트 몇 개로 만드는지 다음 절에서 셉니다.
          </p>
        </div>
      </section>
    </>
  );
}
