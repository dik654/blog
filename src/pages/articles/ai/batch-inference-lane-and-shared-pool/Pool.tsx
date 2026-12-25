import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { BATCH_BORROW_RECLAIM_SHORT, BATCH_PREEMPT_COST_SHORT } from "./viz/pool.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: shared-pool(할당량·빌림·회수) → preempt-cost(조각 크기가 정하는 선점 비용). 숫자는 ../batch-inference-lane-and-shared-pool.tsx 머리 주석. */
export default function Pool() {
  return (
    <>
      <section id="shared-pool" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 한 풀을 나눠 쓰려면 보장분과 빌린 몫을 따로 적어 둡니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            대화형과 배치가 같은 16장을 쓰면 아침에 대화형이 12장을 요구할 때 누가 양보할지가 정해져 있어야 합니다. 개념은 <Link to="/cs/ai/onprem-k8s-inference-platform#fixed-pool">고정 총량의 재배분</Link>에서 봤고, 여기서는 쿠버네티스용 작업 대기열 Kueue가 그것을 어떻게 적는지 봅니다(공식 문서 2026-12-24 확인).
          </p>
          <p className="leading-7">
            Kueue에서 팀이나 용도마다 대기열 단위인 ClusterQueue를 두고, 같은 cohort 값을 가진 것끼리 안 쓰는 할당량을 서로 빌려 쓰게 합니다. 각 ClusterQueue의 기본 몫이 nominalQuota이고, borrowingLimit는 남에게서 빌릴 수 있는 최대량, lendingLimit는 남에게 빌려줄 수 있는 최대량입니다.
          </p>
          <p className="leading-7">
            우리 풀에 적용하면 대화형 12, 배치 4가 nominalQuota이고 합이 풀 16과 같습니다. 배치는 대화형이 쉬는 몫을 최대 8까지 빌려 12장까지 쓸 수 있습니다. 배치의 기본 몫 4를 0으로 두지 않는 이유는 낮에도 하루에 4 × 10 = 40 GPU-시간은 진행해서 굶지 않게 하기 위해서입니다.
          </p>
          <p className="leading-7">
            빌려 쓰는 것만으로는 부족합니다. 대화형이 자기 기본 몫 12 안에서 자리를 요구할 때 배치가 빌린 8을 내놓게 해야 하고, 그 장치가 선점입니다. 대화형 ClusterQueue의 reclaimWithinCohort를 Any로 두면 기본 몫 안에 들어가는 대기 작업이 몫을 넘겨 쓰는 cohort 안의 작업을 우선순위와 무관하게 선점할 수 있습니다.
          </p>
        </div>
        <ShortExplainer spec={BATCH_BORROW_RECLAIM_SHORT} />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">설정</th>
                <th className="py-2 pr-3">대화형</th>
                <th className="py-2">배치</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">nominalQuota</td>
                <td className="py-2 pr-3">12</td>
                <td className="py-2">4</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">borrowingLimit</td>
                <td className="py-2 pr-3">설정 안 함</td>
                <td className="py-2">8(대화형이 놀 때만 12장까지)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">reclaimWithinCohort</td>
                <td className="py-2 pr-3">Any(내 몫을 되찾음)</td>
                <td className="py-2">기본 Never</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            선점의 대상은 문서가 정한 순서로 고릅니다. 몫을 넘겨 빌려 쓰는 대기열의 작업이 먼저이고, 그중 우선순위가 낮은 것, 그중 가장 최근에 들어온 것 순입니다. 선점된 작업에는 Evicted와 Preempted 상태 조건이 붙습니다.
          </p>
          <p className="leading-7">
            지켜야 할 규칙이 하나 있습니다. 빌린 몫은 언제든 회수될 수 있으므로 지연을 약속한 대화형 서빙 복제본을 빌린 몫 위에 올리지 않고, 중단돼도 되는 배치만 올립니다. 대화형은 자기 기본 몫 안에서만 돕니다.
          </p>
        </div>
      </section>

      <section id="preempt-cost" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 선점이 싼지는 일감 조각의 크기가 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            쫓겨난 배치는 하던 일을 잃을 수 있습니다. 마지막 저장 지점 이후의 진행은 버려지고, 다시 GPU를 받으면 모델 가중치를 다시 올려야 합니다. 그래서 선점 비용은 일감을 얼마나 작은 조각으로 나눠 두었느냐에 달려 있습니다.
          </p>
          <p className="leading-7">
            조각이 작으면 한 조각이 끝날 때마다 결과가 저장되어 쫓겨나도 진행 중이던 한 조각만 다시 합니다. 배치 API가 요청 하나하나를 독립된 건으로 받는 이유도 건별로 끝난 것을 보존하려는 구조와 맞닿아 있습니다. 아침 6시에 배치 8장이 회수되는 장면을 계산합니다.
          </p>
        </div>
        <ShortExplainer spec={BATCH_PREEMPT_COST_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 한 번의 선점 비용"
          question="배치 8장이 회수될 때 조각 10분과 6시간은 각각 하루 일감의 몇 퍼센트를 낭비하나요?"
          scope="설명용 가정입니다. 쫓겨나는 시각이 조각 안에서 고르게 분포한다고 보아 평균 절반을 잃고, 가중치 적재 4분, 하루 선점 한 번, 일감 55.6 GPU-시간."
          steps={[
            {
              label: "조각 10분의 손실",
              expression: "(10 ÷ 2) × 8",
              result: "40 GPU-분 = 0.67 GPU-시간",
              reason: "평균 5분치 진행을 8장이 다시 합니다.",
            },
            {
              label: "가중치 다시 올리기",
              expression: "4 × 8",
              result: "32 GPU-분 = 0.53 GPU-시간",
              reason: "다시 받은 GPU 8장이 모델을 올리는 동안 일을 못 합니다.",
            },
            {
              label: "조각 10분의 비율",
              expression: "(0.67 + 0.53) ÷ 55.6",
              result: "2.2%",
              reason: "하루 선점 한 번의 총 낭비 1.2 GPU-시간을 일감으로 나눕니다.",
            },
            {
              label: "조각 6시간의 비율",
              expression: "(3 × 8 + 0.53) ÷ 55.6",
              result: "44%",
              reason: "평균 3시간치 진행이 8장에서 사라져 24 GPU-시간이 되고 적재 0.53을 더합니다.",
            },
          ]}
          conclusion="조각을 10분으로 두면 선점이 하루의 2.2%만 먹고, 6시간으로 두면 44%를 먹습니다."
          caveats={["조각 안 시각이 고르다는 가정과 적재 4분은 설명용입니다. 실제로는 저장 지점 간격과 모델 크기로 재야 합니다.", "하루 선점 횟수가 늘면 비용은 그대로 곱해집니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            결론은 배치 차선의 단위를 작게 쪼개라는 것입니다. 요청마다 독립이어서 결과를 바로 쓰고 지울 수 있는 요약·평가·임베딩 일감은 조각이 원래 작습니다. 반대로 한 덩어리로 끝까지 돌아야 하는 긴 일은 빌린 몫 위에 올리지 않는 편이 낫습니다.
          </p>
        </div>
      </section>
    </>
  );
}
