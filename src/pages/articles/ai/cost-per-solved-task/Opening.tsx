import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW_HEAD_SHORT, FORMULA_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → formula(2절). 숫자는 ../cost-per-solved-task.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 단가가 12.5배 싼 모델은 정말 12.5배 쌀까</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            같은 과제를 큰 모델과 작은 모델 중 어디에 맡길지 정하는 장면을 떠올려 보자. 작은 모델의 출력 단가는 큰 모델의 12.5분의 1(설명용 가정)이지만, 어려운 과제에서는 작은 모델이 훨씬 길게 생각한다. 단가표만 보고 고르면 청구서에서 틀린다.
          </p>
          <p className="leading-7">
            이 문제를 잰 연구가 있다. 한 연구팀이 추론 모델 8종과 과제 12종을 돌려 모델 쌍을 비교했더니, 목록 가격이 더 싼 모델의 실제 총비용이 더 큰 경우가 32퍼센트였고 격차는 최대 28배였다고 보고했다(저자 평가, 초록만 읽음). 한 쌍은 목록 가격이 80퍼센트 쌌는데 실제 비용이 38퍼센트 높았다.
          </p>
          <p className="leading-7">
            같은 연구가 짚은 원인은 생각 토큰이다. 같은 질문에서 한 모델이 다른 모델보다 생각 토큰을 900퍼센트 더 쓰기도 했고, 같은 질문을 반복 실행해도 한 모델의 생각 토큰이 최대 9.7배 흔들렸다고 한다. 생각이 얼마나 쓰이는지는 <Link to="/cs/ai/thinking-tokens-and-effort">앞 글</Link>에서 봤으니, 여기서는 그것을 비용 비교의 단위로 옮긴다.
          </p>
        </div>
        <ContentBoundary article="cost-per-solved-task" />
      </section>

      <section id="formula" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 비교 단위를 토큰에서 성공한 과제 하나로 바꾼다</h2>
        <ShortExplainer spec={FORMULA_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            토큰당 값은 모델마다 같은 일을 하는 데 필요한 토큰 수가 다르다는 사실을 가린다. 그래서 한 번의 시도에 든 값을 먼저 쓰고, 그것을 성공 확률로 나눠 "성공 하나당"으로 바꾼다.
          </p>
          <p className="leading-7">
            한 번의 시도는 (입력 토큰 × 입력 단가) + ((생각 토큰 + 답 토큰) × 출력 단가)이고, 같은 일을 여러 번 호출하면 호출 수만큼 곱한다. 이 값을 성공률로 나눈 것이 성공 하나당 비용이다. 한 번 실패하면 다시 시도한다고 보면 성공까지 평균 1 ÷ 성공률번 시도하기 때문이다.
          </p>
          <p className="leading-7">
            시간도 같은 식으로 센다. 출력 토큰은 한 개씩 순서대로 만들어지므로 지연은 (생각 + 답) ÷ 초당 출력 토큰에 가깝고, 입력 처리 시간은 따로 더해야 한다. 값과 지연이 모두 생각 길이에 비례하는데, 단가와 속도는 모델마다 다르게 움직인다.
          </p>
          <p className="leading-7">
            과금 문장 자체(생각은 출력 토큰으로 청구된다)는 앞 글이 정리했고, GPU 수와 용량을 어떻게 잡는지는 <Link to="/cs/ai/inference-cost-and-capacity-planning">추론 비용과 용량</Link> 글이 다룬다. 여기서는 두 모델을 한 과제 위에 맞세우는 계산만 한다.
          </p>
        </div>
      </section>
    </>
  );
}
