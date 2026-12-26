import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEARNED_SPARSE_COST_SHORT } from "./viz/cost.shorts";
import { LEARNED_SPARSE_COMPRESS_SHORT } from "./viz/compress.shorts";
import { LEARNED_SPARSE_SHARE_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(cost) → 7(compress) → 8(share). 숫자는 ../learned-sparse-attention.tsx 머리 주석의 공유 숫자. */
export default function Cost() {
  return (
    <>
      <section id="cost" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 읽는 양을 바이트로 세면 0.2%가 아니라 4배 남짓</h2>
        <ShortExplainer spec={LEARNED_SPARSE_COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2,048칸만 읽으니 읽는 양이 0.2%라는 말은 반만 맞다. 점수를 매기려면 인덱서가 100만 칸의 키를 전부 한 번씩 읽어야 해서, 본 어텐션의 읽기는 줄어도 인덱서의 읽기가 새로 생기기 때문이다. 바이트로 직접 세어 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 층 하나가 토큰 하나를 만들며 읽는 바이트"
          question="맥락이 1,048,576칸일 때, 전부 읽기와 고르기는 읽는 양이 얼마나 차이 날까?"
          scope="설명용 모델이다. 본 어텐션 칸당 576바이트(잠재 512값 + 위치 64값, 8비트 저장), 인덱서 키 칸당 128바이트(차원 128, 8비트), k = 2,048. 연산 시간과 커널의 고정 비용은 세지 않고 메모리에서 읽는 바이트만 센다."
          steps={[
            {
              label: "전부 읽기",
              expression: "1,048,576 × 576",
              result: "603,979,776 B = 576 MiB",
              reason: "토큰 하나를 만들 때마다 층마다 이만큼을 읽는다. 61층이면 그 곱이다.",
            },
            {
              label: "인덱서가 읽는 양",
              expression: "1,048,576 × 128",
              result: "134,217,728 B = 128 MiB",
              reason: "점수를 매기려면 모든 칸의 키를 읽어야 해서 칸 수에 그대로 비례한다. 새 병목이 여기다.",
            },
            {
              label: "본 어텐션이 읽는 양",
              expression: "2,048 × 576",
              result: "1,179,648 B = 1.125 MiB",
              reason: "고른 칸만 읽으니 칸 수와 무관하게 고정이다.",
            },
            {
              label: "합계와 비율",
              expression: "576 ÷ (128 + 1.125)",
              result: "약 4.46배",
              reason: "읽는 칸은 0.2%로 줄었는데 읽는 바이트는 4.46배만 줄었다. 인덱서 키가 본 어텐션 칸의 22%(128 ÷ 576)라서 k를 아무리 줄여도 이 비율이 한계다.",
            },
            {
              label: "손익분기 맥락",
              expression: "576 L = 128 L + 1,179,648",
              result: "L ≈ 2,633칸",
              reason: "이보다 짧으면 점수기를 도는 비용이 아끼는 양보다 크다. 실제 커널에는 고정 비용이 더 붙으므로 이득이 나는 길이는 이보다 훨씬 길다.",
            },
          ]}
          conclusion="고르기의 이득은 맥락이 길수록 4.46배에 가까워지고, 짧으면 손해다. 한계를 정하는 쪽은 본 어텐션이 아니라 인덱서다."
          caveats={[
            "바이트만 센 설명용 모델이며 실측이 아니다. 인덱서 키 차원과 저장 정밀도는 모델마다 다르다.",
            "61층 같은 층 수와 쿼리 헤드 수는 곱하지 않았다. 층과 배치에 같은 비율로 곱해지므로 비율은 변하지 않는다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            DeepSeek-V3.2 보고서도 같은 점을 적었다. 핵심 어텐션은 길이 L에 대해 L²에서 L·k로 줄지만 인덱서는 여전히 L²이고, 다만 이전 모델의 어텐션보다 계산이 훨씬 적다는 것이다. 인덱서까지 줄이는 방법은 뒤의 두 절에서 다룬다.
          </p>
        </div>
      </section>

      <section id="compress" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 먼저 묶고 나중에 고른다: 4칸을 1개로, 128칸을 1개로</h2>
        <ShortExplainer spec={LEARNED_SPARSE_COMPRESS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            인덱서가 훑는 칸이 병목이라면 칸 자체를 줄이는 길이 있다. DeepSeek-V4 보고서의 압축 희소 어텐션(CSA)은 연속한 m개 토큰의 KV를 하나로 합친 뒤 같은 방식으로 점수를 매겨 상위 k개만 읽는다. 합친 항목 하나가 이웃과 일부 겹치는 2m개 항목에서 만들어지도록 겹쳐 압축한다는 설명도 보고서에 있다.
          </p>
          <p className="leading-7">
            같은 보고서의 두 모델 설정에서 m은 4이고, 고르는 칸 수 k는 작은 쪽(Flash)이 512, 큰 쪽(Pro)이 1,024이며 인덱서 헤드는 64개다. 항목 하나가 토큰 4개를 대신하니 k가 512여도 원본 기준으로 2,048토큰을, 1,024면 4,096토큰을 덮는다. 후보 수는 1,048,576 ÷ 4 = 262,144개라서 인덱서의 읽기가 4분의 1로 줄어 6절의 32 MiB가 된다.
          </p>
          <p className="leading-7">
            여기에 더 세게 묶은 층이 섞인다. 압축률 m′가 128인 강한 압축 어텐션(HCA)은 1,048,576 ÷ 128 = 8,192개 항목만 남기며, 이 정도면 고르지 않고 전부 읽어도 된다. 두 모델 모두 처음 몇 층 뒤로는 CSA와 HCA를 번갈아 놓고, 최근 128토큰은 압축하지 않은 슬라이딩 윈도로 따로 본다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            압축은 압축된 항목만 KV로 남기므로 읽기뿐 아니라 저장도 줄인다. 앞 절 그림의 마지막 장면에서 본 대로 고르기는 읽는 양만 줄이고 저장은 그대로 두니, 둘은 여기서 갈린다.
          </p>
          <p className="leading-7">
            층 하나가 CSA면 저장 공간이 4분의 1(262,144 × 576 B ≈ 144 MiB), HCA면 128분의 1(8,192 × 576 B = 4.5 MiB)이고, 번갈아 놓으면 층 평균이 약 74 MiB로 576 MiB의 13% 남짓이다(항목 크기가 같다는 가정이며 실제 항목 크기는 다르다).
          </p>
          <p className="leading-7">
            압축에는 값이 따른다. 4칸을 하나로 합치면 그 안의 토큰은 더 이상 구분되지 않아 고르기의 정밀도가 4토큰 단위로 거칠어진다. 정확한 문자열을 되찾아야 하는 과제에서는 이 거칠기가 문제가 될 수 있는데, 보고서가 이 점을 이득과 함께 따져 보여 주지 않으므로 이 글도 영향의 크기는 주장하지 않는다.
          </p>
        </div>
        <p className="mt-4 text-base leading-7">
          KV를 줄이는 다른 방법은 <Link to="/cs/ai/kv-cache-fundamentals#mla-vs-gqa">KV 캐시 글의 MLA와 GQA 비교</Link>, 8비트와 4비트 저장은 <Link to="/cs/ai/kv-cache-quantization">KV 캐시 양자화 글</Link>이 맡는다.
        </p>
      </section>

      <section id="share" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 인덱서도 아낀다: 이웃한 층의 선택은 비슷하다</h2>
        <ShortExplainer spec={LEARNED_SPARSE_SHARE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            다른 길은 층 방향이다. IndexCache는 인접한 층이 고르는 칸이 70~100% 겹친다는 관찰에서 출발한다. GLM 계열 30B 모델에서 200K 맥락, k = 2,048, 시료 768개로 잰 저자 평가인데, 이만큼 겹친다면 모든 층이 인덱서를 돌릴 이유가 없다.
          </p>
          <p className="leading-7">
            그래서 층을 두 종류로 나눈다. 직접 인덱서를 돌리는 Full 층이 앞에 서면, 뒤따르는 Shared 층은 가장 가까운 Full 층이 고른 칸 목록을 그대로 쓴다. 위 그림처럼 4층에 1번이면 인덱서 실행이 75% 줄고, 6절 계산으로는 인덱서 읽기가 128 MiB에서 32 MiB가 되어 합계 33.1 MiB, 전부 읽기의 17.4분의 1이다.
          </p>
          <p className="leading-7">
            어느 층을 Full로 둘지가 품질을 가르므로, 논문이 고른 방법은 학습이 필요 없는 탐욕 탐색이다. 모든 층이 Full인 상태에서 시작해 한 층씩 Shared로 바꿔 보며, 보정용 자료의 언어 모델링 손실이 가장 덜 오르는 층을 계속 바꿔 나가되 1층은 항상 Full로 둔다. 전체 탐색에는 층 수 N에 대해 N(N−1)/2번의 순전파가 필요하다.
          </p>
        </div>
        <div className="my-6">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">인덱서를 남기는 비율</th>
                <th className="py-2 pr-3">균등하게 배치(FSSS…)</th>
                <th className="py-2 pr-3">탐색으로 배치</th>
                <th className="py-2">원래 방식(모든 층)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1/2</td>
                <td className="py-2 pr-3">47.4</td>
                <td className="py-2 pr-3">50.3</td>
                <td className="py-2">50.2</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1/4</td>
                <td className="py-2 pr-3">43.0</td>
                <td className="py-2 pr-3">49.9</td>
                <td className="py-2">50.2</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1/8</td>
                <td className="py-2 pr-3">35.3</td>
                <td className="py-2 pr-3">46.1</td>
                <td className="py-2">50.2</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표는 30B 모델의 긴 맥락 과제 평균 점수(저자 평가)다. 1/4을 남길 때 균등 배치는 7점 넘게 떨어지지만 탐색으로 고른 배치는 0.3점만 떨어진다. 1/8까지 가면 탐색을 써도 4점 넘게 내려가며, 저자도 긴 맥락 저하가 작지 않다고 적었다.
          </p>
          <p className="leading-7">
            속도는 H100 한 구성에서 SGLang으로 잰 값으로, 200K 맥락에서 prefill 최대 1.82배, decode 최대 1.48배다. 보고서가 말한 744B 규모 GLM-5 결과는 학습 없이 탐색만 쓴 예비 실험이고, 1/4 남기기가 원래 방식에서 0.4점 안쪽이라고 한다. 결국 인덱서를 아끼는 일은 어떤 층이 중요한지 찾는 문제로 바뀌는데, 그 찾는 비용과 결과가 보정용 자료에 기댄다는 점이 한계다.
          </p>
        </div>
      </section>
    </>
  );
}
