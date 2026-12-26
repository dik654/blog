import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BATCH_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Claude Platform Docs, Batch processing",
    href: "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
    note: "표준 가격의 50%, 한 묶음 100,000건 또는 256MB, 대부분 1시간 안에 끝나지만 24시간이 만료, 결과 29일 보관, 만료 요청은 청구 없음, 수요에 따라 느려질 수 있음",
  },
  {
    label: "OpenAI API docs, Batch",
    href: "https://developers.openai.com/api/docs/guides/batch",
    note: "50% 저렴, 완료 창은 24h만, JSONL 입력, 묶음당 50,000건·파일 200MB, 표준 한도와 별도 풀, 출력 순서가 입력과 다를 수 있음, 만료 때 끝난 응답은 유지되고 청구",
  },
  {
    label: "Kueue docs, Cluster Queue",
    href: "https://kueue.sigs.k8s.io/docs/concepts/cluster_queue/",
    note: "nominalQuota, borrowingLimit, lendingLimit, cohort, reclaimWithinCohort·borrowWithinCohort·withinClusterQueue 값, queueingStrategy",
  },
  {
    label: "Kueue docs, Preemption",
    href: "https://kueue.sigs.k8s.io/docs/concepts/preemption/",
    note: "선점 후보 선택 순서(빌려 쓰는 쪽, 낮은 우선순위, 최근 입장), Evicted·Preempted 상태 조건, Fair Sharing 전략",
  },
];

/** 본문 대응: limits(깨지는 곳) → sources → review(prediction-questions). 숫자는 ../batch-inference-lane-and-shared-pool.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이 차선이 깨지는 곳</h2>
        <ShortExplainer spec={BATCH_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 빈 시간이 예상보다 적을 때다. 대화형 수요가 늘어 밤에도 8장을 쓰면 빈 자리가 8장으로 줄어 55.6 ÷ 8 = 7시간이 걸리고, 마감이 짧은 일감은 받지 못한다. 차선의 약속은 대화형 수요를 얼마나 잘 예측하느냐에 기대고 있다.
          </p>
          <p className="leading-7">
            둘째, 공급자의 숫자를 그대로 믿을 때다. Anthropic 문서가 대부분 1시간 안에 끝난다고 해도 보장은 24시간이다. 마감이 24시간 안쪽인 일감이라면 "대부분"이 아니라 만료 가능성을 기준으로 재시도 계획을 세워야 한다.
          </p>
          <p className="leading-7">
            셋째, 우선순위 선점이 엔진 안의 선점과 다른 층이라는 점이다. Kueue의 선점은 작업 전체를 내리는 일이고, 엔진 안의 KV 선점은 요청 하나의 캐시를 비우는 일이다. 두 층이 겹쳐 일어나면 지연이 늘어난 원인을 가려내기 어렵다.
          </p>
          <p className="leading-7">
            넷째, 보장분을 잘못 잡을 때다. 배치의 기본 몫을 0으로 두면 대화형이 하루 종일 바쁜 날 일감이 굶는다. 반대로 너무 크게 잡으면 합이 16인 풀에서 대화형의 기본 몫이 그만큼 작아진다. 이 설정의 선점은 자기 기본 몫 안의 자리만 되찾아 주므로, 배치가 제 기본 몫으로 쓰는 GPU는 대화형이 몰려도 돌려받지 못한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 자료를 2026-12-24에 직접 열어 확인한 것이다. 풀 16장, 대화형 12·4장, 일감 2억 token, 1,000 token/s, 가중치 적재 4분은 설명을 위해 구성한 가정이고 측정한 값이 아니다.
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
            확인하지 못한 것도 있다. 두 공급자 문서 모두 반값의 이유와 내부 처리 방식을 쓰지 않아서 이 글의 설명은 해석으로만 남겨 둔다. Kueue 선점 문서는 쫓겨난 작업이 다시 대기열로 돌아가는지를 직접 쓰지 않았고, 이 글도 그렇게 주장하지 않았다.
          </p>
          <p className="leading-7">
            이 주제만 다룬 논문은 찾지 못했다. 모델 이름과 가격은 쓰지 않았고, 단가와 한도는 문서의 현재 값이라 쓰는 시점에 다시 봐야 한다. 구글 등 다른 공급자의 배치 문서는 열지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 장이 다루지 않은 주변"
          preview="Spot 같은 값싼 임대 용량으로 배치를 돌리는 방식, 학습 작업을 같은 풀에 넣는 방식은 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              클라우드의 회수 가능한 값싼 용량에 배치를 올리는 방식은 선점과 구조가 같아 조각 크기 계산이 그대로 들어맞지만, 공급자별 회수 통지 방식은 열어 확인하지 못했다. 학습과 추론을 한 풀에 넣는 일은 gang 배치 제약 때문에 따로 다뤄야 한다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과가 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            밤의 빈 GPU가 8장으로 줄면 55.6 GPU-시간은 몇 시간 걸릴까? (답: 55.6 ÷ 8 = 7시간, 4절)
          </p>
          <p className="leading-7">
            조각을 30분으로 줄이면 하루 선점 한 번에 낭비는 얼마일까? (답: (15 × 8 + 32) ÷ 60 = 2.5 GPU-시간, 6절)
          </p>
          <p className="leading-7">
            일감이 하루 4억 token이면 전용 GPU는 몇 장일까? (답: 111.1 ÷ 24 = 4.6 → 5장, 3절)
          </p>
          <p className="leading-7">
            배치의 기본 몫을 0으로 두면 어떤 날 어떤 문제가 생길까? (답: 대화형이 종일 바쁜 날 일감이 굶는다, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
