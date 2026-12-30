import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import GroupViz from "./viz/GroupViz";
import RolloutCapacityViz from "./viz/RolloutCapacityViz";

export default function GroupReplica() {
  return (
    <section id="group-replica" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">큰 모델에서는 파드(Pod) 여러 개가 복제본 하나를 이룬다</h2>
      <GroupViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          가속기 한 장에 들어가는 모델이면 복제본 하나가 곧 파드 하나여서, 배포도 단순하다. 파드를 여러 개 띄우고 앞에 분배기를 두면 그만이다. 그런데 모델이 한 노드에 들어가지 않으면 사정이 달라진다.
        </p>

        <p className="leading-7">
          이때 복제본 하나는 여러 노드의 파드 여럿으로 이뤄진다. 이 파드들은 서로를 알아야 하고 같이 떠야 하며, 하나가 죽으면 나머지도 의미가 없어진다. 절반만 살아 있는 복제본은 요청을 처리하지 못하면서 가속기만 잡고 있다.
        </p>

        <p className="leading-7">
          기본 Deployment는 이 관계를 표현하지 못한다. Pod를 서로 독립적인 복제본으로 보기 때문에 하나가 죽으면 그 하나만 새로 만든다. 새로 만들어진 파드는 이미 초기화를 마친 나머지 파드들과 다시 손을 잡아야 하는데, 대부분의 분산 실행은 그 재합류를 지원하지 않는다.
        </p>

        <p className="leading-7">
          그래서 여러 Pod를 한 복제본으로 묶어 다루는 API가 따로 필요하다. 대표 Pod 하나와 나머지 Pod를 한 그룹으로 묶어 함께 배치하고, 그룹 안에서 하나라도 실패하면 그룹 전체를 다시 만들며, 갱신도 그룹 단위로 한 번에 하나씩 진행하는 방식이다.
        </p>
      </div>


      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          배치도 아무 노드에나 하지 않는다. 같은 그룹의 파드들은 서로 많은 양을 주고받으므로 같은 스위치 아래처럼 가까운 곳에 함께 놓여야 한다. 멀리 흩어지면 통신이 병목이 되어 가속기가 놀게 된다. 그룹 API에는 이 배치 조건을 적어 둘 수 있다.
        </p>

        <p className="leading-7">
          같은 이유로 부분 배치도 소용이 없다. 그룹의 파드 여덟 개 중 여섯 개만 자리를 잡으면 그 여섯 개는 아무 일도 못 하면서 자원을 점유한다. 전부 놓을 수 있을 때만 놓는 판단이 필요하고, 그 판단이 없으면 여러 그룹이 서로의 부분 배치에 막혀 아무도 뜨지 못하는 상황이 생긴다.
        </p>
      </div>

      <CitationBlock
        source="Kubernetes SIG — LeaderWorkerSet 프로젝트 문서 (2026-09-11 확인)"
        citeKey={4}
        href="https://github.com/kubernetes-sigs/lws"
      >
        파드 묶음을 복제 단위로 배포하는 API이며 여러 노드에 걸쳐 샤딩된 모델을 서빙하는 경우를 대상으로 한다는 설명, 대표와 작업자 두 종류의 템플릿으로 그룹을 구성한다는 구조, 같은 토폴로지에 함께 배치하는 기능과 하나가 실패하면 그룹 전체를 다시 만드는 기능, 갱신을 그룹 단위로 하나씩 진행한다는 설명이 이 문서에 있다. 기능 상당수가 선택 사항이므로 켜지 않으면 기본 동작은 달라진다.
      </CitationBlock>

      <h3 id="rollout-ratio" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        갱신 중에 남는 용량은 미리 계산해 둔다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          그룹 단위 갱신은 한 번에 그룹 하나를 통째로 내렸다 올린다. 그동안 그 그룹의 가속기는 전부 서비스에서 빠진다. 복제본이 네 개라면 갱신 중에는 세 개로 버텨야 하고, 그 세 개가 평소 부하를 감당하지 못하면 갱신 자체가 장애가 된다.
        </p>

        <p className="leading-7">
          클라우드에서는 이 문제를 돈으로 푼다. 갱신하는 동안 새 복제본을 추가로 띄우고 다 뜬 뒤에 옛것을 내리면 용량이 줄지 않는다. 온프레미스에는 그 여유분이 없다. 새 그룹을 띄울 가속기가 남아 있지 않으면 내렸다 올리는 순서밖에 쓸 수 없다.
        </p>

        <p className="leading-7">
          그래서 온프레미스 배포에서는 갱신 전에 두 숫자를 비교해 둔다. 갱신 중 남는 복제본이 감당할 수 있는 처리량과 그 시간대의 실제 부하다. 앞의 값이 작으면 선택지는 셋이다. 부하가 낮은 시간대로 옮기거나, 복제본 수를 먼저 늘리거나, 갱신을 더 잘게 나누는 것이다.
        </p>
      </div>

      <RolloutCapacityViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          (가정) 복제본이 네 개이고 하나가 초당 30건을 처리하며 저녁 피크에 초당 100건이 들어온다고 하자.
          하나를 내리면 남은 셋이 초당 90건까지만 받으므로 10건이 밀린다. 이 시간대에는 갱신을 시작할 수 없지만, 새벽에 초당 50건이면 둘을 내려도 남은 둘이 60건을 받아 여유가 있다. 한 번에 내릴 수 있는 수는 이렇게 남는 복제본의 처리량이 그 시간대 도착량보다 큰지로 정해진다.
        </p>
        <p className="leading-7">
          두 가지를 더 빼 둔다. 새로 뜬 복제본은 가중치 적재와 예열이 끝나기 전까지 30건을 못 내므로 그 시간만큼은 더 적게 센다. 그리고 남는 처리량이 도착량과 거의 같은 구간에서는 대기열이 급격히 길어지므로, 실무에서는 도착량에 여유 계수를 곱해 비교한다. 대기열 길이와 지연의 관계는{" "}
          <Link to="/cs/ai/llm-serving-ops#k8s-gpu-fleet">서빙 운영</Link>에서 이어 본다.
        </p>
      </div>

    </section>
  );
}
