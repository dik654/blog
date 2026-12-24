import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MOE_BATCH_SHORT, MOE_SHORT } from "./viz/experts.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(moe, Dense와 MoE의 저장·연산) → 7(moe-batch, 배치 안 전문가 선택). */
export default function Experts() {
  return (
    <>
      <section id="moe" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. MoE는 FFN 자리만 바꾸고 저장과 연산을 떼어 놓습니다</h2>
        <ShortExplainer spec={MOE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            MoE(Mixture of Experts)라는 이름 때문에 모델 전체가 여러 개로 나뉜다고 생각하기 쉽지만, 바뀌는 것은 층 안의 FFN 자리 하나입니다. 어텐션과 KV 캐시는 dense 모델과 똑같이 계산하고 저장합니다. 그래서 8절의 캐시 계산은 MoE에도 그대로 씁니다.
          </p>
          <p className="leading-7">
            FFN의 연산은 입력 크기와 중간 크기를 곱한 값을 두 번 더한 만큼입니다. 전문가 하나가 작은 FFN이므로, 토큰마다 전문가 k개를 실행하면 연산은 전문가 하나의 k배입니다. 저장은 실행 여부와 상관없이 모든 전문가의 가중치를 메모리에 둬야 합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · FFN 곱셈 수와 가중치 크기"
          question="FFN 곱셈 수는 어떻게 세고, MoE에서 저장과 연산은 각각 얼마일까요?"
          scope="곱셈만 세고 덧셈·활성화 함수는 뺍니다. 가중치 크기는 BF16(매개변수 하나에 2바이트)로 셉니다."
          steps={[
            { label: "작은 FFN", expression: "4×8 + 8×4", result: "64번", reason: "입력→중간, 중간→출력 두 번의 행렬 곱입니다." },
            { label: "전문가 k개", expression: "64번 × k", result: "k배", reason: "고른 전문가만 실행하므로 연산은 실행 개수에 비례합니다." },
            { label: "Qwen3-32B 가중치", expression: "32.8B × 2바이트", result: "약 66GB", reason: "dense라 토큰마다 전부 계산합니다." },
            { label: "Qwen3-30B-A3B 가중치", expression: "30.5B × 2바이트", result: "약 61GB", reason: "128개 전문가를 모두 저장하지만 토큰마다 8개만 실행해 3.3B만 계산합니다." },
          ]}
          conclusion="두 모델은 메모리에 올릴 가중치가 비슷하지만, 토큰 하나의 계산량은 약 3.3B 대 32.8B로 열 배 가까이 차이 납니다."
          caveats={[
            "실제 Llama·Qwen FFN은 게이트 행렬이 하나 더 있는 구조라 곱셈이 세 번입니다. 그림은 원리만 보이려 두 번으로 줄였습니다.",
            "매개변수 수는 공식 모델 카드 값이며, 임베딩 등을 포함한 전체 수입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            함정은 저장과 연산을 한 숫자로 말하는 습관입니다. 30B급 MoE가 3B급처럼 빠르게 토큰을 낸다고 해서 3B급 GPU 메모리에 올라가지는 않습니다. 메모리는 전체 30.5B를 기준으로, 토큰당 연산은 활성 3.3B를 기준으로 따로 셉니다. 매개변수 장부는{" "}
            <Link to="/cs/ai/mixture-of-experts#system-cost">MoE 글</Link>에서 더 자세히 다룹니다.
          </p>
          <p className="leading-7">
            토큰 하나만 보면 이야기가 여기서 끝납니다. 그러나 서버는 토큰 여러 개를 한 스텝에 묶으므로, 다음 절은 그 토큰들이 서로 다른 전문가를 고를 때를 봅니다.
          </p>
        </div>
      </section>

      <section id="moe-batch" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 같은 연산 수에서도 전문가 선택이 속도를 바꿉니다</h2>
        <ShortExplainer spec={MOE_BATCH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            토큰 네 개가 전문가를 하나씩 쓰면 연산은 어느 경우든 네 번입니다. 하지만 네 토큰이 전문가 두 개에 몰리면 가중치 두 세트를 읽어 두 번씩 쓰고, 모두 다른 전문가를 고르면 네 세트를 읽어 한 번씩만 씁니다. 디코드처럼 읽기가 병목인 단계에서는 이 차이가 곧 시간입니다.
          </p>
          <p className="leading-7">
            전문가를 여러 GPU에 나눠 둔 서버에서는 통신이 하나 더 붙습니다. 토큰이 고른 전문가가 다른 GPU에 있으면 토큰 벡터를 그쪽으로 보내고 결과를 받아 와야 합니다. 그래서 라우팅이 특정 전문가에 몰리지 않게 학습하는 균형 장치와, 전문가를 어디에 둘지 정하는 배치가 함께 쓰입니다.
          </p>
          <p className="leading-7">
            이 그림은 몰림이 늘 좋다는 뜻이 아닙니다. 한 전문가에 토큰이 너무 몰리면 그 전문가만 바쁘고 나머지가 놉니다. 균형 손실과 몰림 붕괴는{" "}
            <Link to="/cs/ai/moe-routing-and-load-balancing#sparsity">MoE 라우팅 글</Link>이 이어서 다룹니다.
          </p>
          <p className="leading-7">
            여기까지가 토큰 하나가 나오는 길과, 그 길을 여러 요청이 함께 쓸 때 생기는 일입니다. 남은 절은 이 지도가 일부러 그리지 않은 것과 예측 질문입니다.
          </p>
        </div>
      </section>
    </>
  );
}
