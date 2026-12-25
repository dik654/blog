import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShorPeaksViz from "./viz/ShorPeaksViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(flow). 숫자는 ../shor-algorithm-circuit-and-cost.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 측정값 85가 나왔는데 21의 인수는 어떻게 얻나요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            21을 두 수의 곱으로 나누려고 양자 회로를 돌렸고, 512칸 레지스터에서 85가 측정됐다고 합시다. 85는 21과도 21의 인수와도 닮지 않았는데, 이 숫자 하나에서 3과 7을 얻는 과정이 Shor 알고리즘의 마무리입니다.
          </p>
          <p className="leading-7">
            <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#source">위험 글의 8절</Link>은 15를 예로 주기 4에서 인수 3과 5를 얻는 흐름과 측정값 64, 128의 두 경우를 보였습니다. 그 예는 256이 주기 4로 나누어떨어져 측정값이 정확한 분수였기 때문에 쉬웠습니다.
          </p>
          <p className="leading-7">
            이 글은 그 글이 생략한 셋을 맡습니다. 정확하지 않은 측정값에서 주기를 복원하는 연분수, 실패했을 때의 재시도, 그리고 RSA-2048 규모에서 비용이 회로의 어디서 나오는지입니다. 마지막에 같은 구조가 타원곡선의 이산로그로 어떻게 옮겨 가는지 봅니다.
          </p>
          <p className="leading-7">
            이 글을 읽기 전에 <Link to="/cs/quantum/quantum-fourier-transform-and-phase-estimation">양자 푸리에 변환과 위상 추정</Link>에서 봉우리가 서는 이유를, <Link to="/cs/quantum/interference-and-first-quantum-algorithms">간섭 글</Link>에서 진폭이 지워지는 원리를 봐 두면 쉽습니다.
          </p>
        </div>
        <ContentBoundary article="shor-algorithm-circuit-and-cost" />
      </section>

      <section id="flow" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회로는 준비, 거듭제곱, 푸리에 변환이고 레지스터는 N² 이상으로 잡습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            먼저 고전 쪽 준비입니다. 21과 서로소인 밑 a를 하나 고르면(여기서는 2) a의 거듭제곱을 21로 나눈 나머지가 1, 2, 4, 8, 16, 11, 1로 되풀이하고, 처음 1로 돌아오는 간격이 주기 r=6입니다. 2⁶ = 64 = 3 × 21 + 1로 확인됩니다.
          </p>
          <p className="leading-7">
            양자 회로는 레지스터 둘로 이 주기를 읽습니다. 첫째 레지스터의 모든 칸 a를 중첩으로 만들고, 둘째 레지스터에 2ᵃ mod 21을 계산해 넣고, 첫째 레지스터에 QFT를 걸어 측정합니다. 위상 추정의 관점으로는 y를 2y mod 21로 보내는 연산에 대한 위상 읽기입니다.
          </p>
          <p className="leading-7">
            첫째 레지스터의 크기는 N² 이상인 2의 거듭제곱으로 잡습니다. 21² = 441이므로 512(= 2⁹)이고 칸은 0부터 511까지입니다. 이 크기가 필요한 이유는 다음 절의 복원이 오차 한계에 기대기 때문입니다.
          </p>
          <p className="leading-7">
            측정값은 512칸을 6등분한 위치, 곧 512/6 ≈ 85.33의 배수 근처에 모입니다. 정수 칸에서 가장 가까운 값은 0, 85, 171, 256, 341, 427이고 각 봉우리가 합쳐 약 6분의 1의 확률을 가집니다(이상적 회로의 계산).
          </p>
          <p className="leading-7">
            85가 측정될 확률은 약 0.114이고 옆 칸 86이 0.028 정도입니다. 512가 6의 배수가 아니므로 봉우리가 한 칸에 모이지 않고 이웃 칸으로 번지는 것인데, 다음 절의 연분수는 이 번짐을 견디도록 설계되어 있습니다.
          </p>
        </div>
        <ShorPeaksViz />
      </section>
    </>
  );
}
