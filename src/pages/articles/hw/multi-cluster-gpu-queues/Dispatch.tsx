import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { MULTIKUEUE_INCREMENTAL_SHORT } from "./viz/incremental.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: roles(관리와 작업 클러스터) → trace(여섯 걸음과 3시간) → modes(AllAtOnce와 Incremental). 숫자는 ../multi-cluster-gpu-queues.tsx 머리 주석. */
export default function Dispatch() {
  return (
    <>
      <section id="roles" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 관리 클러스터는 연결과 동기화를, 작업 클러스터는 실제 실행을 맡습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            MultiKueue 문서는 두 역할을 나눕니다. 관리 클러스터는 작업 클러스터들과의 연결을 유지하고 원격 Workload와 Job을 만들고 지켜보며 로컬 객체와 상태를 맞춥니다. 작업 클러스터는 독립된 Kueue 클러스터로서 관리 쪽 컨트롤러가 만들고 지우는 객체를 받습니다.
          </p>
          <p className="leading-7">
            설정 객체는 셋이 나옵니다. 작업 클러스터의 자격 증명을 적는 MultiKueueCluster, 그 목록을 묶는 MultiKueueConfig, 그리고 대기열이 이 방식을 쓰도록 연결하는 AdmissionCheck입니다. AdmissionCheck가 달린 관리 쪽 대기열이 Job을 보낼 목표가 됩니다.
          </p>
          <p className="leading-7">
            접속 정보는 Secret에 kubeconfig를 두거나 ClusterProfile을 쓰는 방식이 운영에 권장되고, 컨트롤러 Pod의 파일 경로는 개발용입니다. 지원하는 Job은 batch/Job, JobSet, Kubeflow Job, KubeRay, MPIJob, 일반 Pod 등이며 이 글의 사례는 GPU를 gang으로 쓰는 Job입니다.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 한 Job의 여정은 복사, 먼저 수락, 삭제, 실행 순서입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            문서가 적은 순서는 이렇습니다. 먼저 Job의 Workload가 관리 클러스터에서 할당량을 예약합니다. 이어 dispatcher가 작업 클러스터를 지명해 Workload를 복사하고, 먼저 수락한 작업 클러스터가 이기며, 그 이름이 기록되고 나머지 복사본은 지워집니다.
          </p>
          <p className="leading-7">
            그다음에야 이긴 곳에 Job의 복사본이 만들어지고, 관리 클러스터는 원격 상태를 계속 맞춥니다. 원격 Workload가 끝나면 마지막으로 한 번 더 맞추고 원격 객체를 지웁니다. 복사되는 것은 Workload이고 Job은 이긴 곳에서만 만들어지므로 GPU는 한 곳에서만 쓰입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 사람이 고를 때와 먼저 수락한 곳이 이길 때"
          question="24장짜리 Job을 A를 골랐을 때와 큐에 맡겼을 때 시작이 얼마나 다른가요?"
          scope="설명용 가정입니다. 빈 GPU는 A 16·B 28·C 8, Job은 8장 Pod 3개(24장 동시), A는 3시간 뒤에 8장이 더 빕니다."
          steps={[
            {
              label: "A에서 시작할 수 있나",
              expression: "16 < 24",
              result: "못 시작",
              reason: "gang은 24장이 한꺼번에 있어야 시작해 부분 배치로는 소용이 없습니다.",
            },
            {
              label: "A가 24장이 되는 때",
              expression: "16 + 8 = 24",
              result: "3시간 뒤",
              reason: "앞선 일이 끝나 8장이 더 비는 시점이며 그동안 대기합니다.",
            },
            {
              label: "B에서 시작할 수 있나",
              expression: "28 ≥ 24",
              result: "바로 시작",
              reason: "B가 복사본을 먼저 수락하므로 이깁니다.",
            },
            {
              label: "차이",
              expression: "3시간 − 0",
              result: "3시간",
              reason: "큐가 빈 곳을 찾아 주면 사람이 A를 고르는 것보다 이만큼 일찍 시작합니다.",
            },
          ]}
          conclusion="B가 바로 받아 사람이 A를 고른 경우보다 3시간 일찍 시작합니다."
          caveats={["빈 GPU와 3시간 뒤라는 값은 가정입니다.", "문서는 첫 수락 곳이 가장 좋은 곳이라고 말하지 않습니다. 가장 먼저 받아들인 곳일 뿐입니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 이 방식은 빈 곳 찾기에는 좋지만 가장 잘 맞는 곳 고르기는 아닙니다. 8장짜리 빈 노드가 여럿 흩어진 클러스터와 한 노드에 모여 있는 클러스터 중 먼저 받는 쪽이 이깁니다. 최적 배치는 위의 판단 기준이 아니라는 점을 알고 써야 합니다.
          </p>
        </div>
      </section>

      <section id="modes" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 한꺼번에 보낼지 묶음으로 보낼지는 dispatcher가 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기본 방식인 AllAtOnce는 할당량 예약을 받자마자 모든 작업 클러스터에 복사합니다. 가장 빨리 수락하는 곳을 찾지만 복사본이 클러스터 수만큼 만들어집니다. 작업 클러스터가 아주 많으면 대기열 객체가 그만큼 늘어납니다.
          </p>
          <p className="leading-7">
            Incremental은 목록 순서대로 작업 클러스터를 묶음으로 지명합니다. 한 묶음의 기본 크기는 3이고, 지명된 곳 중 5분 안에 수락한 곳이 없으면 다음 묶음을 더합니다. 순서는 MultiKueueConfig의 clusters 목록 순서가 정하므로 먼저 시도할 곳을 앞에 둡니다.
          </p>
          <p className="leading-7">
            External은 외부 컨트롤러가 지명할 곳을 직접 적습니다. 세 방식의 비용은 시작이 늦어지는 시간과 복사본 수의 맞바꿈입니다. 늦어지는 시간은 아래 식으로 셉니다.
          </p>
        </div>
        <ShortExplainer spec={MULTIKUEUE_INCREMENTAL_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · Incremental의 최대 지연"
          question="작업 클러스터가 6곳이고 자리가 있는 곳이 목록의 여섯 번째일 때 stepSize가 3과 1이면 지연이 얼마인가요?"
          scope="설명용 가정입니다. 어느 지명된 곳도 5분 안에 수락하지 않고, 목록의 여섯 번째 곳만 24장을 줄 수 있습니다."
          steps={[
            {
              label: "묶음 번호",
              expression: "올림(6 ÷ 3) = 2, 올림(6 ÷ 1) = 6",
              result: "2번째, 6번째",
              reason: "여섯 번째 곳이 몇 번째 묶음에 들어가는지입니다.",
            },
            {
              label: "stepSize 3의 지연",
              expression: "(2 − 1) × 5분",
              result: "5분",
              reason: "첫 묶음이 5분 동안 수락하지 못한 뒤에 둘째 묶음이 더해집니다.",
            },
            {
              label: "stepSize 1의 지연",
              expression: "(6 − 1) × 5분",
              result: "25분",
              reason: "다섯 번의 5분이 지나야 여섯 번째 곳이 지명됩니다.",
            },
          ]}
          conclusion="같은 6곳이어도 묶음이 3이면 5분, 1이면 25분까지 늦어집니다."
          caveats={["문서가 쓴 기본 묶음 3과 5분 값을 그대로 썼습니다. 버전에 따라 바뀔 수 있어 쓰는 시점에 다시 봐야 합니다.", "5분은 최악의 경우 위쪽 한계이고 일찍 수락하는 곳이 있으면 짧아집니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            목록 순서도 실제 영향이 있습니다. 문서는 순서를 따르는 기능이 v0.19부터 기본으로 켜져 있고 끄면 알파벳순으로 지명한다고 적습니다. 순서를 믿고 설계한다면 이 기능이 켜져 있는지 확인해야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
