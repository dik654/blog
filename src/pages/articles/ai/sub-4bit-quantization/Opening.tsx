import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SUB4_GRID_SHORT } from "./viz/grid.shorts";
import { SUB4_BYTES_SHORT, SUB4_OVERVIEW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → bytes(2절) → grid(3절). 숫자는 ../sub-4bit-quantization.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 8GB 카드에 270억 개를 넣으려면</h2>
        <ShortExplainer spec={SUB4_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 글에서는 270억 개짜리 밀집 모델을 값 하나에 4.5비트로 줄여 15.2GB로 만들었다. 이번에는 메모리가 8GB인 카드(설명용 가정)에 같은 모델을 올리고 싶다고 해 보자. 4.5비트로는 절반밖에 안 들어가니 값 하나를 2비트 안팎까지 내려야 한다.
          </p>
          <p className="leading-7">
            문제는 4비트에서 2비트로 가는 길이 4비트에서 8비트로 가는 길과 성질이 다르다는 데 있다. 어디서 품질이 꺾이는지, 꺾인 것을 학습으로 어디까지 되돌리는지, 값이 셋뿐인 삼진 가중치가 왜 따로 이야기되는지를 차례로 계산해 보자. 4비트 형식의 배율 구조는 <Link to="/cs/ai/block-scaled-fp4-formats#bits">앞 글</Link>, 가짜 양자화와 STE라는 학습 장치는 <Link to="/cs/ai/quantization-aware-training#ste">양자화 인지 학습 글</Link>에 있어 여기서는 다시 풀지 않는다.
          </p>
        </div>
        <ContentBoundary article="sub-4bit-quantization" />
      </section>

      <section id="bytes" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 비트 수별 바이트: 배율이 얹히면 2비트는 2.125비트</h2>
        <ShortExplainer spec={SUB4_BYTES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            값 하나가 2비트라고 해서 모델이 정확히 8분의 1이 되지는 않는다. 블록마다 배율을 저장해야 하고, 값이 셋인 삼진은 2비트 칸에 담으면 한 칸이 남기 때문이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 27B 모델의 비트 수별 바이트"
          question="270억 개 가중치를 16비트부터 삼진까지 담으면 몇 GB이고, 8GB 카드에는 어느 줄부터 들어갈까?"
          scope="(가정) 밀집 모델 270억 개, 1GB = 10⁹바이트. 2비트 줄의 배율은 블록 128개마다 16비트 하나로 놓았고, KV 캐시와 실행 버퍼는 넣지 않았다."
          steps={[
            { label: "16비트", expression: "27 × 10⁹ × 16 ÷ 8", result: "54.0GB", reason: "값 하나에 2바이트를 쓴다." },
            { label: "4.5비트", expression: "27 × 10⁹ × 4.5 ÷ 8", result: "15.2GB", reason: "앞 글의 4비트에 배율이 얹힌 값이다. 8GB 카드에는 들어가지 않는다." },
            { label: "3비트", expression: "27 × 10⁹ × 3 ÷ 8", result: "10.1GB", reason: "배율을 빼고도 8GB를 넘는다." },
            { label: "2비트와 배율", expression: "2 + 16 ÷ 128 = 2.125비트, 27 × 10⁹ × 2.125 ÷ 8", result: "7.17GB", reason: "배율 16비트를 값 128개가 나눠 지면 값당 0.125비트가 얹힌다. 8GB에서 0.8GB가 남는다." },
            { label: "삼진 이론값", expression: "log₂ 3 = 1.585, 27 × 10⁹ × 1.585 ÷ 8", result: "5.35GB", reason: "값이 셋이면 정보량이 1.585비트라 이론상 이만큼까지 줄어든다." },
            { label: "삼진 실제 저장", expression: "3⁵ = 243 ≤ 256이라 5개를 한 바이트에, 1.6비트", result: "5.40GB", reason: "다섯 값을 한 바이트에 묶으면 이론값에 가깝지만, 2비트 칸에 한 값씩 담으면 6.75GB가 된다." },
          ]}
          conclusion="8GB 카드에는 2비트(배율 포함 7.17GB)부터 들어가고 KV 캐시에 쓸 여유는 0.8GB뿐이다. 삼진은 포장을 잘하면 5.4GB까지 내려가지만, 그 이득은 품질을 얼마나 잃는지와 함께 따져야 한다."
          caveats={["블록 크기 128과 배율 16비트는 설명을 위한 가정이다. 실제 배율 구성은 형식마다 다르고, 활성값과 KV 캐시는 메모리를 따로 쓴다."]}
        />
      </section>

      <section id="grid" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 같은 행을 2비트와 삼진 격자에 옮기면</h2>
        <ShortExplainer spec={SUB4_GRID_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            들어가는 것과 쓸 만한 것은 다른 문제다. 앞 글에서 4비트 부동소수로 옮겼던 네 값 블록을 그대로 가져와 눈금이 넷인 2비트 격자와 값이 셋인 삼진 격자에 옮겨 보면, 반올림만으로 얼마나 손해를 보는지가 드러난다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 네 값의 격자 오차"
          question="(0.02, 0.11, −0.30, 0.07)을 2비트와 삼진으로 반올림하면 오차 제곱합은 4비트 블록 배율의 몇 배가 될까?"
          scope="(가정) 앞 글의 같은 행을 쓰며, 4비트 블록 배율의 오차 제곱합은 앞 글에서 계산한 0.00015다. 2비트 격자는 −0.3, −0.1, 0.1, 0.3으로 배율 0.2 = 0.30 ÷ 1.5이고 삼진은 평균 절댓값을 배율로 삼는다. 둘 다 학습하지 않은 단순 반올림이다."
          steps={[
            { label: "2비트 복원", expression: "0.02→0.1, 0.11→0.1, −0.30→−0.3, 0.07→0.1", result: "(0.1, 0.1, −0.3, 0.1)", reason: "2비트 격자에는 0이 없어 가장 가까운 값이 ±0.1이다." },
            { label: "2비트 오차", expression: "0.08² + 0.01² + 0 + 0.03² = 0.0064 + 0.0001 + 0.0009", result: "0.0074", reason: "0.00015의 약 49배다." },
            { label: "삼진 배율", expression: "(0.02 + 0.11 + 0.30 + 0.07) ÷ 4", result: "0.125", reason: "평균 절댓값이 배율이 된다." },
            { label: "삼진 정수", expression: "(0.16, 0.88, −2.4, 0.56) 반올림, −1~1로 자름", result: "(0, 1, −1, 1)", reason: "−2.4는 −1로 잘리고 0.56은 1로 올라간다." },
            { label: "삼진 복원과 오차", expression: "복원 (0, 0.125, −0.125, 0.125), 0.02² + 0.015² + 0.175² + 0.055²", result: "0.0343", reason: "가장 큰 값 −0.30이 −0.125로 줄면서 오차가 커진다. 0.00015의 약 228배다." },
          ]}
          conclusion="같은 행에서 4비트 블록 배율은 0.00015, 2비트는 0.0074(약 49배), 삼진은 0.0343(약 228배)이다. 격자가 거칠어질수록 오차는 한 단계에 수십 배씩 늘어난다."
          caveats={["2비트 격자와 삼진 배율은 가르치려고 단순하게 잡은 값이며, 학습으로 배율을 정하는 실제 방법은 4절에서 본다. 네 값짜리 행 하나라서 통계적 결론은 아니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 행에서 보듯 반올림만으로는 4비트 아래를 감당하기 어렵다. 그래서 낮은 비트는 거의 늘 격자 안에서 재학습하는 쪽으로 가는데, 그 재학습이 가중치를 얼마나 옮기는지를 다음 절에서 본다.
          </p>
        </div>
      </section>
    </>
  );
}
