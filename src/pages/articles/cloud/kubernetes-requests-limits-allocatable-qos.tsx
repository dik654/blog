import ShortExplainer from "@/components/viz/ShortExplainer";
import { BLACK_BOX_LEAD_SHORT, BOUNDARY_LEAD_SHORT, EVICTION_LEAD_SHORT, NAMES_LEAD_SHORT, OVERVIEW_LEAD_SHORT, REVIEW_LEAD_SHORT, SOURCE_LEAD_SHORT } from "./kubernetes-requests-limits-allocatable-qos/viz/sectionLeads.shorts";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import AllocatableLedgerViz, { AllocatableFormulaViz } from "./kubernetes-requests-limits-allocatable-qos/viz/AllocatableLedgerViz";
import ThrottlePeriodViz from "./kubernetes-requests-limits-allocatable-qos/viz/ThrottlePeriodViz";
import QosClassViz from "./kubernetes-requests-limits-allocatable-qos/viz/QosClassViz";
import MemoryLimitPathViz from "./kubernetes-requests-limits-allocatable-qos/viz/MemoryLimitPathViz";
import AdmissionPathViz from "./kubernetes-requests-limits-allocatable-qos/viz/AdmissionPathViz";
import { codeRefs } from "./kubernetes-requests-limits-allocatable-qos/codeRefs";
import { k8sResourcesTrees } from "./kubernetes-requests-limits-allocatable-qos/fileTree";
import KubernetesSeriesLocator, { KubernetesMapReturn } from "./kubernetes-shared/KubernetesSeriesLocator";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

function EvictionOrderViz() {
  const rows = [
    { name: "A · Burstable", request: "2Gi", usage: "3Gi", excess: "+1Gi", rank: "1번째" },
    { name: "B · BestEffort", request: "0", usage: "0.5Gi", excess: "+0.5Gi", rank: "2번째" },
    { name: "C · Guaranteed", request: "4Gi", usage: "3.9Gi", excess: "request 이하", rank: "마지막" },
  ];
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-border" aria-label="요청량 초과분에 따른 Pod 축출 순서">
      {rows.map((row) => (
        <div key={row.name} className="grid grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.75fr))] gap-2 border-b border-border px-3 py-3 text-xs last:border-b-0 sm:text-sm">
          <strong>{row.name}</strong><span>{row.request}</span><span>{row.usage}</span><span className="text-right font-bold text-primary">{row.excess} · {row.rank}</span>
        </div>
      ))}
      <figcaption className="border-t border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">왼쪽부터 Pod, request, 실제 사용량, 초과량과 축출 순서다. QoS 이름만으로는 순서가 정해지지 않는다.</figcaption>
    </figure>
  );
}

export default function KubernetesRequestsLimitsAllocatableQosArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. CPU가 82% 놀고 있는 노드에 Pod는 왜 Pending으로 남을까</h2>
          <ShortExplainer spec={OVERVIEW_LEAD_SHORT} />
          <KubernetesSeriesLocator current="resources" question="같은 YAML의 requests와 limits는 배치할 때와 실행할 때 각각 누가 쓸까?" bridge="checkout Pod가 Node를 고를 때와 Node에서 실행될 때 쓰는 자원 기준을 확대한다." />
          <div className={prose}>
            <p>
              (가정) 노드 3대짜리 클러스터에 새 Deployment를 올렸더니 Pod 하나가 Pending에서 움직이지 않는다. kubectl describe에는 <code>0/3 nodes are available: 3 Insufficient cpu.</code>가 적혀 있는데, 모니터링 대시보드가 보여 주는 노드 CPU 사용률은 18%다.
            </p>
            <p>
              같은 주에 다른 팀의 컨테이너는 CPU 사용률 50%에서 p99 지연이 두 배로 뛰었고, 또 다른 컨테이너는 아무 로그도 없이 OOMKilled로 재시작했다. requests와 limits라는 두 숫자를 어디서 누가 읽는지 모르면 세 사건 모두 설명되지 않는다.
            </p>
            <p>
              답부터 말하면 requests는 scheduler의 숫자이고 limits는 커널의 숫자다. scheduler는 노드의 실제 사용량을 보지 않는다. 이미 배치된 Pod들의 requests 합을 Allocatable과 비교해 자리를 정하니, 노드가 놀고 있어도 그 합이 차 있으면 Pending이다.
            </p>
            <p>
              limits는 Pod가 노드에 도착한 뒤 kubelet이 cgroup에 쓰는 값이다. CPU limit은 100ms 주기마다 쓸 수 있는 시간을 정해 두고 넘치면 멈추게 하는 반면, memory limit을 넘으면 커널이 OOM kill로 끝낸다. 둘 다 “limit”인데 하나는 느려지고 하나는 죽는 셈이다.
            </p>
            <p>그렇다면 Allocatable·requests·limits 세 숫자는 어디서 계산되고 어디서 집행될까? Kubernetes v1.37.1 원문과 공식 문서를 따라 한 노드의 장부를 끝까지 추적해 보자.
            </p>
            <p>
              컨테이너 한도가 커널에서 cgroup v2의 cpu.max·memory.max로 구현되는 바닥은 <a href="/cs/cloud/linux-containers-cgroup-namespace#overview">컨테이너는 cgroup과 namespace다</a>에서, OOM 점수 계산은 <a href="/cs/cloud/linux-memory-page-cache-oom#overview">리눅스 메모리 글</a>에서 이어받는다. 시리즈 지도는 <a href="/cs/cloud/kubernetes-concept-map#overview">Kubernetes 개념 지도</a>에 있다.</p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 같은 YAML의 두 숫자, 읽는 쪽은 따로</h2>
          <ShortExplainer spec={BLACK_BOX_LEAD_SHORT} />
          <div className={prose}>
            <p>
              바깥에서 보면 흐름은 세 칸이다. 운영자가 Pod spec에 <code>resources.requests</code>와 <code>resources.limits</code>를 적어 API 서버에 넘기면, scheduler가 requests만 읽어 노드를 고르고 그 노드의 kubelet이 limits를 읽어 컨테이너의 cgroup에 쓴다. 그 뒤로 한도를 집행하는 것은 Kubernetes가 아니라 리눅스 커널이다.
            </p>
            <p>
              이 분업 때문에 두 숫자의 뜻이 갈린다. requests는 “이만큼은 확보해 달라”는 예약이라 노드의 장부에서 빠져나가지만, 컨테이너가 실제로 그만큼 쓰는지와는 무관하다. 반면 limits는 “이 이상은 못 쓴다”는 상한이어서 장부와 상관없이 컨테이너가 거기에 닿는 순간에만 작동한다.
            </p>
            <p>
              그래서 requests가 작으면 스케줄은 잘 되는데 노드가 터지고, 크면 노드가 놀아도 Pending이다.
            </p>
            <p>requests와 limits의 차이를 말로 설명할 때 필요한 것이 바로 이 세 칸이다. 한 칸씩 숫자로 채워 보자. 노드 장부의 출발점인 Allocatable이 3절, scheduler의 비교가 4절, kubelet과 커널의 집행이 6~7절, 그 뒤의 eviction과 admission이 8~9절에 있다.</p>
          </div>
        </section>

        <section id="allocatable" data-teach-level="0" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 32Gi·16 CPU 노드가 Pod에 내주는 몫, 약 28.5Gi와 14.5 CPU</h2>
          <AllocatableFormulaViz />
          <div className={prose}>
            <p>공식 문서의 예를 그대로 가져온다. 메모리 32Gi, CPU 16, 디스크 100Gi인 노드에서 kubelet 자신과 컨테이너 런타임 몫인 kubeReserved를 {"{"}cpu 1000m, memory 2Gi, ephemeral-storage 1Gi{"}"}로 두었다.</p>
            <p>sshd·systemd 같은 OS 데몬 몫인 systemReserved는 {"{"}cpu 500m, memory 1Gi, ephemeral-storage 1Gi{"}"}이다. 여기에 메모리가 500Mi 아래로 내려가면 Pod를 쫓아내기 시작하는 evictionHard가 {"{"}memory.available: &lt;500Mi, nodefs.available: &lt;10%{"}"}로 걸려 있다.</p>
            <p>Capacity에서 두 예약과 eviction 하한을 빼면 이 노드가 Pod에 내줄 수 있는 양, 곧 Allocatable이 남는다. 메모리는 두 예약을 빼면 29Gi다. 1Gi가 1,024Mi이므로 29,696Mi에서 500Mi를 빼면 29,196Mi가 남는다. 문서에 나온 28.5Gi는 소수 첫째 자리까지 반올림한 값이다.</p>
            <p>CPU는 16 − 1 − 0.5 = 14.5, 디스크는 100 − 1 − 1 − 10 = 88Gi다. CPU에는 eviction 하한이 없어 두 예약만 뺀다.</p>
            <p>두 예약은 설정하지 않으면 0이지만 eviction 하한에는 기본값이 있다. kubelet 소스의 DefaultEvictionHard는 memory.available 100Mi, nodefs.available 10%, nodefs.inodesFree 5%, imagefs.available 15%, imagefs.inodesFree 5%다. 아무 설정도 없는 노드라면 Allocatable 메모리는 Capacity − 100Mi인 셈이다.</p>
          </div>
          <CalculationWalkthrough
            title="Allocatable 약 28.5Gi와 14.5 CPU가 나오는 과정"
            question="32Gi·16 CPU·100Gi 노드에서 scheduler가 Pod requests 합의 상한으로 삼는 숫자는 얼마일까?"
            scope="공식 문서 reserve-compute-resources의 예시 값을 그대로 쓴다. Allocatable = Capacity − kubeReserved − systemReserved − evictionHard이며, CPU에는 evictionHard 항목이 없다."
            steps={[
              { label: "메모리 예약", expression: "2Gi + 1Gi", result: "3Gi", reason: "kubeReserved 2Gi는 kubelet·런타임 몫, systemReserved 1Gi는 OS 데몬 몫이다. 둘 다 운영자가 적어야 생기는 값이다." },
              { label: "메모리 eviction 하한", expression: "memory.available < 500Mi", result: "500Mi", reason: "기본값 100Mi를 예시에서는 500Mi로 올렸다. 이 아래로 내려가면 kubelet이 Pod를 쫓아낸다. 0.5Gi는 512Mi라서 500Mi보다 12Mi 크다." },
              { label: "Allocatable 메모리", expression: "(32 − 3) × 1,024 − 500", result: "29,196Mi ≈ 28.5Gi", reason: "Mi 단위로 계산한다. scheduler는 이 노드에 놓을 Pod들의 memory requests 합을 29,196Mi와 비교한다." },
              { label: "Allocatable CPU", expression: "16 − 1 − 0.5", result: "14.5 CPU", reason: "CPU에는 eviction 신호가 없으니 두 예약만 뺀다. 14,500m이 4절 장부의 상한이다." },
              { label: "Allocatable 디스크", expression: "100 − 1 − 1 − 10", result: "88Gi", reason: "nodefs.available 10%는 100Gi의 10%, 곧 10Gi다." },
            ]}
            conclusion="이 예에서 scheduler는 약 28.5Gi를 requests 합의 상한으로, kubelet은 실제 사용량의 eviction 기준으로 쓴다. 숫자 하나를 두 부품이 다른 뜻으로 읽는다는 것이 핵심이다."
            caveats={["enforceNodeAllocatable 기본값은 [pods]라서 Allocatable은 Pod들의 cgroup 합에만 강제된다. kube-reserved·system-reserved를 cgroup으로 강제하려면 따로 켜야 하는데, 문서는 그 전에 충분히 프로파일링하라고 적는다.", "Allocatable은 kubectl describe node의 Allocatable 항목에 그대로 나온다. Capacity와 다르면 예약이 걸려 있다는 뜻이다."]}
          />
          {code("allocatable-example", "문서의 Allocatable 예시")}
          {code("eviction-hard-defaults", "evictionHard 기본값")}
        </section>

        <section id="scheduling-sum" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. CPU 사용률이 18%여도 requests의 합이 한도에 이르면 Pod는 Pending으로 남는다</h2>
          <AllocatableLedgerViz />
          <div className={prose}>
            <p>
              (가정) 3절의 노드에 2 CPU를 요청한 Pod 7개가 이미 배치되어 있다. requests 합이 14,000m이니 Allocatable 14,500m에서 남은 몫은 500m이다. 그런데 일곱 Pod는 대기 중인 웹 서버라 실제로는 모두 합쳐 2.9 CPU, 사용률로 18%만 쓴다.
            </p>
            <p>
              여기에 1 CPU를 요청한 새 Pod가 오면, scheduler의 NodeResourcesFit 플러그인은 노드마다 podRequest.MilliCPU &gt; Allocatable.MilliCPU − Requested.MilliCPU인지 따진다.
            </p>
            <p>
              Requested는 nodeInfo가 더해 둔, 배치된 Pod들의 requests 합이다. kubelet이 잰 사용량이 아니다. 1,000 &gt; 14,500 − 14,000 = 500이므로 이 노드는 탈락하고, 세 노드가 모두 같은 형편이면 event에 <code>0/3 nodes are available: 3 Insufficient cpu.</code>가 남는다.
            </p>
            <p>
              같은 Pod의 requests를 500m으로 낮추면 500 &gt; 500이 거짓이라 통과한다. 거꾸로 requests를 100m처럼 작게 적은 Pod가 많으면 장부는 넉넉한데 실제 사용량이 노드를 넘어 8절의 eviction과 7절의 OOM으로 간다. requests를 “실제로 쓸 양”에 가깝게 적어야 scheduler의 장부와 노드의 현실이 맞는다.
            </p>
            <p>event 메시지의 3은 “시도한 노드 3대”이고, 뒤 문장은 Filter 단계의 탈락 이유를 노드 수로 묶은 것이다. <code>preemption: 0/3 nodes are available: 3 No preemption victims found</code>가 더 붙어 있다면, PostFilter 단계에서 우선순위가 낮은 Pod를 밀어내려 했지만 대상이 없었다는 뜻이다.</p>
          </div>
          {code("fits-request", "fit.go의 Insufficient 판정")}
          {code("no-node-available-msg", "0/N nodes are available 조립")}
        </section>

        <section id="names" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. Pod의 requests·limits와 노드의 Allocatable은 어떻게 다를까?</h2>
          <ShortExplainer spec={NAMES_LEAD_SHORT} />
          <div className={prose}>
            <p>앞에서 본 숫자에 표준 이름을 붙여 보자. 컨테이너가 확보해 달라는 양이 requests로, scheduler의 Filter 단계와 노드 장부에만 쓰인다. 컨테이너가 넘을 수 없는 양인 limits는 kubelet이 cgroup에 쓰고, 노드가 Pod 전체에 내주는 양인 Allocatable은 Capacity에서 예약과 eviction 하한을 뺀 값이다.</p>
          </div>
          <QosClassViz />
          <div className={prose}>
            <p>requests와 limits의 조합은 Pod의 QoS class를 정한다. 모든 컨테이너가 cpu와 memory 둘 다 request와 limit을 0보다 크게, 서로 같게 적었으면 Guaranteed다. 그렇지 않으면서 어느 컨테이너든 request나 limit이 하나라도 있으면 Burstable, 아무것도 없으면 BestEffort다. 4절의 Pod는 requests만 적었으니 Burstable이다.</p>
            <p>이 등급의 쓰임새는 세 곳이다. 먼저 kubelet이 컨테이너 프로세스의 oom_score_adj를 정할 때 쓰는데, Guaranteed는 −997, BestEffort는 1000이고 Burstable은 request 비율로 계산한다(<a href="/cs/cloud/linux-memory-page-cache-oom#kubernetes-qos">계산은 리눅스 메모리 글 11절</a>).
            </p>
            <p>
              또 CPU manager의 전용 코어를 배정받을 자격은 Guaranteed Pod에만 있다. 마지막으로 node-pressure eviction 순서를 “추정”하는 데에도 쓰이지만, 8절에서 보듯 그 순서의 직접 기준은 아니다.</p>
          </div>
          {code("qos-rules-doc", "QoS 판정 규칙")}
          {code("kubelet-oom-adj", "QoS별 oom_score_adj")}
        </section>

        <section id="cpu-throttle" data-teach-level="3" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. 스레드 4개를 동시에 돌리면 왜 CPU 시간 50ms가 12.5ms 만에 끝날까?</h2>
          <ThrottlePeriodViz />
          <div className={prose}>
            <p>
              Pod가 노드에 도착하면 kubelet은 CPU limit을 CFS quota로 바꾼다. 식은 quota = milliCPU × period ÷ 1000이고, period는 kubelet 설정 cpuCFSQuotaPeriod의 기본값인 100ms = 100,000μs다. limit 500m이면 50,000μs, 곧 100ms 주기마다 CPU 시간 50ms가 되어 cgroup v2의 <code>cpu.max</code>에 <code>50000 100000</code>으로 적힌다.
            </p>
            <p>
              여기서 50ms는 벽시계 시간이 아니라 CPU 시간이다. 스레드 하나가 쉬지 않고 돌면 1ms마다 1ms를 써서 50ms 시점에 quota가 끝나고 남은 50ms를 멈춰 있다. 네 개가 동시에 돌면 1ms마다 4ms씩 사라져 12.5ms 만에 바닥나고, 87.5ms를 기다려야 한다.
            </p>
            <p>
              두 경우 모두 주기당 사용량은 50ms ÷ 100ms = 0.5 CPU다. 사용률 그래프는 똑같은데 요청 하나가 겪는 지연은 50ms와 87.5ms로 다르다.
            </p>
            <p>1절의 “사용률 50%인데 p99가 두 배” 사건이 바로 이것이다. 멀티스레드 런타임(Go·JVM·Node 워커)은 limit의 몇 배나 되는 스레드를 띄우기 쉬워서, 짧게 몰아 CPU를 쓰는 요청일수록 주기 초반에 quota를 비우고 주기 끝까지 기다리게 된다. 공식 문서는 CPU limit이 커널이 집행하는 hard limit이라 넘을 수 없다고만 적는다.</p>
            <p>그 대가가 지연이라는 사실은 운영하면서 배우게 된다. 이 멈춤이 liveness probe의 기본 1초 timeout과 만나 재시작으로 번지는 경로는 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#probes">Pod 상태와 Event 글</a>에서 이어진다.</p>
            <p>requests 쪽은 다른 값이 된다. request 500m은 shares 512(= 500 × 1024 ÷ 1000)가 되고, cgroup v2 노드에서는 다시 cpu.weight 20으로 변환된다. weight는 CPU가 모자랄 때 형제 cgroup끼리 나누는 비율일 뿐 상한이 아니어서, 노드가 놀면 request보다 얼마든지 더 쓴다.</p>
            <p>정리하면 request는 노드가 바쁠 때의 최소 몫이고, limit은 노드가 놀 때도 넘을 수 없는 상한이다.</p>
          </div>
          <CalculationWalkthrough
            title="limit 500m · request 500m이 cgroup 값이 되는 과정"
            question="kubelet이 500m을 어떤 커널 설정값으로 바꾸며, 스레드 4개는 할당량을 몇 ms 만에 소진할까?"
            scope="helpers_linux.go의 MilliCPUToQuota·MilliCPUToShares와 cgroup_manager_linux.go의 getCPUWeight를 기본 period 100ms로 따라간다. 스레드가 쉬지 않고 돈다는 것은 가정이다."
            steps={[
              { label: "quota", expression: "500 × 100,000 ÷ 1,000", result: "50,000μs", reason: "limit은 μs 단위의 CPU 시간이 된다. 최소값이 1,000μs라서 10m 아래 limit은 10m처럼 동작한다." },
              { label: "스레드 1개 소진 시각", expression: "50,000 ÷ 1", result: "50ms", reason: "1ms마다 CPU 시간 1ms를 쓰니 주기의 절반에서 멈추고 50ms를 기다린다." },
              { label: "스레드 4개 소진 시각", expression: "50,000 ÷ 4", result: "12.5ms", reason: "1ms마다 4ms를 쓴다. 남은 87.5ms 동안은 네 스레드가 모두 run queue에서 내려가 있다." },
              { label: "주기당 사용량", expression: "50ms ÷ 100ms", result: "0.5 CPU", reason: "두 경우가 똑같다. 그래서 사용률 지표로는 throttling이 보이지 않고, cpu.stat의 nr_throttled·throttled_usec을 봐야 한다." },
              { label: "shares", expression: "500 × 1,024 ÷ 1,000", result: "512", reason: "request는 shares가 된다. 0m일 때는 커널 기본 1024가 아니라 최소값 2를 써서, 아무것도 요청하지 않은 Pod가 가장 적은 몫을 받는다." },
              { label: "cpu.weight", expression: "1 + (512 − 2) × 9,999 ÷ 262,142", result: "20", reason: "cgroup v2는 shares [2, 262144]를 weight [1, 10000]으로 선형 변환한다. 정수 나눗셈이므로 1 + 19.45 → 20." },
            ]}
            conclusion="limit은 '100ms마다 50ms'라는 시간 상한이 되어 스레드가 많을수록 빨리 닳고, request는 비율 20이 되어 바쁠 때의 나눔만 정한다. 둘 다 500m이어도 커널에서는 전혀 다른 두 파일이다."
            caveats={["커널은 quota를 CPU별 slice(기본 5ms)로 나눠 주므로 실제 소진 시각은 조금 다르다. 이 계산에서 읽을 것은 멈춤이 있다는 사실과 그 길이의 크기 정도다.", "cpuCFSQuota를 false로 두면 limit이 cgroup에 쓰이지 않아 throttling은 사라지지만, Pod 하나가 노드 CPU를 다 쓸 수 있게 된다."]}
          />
          {code("cfs-quota", "MilliCPUToQuota · MilliCPUToShares")}
          {code("cpu-weight", "shares → cpu.weight 변환")}
          {code("kubelet-cfs-defaults", "cpuCFSQuota · 100ms 기본값")}
        </section>

        <section id="memory-limit" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 메모리 한도를 넘은 직후가 아니라 나중에 종료 코드 137이 나타날 수 있는 이유</h2>
          <MemoryLimitPathViz />
          <div className={prose}>
            <p>
              memory limit 값은 kubelet이 cgroup의 <code>memory.max</code>에 그대로 쓴다. 컨테이너가 여기에 닿으면 커널은 먼저 그 cgroup의 page cache를 회수하고, 더 회수할 것이 없을 때 cgroup 안에서 OOM killer를 불러 프로세스 하나(oom.group이 켜져 있으면 전부)에 SIGKILL을 보낸다.
            </p>
            <p>
              주 프로세스가 죽으면 컨테이너는 exit code 137, reason OOMKilled로 끝나고 restartPolicy에 따라 다시 뜬다.
            </p>
            <p>
              공식 문서는 이 집행을 “reactively”라고 적는다. 커널이 메모리 압력을 감지했을 때에야 죽이므로 limit에 닿은 컨테이너가 당장 죽지 않을 수 있고, 반대로 노드 전체가 모자라면 limit 안에 있어도 전역 OOM의 후보가 된다.
            </p>
            <p>
              CPU limit과는 여기서 갈린다. CPU는 넘으려는 순간 멈추면 그만이지만, 메모리는 선에 닿아도 회수를 거치는 동안 잠깐 살아 있다가 죽는다.
            </p>
            <p>137의 원인이 OOM이었는지는 세 곳에서 확인한다. 컨테이너 상태의 lastState.terminated.reason이 OOMKilled인지, cgroup의 memory.events에서 oom_kill이 늘었는지, dmesg에 “Memory cgroup out of memory” 줄이 있는지다.
            </p>
            <p>
              점수 계산과 희생자 선택은 <a href="/cs/cloud/linux-memory-page-cache-oom#oom-score">리눅스 메모리 글 7~10절</a>이 memory.max 2 GiB 사례로 끝까지 계산한다. 여기서는 그 글의 입구인 “limit이 memory.max가 된다”까지만 다룬다.</p>
            <p>memory의 request에는 집행이 없다. CPU request가 weight가 되는 것과 달리 memory request는 scheduler 장부와 oom_score_adj 계산, 그리고 8절의 eviction 비교에만 쓰인다. 그래서 memory는 request = limit으로 두라는 조언이 많은데, 그렇게 두면 Guaranteed 조건의 절반을 채운다.</p>
          </div>
          {code("limits-enforcement-doc", "CPU는 throttle, memory는 OOM")}
          {code("oomkilled-137-doc", "OOMKilled · Exit Code 137 예시")}
          <div id="paper-k8s-limits" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Resource Management for Pods and Containers (website main 2f85f280, 2026-10-17 확인)" citeKey={1} href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">
              <q>This means memory limits are enforced reactively.</q> 같은 문서의 바로 앞 문단은 CPU limit을 “a hard limit the kernel enforces”라고 적어, 두 집행의 차이를 한자리에서 보여 준다. 아래쪽 예시 출력에는 Reason OOMKilled와 Exit Code 137이 있다.
            </CitationBlock>
          </div>
        </section>

        <section id="eviction-order" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 노드에 자원이 부족할 때 요청량을 초과한 Pod와 QoS의 관계</h2>
          <ShortExplainer spec={EVICTION_LEAD_SHORT} />
          <div className={prose}>
            <p>
              7절의 OOM은 컨테이너 하나가 자기 limit에 닿는 이야기였다. 노드 전체의 memory.available이 3절의 eviction 하한(기본 100Mi, 예시 500Mi) 아래로 내려가면 다른 경로가 열린다. kubelet의 eviction manager가 Pod를 골라 Failed(reason Evicted)로 만들고 컨테이너를 정리하는 것이다.
            </p>
            <p>
              커널이 아니라 kubelet이 하는 일이고, 컨테이너가 재시작하는 것이 아니라 Pod가 종료된다는 점에서 OOMKilled와 다르다.
            </p>
            <p>
              순서를 가르는 기준은 세 가지다. ① 사용량이 requests를 넘었는가 ② Pod Priority ③ requests 대비 얼마나 넘었는가. requests를 넘긴 BestEffort·Burstable Pod가 Priority 순, 초과량 순으로 먼저 나가고, requests 이하로 쓰는 Guaranteed·Burstable Pod는 Priority 순으로 마지막에 나간다.
            </p>
            <p>
              공식 문서도 note에 “The kubelet does not use the pod's QoS class to determine the eviction order.”라고 못 박아 둔다.
            </p>
            <p>
              (가정) 4절의 노드에서 request 2Gi인 Burstable Pod A가 3Gi를, request 없는 BestEffort Pod B가 0.5Gi를, request = limit 4Gi인 Guaranteed Pod C가 3.9Gi를 쓴다고 하자. requests를 넘긴 것은 A(1Gi 초과)와 B(request가 0이라 쓰는 만큼 전부 초과)다.
            </p>
          </div>
          <EvictionOrderViz />
          <div className={prose}>
            <p>
              Priority가 같다면 초과량이 큰 A가 B보다 먼저 나가고, C는 request 안에 있으니 마지막이다. “BestEffort가 항상 먼저”라는 말은 맞지 않는다.
            </p>
            <p>DiskPressure에서는 QoS로 하는 추정조차 맞지 않는데, ephemeral-storage requests에는 QoS class가 없기 때문이다. eviction이 제때 메모리를 되찾지 못해 노드 전역 OOM이 나면 그때는 커널이 oom_score_adj로 순서를 정한다. 그 계산은 리눅스 메모리 글 11절에 있다.</p>
          </div>
          {code("eviction-order-doc", "eviction 세 기준과 note")}
          <div id="paper-k8s-eviction" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Node-pressure Eviction · Pod selection for kubelet eviction (website main 2f85f280, 2026-10-17 확인)" citeKey={2} href="https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/">
              <q>The kubelet does not use the pod's QoS class to determine the eviction order.</q> 같은 절은 QoS class를 “estimate the most likely pod eviction order”에만 쓰라고 적는다. ephemeral-storage에는 QoS 분류가 적용되지 않아 DiskPressure에서는 그 추정도 맞지 않는다는 설명도 덧붙어 있다.
            </CitationBlock>
          </div>
        </section>

        <section id="admission" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. Deployment가 있어도 등록 요청이 403으로 거절되면 Pod가 만들어지지 않는다</h2>
          <AdmissionPathViz />
          <div className={prose}>
            <p>requests·limits는 Pod가 API 서버에 들어오는 순간에도 검사를 받는다. namespace에 LimitRange가 있으면 admission controller가 빠진 request·limit을 기본값으로 채우고, 범위를 벗어난 값은 403 Forbidden으로 거절한다. 검사는 Pod admission 때만 하니 LimitRange를 나중에 바꿔도 이미 도는 Pod는 그대로다.</p>
            <p>ResourceQuota가 제한하는 것은 namespace 합계다. 새 Pod의 requests를 더해 quota를 넘으면 역시 403으로 거절되고 Pod 객체 자체가 생기지 않는다. cpu·memory quota가 걸린 namespace에서는 requests·limits를 적지 않은 Pod의 생성이 거부될 수 있어, LimitRange로 기본값을 채워 두는 것이 보통이다.</p>
            <p>이 거절의 흔적은 Pod가 아니라 Pod를 만들려던 ReplicaSet에 남는다. Deployment와 ReplicaSet은 정상인데 Pod가 0개이고, ReplicaSet의 event에 FailedCreate와 “exceeded quota” 또는 “forbidden” 메시지가 있다면 이 경로다.
            </p>
            <p>
              Pod의 event만 보면 아무 일도 없어 보이는 까닭이 여기 있다. event를 소유자 사슬(Deployment → ReplicaSet → Pod)마다 따로 봐야 하는 이유는 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 Event 글</a>에서 이어진다.</p>
          </div>
          {code("limit-range-doc", "LimitRange는 admission 때만")}
          {code("resource-quota-doc", "ResourceQuota의 403")}
        </section>

        <section id="source-trace" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 소스 코드에서 자원 요청량과 가용량을 비교하고 상한을 μs로 환산하는 과정</h2>
          <ShortExplainer spec={SOURCE_LEAD_SHORT} />
          <div className={prose}>
            <p>4절의 판정은 Kubernetes v1.37.1의 pkg/scheduler/framework/plugins/noderesources/fit.go에 있는 fitsRequest(710행)다.
            </p>
            <p>
              먼저 713~721행이 Pod 수가 maxPods(kubelet 기본 110)를 넘는지 보고, 732~741행은 podRequest.MilliCPU가 GetAllocatable().GetMilliCPU() − GetRequested().GetMilliCPU()보다 큰지 본다. Requested는 nodeInfo에 배치된 Pod들의 requests 합이다.
            </p>
            <p>
              같은 식이 742~751행에서는 메모리에, 그 아래에서는 ephemeral-storage와 확장 자원(GPU 등)에 적용된다.</p>
            <p>event 문장의 앞머리는 pkg/scheduler/framework/types.go 1447행의 NoNodeAvailableMsg “0/%v nodes are available”이고, 1471행에서 전체 노드 수를 채운 뒤 PreFilter·Filter·PostFilter 메시지를 뒤에 붙인다.</p>
            <p>6절의 식은 pkg/kubelet/cm/helpers_linux.go 117~142행의 MilliCPUToQuota다. 103~108행에는 QuotaPeriod 100,000μs와 MinQuotaPeriod 1,000μs가 상수로 있고, 144~160행의 MilliCPUToShares가 shares를 만든다.
            </p>
            <p>
              cgroup v2의 weight 변환은 cgroup_manager_linux.go 268~277행의 getCPUWeight가 맡아 1 + (shares − 2) × 9999 ÷ 262142를 계산한다. 두 상수 262144·2는 커널 kernel/sched/sched.h의 shares 상·하한을 그대로 가져온 것이라고 주석이 밝힌다.</p>
            <p>pkg/kubelet/apis/config/v1beta1/defaults.go를 보면 204~209행이 cpuCFSQuota true와 cpuCFSQuotaPeriod 100ms를, 193~194행이 maxPods 110을 기본값으로 둔다.
            </p>
            <p>
              3절의 하한은 pkg/kubelet/eviction/defaults_linux.go 22~28행의 DefaultEvictionHard다. QoS별 oom_score_adj는 pkg/kubelet/qos/policy.go 31~36행의 상수와 47~72행의 GetContainerOOMScoreAdjust에 있으며, 같은 파일은 리눅스 메모리 글이 더 깊이 읽는다.</p>
          </div>
          <AlgorithmBlock
            title="Pod 하나가 노드 하나에 들어가는지 fit.go가 판정하는 순서"
            input={[
              "podRequest = Pod의 컨테이너 requests 합 (init 컨테이너는 최대값, 4절 사례 cpu 1000m)",
              "allocatable = 노드 Allocatable (cpu 14,500m), requested = 배치된 Pod requests 합 (cpu 14,000m)",
              "pods = 배치된 Pod 수 7, allowedPodNumber = 110",
            ]}
            steps={[
              { code: "if len(pods) + 1 > allowedPodNumber: reasons += 'Too many pods'", note: "8 > 110이 아니므로 통과한다. 작은 노드에서는 CPU보다 이 한도가 먼저 차기도 한다." },
              { code: "if podRequest == 0 everywhere: return reasons", note: "requests를 하나도 적지 않은 BestEffort Pod는 장부에서 0을 차지하므로 자원 검사 없이 통과한다." },
              { code: "if podRequest.MilliCPU > allocatable.MilliCPU - requested.MilliCPU: reasons += 'Insufficient cpu'", note: "1,000 > 14,500 − 14,000 = 500이라 탈락. 실제 사용량 2,900m은 식 어디에도 없다." },
              { code: "if podRequest.Memory > allocatable.Memory - requested.Memory: reasons += 'Insufficient memory'", note: "메모리에도 같은 뺄셈을 한다. 두 자원이 모두 모자라면 두 이유가 다 남는다." },
              { code: "for r in scalar resources: same comparison → 'Insufficient <r>'", note: "nvidia.com/gpu 같은 확장 자원은 request = limit이어야 하며, 세는 식은 같다." },
              { code: "return reasons   # 비어 있으면 이 노드는 후보", note: "모든 노드가 이유를 돌려주면 scheduler는 '0/3 nodes are available: 3 Insufficient cpu.' event를 Pod에 남긴 채 Pending으로 둔다." },
            ]}
            repeatUntil="노드마다 반복한다. 후보가 하나라도 남으면 Score 단계로 넘어가 점수가 가장 높은 노드에 bind하고, 하나도 없으면 PostFilter(preemption)를 시도한다."
            output="4절 사례: 세 노드 모두 'Insufficient cpu' → Pending. requests를 500m으로 낮추면 500 > 500이 거짓이라 후보가 된다."
          />
          {code("fits-request", "fitsRequest 원문")}
          {code("cfs-quota", "MilliCPUToQuota 원문")}
          {code("cpu-weight", "getCPUWeight 원문")}
          {code("eviction-hard-defaults", "DefaultEvictionHard 원문")}
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. requests와 limits는 사용량 예측도 성능 보장도 아니다</h2>
          <ShortExplainer spec={BOUNDARY_LEAD_SHORT} />
          <div className={prose}>
            <p>
              <code>Insufficient cpu/memory</code>는 실제 사용률이 높다는 뜻이 아니다. scheduler의 장부에서 requests 합이 Allocatable을 넘었다는 뜻이라, 노드가 비어 보여도 Pod는 Pending일 수 있다.
            </p>
            <p>
              거꾸로 requests 합이 작다고 실제 노드가 안전한 것도 아니다. 컨테이너는 실제 사용량이 requests를 넘어도 limit에 닿기 전까지 계속 실행되므로, 장부가 비어 있는 동안에도 메모리 압력이나 CPU 경합이 생길 수 있다.
            </p>
            <p>
              CPU limit이 제한하는 것은 평균 사용률이 아니라 CFS 주기 안의 실행 시간이다. 평균이 50%여도 <code>cpu.stat</code>의 <code>nr_throttled</code>와 <code>throttled_usec</code>이 늘고 tail latency가 나빠질 수 있다. memory limit은 그렇게 멈추지 않고 회수 뒤 OOM kill로 끝날 수 있다.
            </p>
            <p>
              따라서 이 API 필드만으로는 적정 requests·limits 값을 계산할 수 없다. 워크로드 프로파일과 실제 분포, 허용 지연, 실패 기준이 필요하며, 값을 고르고 바꾸는 절차는 <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes 운영</a>의 실무 판단으로 넘긴다.
            </p>
            <p>여기 나온 수치는 공식 문서의 Allocatable 예와 kubelet 변환식으로 손수 계산한 값이며, 실제 클러스터를 돌려 잰 것이 아니다. 실제 노드의 Allocatable·requests 합·throttling은 kubectl describe node, cpu.stat, memory.events에서 다시 읽어야 한다.
            </p>
            <p>
              노드에 도착한 Pod가 CrashLoopBackOff·Pending·OOMKilled 같은 상태 단어로 어떻게 보이는지는 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 Event 글</a>에서, Pod가 노드에 묶이는 과정과 노드가 죽을 때의 시계는 <a href="/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready#overview">Pod가 노드에 닿기까지</a>에서 이어진다.</p>
          </div>
          <KubernetesMapReturn current="resources" />
          <ContentBoundary article="kubernetes-requests-limits-allocatable-qos" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">12. 같은 노드로 다음 판정을 예상해 보자</h2>
          <ShortExplainer spec={REVIEW_LEAD_SHORT} />
          <div className={prose}>
            <p>3절의 노드에서 운영자가 evictionHard를 기본값(memory.available 100Mi)으로 되돌리고 systemReserved를 지우면 Allocatable 메모리와 CPU는 각각 얼마가 될까? (답: 3절)</p>
            <p>4절의 노드에 requests 없이 limits만 cpu 2로 적은 Pod가 온다면 fit.go는 어떻게 판정할까? 그 Pod의 QoS class와 cgroup의 cpu.max·cpu.weight는 무엇이 될까? (답: 4·5·6절)</p>
            <p>limit 2 CPU인 컨테이너가 스레드 8개로 쉬지 않고 돌면, 100ms 주기 안에서 몇 ms에 quota가 끝나고 몇 ms를 멈출까? 주기당 사용량은 얼마로 보일까? (답: 6절)</p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={k8sResourcesTrees}
        projectMetas={{
          kubernetes: { id: "kubernetes", label: "Kubernetes v1.37.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          website: { id: "website", label: "kubernetes/website 공식 문서", badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700" },
        }}
      />
    </>
  );
}
