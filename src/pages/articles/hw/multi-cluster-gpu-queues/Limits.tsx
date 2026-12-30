import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MULTIKUEUE_DATA_SHORT } from "./viz/data.shorts";
import { MULTIKUEUE_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Kueue docs, MultiKueue",
    href: "https://kueue.sigs.k8s.io/docs/concepts/multikueue/",
    note: "관리·작업 클러스터 역할, AdmissionCheck·MultiKueueConfig·MultiKueueCluster, 여섯 걸음 흐름(먼저 수락한 곳이 이김), AllAtOnce·Incremental·External dispatcher(기본 묶음 3, 5분), kubeconfig 출처, 지원 Job 종류, 한계. 요약 도구로 읽음",
  },
  {
    label: "Kueue docs, Cluster Queue",
    href: "https://kueue.sigs.k8s.io/docs/concepts/cluster_queue/",
    note: "nominalQuota·borrowingLimit·lendingLimit, cohort, reclaimWithinCohort. 요약 도구로 읽음",
  },
];

/** 본문 대응: data(데이터 위치) → limits(깨지는 곳) → sources → review(prediction-questions). 숫자는 ../multi-cluster-gpu-queues.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="data" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 보내기 전에 따질 것, 데이터가 어디 있는가</h2>
        <ShortExplainer spec={MULTIKUEUE_DATA_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            MultiKueue 문서에는 데이터 위치를 고려한다는 설명이 없다. 이 예에서 큐는 빈 GPU만 보고 작업을 보낸다. 데이터셋은 A에 있는데 B가 먼저 작업을 수락하면 A에서 B로 데이터를 옮겨야 한다. 전송 시간이 아낀 대기 시간보다 길면 작업이 오히려 늦게 시작된다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 전송 시간과 아낀 대기 시간"
          question="2 TB 데이터셋이 A에 있다. B로 작업을 보내면 대기 시간을 3시간 줄일 수 있는데, 데이터 전송 시간까지 따져도 이득일까?"
          scope="설명용 가정이다. 두 클러스터 사이 유효 대역 10 Gbit/s, 데이터 2 TB, 계산 시간은 따로 둔다."
          steps={[
            {
              label: "옮길 양",
              expression: "2 TB × 8 × 1,000",
              result: "16,000 Gbit",
              reason: "1 TB를 8,000 Gbit로 보고 센 십진 근사다.",
            },
            {
              label: "옮기는 시간",
              expression: "16,000 ÷ 10",
              result: "1,600초 = 26.7분",
              reason: "전송을 마칠 때까지 같은 대역폭을 유지한다고 가정한 값이다.",
            },
            {
              label: "이득 판정",
              expression: "180분 − 26.7분",
              result: "153.3분 이득",
              reason: "3시간(180분)을 아끼니 옮기는 편이 낫다.",
            },
            {
              label: "기다림이 5분뿐이라면",
              expression: "5분 − 26.7분",
              result: "21.7분 손해",
              reason: "A에서 5분만 기다리면 되는데 데이터를 옮기면 오히려 늦어진다.",
            },
          ]}
          conclusion="데이터 전송 시간이 아낀 대기 시간보다 짧을 때만 다른 클러스터로 작업을 보내는 편이 낫다."
          caveats={["대역 10 Gbit/s와 2 TB는 가정이고, 실제로는 읽는 쪽 저장소 속도와 공유 대역이 한계를 정한다.", "데이터가 이미 복제되어 있거나 이긴 곳에 있다면 이 비용은 들지 않는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 데이터가 큰 일은 작업 클러스터 목록에서 데이터가 있는 곳만 남기는 식으로 제한하거나, 데이터를 미리 복제해 둔다. 어떤 방식으로 제한할지는 문서에 없으므로 설계 판단으로만 적는다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이 방식이 깨지는 곳</h2>
        <ShortExplainer spec={MULTIKUEUE_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 문서가 직접 적은 한계가 있다. 관리 클러스터는 스스로 작업 클러스터가 되지 못하고, 상태 반영 장치가 없는 StatefulSet과 LeaderWorkerSet은 관리 쪽 Job 상태가 작업 클러스터와 어긋날 수 있어 Workload 상태를 확인해야 한다.
          </p>
          <p className="leading-7">
            둘째, 가장 맞는 곳이 아니라 가장 먼저 받는 곳이 이긴다. 8장 노드가 흩어진 곳이 이기면 통신이 느려질 수 있는데, 이는 큐가 아니라 배치 규칙이 풀 문제다. 위치 제약이 필요한 일은 작업 클러스터 안의 배치 설정으로 해결해야 한다.
          </p>
          <p className="leading-7">
            셋째, 문서는 두 곳이 거의 동시에 수락하는 경우도, 관리 클러스터가 멈췄을 때의 동작도 쓰지 않았다. 새 일을 보내는 길이 관리 클러스터 하나에 몰린다는 구조에서 이 글이 읽어 낸 위험일 뿐, 문서가 확인해 준 내용은 아니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 자료를 2026-12-24에 직접 열어 확인한 것이다. 클러스터 셋과 빈 GPU 16·28·8, 24장짜리 Job, 3시간 뒤, 데이터 2 TB와 10 Gbit/s는 설명을 위해 구성한 가정이고 측정한 값이 아니다.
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
            확인하지 못한 것도 있다. 관리 클러스터 쪽 대기열의 할당량 설정, 동시 수락 때의 동작, 관리 클러스터 장애 때의 동작, 데이터 위치 고려는 읽은 문서에 없고, 설정 객체의 상세 필드와 YAML도 이 글에서 다루지 않는다.
          </p>
          <p className="leading-7">
            논문은 읽지 않았고 다른 도구(Slurm 연합, 클라우드 사업자의 다중 클러스터 서비스, Volcano)도 열지 않았다. 버전별 기본값은 문서의 현재 값이므로 쓰는 시점에 다시 봐야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 장이 다루지 않은 주변"
          preview="여러 클라우드에서 임대 GPU를 찾는 도구, 클러스터 사이 네트워크와 인증 설계는 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              여러 클라우드에서 값싼 GPU를 찾아 작업을 올리는 도구, 그리고 작업 클러스터 접속용 자격 증명의 회전과 감사는 열어 확인하지 못해 쓰지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과가 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            B의 빈 GPU가 20장으로 줄면 어느 클러스터가 24장 Job을 받을까? (답: 세 곳 모두 24 미만이라 어디도 수락하지 못하고 대기한다, 4절)
          </p>
          <p className="leading-7">
            작업 클러스터가 9곳이고 자리 있는 곳이 아홉 번째일 때 stepSize 3의 최대 지연은 얼마일까? (답: (3 − 1) × 5 = 10분, 5절)
          </p>
          <p className="leading-7">
            데이터가 4 TB라면 10 Gbit/s에서 옮기는 데 얼마나 걸릴까? (답: 3,200초, 곧 53.3분, 6절의 같은 식)
          </p>
          <p className="leading-7">
            Job의 복사본이 만들어지는 곳은 몇 곳일까? (답: Workload 복사본은 지명된 곳 모두, Job은 이긴 한 곳, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
