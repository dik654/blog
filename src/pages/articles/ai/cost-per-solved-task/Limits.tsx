import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COST_MAJORITY_VOTE_SHORT } from "./viz/vote.shorts";
import { PRICE_TREND_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "arXiv 2603.23971 (초록)", href: "https://arxiv.org/abs/2603.23971", note: "8종 모델·12종 과제, 모델 쌍의 32퍼센트에서 가격 역전, 최대 28배, 80퍼센트 싼데 38퍼센트 비쌈, 반복 실행의 생각 토큰 최대 9.7배. 2026-05-28 개정판 기준" },
  { label: "arXiv 2408.03314 (초록)", href: "https://arxiv.org/abs/2408.03314", note: "같은 연산량에서 작은 모델이 14배 큰 모델을 넘는 조건(작은 모델이 어느 정도 푸는 문제)" },
  { label: "Epoch AI · The plunging price of thought", href: "https://epoch.ai/publications/the-plunging-price-of-thought", note: "2026-09-22 게시(9-23 갱신). 본문 확인: 문턱 방식, 분기 47퍼센트 하락(연 약 13배), 최고 성능 등장 직후 연 약 75배와 2년 뒤 연 약 4.7배, 저자가 적은 한계" },
  { label: "Claude Platform Docs · Thinking pricing", href: "https://platform.claude.com/docs/en/build-with-claude/thinking/pricing", note: "추론 토큰은 출력 토큰으로 청구한다." },
];

/** 본문 대응: many-tries(7절) → price-trend(8절) → sources(9절) → prediction-questions(10절). */
export default function Limits() {
  return (
    <>
      <section id="many-tries" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 작은 모델을 여러 번 돌리면 되지 않을까</h2>
        <ShortExplainer spec={COST_MAJORITY_VOTE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            작은 모델로 한 번에 길게 푸는 대신 여러 번 짧게 풀어 고르는 길도 있다. 후보를 어떻게 뽑고 고르는지는 <Link to="/cs/ai/search-based-reasoning-and-test-time-compute">검색 기반 추론</Link>이 다루므로, 여기서는 비용 식에 넣었을 때 어디서 깨지는지만 본다.
          </p>
          <p className="leading-7">
            다수결은 개별 정답률이 절반을 넘는 문제에서만 호출을 늘릴수록 좋아진다. 시도가 서로 독립이고 오답이 한 곳으로 몰리지 않는다고 놓고 5표 다수결을 계산하면, 한 번의 정답률이 0.6일 때 0.683으로 오르고 0.4일 때는 0.317로 내려간다. 쉬운 문제와 어려운 문제가 섞여 있으면 호출을 늘릴 때 전체 정확도가 올랐다가 평평해지거나 내려갈 수 있다.
          </p>
          <p className="leading-7">
            값도 같이 곱해진다. 5번 호출하면 한 건 값이 5배가 되므로, 앞의 작은 모델(0.026달러)을 5번 돌린 0.13달러는 큰 모델의 0.0475달러보다 비싸다. 정답을 가려내는 검증기가 따로 있는 과제가 아니라면 이 길은 값을 먼저 의심해야 한다.
          </p>
          <p className="leading-7">
            "작은 모델이 탐색으로 훨씬 큰 모델을 넘는다"는 보고들은 이 조건을 잘 보여 준다. 한 연구는 같은 연산량에서 작은 모델이 14배 큰 모델을 넘을 수 있다고 했지만, 그것은 작은 모델이 어느 정도 풀 수 있는 쉬운 문제와 중간 문제에서였고 어려운 문제에서는 이득이 작았다고 한다(저자 평가, 초록만 읽음).
          </p>
        </div>
      </section>

      <section id="price-trend" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 가격이 떨어진다는 말은 무엇의 가격일까</h2>
        <ShortExplainer spec={PRICE_TREND_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Epoch AI의 2026년 9월 분석은 같은 성능을 내는 가장 싼 모델의 비용을 문턱별로 추적했는데, 다섯 벤치마크에서 같은 성능의 비용이 2023년 이후 분기마다 약 47퍼센트씩, 연으로는 약 13배 내려갔다. 성능이 처음 최고 기록으로 등장한 직후에는 연 약 75배였다가 두 해가 지나면 연 약 4.7배로 느려졌다.
          </p>
          <p className="leading-7">
            이 수치는 모델의 단가가 아니라 "그 성능을 내는 가장 싼 선택지"의 비용이라서 앞의 과제당 비용과 같은 결이다. 다만 저자들도 한계를 적었다. 벤치마크에 맞춰 훈련됐을 가능성, 벤치마크 성적이 실제 업무와 다르다는 점, 사용자가 늘 가장 싼 모델로 갈아탄다는 가정이 현실과 다르다는 점, 약 3년치의 거칠고 불완전한 자료라는 점이 그것이고, 평균 방법을 바꾸면 분기 하락률이 43퍼센트에서 58퍼센트 사이로 움직인다고 한다.
          </p>
          <p className="leading-7">
            그래서 "가격이 연 십수 배 떨어진다"는 문장은 "같은 물건이 싸진다"가 아니라 "같은 성능을 내는 가장 싼 선택지가 계속 바뀐다"로 읽어야 한다. 내 과제의 비용이 그만큼 내려갈지는 내 과제로 다시 재 봐야 안다.
          </p>
          <p className="leading-7">
            실무에서는 모델이나 단계를 바꿀 때마다 같은 평가 세트로 성공당 비용과 지연의 99번째 백분위를 다시 재고, 단가표가 바뀐 달에는 비교를 한 번 더 돌려 두면 된다. 에이전트 루프에서 캐시와 호출 수가 비용에 미치는 영향은 3권에서 따로 다룬다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었다. 큰 모델과 작은 모델의 단가, 토큰 수, 성공률, 속도는 모두 계산을 따라가기 위한 가정이며 실제 모델의 값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            가격 역전 논문과 연산량 비교 논문은 초록만 읽어서 실험 설정과 어떤 모델 쌍이 역전됐는지는 보지 못했다. 같은 모델끼리 시간에 따른 가격을 비교해 품질 보정 하락을 따진 후속 분석과 작은 모델이 단계 채점기와 탐색으로 훨씬 큰 모델을 넘었다는 보고는 원문을 열지 못해 수치를 쓰지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="실제 모델별 단가표, 에너지 비용, 에이전트 루프의 호출 수는 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              특정 모델의 가격은 빨리 바뀌므로 적지 않았다. 전력 비용과 에이전트 루프 전체의 과제당 비용은 다루지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            작은 모델의 생각이 8,000토큰이면 한 건 값은 얼마일까? (답: 0.001 + 8,500 × 2 ÷ 1,000,000 = 0.018달러, 3절)
          </p>
          <p className="leading-7">
            큰 모델의 생각이 2,000토큰으로 늘면 손익분기는 어떻게 될까? (답: 한 건 값 0.0725, (0.0725 − 0.001) ÷ 0.000002 − 500 = 35,250토큰, 3절)
          </p>
          <p className="leading-7">
            성공률이 큰 모델 0.9, 작은 모델 0.5이면 성공당 비용은 얼마일까? (답: 0.0528 대 0.026 ÷ 0.5 = 0.052달러, 4절)
          </p>
          <p className="leading-7">
            작은 모델이 초당 200토큰을 출력하면 생각 12,000토큰과 답 500토큰을 합친 12,500토큰을 만드는 데 얼마나 걸릴까? (답: 62.5초, 5절)
          </p>
          <p className="leading-7">
            개별 정답률 0.4인 문제를 5표 다수결로 풀면 정확도는 오를까? (답: 0.317로 내려간다, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
