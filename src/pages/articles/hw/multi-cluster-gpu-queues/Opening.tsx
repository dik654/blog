import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MULTIKUEUE_OVERVIEW_SHORT } from "./viz/overview.shorts";
import { MULTIKUEUE_BORROW_SHORT } from "./viz/borrow.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(어느 클러스터에 넣나) → borrow-vs-dispatch(빌리기와 보내기의 차이). 숫자는 ../multi-cluster-gpu-queues.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 클러스터가 셋이면 Job을 어디에 제출할까?</h2>
        <ShortExplainer spec={MULTIKUEUE_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 클러스터가 셋 있다고 해 보자(설명용 가정이다). 지금 비어 있는 GPU는 A가 16장, B가 28장, C가 8장이고, 새 Job은 8장짜리 Pod 세 개, 곧 24장이 한꺼번에 있어야 시작한다. 사람은 규모가 가장 커 보이는 A를 고르기 쉽다.
          </p>
          <p className="leading-7">
            그러나 A는 빈 16장이 24에 못 미쳐서, 앞선 일이 끝나는 3시간 뒤에야 시작할 수 있다(가정). 지금 24장을 줄 수 있는 곳은 B뿐인데, 그 사실은 각 클러스터를 열어 봐야 알 수 있다. 클러스터가 늘수록 이 확인이 고스란히 사람의 일이 된다.
          </p>
          <p className="leading-7">
            그 선택을 큐가 대신하는 방식이 이 글의 주제다. <Link to="/cs/gpu/kubernetes-vs-slurm-gpu-scheduling#names">Job과 gang 배치의 구분</Link>과 <Link to="/cs/ai/batch-inference-lane-and-shared-pool#shared-pool">대기열의 기본 몫과 빌려 쓰기</Link>를 알고 오면 따라가기 편하다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            방식은 단순하다. 사용자는 한 곳에만 내고, 대기 요청이 복사되면 각 클러스터가 스스로 받을지 정하며, 먼저 받은 곳 하나만 남고 나머지 복사본은 지워진다.
          </p>
          <p className="leading-7">
            이 흐름은 쿠버네티스의 작업 대기열 Kueue에 들어 있는 MultiKueue라는 기능의 동작이다(공식 문서 2026-12-24 확인). 글은 문서에 적힌 만큼만 말하고, 문서에 없는 것은 끝의 확인하지 못한 것에 따로 적는다.
          </p>
        </div>
        <ContentBoundary article="multi-cluster-gpu-queues" />
      </section>

      <section id="borrow-vs-dispatch" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 한 클러스터 안에서 빌려 쓰기와 클러스터 사이에서 보내기는 다른 일이다</h2>
        <ShortExplainer spec={MULTIKUEUE_BORROW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Kueue에서는 같은 cohort 값을 가진 대기열(ClusterQueue)끼리 안 쓰는 몫을 빌려 쓸 수 있다. 대기열마다 기본 몫인 nominalQuota가 있고, 빌릴 수 있는 양은 borrowingLimit이 막는다. 이 빌리기는 한 Kueue가 보는 같은 자원 풀을 나눠 쓰는 일이다.
          </p>
          <p className="leading-7">
            문서에는 cohort가 클러스터 경계를 넘는다는 말이 없다. 대기열이 한 클러스터의 객체라는 점에서 빌리기는 한 클러스터 안의 일로 읽힌다(문서에 직접 적힌 문장은 아니고 해석이다).
          </p>
          <p className="leading-7">
            클러스터가 둘 이상이 되면 질문이 달라진다. 몫을 빌리는 문제가 아니라 일 자체를 어느 클러스터로 보낼지가 문제이고, 이를 맡는 것이 MultiKueue다. 둘을 한 표로 견주면 다음과 같다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구분</th>
                <th className="py-2 pr-3">cohort로 빌려 쓰기</th>
                <th className="py-2">MultiKueue로 보내기</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">움직이는 것</td>
                <td className="py-2 pr-3">쓸 수 있는 몫(숫자)</td>
                <td className="py-2">일(Workload와 Job)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">범위</td>
                <td className="py-2 pr-3">같은 cohort의 대기열</td>
                <td className="py-2">관리 클러스터가 연결한 작업 클러스터</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">되찾는 방법</td>
                <td className="py-2 pr-3">reclaimWithinCohort 선점</td>
                <td className="py-2">작업 클러스터의 자체 큐 규칙</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 마지막 줄은 문서에 직접 적힌 내용이 아니라, 작업 클러스터가 저마다 독립된 Kueue여서 자기 대기열의 규칙으로 일을 받고 쫓아낸다는 구조에서 끌어낸 읽기다. 관리 클러스터와 작업 클러스터가 각각 무엇을 하는지는 다음 절에서 본다.
          </p>
        </div>
      </section>
    </>
  );
}
