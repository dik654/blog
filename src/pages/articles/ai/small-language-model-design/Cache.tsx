import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StackTable from "@/components/articles/stack-table";
import { SMALL_KV_SHORT } from "./viz/kv.shorts";
import { TOKENS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: kv(6절) → tokens(7절). 숫자는 ../small-language-model-design.tsx 머리 주석의 공유 숫자. */
export default function Cache() {
  return (
    <>
      <section id="kv" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 가중치는 줄었는데 맥락의 저장량은 그대로다</h2>
        <ShortExplainer spec={SMALL_KV_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델을 줄이면 가중치는 파라미터 수에 비례해 작아지지만, 토큰마다 쌓이는 키와 값의 크기는 층 수와 KV 헤드 수가 정하기 때문에 같이 작아지지 않는다. 식은 2 × 층 × KV 헤드 × 헤드 크기 × 바이트이고, 유도와 큰 모델의 사례는 <Link to="/cs/ai/kv-cache-fundamentals">KV 캐시 기초</Link>에 있다.
          </p>
          <p className="leading-7">
            SmolLM3 3B의 설정을 넣어 보자. 36층, KV 헤드 4개, 헤드 크기 2,048 ÷ 16 = 128이고 최대 길이는 65,536이다. 토큰 하나가 남기는 양이 2 × 36 × 4 × 128 × 2바이트 = 73,728바이트이니, 64K 맥락 한 요청이 쌓는 양은 73,728 × 65,536 ≈ 4.83GB이다.
          </p>
          <p className="leading-7">
            같은 모델의 가중치는 3B × 2바이트 = 약 6GB이니, 한 요청의 맥락이 가중치의 80%에 이른다. 70B급 모델에서는 가중치가 140GB라 같은 맥락이 작아 보이지만, 소형 모델에서는 요청 두어 개만 쌓여도 맥락이 메모리를 지배한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 소형 모델의 설정에는 저장량을 줄이는 선택이 눈에 띄게 많다. 우선 KV 헤드 수를 보면 SmolLM2 1.7B는 32개(헤드 크기 64)라 토큰당 2 × 24 × 32 × 64 × 2 = 196,608바이트(192KiB)였는데, SmolLM3 3B는 4개로 줄여 72KiB가 된다. 다만 두 모델은 데이터와 크기가 달라서 이 변경이 정확도에 준 영향은 이 비교로 알 수 없다.
          </p>
          <p className="leading-7">
            다음은 전역 어텐션 층의 비율이다. 전역이 아닌 층은 창 안의 토큰만 저장하니 그 층의 몫이 길이와 무관한 상수가 된다. Aion 2.3B는 28층 중 7층만 전역이고 21층이 창 2,048(KV 헤드 8, 헤드 크기 128)이며, Gemma 4 E2B는 35층 중 7층이 전역이고 28층이 창 512이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 전역 층을 줄이면 저장이 얼마나 줄까"
          question="Aion 2.3B를 32,768토큰 맥락에서 돌릴 때, 전부 전역이었다면과 실제 구성의 저장량 차이는?"
          scope="공개 설정(2026-12-25)의 값이다. KV 헤드 8, 헤드 크기 128, bf16, 요청 하나. 창 안 토큰만 저장한다고 가정했고 엔진의 블록 단위 올림은 무시했다."
          steps={[
            { label: "층당 토큰당", expression: "2 × 8 × 128 × 2바이트", result: "4,096바이트", reason: "K와 V 두 벌, KV 헤드 8개, 헤드 크기 128이다." },
            { label: "전부 전역(28층)", expression: "4,096 × 28 × 32,768", result: "3.76GB", reason: "모든 층이 전체 맥락을 저장하는 기준선이다." },
            { label: "전역 7층", expression: "4,096 × 7 × 32,768", result: "0.94GB", reason: "전역 층은 길이를 따라 늘어난다." },
            { label: "창 21층", expression: "4,096 × 21 × 2,048", result: "0.18GB", reason: "창 2,048개 토큰만 저장하므로 길이와 무관하다." },
            { label: "합계와 비율", expression: "0.94 + 0.18 = 1.12, 3.76 ÷ 1.12", result: "1.12GB, 약 3.4배", reason: "맥락이 길어질수록 배수는 4배(28 ÷ 7)에 가까워진다." },
          ]}
          conclusion="같은 모델을 전역 층 4분의 1로 설계하면 32K에서 저장이 3.4배, 긴 맥락일수록 4배에 가깝게 줄어든다."
          caveats={["Gemma 4 E2B는 설정에 KV 공유 층 20개가 따로 있고 전역 층의 헤드 크기도 달라, 같은 방식으로 단정하지 않았다(헤드 크기 256으로 통일해 어림하면 128K에서 4.7GB 대 0.95GB, 약 4.9배)."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            전역과 지역의 비율을 얼마로 잡을지에 대해 Gemma 3 보고서는 1:1에서 5:1로 바꿔도 퍼플렉서티 변화가 미미했고 창 크기를 상당히 줄여도 큰 영향이 없었다고 보고한다(2B급 모델, 텍스트만, 저자 평가). 구성이 가진 한계와 변형은 <Link to="/cs/ai/sparse-windowed-attention-patterns">윈도·희소 어텐션 글</Link>이 맡는다.
          </p>
          <p className="leading-7">
            선형 순환 층을 섞는 쪽은 한 걸음 더 나간다. Qwen3.5 0.8B는 24층 중 18층이 게이트 델타넷(선형 어텐션의 한 종류)이고 전역 어텐션은 6층뿐이다. 이 6층이 KV 헤드 2개에 헤드 크기 256이라 토큰당 2 × 6 × 2 × 256 × 2 = 12,288바이트를 쌓으니 최대 길이 262,144토큰에서도 3.2GB에 그치고, 선형 층의 상태는 길이에 따라 늘지 않는다. 원리는 <Link to="/cs/ai/linear-attention-and-state-space-models">선형 어텐션과 상태 공간 모델</Link>에 있다.
          </p>
          <p className="leading-7">
            다만 이 숫자들은 모델 하나가 요청 하나를 받을 때의 저장량이고, 여러 요청을 한꺼번에 받는 서빙에서의 용량은 <Link to="/cs/ai/llm-serving-capacity">서빙 용량 글</Link>이 이어서 계산한다.
          </p>
        </div>
      </section>

      <section id="tokens" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 파라미터 하나에 토큰을 몇 개 먹였나</h2>
        <ShortExplainer spec={TOKENS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 연산을 가장 아껴 쓰는 비율로 알려진 것이 파라미터 하나당 토큰 약 20개(Chinchilla의 계산)이다. 이 비율이 어디까지 맞는지는 <Link to="/cs/ai/transformer-architecture#scaling-laws">트랜스포머 구조 글의 규모 법칙 절</Link>에서 다루었으니, 여기서는 소형 공개 모델이 이 비율에서 얼마나 벗어나 있는지만 센다.
          </p>
        </div>
        <StackTable
          columns={["모델(공급자 보고)", "파라미터", "학습 토큰", "파라미터당 토큰", "20 대비"]}
          rows={[
            ["Gemma 3 27B", "27B", "14T", "약 520", "26배"],
            ["Gemma 3 4B", "4B", "4T", "약 1,000", "50배"],
            ["Gemma 3 1B", "1B", "2T", "약 2,000", "100배"],
            ["Phi-4-mini", "3.8B", "5T", "약 1,320", "66배"],
            ["SmolLM3 3B", "3B", "11.2T", "약 3,730", "187배"],
            ["SmolLM2 1.7B", "1.7B", "약 11T", "약 6,470", "324배"],
            ["LFM2 1.2B", "1.17B", "10T", "약 8,550", "427배"],
          ]}
          caption="토큰 수는 각 보고서·카드에 적힌 값이고(Gemma 3의 토큰에는 이미지와 섞인 학습분이 포함), 나눈 값은 이 글에서 계산했다. Gemma 4와 Qwen3 소형판의 개별 토큰 수는 열어 본 문서에서 찾지 못했다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 계열 안에서도 작을수록 파라미터당 토큰이 많아, Gemma 3는 27B에서 520이던 값이 1B에서 2,000으로 약 3.9배가 된다. 소형 모델 설계에서 구조만큼 큰 선택이 바로 이 토큰 양이다.
          </p>
          <p className="leading-7">
            왜 20에 머물지 않을까. 학습 연산을 6 × 파라미터 × 토큰으로 어림하면 SmolLM3 3B는 파라미터 3×10⁹개가 토큰 11.2×10¹²개를 지나므로 여기에 6을 곱해 약 2.0×10²³이다. 같은 연산을 파라미터당 20토큰으로 쓰면 120·N² = 2.0×10²³에서 N ≈ 41B, 토큰은 0.82T가 된다.
          </p>
          <p className="leading-7">
            41B 모델이 같은 학습 비용에서 더 나을 수 있지만, 토큰 하나를 만들 때 쓰는 계산이 활성 파라미터에 비례한다고 보면 41B 쪽의 토큰당 계산량은 3B 쪽의 41 ÷ 3 ≈ 13.7배이다. 휴대기기나 대량 서빙처럼 학습은 한 번이고 추론은 수없이 반복되는 곳에서는 학습 효율을 포기하고 추론이 싼 쪽을 고른 셈이다(6ND와 비례는 어림이고, 두 모델의 품질이 같다는 가정은 하지 않았다).
          </p>
          <p className="leading-7">
            토큰 양만 늘려서는 한계가 있어 학습 방법도 따로 쓰인다. Gemma 3 보고서는 모든 모델을 지식 증류로 학습했다고 적고, Qwen3 보고서는 가벼운 모델에는 큰 모델의 로짓을 바로 증류하는 방식이 여러 번에 나눈 후처리를 대신할 수 있다고 예비 실험을 근거로 설명하는데, 둘 다 공급자 보고이다.
          </p>
          <p className="leading-7">
            반면 MobileLLM은 125M과 350M에서 LLaMA-v2 7B를 선생으로 쓴 증류가 학습을 2.6~3.2배 느리게 하고 정확도는 비슷하거나 낮았다고 보고한다. 규모와 선생, 학습 조건이 달라 어느 쪽이 맞다고 가르지 못하고, 절차와 비용은 <Link to="/cs/ai/knowledge-distillation">지식 증류 글</Link>에서 따로 다룬다.
          </p>
          <p className="leading-7">
            한편 SmolLM2 논문은 11T 토큰이 모은 데이터셋을 약 두 번 도는 양이라고 밝히고, 학습 구간마다 데이터 혼합 비율을 평가에 맞춰 조정하며, 기존 수학·코드 데이터가 너무 작거나 질이 낮은 곳에는 새 데이터셋을 만들었다고 적는다. 토큰을 늘리는 데는 질 좋은 데이터가 같이 따라가야 하고, 그 작업은 <Link to="/cs/ai/llm-dataset-engineering-and-cleaning">데이터 정제 글</Link>의 몫이다.
          </p>
        </div>
      </section>
    </>
  );
}
