import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { THINKING_COST_SHORT } from "./viz/thinking.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → billing(2절) → hand-calc(3절). 숫자는 ../thinking-tokens-and-effort.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 모델인데 질문마다 생각의 길이가 다릅니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            수도를 묻는 질문과 선택지 둘의 가격을 따지는 문제를 같은 모델에 보냈다고 해 보겠습니다. 한 공급자의 문서에 실린 시험(기본 설정, 2026-12-25 확인)에서 수도 질문은 생각이 0에서 6토큰이었고, 가격 문제는 90에서 163토큰이었습니다.
          </p>
          <p className="leading-7">
            여기서 생각이란 모델이 답을 쓰기 전에 스스로 읽으려고 먼저 적는 중간 글입니다. 따로 도는 계산기가 아니라 같은 모델이 같은 방식으로 한 토큰씩 만든 출력이라서, 길어지면 돈도 시간도 그만큼 듭니다. 그래서 얼마나 쓰게 할지가 설정 항목이 됩니다.
          </p>
        </div>
        <ShortExplainer spec={THINKING_COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 붙잡을 것은 두 가지입니다. 풀이는 답과 똑같이 청구되고 맥락 창도 차지한다는 점, 그리고 손잡이(노력 단계)는 길이의 상한이 아니라 생각하려는 성향을 바꾼다는 점입니다.
          </p>
          <p className="leading-7">
            토큰이 한 개씩 만들어진다는 기본 구조는 <Link to="/cs/ai/llm-token-big-picture">토큰 하나가 나오기까지</Link>에서, 후보를 여러 개 뽑아 고르는 방식은 <Link to="/cs/ai/search-based-reasoning-and-test-time-compute">검색 기반 추론</Link>에서 다룹니다. 이 글은 한 번의 호출 안에서 생각이 얼마나 길어지는지만 봅니다.
          </p>
        </div>
        <ContentBoundary article="thinking-tokens-and-effort" />
      </section>

      <section id="billing" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 풀이는 출력 단가로 청구되고, 보이지 않아도 청구됩니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            세 공급자가 문서에 적은 과금 문장은 거의 같습니다. Anthropic은 생각에 별도 가격이 없고 출력 토큰으로 청구하며, 응답에 생각 글을 보여 주든 감추든 청구액이 같다고 적습니다. OpenAI는 추론 토큰이 API로 보이지 않아도 맥락 창을 차지하고 출력 토큰으로 청구된다고 하고, Google은 API가 요약만 돌려줘도 실제로 만든 생각 토큰 전체로 청구한다고 합니다.
          </p>
          <p className="leading-7">
            Anthropic 문서의 계산 예를 그대로 따라가 보겠습니다. 입력 2,000토큰에 생각 3,000토큰, 답 500토큰이고 단가는 그 문서가 든 입력 4달러·출력 20달러(100만 토큰당)입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 생각이 청구서의 얼마를 차지하나"
          question="입력 2,000, 생각 3,000, 답 500토큰이면 한 번 호출에 얼마를 내고, 그중 생각은 몇 퍼센트인가요?"
          scope="Anthropic 문서가 든 예시 값입니다(입력 4달러, 출력 20달러, 100만 토큰당). 현재 모델의 실제 단가가 아니라 계산을 따라가기 위한 값이고, 기준일은 2026-12-25입니다."
          steps={[
            { label: "입력", expression: "2,000 × 4 ÷ 1,000,000", result: "0.008달러", reason: "질문과 지시문은 입력 단가로 셉니다." },
            { label: "생각", expression: "3,000 × 20 ÷ 1,000,000", result: "0.06달러", reason: "생각은 출력 토큰이라 입력보다 다섯 배 비싼 단가를 적용합니다." },
            { label: "답", expression: "500 × 20 ÷ 1,000,000", result: "0.01달러", reason: "눈에 보이는 답은 같은 출력 단가입니다." },
            { label: "합계와 비중", expression: "0.008 + 0.06 + 0.01 = 0.078, 0.06 ÷ 0.078", result: "0.078달러, 생각 약 77퍼센트", reason: "사용자가 읽는 것은 500토큰짜리 답인데 청구서의 4분의 3이 읽지 않는 부분에서 나옵니다." },
          ]}
          conclusion="이 예에서는 생각이 청구서의 77퍼센트를 차지합니다. 다음 턴에 생각 블록이 맥락에 남으면 그 3,000토큰은 이번에는 입력으로 다시 청구됩니다."
          caveats={[
            "단가와 토큰 수는 문서 예시이고 모든 모델에 같지 않습니다.",
            "이전 턴의 생각을 다음 요청 맥락에 유지하는지는 모델과 설정마다 다르며, 문서가 모델별로 적습니다.",
          ]}
        />
      </section>

      <section id="hand-calc" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 쉬운 질문이 90퍼센트면 건너뛰는 것만으로 얼마가 갈릴까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            생각을 요청마다 정하게 하는 이점은 평균에서 보입니다. 하루 100만 건 가운데 90퍼센트가 쉬운 질문이라고 가정하고(설명용 값), 앞의 시험 값에서 쉬운 질문은 6토큰, 어려운 질문은 163토큰을 쓴다고 보겠습니다. 모든 요청에 160토큰씩 생각하게 고정한 쪽과 비교합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 고정 예산과 요청별 판단"
          question="하루 100만 건, 쉬운 질문 90퍼센트일 때 고정 160토큰과 요청별로 정하는 방식은 하루 생각 비용이 얼마나 다른가요?"
          scope="(가정) 출력 100만 토큰당 10달러, 쉬운 질문 6토큰, 어려운 질문 163토큰(앞의 문서 시험 값의 윗값), 쉬운 질문 비율 90퍼센트. 답 토큰과 입력 비용은 두 방식에 같아서 뺍니다."
          steps={[
            { label: "고정 160토큰", expression: "1,000,000 × 160 × 10 ÷ 1,000,000", result: "1,600달러", reason: "쉬운 질문도 어려운 질문과 같은 양을 쓰게 한 경우입니다." },
            { label: "요청별 평균 토큰", expression: "0.9 × 6 + 0.1 × 163", result: "21.7토큰", reason: "쉬운 요청이 대부분이라 평균이 6토큰 쪽으로 끌려옵니다." },
            { label: "요청별 비용", expression: "1,000,000 × 21.7 × 10 ÷ 1,000,000", result: "217달러", reason: "같은 단가에 평균 토큰만 줄었습니다." },
            { label: "차이", expression: "1,600 ÷ 217", result: "약 7.4배", reason: "차이는 쉬운 요청에서 생각을 건너뛴다는 한 가지에서 나옵니다." },
          ]}
          conclusion="쉬운 요청이 압도적으로 많은 트래픽에서는 생각을 요청별로 정하는 것만으로 생각 비용이 7배 넘게 줄어듭니다."
          caveats={[
            "쉬운 질문의 비율이 90퍼센트라는 것도, 163토큰이 어려운 질문의 평균이라는 것도 가정입니다. 실제 분포는 자기 요청 기록의 생각 토큰 칸으로 재야 합니다.",
            "건너뛴 만큼 정확도가 떨어지는지는 이 계산에 들어 있지 않습니다. 정확도는 7절에서 따로 봅니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그렇다면 손잡이를 어떻게 돌려야 이런 판단을 모델에게 맡기면서도 비용을 통제할 수 있을까요. 다음 절에서 세 공급자의 손잡이를 나란히 놓고 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
