import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FP4_SCALE_SHORT } from "./viz/scale.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(why-scale). 숫자는 ../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 27B 모델이 메모리 24GB에 들어가려면</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            파라미터가 270억 개인 밀집 모델을 메모리 24GB짜리 카드 한 장에 올리려 한다고 해 봅시다(설명용 가정입니다). 16비트로 저장하면 27 × 10⁹ × 2바이트 = 54GB이니 카드에 들어가지 않고, 8비트로 줄여도 27GB라 아직 넘칩니다.
          </p>
          <p className="leading-7">
            4비트 근처로 내려야 겨우 길이 열립니다. 값 하나에 4.5비트를 쓰면 27 × 10⁹ × 4.5 ÷ 8 ≈ 15.2GB라 남는 8.8GB로 KV 캐시와 실행 버퍼를 감당할 여지가 생깁니다. 줄어든 것은 자리만이 아니어서, 디코딩은 토큰마다 가중치를 한 번씩 읽는 일이라 읽을 바이트가 3.5분의 1이 되면 읽는 시간도 그만큼 줄어들 여지가 생깁니다(실제 속도는 커널과 하드웨어에 달려 있습니다).
          </p>
          <p className="leading-7">
            문제는 4비트가 너무 좁다는 점입니다. 값 하나에 4비트면 구분할 수 있는 크기가 여덟 개뿐인데, 한 가중치 행렬 안에는 0.02처럼 작은 값과 0.30처럼 큰 값이 섞여 있습니다. 모든 값에 눈금 하나를 쓰면 작은 값은 전부 0으로 뭉개집니다. 아래 그림이 이 막힘을 푸는 방법을 네 값짜리 블록으로 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={FP4_SCALE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            답은 값을 몇 개씩 묶어 블록으로 만들고 블록마다 배율 하나를 두는 것입니다. 값은 4비트로 눈금 위의 한 점만 고르고, 눈금 전체를 어디에 놓을지는 배율이 맡습니다. 배율을 어떻게 정하느냐에 따라 오차가 얼마나 달라지는지는 곧 손으로 계산해 보고, 가중치와 KV 캐시에서 이 형식이 어떻게 쓰이고 어디서 깨지는지는 그 뒤에 따라갑니다.
          </p>
        </div>
        <ContentBoundary article="block-scaled-fp4-formats" />
      </section>

      <section id="why-scale" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 값은 여덟 개뿐인데 왜 정수가 아니라 부동소수일까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            4비트 부동소수는 부호 1비트, 지수 2비트, 가수 1비트로 이루어져 크기가 0, 0.5, 1, 1.5, 2, 3, 4, 6 여덟 개이고 음수는 부호로 만듭니다. 같은 4비트인 정수는 눈금이 고르게 벌어지는데 이쪽은 0 근처가 촘촘하고 큰 쪽이 성깁니다. 비트 배치와 정수 4비트와의 비교는 <Link to="/cs/ai/quantization-formats-and-granularity#floating-point-formats">양자화 숫자 형식 글</Link>이 이미 그렸으니 여기서는 되풀이하지 않습니다.
          </p>
          <p className="leading-7">
            성긴 쪽이 큰 값에 있다는 점이 이 형식을 쓰는 이유입니다. 가중치 값은 흔히 작은 쪽에 몰려 있고 큰 값은 드물어서, 작은 값끼리의 간격을 촘촘하게 하고 드문 큰 값에는 거친 간격을 주는 편이 같은 4비트로 오차를 덜 냅니다. 다만 눈금이 0에서 6까지만 뻗으므로 어느 값이든 배율로 이 범위에 맞춰 넣어야 합니다.
          </p>
          <p className="leading-7">
            배율을 텐서 전체에 하나만 두면 가장 큰 이상치 하나가 눈금을 정해 버리고, 반대로 값마다 배율을 두면 배율이 값보다 커집니다. 그 사이에서 값 16개나 32개가 배율 하나를 나눠 쓰는 블록이 현재 쓰이는 타협인데, 배율의 정의와 블록 크기가 두 형식(표준 MX와 NVFP4)을 가릅니다. 다음 절에서 네 값 블록으로 두 정의를 직접 비교합니다.
          </p>
        </div>
      </section>
    </>
  );
}
