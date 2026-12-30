import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import NodeFailureClockViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/NodeFailureClockViz";
import FourParticipantsViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/FourParticipantsViz";
import HeartbeatLanesViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/HeartbeatLanesViz";
import NotReadyBranchViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/NotReadyBranchViz";
import PartitionDuplicateViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/PartitionDuplicateViz";
import PodOnNodeViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/PodOnNodeViz";
import SchedulerFilterViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/SchedulerFilterViz";
import TaintEffectsViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/TaintEffectsViz";
import TimerOwnersViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/TimerOwnersViz";
import ZoneEvictionViz from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/ZoneEvictionViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  BOUNDARY_LEAD_SHORT,
  KUBELET_LEAD_SHORT,
  OVERVIEW_LEAD_SHORT,
  REVIEW_LEAD_SHORT,
  SOURCE_KUBELET_LEAD_SHORT,
  SOURCE_NLC_LEAD_SHORT,
  SOURCE_SCHED_LEAD_SHORT,
  TAINTS_LEAD_SHORT,
} from "./kubernetes-pod-to-node-scheduler-kubelet-notready/viz/sectionLeads.shorts";
import { codeRefs } from "./kubernetes-pod-to-node-scheduler-kubelet-notready/codeRefs";
import { k8sPodNodeTrees } from "./kubernetes-pod-to-node-scheduler-kubelet-notready/fileTree";
import KubernetesSeriesLocator, { KubernetesMapReturn } from "./kubernetes-shared/KubernetesSeriesLocator";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function KubernetesPodToNodeSchedulerKubeletNotReadyArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. 전원이 나간 노드의 Pod는 왜 6분 가까이 Running이었을까?</h2>
          <ShortExplainer spec={OVERVIEW_LEAD_SHORT} />
          <KubernetesSeriesLocator current="placement" question="Pod를 어느 Node에 배치하고, 그 Node가 응답하지 않을 때는 언제 다시 배치할까?" bridge="checkout의 세 번째 Pod에 아직 nodeName이 없다면 Node 선택 단계부터 확인한다." />
          <div className={prose}>
            <p>
              세 노드 클러스터에서 worker-2의 전원이 나갔다. <code>kubectl get nodes</code>는 한동안 Ready를 보이다가 1분쯤 뒤 NotReady로 바뀌었는데, 그 노드의 Pod는 그 뒤로도 5분 동안 Running으로 보였다. 6분이 지나서야 Terminating이 되고 새 Pod가 worker-1에 뜬 것이다. "노드가 죽었다"고 알린 쪽은 아무도 없는데, 이 시각들은 누가 정했을까?
            </p>
            <p>
              답부터 말하면 Kubernetes에는 노드가 죽었다는 신호가 없다. 있는 것은 kubelet이 10초마다 갱신하던 Lease가 더는 갱신되지 않는다는 사실뿐이다.
            </p>
            <p>
              node lifecycle controller는 마지막 갱신 뒤 50초가 지나면 Ready를 Unknown으로 적고 unreachable taint를 붙인다. API server가 모든 Pod에 그 taint를 300초 참는 toleration을 기본으로 넣어 두었기 때문에, Pod 삭제는 그 시간이 다 흐른 뒤에야 시작된다. 그제야 ReplicaSet이 새 Pod를 만들고 scheduler가 다른 노드에 바인딩한다.
            </p>
            <p>
              Pod가 노드에 가는 길도 같은 모양이다. scheduler는 Pod의 spec.nodeName에 노드 이름을 적을 뿐이고, kubelet은 자기 이름이 적힌 Pod를 스스로 읽는다.
            </p>
            <p>
              그래서 "Node와 Pod는 어떤 관계인가"와 "NotReady는 무슨 뜻인가"를 kubernetes v1.37.1 원문의 기본값으로 끝까지 따라가 보자. Pod를 만드는 쪽인 Deployment·ReplicaSet은 <a href="/cs/cloud/kubernetes-controllers-reconcile-deployment-job#overview">컨트롤러와 reconcile</a>에서, 노드에 도착한 Pod가 Pending·CrashLoopBackOff를 거치는 과정은 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 Event</a>에서, 시리즈 지도는 <a href="/cs/cloud/kubernetes-concept-map#overview">Kubernetes 개념 지도</a>에서 이어진다.
            </p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 서로 말을 걸지 않고 Pod 객체만 읽고 쓰는 넷</h2>
          <FourParticipantsViz />
          <div className={prose}>
            <p>
              바깥에서 보면 Pod 하나의 여정에 등장하는 참여자는 넷이다. API server는 Pod 객체를 etcd에 두고 읽기와 쓰기를 받는다. scheduler는 nodeName이 비어 있는 Pod를 찾아 노드를 고른 다음 그 이름을 적는다.
            </p>
            <p>
              kubelet은 자기 노드 이름이 적힌 Pod를 읽어 컨테이너 런타임에 sandbox와 컨테이너 생성을 요청하고, 결과는 Pod의 status에 적는다. node lifecycle controller는 kubelet이 보내는 심장박동을 근거로 Node 객체의 Ready 조건과 taint를 적는다.
            </p>
            <p>
              넷은 서로에게 메시지를 보내지 않는다. 저마다 API server의 객체를 watch하다가 자기 담당 필드가 바뀌면 움직이고, 결과는 다시 객체에 쓴다. scheduler가 kubelet에게 "이 Pod를 띄워라"라고 하는 일도, kubelet이 컨트롤러에게 "나 죽는다"라고 하는 일도 없다. 그러니 어느 참여자가 사라지면 나머지는 객체의 마지막 상태와 그 뒤 흐른 시간만 보고 판단할 수밖에 없다. 노드 장애 6분의 시계가 바로 이 구조에서 나온다.
            </p>
            <p>
              Pod가 노드에 도착한 뒤 kubelet이 CRI·CNI·CSI로 sandbox를 만드는 책임 경계와 Service·EndpointSlice로 트래픽이 붙는 과정은 <a href="/cs/cloud/kubernetes-request-path-and-cka#overview">Kubernetes 요청 경로</a>와 <a href="/cs/cloud/kubernetes-network-packet-path#overview">패킷 경로</a>에 이미 있다. 여기서는 그 앞뒤, 곧 노드를 고르는 순간과 노드를 잃는 순간만 다룬다.
            </p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 세 노드 중 둘이 걸러지면 점수 없이 남은 하나에 이름을 적는다</h2>
          <SchedulerFilterViz />
          <AlgorithmBlock
            title="가정부터 결과까지: web-x는 worker-2에 배치된다"
            input={["pod: web-x, requests cpu 500m, tolerations 없음, nodeName 비어 있음", "nodes: worker-1(taint maintenance:NoSchedule), worker-2(여유 1.5 CPU), worker-3(여유 0.2 CPU)"]}
            steps={[
              { code: "if snapshot.nodes == 0: return ErrNoNodesAvailable", note: "노드가 셋이니 통과한다. 0이면 'no nodes available to schedule pods'다." },
              { code: "feasible = [n for n in nodes if all(filter(pod, n) for filter in Filters)]", note: "worker-1은 TaintToleration에서, worker-3은 NodeResourcesFit에서 떨어진다. feasible = [worker-2]." },
              { code: "if len(feasible) == 0: return FitError(diagnosis)", note: "비었다면 노드별 탈락 이유를 Diagnosis에 담고, 이것이 Pending 상태의 Event 메시지가 된다." },
              { code: "if len(feasible) == 1: host = feasible[0]  # 점수 생략", note: "worker-2가 바로 뽑힌다. 여럿이었다면 Score 플러그인 합산 뒤 최댓값을 고른다." },
              { code: "assume(pod, host); reserve; permit", note: "scheduler 캐시에 미리 '이 노드에 간 것'으로 적어 다음 Pod 계산에 반영한다. Bind는 별도 고루틴에서 한다." },
              { code: "POST pods/web-x/binding {target: Node worker-2}", note: "API server가 spec.nodeName = worker-2를 쓴다. 이 순간부터 worker-2 kubelet의 watch에 web-x가 나타난다." },
            ]}
            repeatUntil="scheduler는 큐에서 다음 Pod를 꺼내 같은 과정을 반복한다. Bind가 실패하면 assume을 되돌리고 Pod도 큐에 되돌린다."
            output="Pod web-x: spec.nodeName worker-2, status.phase Pending(아직 kubelet이 받기 전), condition PodScheduled=True."
          />
          <div className={prose}>
            <p>
              (가정) 노드는 셋이다. worker-1에는 운영자가 <code>maintenance=true:NoSchedule</code> taint를 걸어 두었고, worker-3은 Allocatable CPU 2 가운데 1.8이 이미 다른 Pod의 requests로 잡혀 있다. 새 Pod <code>web-x</code>는 CPU 500m를 요청하며 toleration이 없다.
            </p>
            <p>
              scheduler는 두 번에 걸쳐 본다. 먼저 Filter 플러그인들이 노드마다 "이 Pod가 갈 수 있나"를 예·아니오로 답한다. TaintToleration 플러그인이 worker-1을 떨어뜨리고, NodeResourcesFit 플러그인이 worker-3을 "Insufficient cpu"(0.2 남음 &lt; 0.5)로 떨어뜨리면 worker-2 하나가 남는다.
            </p>
            <p>
              Score 플러그인이 점수를 매기는 것은 통과한 노드가 여럿일 때뿐이다. 지금처럼 하나만 남으면 점수 단계를 건너뛰고 바로 worker-2를 고른다.
            </p>
            <p>
              고른 뒤에 할 일은 쓰기 한 줄이다. Pod의 binding 하위 자원에 <code>Target: Node worker-2</code>를 POST하면 API server가 Pod의 <code>spec.nodeName</code>을 worker-2로 채운다. worker-2의 kubelet에는 scheduler가 아무것도 보내지 않는다.
            </p>
            <p>
              통과한 노드가 하나도 없었다면 Pod는 Pending으로 남고 <code>0/3 nodes are available: 1 node(s) had untolerated taint, 1 Insufficient cpu, …</code> 같은 FailedScheduling Event가 붙는다. requests 합과 Allocatable로 노드가 차는 계산은 <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#overview">requests와 limits</a>에서 다룬다.
            </p>
          </div>
          {code("schedule-pod", "schedulePod 네 분기")}
          {code("default-binder", "Binding POST 한 줄")}
        </section>

        <section id="kubelet-watch" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. kubelet은 자기 노드에 배정된 Pod를 읽고 상태를 보고한다</h2>
          <ShortExplainer spec={KUBELET_LEAD_SHORT} />
          <div className={prose}>
            <p>
              worker-2의 kubelet은 시작할 때 API server에 "모든 namespace의 Pod 가운데 <code>spec.nodeName=worker-2</code>인 것"을 list/watch로 걸어 둔다. 3절의 Binding이 nodeName을 채우는 순간 이 watch에 web-x가 나타난다.
            </p>
            <p>
              kubelet은 Pod spec을 읽고 CSI로 볼륨이 붙기를 기다린 다음 컨테이너 런타임에 sandbox 생성을 요청한다. 이 과정에서 CNI가 네트워크를 붙이고 나면 컨테이너를 시작하며, 결과는 Pod의 <code>status</code>(phase, containerStatuses, conditions)에 다시 쓴다.
            </p>
          </div>
          <PodOnNodeViz />
          <div className={prose}>
            <p>
              여기서 "Pod가 노드에 있다"는 말의 뜻이 정해진다. API server 쪽에서는 spec.nodeName이 그 노드라는 사실이고, 노드 쪽에서는 kubelet이 그 Pod를 읽어 런타임에 컨테이너를 만들었다는 사실이다. 둘은 보통 몇 초 차이로 같아지지만 노드가 죽으면 영영 어긋난다. nodeName은 worker-2인데 컨테이너를 돌릴 kubelet은 없는 상태, 이것이 1절의 "Running으로 보이는 5분"이다.
            </p>
          </div>
          <HeartbeatLanesViz />
          <div className={prose}>
            <p>
              kubelet이 쓰는 것은 Pod 상태만이 아니다. 자기 노드의 상태도 두 갈래로 적는다. Node 객체의 <code>status</code>에는 조건(Ready, MemoryPressure, DiskPressure, PIDPressure)과 Allocatable 같은 값이 들어가는데, 10초마다 계산하되 바뀐 것이 없으면 5분에 한 번만 쓴다.
            </p>
            <p>
              다른 하나는 <code>kube-node-lease</code> namespace에 있는 자기 이름의 Lease 객체로, 10초마다 renewTime을 갱신한다. Lease가 가벼운 심장박동이라면 status는 무거운 보고서인 셈이다.
            </p>
          </div>
          {code("kubelet-watch", "spec.nodeName field selector")}
          {code("kubelet-defaults", "10초 · 5분 · 40초")}
          <div id="paper-nodes-heartbeat" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Nodes · Node heartbeats (concepts/architecture/nodes) · 2026-10-16 확인" citeKey={1} href="https://kubernetes.io/docs/concepts/architecture/nodes/#node-heartbeats">
              <q>For nodes there are two forms of heartbeats: updates to the .status of a Node, [and] Lease objects within the kube-node-lease namespace.</q> 같은 절은 Lease가 Node .status보다 가벼워 대규모 클러스터의 성능을 위해 도입되었다고 적고, kubelet이 status는 변화가 있거나 일정 시간이 지났을 때, Lease는 10초마다 갱신한다고 설명한다.
            </CitationBlock>
          </div>
        </section>

        <section id="names" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. 10초·40초·50초·300초는 누가 정한 숫자일까</h2>
          <TimerOwnersViz />
          <div className={prose}>
            <p>
              앞 절의 숫자에 이름과 주인을 붙여 보자. 모두 v1.37.1 기본값이다. kubelet 설정 <code>nodeLeaseDurationSeconds</code>는 40이고 Lease에 적히는 유효 기간인데, 갱신 간격이 여기에 0.25를 곱한 10초라서 세 번 놓쳐도 Lease는 유효하다. <code>nodeStatusUpdateFrequency</code> 10초는 status를 계산하는 주기이고, <code>nodeStatusReportFrequency</code> 5분은 변화가 없을 때 쓰는 주기다.
            </p>
            <p>
              kube-controller-manager의 node lifecycle controller는 <code>--node-monitor-period</code> 5초마다 모든 노드를 훑으며 노드별로 마지막 심장박동을 본 시각(probe 시각)을 기억한다.
            </p>
            <p>
              마지막 probe 뒤 <code>--node-monitor-grace-period</code> 50초가 지나면 Ready를 Unknown으로 바꾼다. 이 값은 v1.31까지 40초였다가 v1.32부터 50초가 되었다.
            </p>
            <p>
              소스 주석에 따르면 HTTP/2 ping timeout 30초 + read idle 15초를 넘겨야 느린 연결을 죽은 노드로 오판하지 않는다. 막 등록된 노드에는 <code>--node-startup-grace-period</code> 60초를 준다.
            </p>
            <p>
              Ready 조건의 값은 taint로 옮겨진다. kubelet이 스스로 Ready=False를 보고하면 <code>node.kubernetes.io/not-ready</code>이고, 심장박동이 없어 컨트롤러가 Unknown을 적으면 <code>node.kubernetes.io/unreachable</code>이다.
            </p>
            <p>
              둘 다 NoSchedule과 NoExecute 두 effect로 붙는다. NoSchedule은 새 Pod를 막고, NoExecute는 toleration이 없는 Pod라면 이미 돌고 있어도 쫓아낸다.
            </p>
            <p>
              마지막 숫자 300초를 정하는 쪽은 kube-apiserver의 admission 플러그인 DefaultTolerationSeconds다. Pod를 만들 때 not-ready와 unreachable NoExecute taint에 대한 <code>tolerationSeconds: 300</code>을 자동으로 넣는다.
            </p>
            <p>
              taint가 붙고 300초가 지나면 taint eviction 컨트롤러가 Pod 삭제를 요청한다. kube-controller-manager 설정에 <code>podEvictionTimeout</code> 5분이 남아 있지만, v1.37.1 node lifecycle controller 코드는 어디에서도 이 값을 읽지 않는다.
            </p>
            <p>
              그래서 5분을 바꾸려면 API server 플래그 <code>--default-unreachable-toleration-seconds</code>나 Pod 자신의 toleration을 고쳐야 한다.
            </p>
          </div>
          {code("nlc-defaults", "50초 · 60초 · 5초, 쓰이지 않는 5분")}
          {code("nlc-taints", "Ready 값 → taint 표")}
          {code("toleration-defaults", "기본 toleration 300초")}
        </section>

        <section id="notready-clock" data-teach-level="3" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. 마지막 갱신에서 50초 뒤 Unknown이 되고 300초가 더 지나면 삭제를 요청한다</h2>
          <NodeFailureClockViz />
          <div className={prose}>
            <p>
              worker-2의 kubelet이 t = 0에 멈췄다고 하자. 마지막 Lease 갱신은 t = 0 직전이었다. 컨트롤러는 5초마다 들여다보지만 새 갱신이 없으니 probe 시각은 0에 머문다.
            </p>
            <p>
              t = 30이면 갱신이 세 번 빠진 뒤인데도 아직 Ready=True다. 판정 기준이 Lease 만료(40초)가 아니라 probe + 50초이기 때문이다. t = 50을 넘긴 뒤 첫 검사, 곧 50~55초 사이에 Ready·MemoryPressure·DiskPressure·PIDPressure가 모두 Unknown이 되고 unreachable taint가 붙는다.
            </p>
            <p>
              이때부터 web-x의 toleration 300초가 흐른다. 그동안에도 <code>kubectl get pods</code>는 Running을 보이는데, 상태를 고쳐 쓸 kubelet이 없어 마지막 보고가 남아 있을 뿐이다. t ≈ 350~355에 toleration이 끝나면 삭제가 요청되어 Pod에 deletionTimestamp가 적힌다. 하지만 컨테이너를 실제로 멈추고 Pod 객체를 지울 kubelet이 없으니 Pod는 Terminating에 머문다.
            </p>
            <p>
              ReplicaSet은 deletionTimestamp가 있는 Pod를 활성으로 세지 않으므로, 차이 −1을 보고 곧바로 새 Pod web-y를 만든다. scheduler는 unreachable:NoSchedule taint가 붙은 worker-2를 걸러 worker-1에 바인딩하고, worker-1의 kubelet이 컨테이너를 시작한다.
            </p>
            <p>
              Pod가 "옮겨진" 것이 아니라 새 Pod가 생긴 것이다. 옛 web-x는 노드가 돌아오거나 운영자가 <code>--force --grace-period=0</code>으로 지울 때까지 Terminating으로 남는다. 컨트롤러가 없는 bare Pod였다면 대체 Pod는 생기지 않는다.
            </p>
          </div>
          <CalculationWalkthrough
            title="kubelet 정지부터 새 Pod까지"
            question="노드가 꺼진 뒤 Pod 삭제가 시작되기까지 왜 약 6분이 걸릴까?"
            scope="kubelet defaults.go(Lease 40초, 갱신 비율 0.25), nodelifecycle defaults.go(grace 50초, 검사 5초), defaulttolerationseconds admission.go(300초)의 기본값을 더한다. 새 Pod의 스케줄·이미지 pull·시작 시간은 빼고 센다."
            steps={[
              { label: "Lease 갱신 간격", expression: "40 s × 0.25", result: "10 s", reason: "kubelet.go가 leaseDuration에 nodeLeaseRenewIntervalFraction을 곱한다." },
              { label: "Unknown 판정", expression: "probe 0 s + grace 50 s, 다음 5 s 검사", result: "50~55 s", reason: "tryUpdateNodeHealth는 now > probeTimestamp + gracePeriod일 때 조건을 Unknown으로 바꾼다." },
              { label: "taint 부착", expression: "Unknown 직후 taint 패스", result: "≈ 50~55 s", reason: "unreachable taint가 NoExecute와 NoSchedule로 붙는다. 노드별 rate limiter를 거치지만 노드가 하나라면 즉시다." },
              { label: "toleration 소모", expression: "taint 시각 + 300 s", result: "350~355 s", reason: "DefaultTolerationSeconds가 모든 Pod에 넣어 둔 tolerationSeconds 300이다." },
              { label: "새 Pod 생성", expression: "deletionTimestamp → RS diff −1", result: "≈ 355~360 s", reason: "ReplicaSet은 Terminating Pod를 활성으로 세지 않아 바로 새 Pod를 만들고, scheduler가 다른 노드에 바인딩한다." },
            ]}
            conclusion="삭제 시작까지 약 50 + 300 = 350초이고, 새 Pod가 Ready가 되는 시간까지 더하면 서비스 관점의 복구는 6분이 넘는다. 이 가운데 운영자가 바꿀 수 있는 가장 큰 항은 Pod별 tolerationSeconds다."
            caveats={["여러 노드가 함께 죽으면 축출 속도 제한이 걸린다. 건강한 zone에서는 10초에 노드 하나(0.1/s)씩 지운다. NotReady 노드가 3개 이상이고 zone의 55% 이상이면 비정상 zone으로 보아 100초에 하나(0.01/s)로 낮추며, 노드 50개 이하 클러스터에서는 아예 멈춘다. zone의 모든 노드가 NotReady면 control plane 쪽 문제로 보고 taint를 뗀 뒤 축출을 전부 멈춘다. 세 노드 중 둘이 죽은 경우는 NotReady가 3개 미만이라 정상 zone이고, 10초에 하나씩 지워진다.", "StatefulSet Pod는 같은 이름을 다시 써야 해서, 옛 Pod가 Terminating으로 남아 있는 동안에는 대체 Pod가 생기지 않는다. 노드가 확실히 죽었는지 운영자가 확인한 뒤 강제 삭제해야 한다.", "Lease만 갱신되고 status가 멈춘 노드는 건강한 것으로 본다. 반대로 status는 오는데 Lease가 멈춘 경우에도 probe 시각이 갱신되므로 건강하다."]}
          />
          <ZoneEvictionViz />
          {code("nlc-grace", "probe + 50초 판정과 Unknown 기록")}
          {code("eviction-rates", "축출 속도 0.1 · 0.01 · 50노드")}
        </section>

        <section id="taints-eviction" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 마지막 상태 보고가 늦어질 때 노드가 NotReady로 보이는 이유</h2>
          <ShortExplainer spec={TAINTS_LEAD_SHORT} />
          <NotReadyBranchViz />
          <div className={prose}>
            <p>
              <code>kubectl get nodes</code>의 STATUS 열에 뜨는 NotReady는 Ready 조건이 True가 아니라는 뜻 하나라서, 사정이 다른 두 경우가 한 이름에 묶인다. 첫째는 kubelet이 살아서 스스로 False를 보고한 경우다. 컨테이너 런타임이 죽었거나 CNI 플러그인이 준비되지 않은 노드가 여기에 들고, reason도 kubelet이 적은 값이다.
            </p>
            <p>
              둘째는 kubelet의 보고가 아예 끊겨 컨트롤러가 Unknown을 적은 경우다. 이때 reason은 <code>NodeStatusUnknown</code>, message는 "Kubelet stopped posting node status."다.
            </p>
            <p>
              두 경우는 진단도 다르다. False면 노드에 들어가 kubelet 로그와 런타임 상태를 본다. Unknown이면 노드 자체나, 노드와 API server 사이의 네트워크를 의심한다. 노드 안에서는 컨테이너가 멀쩡히 돌고 있을 수도 있다.
            </p>
          </div>
          <PartitionDuplicateViz />
          <div className={prose}>
            <p>
              네트워크가 갈라진 노드라면 300초 뒤 API server 쪽에서 Pod 삭제가 요청되어도 노드 안 컨테이너는 계속 돈다. 같은 Pod가 두 노드에서 동시에 도는 구간이 생기는 것이다. 데이터베이스처럼 하나만 돌아야 하는 작업에 StatefulSet과 수동 확인이 필요한 이유가 여기에 있다.
            </p>
          </div>
          <TaintEffectsViz />
          <div className={prose}>
            <p>
              taint의 두 effect도 구분해야 한다. NoSchedule taint는 scheduler의 Filter 단계에서 새 Pod를 막는다. NoExecute taint를 보는 것은 taint eviction 컨트롤러인데, 이미 있는 Pod에 toleration이 없으면 바로, tolerationSeconds가 있으면 그 시간이 지난 뒤 삭제를 요청한다.
            </p>
            <p>
              기본 toleration 300초는 NoExecute 쪽에만 들어가므로, Unknown 노드에는 새 Pod가 가지 않는 동안 기존 Pod는 5분을 버틴다. DaemonSet Pod에는 컨트롤러가 not-ready·unreachable에 대해 tolerationSeconds 없는 toleration을 넣어 두어 쫓겨나지 않는다.
            </p>
          </div>
          {code("nlc-noschedule", "NoSchedule taint 패스")}
          {code("nlc-taint-pass", "NoExecute taint 패스")}
          <div id="paper-taint-doc" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Taints and Tolerations · Taint based Evictions (concepts/scheduling-eviction/taint-and-toleration) · 2026-10-16 확인" citeKey={2} href="https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/#taint-based-evictions">
              <q>These automatically-added tolerations mean that Pods remain bound to Nodes for 5 minutes after one of these problems is detected.</q> 같은 절은 unreachable taint가 Ready 조건 Unknown에 대응한다고 적고, DaemonSet Pod는 not-ready·unreachable에 대해 tolerationSeconds 없는 NoExecute toleration을 가져 축출되지 않는다고 설명한다. StatefulSet 문서(tasks/run-application/force-delete-stateful-set-pod)는 "A Pod is not deleted automatically when a node is unreachable"로 시작해, 강제 삭제가 같은 identity의 Pod를 중복 실행시켜 at-most-one 보장을 깰 수 있다고 경고한다.
            </CitationBlock>
          </div>
        </section>

        <section id="source-scheduler" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 스케줄러가 네 갈래로 노드를 고르고 Binding을 남기는 과정</h2>
          <ShortExplainer spec={SOURCE_SCHED_LEAD_SHORT} />
          <div className={prose}>
            <p>
              3절의 순서는 Kubernetes v1.37.1 <code>pkg/scheduler/schedule_one.go</code>의 schedulePod(572–628행)에 그대로 있다. 577–579행에서 스냅샷에 노드가 없으면 ErrNoNodesAvailable을 돌려준다.
            </p>
            <p>
              581행의 findNodesThatFitPod가 Filter를 돌리고, 통과한 노드가 0이면 587–592행에서 FitError에 Diagnosis를 담는다. Pending Pod에 붙는 "0/3 nodes are available" 메시지가 이 구조체에서 만들어진다.
            </p>
            <p>
              "통과 노드가 하나면 점수 생략"은 595–605행이다. 3절의 worker-2가 이 분기로 뽑혔다. 여럿이면 608–615행이 prioritizeNodes로 Score 플러그인을 돌려 정렬한 뒤 첫 노드를 고른다. 결과는 SuggestedHost라는 이름대로 아직 제안일 뿐이고, 실제 기록은 bind(1100–1111행)가 RunBindPlugins로 DefaultBinder를 불러서 한다.
            </p>
            <p>
              그 쓰기가 <code>pkg/scheduler/framework/plugins/defaultbinder/default_binder.go</code>의 Bind(52–76행)다. 54–57행에서 Target Kind Node, Name nodeName인 Binding 객체를 만들고 71행에서 Pod의 binding 하위 자원에 보낸다. 파일 어디에도 kubelet이나 노드 주소는 나오지 않는다. scheduler와 kubelet을 잇는 것은 이 필드 하나다.
            </p>
          </div>
          {code("schedule-pod", "schedulePod 원문")}
          {code("bind", "bind → RunBindPlugins")}
          {code("default-binder", "DefaultBinder.Bind 원문")}
        </section>

        <section id="source-kubelet" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. kubelet은 선택자 하나로 Pod를 받고 10초마다 Lease를 갱신한다</h2>
          <ShortExplainer spec={SOURCE_KUBELET_LEAD_SHORT} />
          <div className={prose}>
            <p>
              4절의 watch는 <code>pkg/kubelet/config/apiserver.go</code>의 NewSourceApiserver(36행 이하)에 있다. 37행의 <code>fields.OneTermEqualSelector("spec.nodeName", nodeName)</code>이 모든 namespace의 Pod를 거른다. kubelet이 받는 Pod는 이 selector를 통과한 것이 전부라서, Binding이 nodeName을 채우기 전에는 어떤 Pod도 나타나지 않는다.
            </p>
            <p>
              5절에서 본 kubelet의 세 기본값은 <code>pkg/kubelet/apis/config/v1beta1/defaults.go</code> 136–151행에 있다. NodeStatusReportFrequency 5분(141행), NodeStatusUpdateFrequency 10초(147행), NodeLeaseDurationSeconds 40(150행)이다.
            </p>
            <p>
              갱신 간격 10초는 <code>pkg/kubelet/kubelet.go</code> 236–237행의 nodeLeaseRenewIntervalFraction 0.25를 1155–1156행에서 곱해 만든다. 이어 1157–1166행이 노드 이름을 holder로 하는 Lease 컨트롤러를 kube-node-lease namespace에 만든다.
            </p>
            <p>
              <code>staging/src/k8s.io/component-helpers/apimachinery/lease/controller.go</code>의 Run(148–154행)은 renewInterval에 4% jitter를 섞어 sync를 반복한다. sync(156–194행)는 마지막으로 성공한 Lease를 기억해 두고 GET 없이 UPDATE만 보내며, 실패하면 Lease를 다시 확보한 뒤 최대 다섯 번 재시도한다.
            </p>
            <p>
              노드가 꺼지면 이 루프도 멈춘다. 그 뒤의 판단은 모두 다른 참여자가 "갱신이 없다"는 사실만 가지고 내린다.
            </p>
          </div>
          {code("kubelet-watch", "NewSourceApiserver 원문")}
          {code("kubelet-defaults", "kubelet 기본값 원문")}
          {code("kubelet-lease-ctl", "Lease 컨트롤러 생성")}
          {code("lease-sync", "sync 루프 원문")}
        </section>

        <section id="source-nlc" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 컨트롤러가 마지막 확인 시각과 50초 기준을 비교해 테인트를 정하는 과정</h2>
          <ShortExplainer spec={SOURCE_NLC_LEAD_SHORT} />
          <div className={prose}>
            <p>
              6절의 판정은 <code>pkg/controller/nodelifecycle/node_lifecycle_controller.go</code>의 tryUpdateNodeHealth(844행 이하)에 있다. 950–958행에서 kube-node-lease의 Lease를 읽고, renewTime이 저장해 둔 것보다 새로우면 probeTimestamp를 now로 둔다.
            </p>
            <p>
              여기 주석에 중요한 사실이 적혀 있다. kubelet이 status를 한 번도 보내지 않아도 Lease만 갱신되면 건강한 노드로 보고 아무 조치도 하지 않는다.
            </p>
            <p>
              비교는 962행의 <code>nc.now().After(probeTimestamp.Add(gracePeriod))</code>다. gracePeriod는 Ready 조건이 한 번이라도 있었던 노드면 nodeMonitorGracePeriod 50초, 아직 없는 새 노드면 nodeStartupGracePeriod 60초다(860–890행).
            </p>
            <p>
              이 식이 참이면 1004–1024행이 Ready·MemoryPressure·DiskPressure·PIDPressure를 Unknown으로 바꾸고 reason NodeStatusUnknown, message "Kubelet stopped posting node status."를 적는다. NetworkUnavailable은 control plane이 관리하는 조건이라 건드리지 않는다.
            </p>
            <p>
              74–95행의 표 nodeConditionToTaintKeyStatusMap은 Ready False를 not-ready에, Unknown을 unreachable에 맞춘다. 이 표를 보고 doNoScheduleTaintingPass(539–566행)가 NoSchedule taint를, doNoExecuteTaintingPass(594행 이하, 640–647행)가 같은 key의 NoExecute taint를 붙인다.
            </p>
            <p>
              기본값은 <code>config/v1alpha1/defaults.go</code> 41–48행에 50초의 근거 주석과 함께 있다. 38–40행의 PodEvictionTimeout 5분은 이 파일 밖 어디에서도 읽지 않는다.
            </p>
            <p>
              300초를 찾으려면 kube-controller-manager가 아니라 <code>plugin/pkg/admission/defaulttolerationseconds/admission.go</code>를 열어야 한다. 44–45행이 두 기본값, 53–58행이 API server 플래그이고, 96–110행이 Pod에 넣을 toleration 두 개를 만든다.
            </p>
            <p>
              축출 속도 플래그는 <code>cmd/kube-controller-manager/app/options/nodelifecyclecontroller.go</code> 48–51행에 0.1·0.01·50·0.55로 있다.
            </p>
          </div>
          {code("nlc-grace", "tryUpdateNodeHealth 원문")}
          {code("nlc-taints", "taint 표 원문")}
          {code("nlc-noschedule", "doNoScheduleTaintingPass")}
          {code("nlc-defaults", "nodelifecycle 기본값 원문")}
          {code("toleration-defaults", "DefaultTolerationSeconds 원문")}
          {code("eviction-rates", "축출 속도 플래그 원문")}
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 노드 전원과 데이터 중복까지는 확인하지 못한다</h2>
          <ShortExplainer spec={BOUNDARY_LEAD_SHORT} />
          <div className={prose}>
            <p>
              Kubernetes가 직접 보는 것은 노드의 전원이 아니라 Lease의 <code>renewTime</code>이다. 갱신이 끊겨도 50초가 지나기 전까지 Node 객체에는 장애 표시가 없고, 그 뒤에도 API server가 아는 것은 kubelet과 통신할 수 없다는 사실뿐이다.
            </p>
            <p>
              Ready의 reason이 <code>NodeStatusUnknown</code>이면 보고가 끊겼다는 뜻이지만, 전원이 꺼졌는지 네트워크만 갈라졌는지까지는 알려 주지 않는다. nodeName의 노드가 Unknown이라면 Pod가 Running으로 보여도 kubelet이 마지막으로 남긴 보고일 뿐이다.
            </p>
            <p>
              <code>tolerationSeconds</code>를 줄이면 대체 Pod를 더 일찍 만들 수 있지만, 분단된 노드의 기존 컨테이너가 실제로 멈췄다는 보장은 생기지 않는다. 값 하나가 복구 시간과 중복 실행 위험을 함께 바꾸는 셈이다.
            </p>
            <p>
              하나만 실행되어야 하는 작업이라면 더 그렇다. API 객체를 지우는 일과 실제 프로세스가 멈추는 일은 다르기 때문이다. 옛 Pod가 Terminating인 동안 StatefulSet이 같은 이름의 대체 Pod를 만들지 않는 것은 이 불확실성을 그대로 두는 동작이다.
            </p>
            <p>
              노드가 확실히 꺼졌다는 외부 증거 없이 강제 삭제하면 같은 identity의 프로세스가 두 곳에서 동작할 수 있다. 여기서 본 control loop만으로는 fencing도 데이터 일관성도 완성되지 않는다.
            </p>
            <p>
              계획해서 노드를 비울 때의 상태 전이는 <a href="/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#overview">종료·롤아웃·PDB·drain</a>에서, 실제 환경에서 어떤 값을 고르고 장애를 어떻게 복구할지는 <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes 운영</a>에서 이어진다.
            </p>
            <p>
              지금까지의 시각은 v1.37.1 기본값을 더한 것이지 실제 클러스터를 돌려 잰 값이 아니다. 검사 주기 5초와 taint 패스의 rate limiter 때문에 실제 전환은 몇 초씩 늦을 수 있고, 클라우드 관리형 클러스터는 기본값을 바꿔 두기도 한다.
            </p>
            <p>
              노드에 도착한 Pod가 왜 Pending에 머물거나 CrashLoopBackOff에 빠지는지는 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 Event</a>로 이어지고, 노드가 Pod에 줄 수 있는 자원의 계산은 <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#overview">requests와 limits</a>에 있다.
            </p>
          </div>
          {code("toleration-defaults", "기본 300초가 들어가는 자리")}
          {code("nlc-defaults", "판정 시간과 오판 경계")}
          <KubernetesMapReturn current="placement" />
          <ContentBoundary article="kubernetes-pod-to-node-scheduler-kubelet-notready" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">12. 같은 사례로 다음 시각 예상하기</h2>
          <ShortExplainer spec={REVIEW_LEAD_SHORT} />
          <div className={prose}>
            <p>Pod web-x에 unreachable:NoExecute toleration을 tolerationSeconds 30으로 적어 두었다면, kubelet이 멈춘 뒤 몇 초쯤에 삭제가 시작될까? not-ready 쪽 toleration은 기본값 그대로다. (답: 5절·6절)</p>
            <p>세 노드 중 worker-2와 worker-3이 동시에 꺼지면 두 노드의 Pod는 앞에서 본 시계대로 지워질까? 셋 다 꺼지면 어떻게 달라질까? NotReady 최소 3개 조건, --unhealthy-zone-threshold 0.55, --large-cluster-size-threshold 50으로 설명해 보자. (답: 6절)</p>
            <p>worker-2의 kubelet이 Node status는 쓰지 못하는데 Lease 갱신은 계속한다면, 컨트롤러는 Ready를 어떻게 적고 그 노드에 새 Pod가 갈 수 있을까? (답: 10절)</p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={k8sPodNodeTrees}
        projectMetas={{
          kubernetes: { id: "kubernetes", label: "Kubernetes v1.37.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
        }}
      />
    </>
  );
}
