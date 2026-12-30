import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StackTable from "@/components/articles/stack-table";
import { SMALL_BUDGET_SHORT } from "./viz/budget.shorts";
import { BUDGET_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → budget(2절). 숫자는 ../small-language-model-design.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 1B 모델에서 단어표가 약 30%를 차지한다</h2>
        <ShortExplainer spec={SMALL_BUDGET_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            Gemma 3 기술 보고서의 파라미터 표를 보면 10억짜리 모델은 임베딩이 3억 200만 개이고 나머지 층이 6억 9,800만 개다. 토큰 번호를 벡터로 바꾸는 표가 모델의 30%를 차지하는 셈인데, 270억짜리 모델은 같은 표가 14억 남짓으로 전체의 5% 정도에 그친다.
          </p>
          <p className="leading-7">
            그래서 작은 모델을 큰 모델의 축소판으로 보면 어긋난다. 큰 모델에서는 반올림 오차에 가깝던 항목(단어표, 출력 층, 토큰마다 쌓이는 키·값 저장량)이 작은 모델에서는 예산의 한 덩어리가 되고, 설계자가 따로 정해야 하는 선택으로 올라온다.
          </p>
          <p className="leading-7">
            출발점은 공개된 설정 파일을 열어 파라미터가 어디에 쓰이는지 손으로 세는 일이다. 거기서 질문이 차례로 이어진다. 층을 깊게 쌓을지 넓게 만들지, 어휘를 얼마나 키우고 입력·출력 표를 하나로 쓸지, 어텐션이 만드는 저장량을 어떻게 줄일지, 토큰을 얼마나 먹일지가 그 질문이다.
          </p>
          <p className="leading-7">
            순위표는 만들지 않는다. 모델 크기와 벤치마크 점수는 공급자가 카드에 적은 값을 옮겼고, 층 수나 은닉 차원은 2026-12-25에 설정 파일을 내려받아 직접 센 값이다. 어텐션 변형은 <Link to="/cs/ai/sparse-windowed-attention-patterns">윈도·희소 어텐션</Link>, 전문가 혼합은 <Link to="/cs/ai/mixture-of-experts">MoE</Link> 글이 이미 다루었으므로, 여기서는 소형 모델이 그중 무엇을 고르는지만 따라간다.
          </p>
          <p className="leading-7">
            위 그림에서 먼저 눈에 들어오는 점이 둘 있다. 단어표는 입력에서 한 줄만 읽히지만 출력에서는 통째로 쓰이니 두 번 세지 않을 방법(공유)이 있고, 같은 파라미터 수라도 폭을 줄이는 순간 단어표가 함께 줄어 층을 더 얹을 여유가 생긴다. 층별 표처럼 저장은 크지만 곱셈에는 안 들어가는 파라미터까지 있으면 "몇 B짜리 모델"이라는 말부터 저장 기준과 계산 기준 둘로 갈리는 셈이다. 마지막 장면은 같은 학습 연산을 작게 오래 쓸지 크게 짧게 쓸지를 고르게 하는데, 그 차이는 학습이 아니라 서빙 비용에서 드러난다.
          </p>
        </div>
        <ContentBoundary article="small-language-model-design" />
      </section>

      <section id="budget" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 설정 파일 숫자로 모델 크기를 다시 세어 보면</h2>
        <ShortExplainer spec={BUDGET_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            층 하나가 쓰는 파라미터는 어텐션의 네 투영(질의 q, 키 k, 값 v, 출력 o)과 SwiGLU 피드포워드의 세 행렬(게이트, 업, 다운)이 거의 전부다. 정규화 층의 가중치는 은닉 차원 하나짜리라 무시해도 되고, 단어표는 어휘 크기 곱하기 은닉 차원이다.
          </p>
          <p className="leading-7">
            Qwen3-1.7B의 설정으로 직접 해 보자. 은닉 2,048, 층 28개, 어텐션 헤드 16개(헤드 크기 128), KV 헤드 8개, 피드포워드 중간 차원 6,144, 어휘 151,936이며, 출력 층은 단어표를 그대로 쓴다(tie_word_embeddings가 참).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 설정 파일에서 모델 크기 복원"
          question="Qwen3-1.7B의 설정만으로 파라미터가 1.7B 근처로 나올까?"
          scope="공개 설정 파일(2026-12-25 확인)의 값이다. 정규화 가중치는 무시했고 출력 층은 단어표와 같은 표라 한 번만 센다."
          steps={[
            { label: "어텐션 q와 o", expression: "2 × 2,048 × (16 × 128)", result: "8,388,608", reason: "질의는 헤드 16개 × 128 = 2,048차원으로 나가고, 출력 투영은 그 반대 방향이라 크기가 같다." },
            { label: "어텐션 k와 v", expression: "2 × 2,048 × (8 × 128)", result: "4,194,304", reason: "KV 헤드가 8개뿐이라 질의 쪽의 절반 폭이다." },
            { label: "피드포워드", expression: "3 × 2,048 × 6,144", result: "37,748,736", reason: "게이트·업·다운 세 행렬이 모두 은닉 × 중간 차원이다." },
            { label: "층 28개", expression: "(8,388,608 + 4,194,304 + 37,748,736) × 28", result: "1,409,286,144", reason: "층 하나가 50,331,648이고 층마다 같은 크기가 반복된다." },
            { label: "단어표", expression: "151,936 × 2,048", result: "311,164,928", reason: "입력 조회와 출력 투영이 같은 표라 한 번만 더한다." },
            { label: "합계", expression: "1,409,286,144 + 311,164,928", result: "1,720,451,072", reason: "카드의 1.7B와 맞는다." },
          ]}
          conclusion="설정의 숫자 여섯 개로 1.72B가 나오고, 그중 단어표가 18%이다."
          caveats={["정규화·편향이 없다는 설정(attention_bias가 거짓)이라 오차가 작다. 편향이 있는 구조는 조금 더해야 한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 식을 은닉 1,024인 Qwen3-0.6B에 넣으면 층 몸통이 약 440M으로 나오는데, 카드가 적은 비임베딩 0.44B와 일치한다. 여기에 단어표 155.6M을 더하면 0.596B이니, 단어표 비중은 0.6B에서 26%, 1.7B에서 18%로 모델이 작아질수록 커진다.
          </p>
          <p className="leading-7">
            층 몸통은 은닉 차원의 제곱으로 자라고 단어표는 은닉 차원에 비례해서만 자라기 때문이다. 은닉이 절반이 되면 몸통은 4분의 1로 줄지만 단어표는 절반이 남으니 비중이 오르고, 어휘가 큰 모델일수록 이 효과가 두드러진다.
          </p>
        </div>
        <StackTable
          columns={["모델(공개 설정·카드)", "어휘", "단어표(어휘×은닉)", "전체 대비", "입력·출력"]}
          rows={[
            ["SmolLM2 1.7B", "49,152", "100.7M", "약 6%", "공유"],
            ["SmolLM3 3B", "128,256", "262.7M", "약 9%", "공유"],
            ["LFM2 1.2B", "65,536", "134.2M", "약 11%", "설정에 표기 없음"],
            ["MiniCPM5 2B", "130,560", "267.4M × 2벌", "약 21%(두 벌)", "따로"],
            ["Phi-4-mini 3.8B", "200,064", "614.6M", "약 16%", "공유"],
            ["Aion 2.3B", "200,029", "409.7M", "약 18%", "공유"],
            ["Qwen3.5 0.8B", "248,320", "254.3M", "약 32%", "공유"],
            ["Gemma 3 1B", "약 256K", "302M(보고서 표)", "30%", "확인하지 못함"],
          ]}
          caption="전체 대비는 카드·보고서의 반올림된 총량으로 나눈 근사이다. 어휘 크기는 설정 파일의 vocab_size 값이고 단어표는 어휘 곱하기 은닉 차원으로 직접 계산했다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            표에서 어휘가 5만에서 25만까지 다섯 배 벌어지는 만큼 비중도 6%에서 32%까지 벌어진다. 큰 어휘를 고르는 이유와 그 값을 줄이는 방법은 4절에서 다루고, 먼저 같은 예산을 층 쪽에서 어떻게 나누는지부터 본다.
          </p>
        </div>
      </section>
    </>
  );
}
