import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StackTable from "@/components/articles/stack-table";
import { TOTAL_ACTIVE_SPLIT_SHORT } from "./viz/split.shorts";
import { TVA_TREND_SHORT, TVA_OUTSIDE_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: trend(4절) → outside(5절) → asym(6절). 숫자는 ../total-vs-active-parameters.tsx 머리 주석의 공유 숫자. */
export default function Pool() {
  return (
    <>
      <section id="trend" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 전문가는 더 드물어졌는데 총량 비율은 왜 그대로일까</h2>
        <ShortExplainer spec={TVA_TREND_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "MoE는 갈수록 희소해진다"는 말은 전문가 수로 세면 맞다. 아래 표는 2026-12-25에 연 카드와 설정에서 가져온 값이고, 전문가 비율은 라우팅 전문가 중 토큰마다 고르는 몫, 총량 비율은 카드의 활성 파라미터를 총 파라미터로 나눈 값이다.
          </p>
        </div>
        <StackTable
          columns={["모델(카드·설정)", "총 / 활성", "총량 대비 활성", "전문가 활성 / 전체"]}
          rows={[
            ["Qwen3-235B-A22B", "235B / 22B", "9.4%", "8 / 128 (6.3%)"],
            ["Gemma 4 26B A4B", "25.2B / 3.8B", "15.1%", "8 / 128 (6.3%)"],
            ["MiniCPM5-15B-A2.5B", "15B / 2.5B", "16.7%", "16 / 160 (10%)"],
            ["DeepSeek-V3", "671B / 37B", "5.5%", "8 / 256 (3.1%)"],
            ["Kimi K2", "1T / 32B", "3.2%", "8 / 384 (2.1%)"],
            ["Qwen3.8-Flash-Next", "125B / 6B (표 51B·MTP 4B 별도)", "4.8%", "10 / 512 (2.0%)"],
            ["DeepSeek-V4-Pro", "1.6T / 49B", "3.1%", "6 / 384 (1.6%)"],
            ["DeepSeek-V4.1-Flash", "552B / 8B·16B", "1.4~2.9%", "6 / 384 (1.6%)"],
          ]}
          caption="표 순서는 출시 순이 아니라 전문가 비율 순에 가깝게 놓았고 출시일은 확인하지 않았다. Gemma 4 카드는 공유 전문가 1개를 적었지만 설정에는 그 필드가 없었다. 공유 전문가는 전문가 비율에서 뺐다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            전문가 비율은 6.3%에서 1.6%까지 내려가는데 총량 비율은 1.4%에서 16.7%까지 흩어져 있고, 큰 모델만 보면 3~9%대다. 전문가 비율이 같은 6.3%인 Qwen3-235B(총량 9.4%)와 Gemma 4 26B(15.1%)도 총량 비율은 다르다.
          </p>
          <p className="leading-7">
            이유는 3절의 장부에 있다. 총량 비율은 (항상 쓰는 몫 + 고른 전문가) ÷ (항상 쓰는 몫 + 전체 전문가)이고, DeepSeek-V3에서 항상 쓰는 몫은 활성 36.5B의 37%인 13.5B였다. 전문가를 두 배로 늘려도 이 몫은 그대로라서 활성량이 총량만큼 빨리 작아지지 않는다.
          </p>
          <p className="leading-7">
            그래서 총량 비율은 작은 모델에서 더 크다. 어텐션과 입·출력 표는 모델이 작아도 쉽게 줄지 않고(소형 모델의 단어표는 <Link to="/cs/ai/small-language-model-design">소형 모델 설계 글</Link>에서 계산했다), 소형 MoE는 전문가가 적어 비율이 15% 안팎이다.
          </p>
        </div>
      </section>

      <section id="outside" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 행렬 곱이 없는 표는 가속기 밖에 둘 수 있다</h2>
        <ShortExplainer spec={TVA_OUTSIDE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            총량을 늘리는 다른 길은 조회 표다. 직전 몇 개 토큰의 번호로 큰 표에서 한 줄을 읽어 어느 층의 입력에 더하는 방식이라 행렬 곱이 없고, 표가 아무리 커도 토큰당 계산은 거의 늘지 않는다. 2026년 카드 두 곳이 이 표를 내놓았고, 해시로 주소를 만들어 층에 더하는 방식 자체는 <Link to="/cs/ai/qwen38-flash-next-architecture">Qwen3.8 구조 글</Link>이 다룬다.
          </p>
          <p className="leading-7">
            한 계열의 카드는 "125B에 활성 6B, 별도로 n-gram 임베딩 51B와 MTP 4B"라고 적고(설정에 n-gram 어휘 기본 20,000,000, 은닉 2,560), 다른 카드는 "Engram 조건부 메모리 196B, 토큰 기반 조회로 드물게 접근"이라고 적는다. 두 값 모두 설정에서 곱해 맞았다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 표의 크기와 조회 한 번의 바이트"
          question="카드의 51B와 196B는 설정의 어느 숫자에서 나오고, 조회 한 번은 전문가 한 번보다 얼마나 가벼울까?"
          scope="설정의 값(2026-12-25 확인). 표 항목마다 헤드 차원만큼의 값 한 줄이 있다고 읽었고, 조회 바이트는 bf16 2바이트를 가정했다. 전문가 바이트는 설정의 expert_dtype(fp4)를 0.5바이트로 어림하고 배율은 뺐다."
          steps={[
            { label: "Qwen 표", expression: "20,000,000 × 2,560", result: "51,200,000,000", reason: "n-gram 어휘 × 은닉 차원이 카드의 51B와 맞는다." },
            { label: "DeepSeek 표", expression: "(384,006,168 + 384,016,682) × 256", result: "196,613,849,600", reason: "표를 두 층에 달고 항목 수 × 헤드 차원을 합하면 카드의 196B와 맞는다." },
            { label: "조회 한 번", expression: "8 × 256 × 2바이트", result: "4,096바이트", reason: "(가정) 헤드 8개가 각각 256차원 한 줄을 읽는다. n-gram 차수가 여럿이어도 층당 수 KB다." },
            { label: "전문가 한 번", expression: "3 × 5,120 × 2,304 × 0.5바이트", result: "17,694,720바이트", reason: "V4.1-Flash의 전문가 하나를 fp4로 읽는 양이다." },
            { label: "비", expression: "17,694,720 ÷ 4,096", result: "4,320배", reason: "읽는 양이 이만큼 다르다." },
          ]}
          conclusion="조회는 한 번에 수 KB, 전문가는 한 번에 수십 MB라서 총량 196B의 표도 토큰당 읽는 양을 거의 늘리지 않는다."
          caveats={["표 항목마다 한 줄이라는 읽기와 n-gram 차수별 조회 수는 카드가 밝히지 않아 필자의 가정이다.", "읽는 양의 비일 뿐이고 저장 장치나 호스트 메모리에서 가져오는 지연은 별도다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            가속기 밖에 두는 이유는 주소가 일찍 정해지기 때문이다. 조회 주소는 입력 토큰으로만 정해지니 층을 계산하기 전에 어느 줄이 필요한지 알고 미리 가져온다. 전문가는 그 층의 은닉 상태를 라우터가 본 뒤에야 정해져서, 미리 가져오려면 어느 전문가가 뽑힐지를 맞혀야 한다.
          </p>
          <p className="leading-7">
            실제로 MiniCPM5-15B 카드는 전문가 선반입의 예측 정확도를 학습으로 높였다고 하고(평균 약 11%, 지표 정의는 못 찾음), Qwen 카드는 n-gram 표가 MoE보다 오프로딩에 알맞다고 주장한다. 두 문장 모두 공급자 주장이고, 어디에 두고 어떻게 미리 가져오는지는 열어 본 카드에 적혀 있지 않았다.
          </p>
          <p className="leading-7">
            독립 측정은 하나 찾았다. 한 연구가 Engram 표를 HBM·호스트 메모리·CXL 메모리에 나눠 두는 구조를 Qwen3-4B와 Llama-3.1-8B에서 시험해, 표를 하나 더할 때마다 디코드 처리량이 평균 0.24%만 내려간다고 보고했다(초록만 읽음, 모델이 작은 조건).
          </p>
        </div>
      </section>

      <section id="asym" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 입력을 읽을 때와 답을 쓸 때 켜지는 양이 다르다</h2>
        <ShortExplainer spec={TOTAL_ACTIVE_SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            세 번째 길은 활성량 자체를 둘로 나눈다. DeepSeek-V4.1-Flash의 카드는 40층을 앞 20층의 인과 인코더와 뒤 20층의 디코더로 구성하고, 디코더의 전역 KV를 각 층의 은닉이 아니라 인코더 마지막 은닉에서 투영해 만든다고 적는다.
          </p>
          <p className="leading-7">
            그 결과로 토큰마다 켜지는 파라미터가 입력을 읽을 때(prefill) 8B, 답을 쓸 때(decode) 16B다. 총 파라미터는 552B이고 카드는 입력이 긴 에이전트 작업의 비용 효율을 키운다고 설명하지만, 두 값을 층별로 어떻게 나눈 것인지는 열어 본 범위에서 확인하지 못했다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            왜 이것이 비용에 닿는지는 곱셈 하나로 보인다. (가정) 입력 10만 토큰에 출력 1,000토큰인 요청에서 활성 파라미터 × 토큰 수를 더하면 8B × 100,000 + 16B × 1,000 = 8.16×10¹⁴이고, 입력 때도 16B였다면 1.616×10¹⁵이라 합이 절반(50.5%)이다.
          </p>
          <p className="leading-7">
            같은 가정을 활성 13B로 일정한 앞 세대 Flash(카드의 표)에 적용하면 13B × 101,000 ≈ 1.31×10¹⁵이고 V4.1은 그 62%다. 다만 이 어림은 파라미터만 센 것이어서 10만 토큰을 훑는 어텐션과 KV 읽기가 빠졌고, 카드는 전역 KV가 토큰당 890바이트라고 따로 적는다.
          </p>
          <p className="leading-7">
            이 구조는 열어 본 범위에서 한 모델의 카드뿐이고 독립 검증은 찾지 못했다. 입력·출력 비대칭이 일반적인 설계 방향이 되었다고 말할 근거는 아직 없다.
          </p>
        </div>
      </section>
    </>
  );
}
