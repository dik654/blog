import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPEC_LENGTH_SHORT } from "./viz/length.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → fixed-k-ledger. 숫자는 ../speculation-length-adaptation.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 서버에서 코드 요청은 빨라지는데 잡담은 그대로입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            추측 디코딩을 켠 서버에 두 요청이 함께 들어왔다고 해 봅시다(설명용으로 구성한 가정 사례입니다). 하나는 코드를 고치는 요청이고, 다른 하나는 가벼운 잡담입니다. 설정에는 후보 개수 K=4가 한 줄 적혀 있고 두 요청에 똑같이 적용됩니다.
          </p>
          <p className="leading-7">
            코드 요청은 초안 모델이 쓴 후보를 대상 모델이 거의 다 받아 주니 K=4가 아쉽고, 잡담은 둘째 후보에서 거부되니 K=4가 낭비입니다. 한 숫자가 두 요청을 모두 맞출 수는 없습니다.
          </p>
          <p className="leading-7">
            이 글은 그 K를 요청마다, 실행하는 동안 바꾸는 방법을 묻습니다. 무엇을 보고 길이를 줄이거나 늘리는지, 배치에 요청이 여럿일 때 길이를 어떻게 하나로 묶는지가 두 질문입니다.
          </p>
          <p className="leading-7">
            <Link to="/cs/ai/vllm-spec-decode#overview">추측 디코딩의 원리</Link>에서 후보를 쓰고 한 번에 검증한다는 것과, <Link to="/cs/ai/speculative-decoding-variants#cost">변형 비교의 시간 장부</Link>에서 회차 시간을 후보·검증·정리로 나누는 식을 본 독자를 가정합니다. 이 장을 읽기 전에 그 둘이 먼저 필요합니다.
          </p>
        </div>
        <ShortExplainer spec={SPEC_LENGTH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 두 점입니다. 길이를 정하는 신호는 검증이 끝난 뒤에야 얻을 수 있고, 요청별로 정한 길이를 배치 전체에 그대로 쓰면 가장 긴 요청이 나머지를 붙잡습니다.
          </p>
          <p className="leading-7">
            이 글이 다루지 않는 것도 먼저 밝힙니다. 후보를 어디서 만드는지(별도 모델, 앞쪽 층, 보조 머리)와 후보를 갈래로 펼치는 방식은 변형 비교 글이 맡고, 여기서는 후보를 한 줄로 쓴다고 보고 그 줄의 길이만 다룹니다.
          </p>
        </div>
        <ContentBoundary article="speculation-length-adaptation" />
      </section>

      <section id="fixed-k-ledger" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 고정한 K 하나는 쉬운 요청과 어려운 요청 중 한쪽을 손해 봅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            손해가 얼마인지 장부로 세어 봅시다. 후보가 맞을 확률을 위치마다 같은 α라고 두면, 후보를 K개 쓴 한 회차에서 확정되는 토큰은 평균 1+α+α²+…+α^K개입니다(맨 앞의 1은 대상 모델이 어떤 경우에도 하나는 확정하기 때문입니다).
          </p>
          <p className="leading-7">
            비용은 후보 한 개에 0.1, 검증에 1.2라고 둡니다. 기준 모델이 한 토큰을 만드는 시간이 1입니다. 후보를 늘릴수록 후보 쓰는 시간이 K × 0.1만큼 늘고, 확정 토큰은 α가 작을수록 금세 포화합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · K를 바꿨을 때의 속도 비"
          question="코드 요청(α=0.9)과 잡담(α=0.5)에서 K=2, 4, 8의 속도 비는 얼마일까요?"
          scope="한 회차 시간 = 0.1 × K + 1.2, 속도 비 = 평균 확정 수 ÷ 회차 시간입니다. 위치마다 수락 확률이 같다는 단순한 모형이고 모든 값이 가정입니다."
          steps={[
            { label: "코드 K=2", expression: "(1+0.9+0.81) ÷ (0.2+1.2)", result: "2.71 ÷ 1.4 ≈ 1.94배", reason: "후보가 거의 다 맞는데 두 개에서 멈춥니다." },
            { label: "코드 K=8", expression: "6.126 ÷ (0.8+1.2)", result: "≈ 3.06배", reason: "후보를 늘린 만큼 확정 토큰이 따라 늘어납니다." },
            { label: "잡담 K=2", expression: "(1+0.5+0.25) ÷ 1.4", result: "1.75 ÷ 1.4 = 1.25배", reason: "수락 확률이 낮아 두 개면 충분합니다." },
            { label: "잡담 K=8", expression: "1.996 ÷ 2.0", result: "≈ 1.00배", reason: "확정 토큰은 2개에서 포화했는데 후보 쓰는 시간만 늘었습니다." },
            { label: "고정 K=4", expression: "코드 2.559배, 잡담 1.211배", result: "둘 다 최적에 못 미침", reason: "코드는 K=12 근처 3.11배, 잡담은 K=2~3의 1.25배가 최고입니다." },
          ]}
          conclusion="K=8로 고정하면 잡담의 이득이 사라지고, K=2로 고정하면 코드 요청이 3.06배 대신 1.94배에 그칩니다."
          caveats={["위치마다 수락 확률이 같다는 가정은 단순화입니다. 실제로는 뒤쪽 후보일수록 맞을 확률이 떨어지고 요청 안에서도 구간마다 달라집니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 평균적으로 좋은 고정값을 찾는 방법이 흔합니다. 데이터셋마다 K를 바꿔 가며 미리 재 보고 가장 빠른 값을 고르는 방식인데, 논문은 이 탐색에 데이터셋당 약 2.7시간이 들었다고 보고합니다(저자 평가). 요청의 성격이 바뀌면 그 값도 다시 틀립니다.
          </p>
          <p className="leading-7">
            그럼 요청이 쉬운지 어려운지를 실행 중에 알아내면 됩니다. 문제는 무엇을 보고 아느냐이고, 다음 절에서 그 신호를 고릅니다.
          </p>
        </div>
      </section>
    </>
  );
}
