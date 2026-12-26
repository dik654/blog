import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DEPTH_HEAD_SHORT, VOCAB_HEAD_SHORT, PER_LAYER_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: depth-width(3절) → vocab(4절) → per-layer(5절). 숫자는 ../small-language-model-design.tsx 머리 주석의 공유 숫자. */
export default function Shape() {
  return (
    <>
      <section id="depth-width" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 깊게 쌓을까, 넓게 만들까</h2>
        <ShortExplainer spec={DEPTH_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            층 몸통의 크기는 대략 층 수 곱하기 은닉 차원의 제곱이라서, 같은 예산에서 은닉을 줄이면 그만큼 층을 더 쌓을 수 있다. 은닉 2,048에 16층과 은닉 1,536에 28층을 견주면 2,048² × 16 = 67.1M, 1,536² × 28 = 66.1M(단위는 층 상수를 뗀 값)으로 1.6%밖에 차이 나지 않는다.
          </p>
          <p className="leading-7">
            여기에 단어표를 얹으면 그림이 달라진다. 단어표는 어휘 × 은닉이라 은닉이 줄면 같이 줄어서, 폭을 줄인 쪽은 몸통이 같아도 총량이 더 작다. 아래 계산은 어휘 128,000과 층당 12·d²(고전적인 어텐션 4d² + 피드포워드 8d²)를 가정해 이를 확인한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 층 몸통, 다른 총량"
          question="은닉 2,048 × 16층과 은닉 1,536 × 28층의 총 파라미터는 얼마나 다를까?"
          scope="설명용 가정이다. 층당 12·d², 어휘 128,000, 입력·출력 표를 한 벌로 공유한다. 실제 모델은 GQA와 피드포워드 비율이 달라 상수가 다르다."
          steps={[
            { label: "넓고 얕은 몸통", expression: "12 × 2,048² × 16", result: "805.3M", reason: "12 × 4,194,304(= 2,048²) × 16층으로 805,306,368이다." },
            { label: "좁고 깊은 몸통", expression: "12 × 1,536² × 28", result: "792.7M", reason: "12 × 2,359,296(= 1,536²) × 28층으로 792,723,456이다." },
            { label: "단어표(넓은 쪽)", expression: "128,000 × 2,048", result: "262.1M", reason: "어휘 곱하기 은닉이다." },
            { label: "단어표(좁은 쪽)", expression: "128,000 × 1,536", result: "196.6M", reason: "은닉이 줄어든 만큼 선형으로 줄어든다." },
            { label: "총량", expression: "805.3 + 262.1 대 792.7 + 196.6", result: "1,067.4M 대 989.3M", reason: "좁고 깊은 쪽이 7.3% 작아, 그 차이로 층을 두어 개 더 쌓을 수 있다." },
          ]}
          conclusion="몸통은 1.6% 차이인데 단어표 때문에 총량은 7.3% 차이가 난다. 남는 78M은 층 몇 개 분량이다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 방향을 실험으로 밀어붙인 쪽이 MobileLLM이다. 저자들은 125M과 350M 규모에서 깊이와 폭만 바꾼 모델 19개를 학습해 비교했고(탐색 실험은 0.25T 토큰, 최종 모델은 1T 토큰), 12층보다 30층이나 42층이 제로샷 상식 추론 과제 대부분에서 좋았다고 보고한다.
          </p>
          <p className="leading-7">
            논문은 큰 모델의 규모 법칙이 구조 모양을 별로 중요하지 않게 본 통념과 달리, 용량이 작을수록 깊이가 효과적이라고 주장한다(저자 평가, 125M·350M 한정). 그래도 깊이에는 값이 따른다. 층은 앞 층의 출력이 있어야 시작하니 병렬로 계산할 수 없고, 같은 논문의 iPhone 13 측정(FP16, 50회 평균)에서 125M 30층 모델의 실행이 15.6ms인 데 비해 층을 60개로 늘린 모델은 29.0ms로 86% 느렸다.
          </p>
          <p className="leading-7">
            그 지연을 피하려고 같은 논문이 낸 방법은 인접한 두 블록의 가중치를 공유하는 것이다. 층 수는 60이어도 가중치는 30층 분량이라 읽는 양이 같고, 실행 시간은 16.0ms로 2.6%만 늘면서 정확도가 0.7점 올랐다고 한다(125M, 저자 평가).
          </p>
        </div>
        <div className="my-6">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">모델(공개 설정)</th>
                <th className="py-2 pr-3">층</th>
                <th className="py-2 pr-3">은닉</th>
                <th className="py-2">피드포워드 중간 ÷ 은닉</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">OLMo 2 1B</td><td className="py-2 pr-3">16</td><td className="py-2 pr-3">2,048</td><td className="py-2">4.0</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Qwen3 1.7B</td><td className="py-2 pr-3">28</td><td className="py-2 pr-3">2,048</td><td className="py-2">3.0</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Aion 2.3B</td><td className="py-2 pr-3">28</td><td className="py-2 pr-3">2,048</td><td className="py-2">4.0</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SmolLM3 3B</td><td className="py-2 pr-3">36</td><td className="py-2 pr-3">2,048</td><td className="py-2">5.4</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">MiniCPM5 2B</td><td className="py-2 pr-3">42</td><td className="py-2 pr-3">2,048</td><td className="py-2">3.0</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Qwen3 0.6B</td><td className="py-2 pr-3">28</td><td className="py-2 pr-3">1,024</td><td className="py-2">3.0</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Qwen3.5 0.8B</td><td className="py-2 pr-3">24</td><td className="py-2 pr-3">1,024</td><td className="py-2">3.5</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Gemma 4 E2B</td><td className="py-2 pr-3">35</td><td className="py-2 pr-3">1,536</td><td className="py-2">4.0</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            공개 설정을 늘어놓으면 방향이 일치하지 않는다. 은닉 2,048 하나만 봐도 층이 16개(OLMo 2 1B)에서 42개(MiniCPM5 2B)까지 퍼져 있고, 피드포워드 비율도 3.0에서 5.4로 제각각이며, Qwen3는 0.6B와 1.7B가 은닉만 다르고 층은 둘 다 28개다.
          </p>
          <p className="leading-7">
            각 팀이 왜 그 값을 골랐는지는 이 글에서 연 카드와 보고서로 확인하지 못했으므로 이유를 짐작해 적지 않는다. 확인된 것은 MobileLLM이 두 규모에서 깊이가 유리하다고 측정했다는 것, 그리고 깊이가 지연으로 값을 치른다는 것 둘이다.
          </p>
        </div>
      </section>

      <section id="vocab" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 어휘가 클수록 단어표가 몸집을 불린다</h2>
        <ShortExplainer spec={VOCAB_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            단어표가 하는 일은 둘이다. 입력에서는 토큰 번호로 한 줄을 읽어 오기만 하니 계산이 없고, 출력에서는 마지막 은닉 벡터에 표 전체를 곱해 모든 토큰의 점수를 만들기 때문에 토큰 하나를 만들 때마다 표를 통째로 읽는다.
          </p>
          <p className="leading-7">
            Qwen3.5 0.8B로 따지면 단어표 254M개가 bf16으로 약 0.51GB이고, 전체 가중치 약 1.6GB의 3분의 1이다. 토큰을 생성할 때마다 그만큼을 메모리에서 읽는다는 뜻이라, 메모리 대역폭에 묶인 <Link to="/cs/ai/prefill-decode-phase-dynamics">디코드</Link>에서는 어휘 크기가 곧바로 지연에 닿는다.
          </p>
          <p className="leading-7">
            그런데도 어휘를 키우는 이유는 토큰을 더 긴 글자 덩어리로 자르기 위해서다. Phi-4-mini 보고서는 어휘 200,064를 다국어 입출력을 더 효율적으로 다루려는 선택으로 적었고, Gemma 3 보고서는 Gemini 2.0과 같은 토크나이저를 쓰면서 다국어 데이터를 늘렸다고 한다. 한 문장이 토큰 몇 개로 잘리는지는 <Link to="/cs/ai/tokenizer">토크나이저 글</Link>에 있다.
          </p>
          <p className="leading-7">
            그렇다면 입력 표와 출력 표를 하나로 묶는 것이 큰 어휘의 부담을 줄이는 가장 값싼 수단이다. MobileLLM은 은닉 512, 어휘 32,000, 30층의 125M 모델에서 입력·출력 표가 각각 16M이라 합치면 전체의 20%를 넘는다고 짚는다(LLaMA-7B에서는 3.7%, 70B에서는 0.7%).
          </p>
          <p className="leading-7">
            공유하면 16M(11.8%)이 줄고 평균 정확도는 44.8에서 44.6으로 0.2점 내려갔다. 그러나 아낀 파라미터로 층을 2개 더해 32층으로 만들면 45.0이 되어 원래보다 좋아졌다(저자 평가, 같은 논문의 표 1). 줄인 몫을 어디에 쓰느냐까지 한 묶음으로 설계해야 득이 남는다는 뜻이다.
          </p>
          <p className="leading-7">
            공개 설정을 보면 모두가 묶지는 않는다. MiniCPM5 2B 카드의 전체 2,516,756,480개에서 비임베딩 1,981,982,720개를 빼면 534,773,760개가 남고, 이는 130,560개 × 2,048 × 2벌과 정확히 같으니 입력과 출력 표가 따로 있다는 뜻이다. 묶었다면 267M(10.6%)이 줄었겠지만 묶지 않은 이유는 카드에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            반대로 Qwen3와 Qwen3.5, SmolLM2·3, Phi-4-mini, Aion, Gemma 4 E2B의 설정은 tie_word_embeddings가 참이다. 큰 모델에서는 단어표가 5% 정도라 공유로 얻는 것이 적고, 작은 모델에서는 10~30%라 얻는 것이 크니 소형에서 묶는 쪽이 다수라고 읽을 수 있다. 다만 이것은 설정 몇 개를 센 결과이지 통계가 아니다.
          </p>
        </div>
      </section>

      <section id="per-layer" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 유효 2.3B가 저장 5.1B가 되는 계산</h2>
        <ShortExplainer spec={PER_LAYER_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Gemma 4 E2B의 카드는 크기를 "유효 2.3B, 임베딩을 포함하면 5.1B"라고 적는다. 각 디코더 층이 토큰마다 자기만의 작은 임베딩을 하나씩 더 갖는 층별 임베딩(PLE) 때문인데, 이 표는 커도 빠른 조회에만 쓰이니 유효 파라미터가 훨씬 작다는 설명이다.
          </p>
          <p className="leading-7">
            설정 파일에 그 크기를 계산할 값이 다 들어 있으니, 층별 표의 어휘 262,144와 층마다 토큰당 256개 값, 35개 층으로 합을 구해 카드의 두 숫자와 맞춰 본다. 다만 이 해석은 카드 문장이 아니라 이 글에서 계산해 맞춰 본 결과다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 2.3B와 5.1B 사이"
          question="설정 파일의 값으로 유효 2.3B와 저장 5.1B의 차이가 설명될까?"
          scope="Gemma 4 E2B 설정(vocab_size_per_layer_input 262,144, hidden_size_per_layer_input 256, 35층, 은닉 1,536)과 카드의 인코더 크기(비전 약 150M, 오디오 약 300M)이다."
          steps={[
            { label: "층별 표", expression: "262,144 × 35 × 256", result: "2,348,810,240", reason: "어휘 × 층 × 층별 벡터 크기이다. 약 2.35B." },
            { label: "일반 단어표", expression: "262,144 × 1,536", result: "402,653,184", reason: "입력과 출력이 묶여 한 벌이며 약 0.40B이다." },
            { label: "인코더", expression: "150M + 300M", result: "450M", reason: "카드의 비전·오디오 인코더 크기이다." },
            { label: "유효 2.3B에 더하면", expression: "2.3B + 2.35B + 0.45B", result: "5.10B", reason: "카드의 저장 5.1B와 맞는다. 유효 2.3B가 단어표 0.40B를 포함한다고 읽어야 맞는다." },
            { label: "토큰당 읽는 양", expression: "35 × 256 × 2바이트", result: "17,920바이트", reason: "층별 표에서 토큰 하나가 읽는 것은 층마다 256개 값 한 줄뿐이라 곱셈이 아니라 조회이다." },
          ]}
          conclusion="유효와 저장의 차이 2.8B는 층별 표 2.35B와 인코더 0.45B의 합으로 설명된다. 토큰마다 읽는 층별 표는 17.5KiB 정도이다."
          caveats={["유효 2.3B가 정확히 어디까지를 포함하는지는 카드의 정의가 아니라 이 합이 맞는다는 데서 읽은 것이다.", "설정에는 num_kv_shared_layers 20과 use_double_wide_mlp도 있으나 카드 본문에서 뜻을 찾지 못해 계산에 넣지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 구분이 중요한 이유는 모델이 휴대기기에서 차지하는 메모리와 토큰마다 쓰는 계산이 다른 숫자가 되기 때문이다. 메모리에는 5.1B 전체가 올라가야 하고(층별 표를 어디에 둘지는 엔진의 몫이라 카드에서 확인하지 못했다), 토큰당 곱셈은 유효 2.3B 몫이다.
          </p>
          <p className="leading-7">
            총량은 크게 두고 토큰당 계산은 작게 묶는다는 점에서는 MoE도 같은 쪽이다. Gemma 4 카드의 26B A4B는 총 25.2B에 활성 3.8B라 활성 비율이 15%이고, 층별 표가 곱셈 없는 조회로 하는 일을 MoE는 전문가를 골라 쓰는 방식으로 해낸다. 라우팅과 부하 균형은 <Link to="/cs/ai/mixture-of-experts">MoE 글</Link>이 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
