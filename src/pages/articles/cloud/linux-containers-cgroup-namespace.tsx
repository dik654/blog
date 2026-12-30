import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CpuQuotaThrottleViz from "./linux-containers-cgroup-namespace/viz/CpuQuotaThrottleViz";
import ContainerThreeAxesViz from "./linux-containers-cgroup-namespace/viz/ContainerThreeAxesViz";
import WeightVsMaxViz from "./linux-containers-cgroup-namespace/viz/WeightVsMaxViz";
import RatioKeptViz from "./linux-containers-cgroup-namespace/viz/RatioKeptViz";
import MemoryLinesViz from "./linux-containers-cgroup-namespace/viz/MemoryLinesViz";
import PsiSomeFullViz from "./linux-containers-cgroup-namespace/viz/PsiSomeFullViz";
import NsproxySlotsViz from "./linux-containers-cgroup-namespace/viz/NsproxySlotsViz";
import CapBitmapViz from "./linux-containers-cgroup-namespace/viz/CapBitmapViz";
import SliceBucketViz from "./linux-containers-cgroup-namespace/viz/SliceBucketViz";
import { BOUNDARY_LEAD_SHORT, KUBELET_LEAD_SHORT, OVERVIEW_LEAD_SHORT, REVIEW_LEAD_SHORT } from "./linux-containers-cgroup-namespace/viz/sectionLeads.shorts";
import { codeRefs } from "./linux-containers-cgroup-namespace/codeRefs";
import { linuxContainerTrees } from "./linux-containers-cgroup-namespace/fileTree";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function LinuxContainersCgroupNamespaceArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. CPU를 12%만 쓰는 컨테이너가 왜 요청마다 100ms를 멈출까?</h2>
          <ShortExplainer spec={OVERVIEW_LEAD_SHORT} />
          <div className={prose}>
            <p>
              (가정) CPU limit이 500m인 API 컨테이너가 있다. 모니터링에 찍힌 CPU 사용률은 12%인데 요청의 p99 지연은 100ms 단위로 튄다. 같은 노드의 옆 컨테이너는 hostname이 다르고 ps에 자기 프로세스만 보이며, 80번 포트에 bind하려다 Permission denied를 받았다.
            </p>
            <p>
              네 증상은 서로 무관해 보여도 커널 안에서는 세 가지 장치가 낸 결과다. 리눅스에는 "컨테이너"라는 커널 객체가 없고, 컨테이너란 보통의 프로세스 묶음에 세 겹을 씌운 것이기 때문이다. 얼마나 쓸 수 있는지는 cgroup이, 무엇이 보이는지는 namespace가, 무엇을 할 수 있는지는 capability와 사용자 ID가 정한다.
            </p>
            <p>
              12%인데 멈추는 까닭은 cgroup의 CPU quota가 100ms 주기마다 50ms만 주는 데 있다. hostname과 PID가 다른 것은 namespace 때문이고, bind가 실패한 것은 capability 때문이다.
            </p>
            <p>
              Kubernetes의 requests와 limits, QoS, OOMKilled, securityContext는 모두 이 바닥 위에 서 있다. 위층은 <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#overview">requests와 limits가 실제로 하는 일</a>과 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 Event</a>에서 다룬다.
            </p>
            <p>
              메모리 쪽 OOM 점수 계산은 이미 <a href="/cs/cloud/linux-memory-page-cache-oom#overview">메모리 글</a>에 있으니 여기서는 CPU와 namespace, capability를 채운다. 근거는 Linux v6.12와 Kubernetes v1.37.1 원문이다.
            </p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 런타임이 프로세스 하나를 띄우며 정하는 플래그·디렉터리·비트맵</h2>
          <ContainerThreeAxesViz />
          <div className={prose}>
            <p>
              바깥에서 보면 컨테이너 런타임이 하는 일은 셋이다. 첫째, 새 프로세스를 만들 때 clone 플래그 CLONE_NEW*를 켜서 그 프로세스가 볼 세계(mount 표, PID 번호판, 네트워크 장치, hostname)를 호스트와 떼어 놓는다.
            </p>
            <p>
              둘째, /sys/fs/cgroup 아래에 디렉터리를 하나 만들어 그 안의 파일에 cpu.max·cpu.weight·memory.max 같은 숫자를 쓰고 프로세스 PID를 cgroup.procs에 넣는다. 셋째, 프로세스의 사용자 ID를 바꾸고 capability bounding set을 깎는다.
            </p>
            <p>
              세 가지는 서로 독립이어서 cgroup은 PID namespace를 모르고 namespace는 CPU 양을 모른다. 그래서 한도는 있지만 호스트가 다 보이는 systemd 서비스(cgroup만 쓴 경우)도 있고, 격리는 되지만 한도가 없는 샌드박스(namespace만 쓴 경우)도 있다.
            </p>
            <p>
              Kubernetes Pod는 셋을 다 쓰되 범위가 다르다. 네트워크·UTS·IPC namespace는 Pod 단위라 한 Pod 안의 컨테이너가 localhost를 함께 쓰고, mount·PID namespace와 cgroup은 컨테이너마다 따로다.
            </p>
            <p>
              여기서 보는 것은 세 축의 커널 쪽 끝, 곧 어떤 파일에 어떤 숫자가 쓰이고 그 숫자가 어떤 커널 코드를 거쳐 증상이 되는가다. 런타임이 이미지를 풀어 rootfs를 만드는 과정(overlayfs)은 <a href="/cs/cloud/linux-vfs-mount-page-cache-fsync#overview">파일이 디스크에 닿기까지</a>에 있다.
            </p>
            <p>
              Pod의 네트워크 namespace에 veth를 꽂는 과정은 <a href="/cs/cloud/linux-network-interface-route-netfilter-dns#overview">패킷이 프로세스에 닿기까지</a>에서 본다.
            </p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 스레드 4개가 동시에 50ms 할당량을 12.5ms 만에 써서 87.5ms 동안 멈추는 예</h2>
          <CpuQuotaThrottleViz />
          <div className={prose}>
            <p>
              (가정) 1절 컨테이너의 cpu.max에는 "50000 100000"이 쓰여 있다. 100,000µs 주기마다 50,000µs, 곧 0.5 CPU만큼의 실행 시간을 준다는 뜻이다. 이 앱은 요청 하나를 받으면 스레드 네 개가 각각 15ms씩 CPU를 쓰는데, 노드에 빈 CPU가 넉넉해 네 스레드가 동시에 돈다.
            </p>
            <p>
              주기가 시작되고 네 스레드가 함께 돌면 벽시계 1ms마다 cgroup의 실행 시간이 4ms씩 줄어든다. 12.5ms가 지나면 4 × 12.5 = 50ms가 되어 quota가 바닥난다. 스레드마다 2.5ms씩 일이 남았는데도 커널은 이 cgroup의 스레드를 모두 run queue에서 내리고, 노드 CPU가 놀고 있어도 다음 주기가 시작되는 100ms까지 기다리게 한다.
            </p>
            <p>
              100ms에 quota가 다시 50ms로 채워지면 남은 2.5ms × 4 = 10ms를 쓰고 요청이 끝나니, 15ms면 끝날 일이 102.5ms 걸린 셈이다. 이 요청이 1초에 두 번 오면 CPU 사용 시간은 120ms, 사용률은 12%다. 평균은 한도의 4분의 1인데 요청마다 한도에 부딪힌다.
            </p>
          </div>
          <CalculationWalkthrough
            title="요청 하나가 102.5ms 걸리는 과정"
            question="0.5 CPU 한도에서 4 스레드 × 15ms 요청은 얼마나 걸리고, 사용률은 얼마로 보일까?"
            scope="cpu.max 50000 100000, 요청 하나 = 4 스레드가 동시에 각각 15ms, 노드에 빈 CPU 4개 이상, 요청은 1초에 2번, 주기 경계에 맞춰 도착한다고 가정한다."
            steps={[
              { label: "주기당 quota", expression: "50,000µs ÷ 100,000µs", result: "0.5 CPU", reason: "cpu.max의 두 숫자는 '$PERIOD마다 $MAX까지'라는 뜻이다. kubelet은 limit 500m을 500 × 100000 ÷ 1000 = 50000으로 바꿔 쓴다." },
              { label: "소진까지 벽시계", expression: "50ms ÷ 4 스레드", result: "12.5ms", reason: "네 스레드가 동시에 도는 동안에는 벽시계 1ms에 실행 시간 4ms가 빠진다." },
              { label: "남은 일", expression: "(15 − 12.5) × 4", result: "10ms", reason: "스레드마다 2.5ms씩 남았어도 quota가 0이라 run queue에서 내려온다." },
              { label: "대기", expression: "100 − 12.5", result: "87.5ms", reason: "period timer가 100ms에 quota를 다시 채울 때까지 멈춰 있다. cpu.stat throttled_usec에는 CPU별 run queue가 멈춘 시간이 따로 더해지므로 네 줄의 합 4 × 87.5 = 350ms가 쌓인다." },
              { label: "완료 시각", expression: "100 + 10 ÷ 4", result: "102.5ms", reason: "다음 주기에 네 스레드가 2.5ms씩 마저 돈다." },
              { label: "사용률", expression: "2 × 60ms ÷ 1,000ms", result: "12%", reason: "요청 둘이 쓴 120ms를 1초로 나눈 값으로, 모니터링이 보여 주는 것은 이 숫자뿐이다." },
            ]}
            conclusion="평균 12%는 한도 50%의 4분의 1이지만 요청 하나하나는 한도에 닿아 87.5ms씩 멈춘다. CPU limit은 평균을 제한하지 않고 100ms 창마다 상한을 긋는다."
            caveats={["실제 커널은 quota를 CPU별 run queue에 5ms slice로 나눠 주므로 소진 시각이 수 ms 어긋날 수 있다.", "요청이 주기 중간에 도착하면 남은 quota만 쓸 수 있어 더 일찍 멈춘다. 여기서는 가장 단순한 경우만 셌다."]}
          />
        </section>

        <section id="names" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. cgroup에서 weight는 상대 비중을, max는 상한을 정한다</h2>
          <WeightVsMaxViz />
          <div className={prose}>
            <p>
              이 장치에 표준 이름을 붙여 보자. 프로세스 집합의 자원 사용을 세고 제한하는 커널 기능이 cgroup(control group)이고, 지금 배포판이 쓰는 판은 v2다. v2는 /sys/fs/cgroup 아래의 디렉터리 트리 하나이며 디렉터리마다 cpu·memory·io·pids 같은 컨트롤러의 파일이 놓이는 식이다. 프로세스는 정확히 한 디렉터리에 속하고, 디렉터리의 한도는 그 아래 모든 자손에 함께 걸린다.
            </p>
          </div>
          <div className={prose}>
            <p>
              CPU 컨트롤러의 파일은 둘로 갈린다. cpu.weight는 경합할 때의 비율로, 기본 100에 범위는 1~10000이다. 형제 cgroup A가 100, B가 300이면 CPU가 모자랄 때 1:3으로 나눈다.
            </p>
            <p>
              놀고 있는 CPU는 weight와 상관없이 누구나 쓴다. 상한은 cpu.max가 맡는데, "$MAX $PERIOD" 두 숫자로 적으며 기본값 "max 100000"은 주기만 있고 상한은 없다는 뜻이다. 3절의 멈춤은 cpu.max만의 효과이고 weight는 관여하지 않았다.
            </p>
            <p>
              멈춤의 증거는 같은 디렉터리의 cpu.stat에 남는다. nr_periods는 지나간 주기 수, nr_throttled은 멈춤이 있었던 주기 수, throttled_usec은 CPU별 run queue가 멈춘 시간을 모두 더한 값이어서 벽시계로 멈춘 시간보다 클 수 있다.
            </p>
            <p>
              3절의 요청 둘은 1초에 nr_throttled 2, throttled_usec 700,000(4 × 87.5ms × 2)을 남긴다. 메모리 컨트롤러의 memory.max·memory.high·memory.events는 6절에서, 세 컨트롤러가 함께 내는 압력 지표 PSI는 7절에서 본다.
            </p>
          </div>
          {code("cpu-max-doc", "cpu.max 정의")}
          {code("cpu-weight-doc", "cpu.weight 정의")}
          {code("cpu-stat-doc", "cpu.stat 항목")}
        </section>

        <section id="kubelet-translation" data-teach-level="2" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. kubelet은 CPU requests를 weight로, limits를 max로 바꾼다</h2>
          <ShortExplainer spec={KUBELET_LEAD_SHORT} />
          <div className={prose}>
            <p>
              Kubernetes의 resources 필드는 앞 절 두 파일의 다른 이름이다. kubelet은 requests.cpu를 먼저 cgroup v1 시절의 단위인 shares로 바꾸는데, 1 CPU = 1024 shares라 500m은 512, 1000m은 1024, 2000m은 2048이 된다.
            </p>
            <p>
              cgroup v2 노드에서는 이 shares를 다시 [1, 10000] 범위의 cpu.weight로 눌러 넣는다. limits.cpu는 quota가 된다. milliCPU × 100000 ÷ 1000이므로 500m이 50000µs, 2 CPU가 200000µs다.
            </p>
          </div>
          <RatioKeptViz />
          <div className={prose}>
            <p>
              쓰이는 식은 선형 변환 하나다. shares 2~262144를 weight 1~10000에 대응시키므로 512 shares는 weight 20, 1024는 39, 2048은 79가 된다. 커널은 이 weight를 받아 자기 기준(weight 100 = shares 1024)으로 다시 shares 205·399·809로 저장한다. 숫자는 두 번 바뀌어도 weight가 정하는 것은 비율뿐이라 Pod끼리의 1:2:4는 그대로 남는다.
            </p>
          </div>
          <ExplainedFormula
            question="requests.cpu 500m은 cgroup v2의 cpu.weight 몇이 될까?"
            idea="milliCPU를 1024 단위 shares로 바꾼 뒤, shares의 범위 [2, 262144]를 weight의 범위 [1, 10000]에 선형으로 겹친다."
            formula={"\\text{weight}=1+\\frac{(\\text{shares}-2)\\cdot 9999}{262142},\\quad \\text{shares}=\\frac{\\text{milliCPU}\\cdot 1024}{1000}"}
            annotatedFormula={"\\text{weight}=\\underbrace{1}_{\\text{weight 하한}}+\\frac{\\overbrace{(\\text{shares}-2)}^{\\text{shares 하한 위 거리}}\\cdot\\overbrace{9999}^{10000-1}}{\\underbrace{262142}_{262144-2}}"} mobileFormula={String.raw`\begin{gathered}\text{weight}=\underbrace{1}_{\text{weight 하한}}\\[8pt]+\frac{\overbrace{(\text{shares}-2)}^{\substack{\text{shares 하한}\\[2pt]\text{위 거리}}}\cdot\overbrace{9999}^{10000-1}}{\underbrace{262142}_{262144-2}}\end{gathered}`}
            operations={[
              { expression: "\\text{shares}=500\\cdot 1024/1000", annotation: ["정수 나눗셈으로 512다. 1000m은 1024, 2000m은 2048이 나온다."] },
              { expression: "(512-2)\\cdot 9999", annotation: ["510 × 9999 = 5,099,490이다."] },
              { expression: "5{,}099{,}490/262142", annotation: ["19.45…인데 정수 나눗셈이라 19가 남는다.", "1 + 19 = 20이 cpu.weight다."] },
            ]}
            terms={[
              { symbol: "\\text{milliCPU}", name: "requests.cpu", description: "500m = 500. request가 없고 limit만 있으면 limit 값을 쓴다(kubelet이 API 서버의 기본값 채우기를 한 번 더 한다)." },
              { symbol: "\\text{shares}", name: "cgroup v1 cpu.shares", description: "1 CPU = 1024. 0이면 2(커널 최소)가 되고 최대는 262144(256 CPU)다." },
              { symbol: "\\text{weight}", name: "cgroup v2 cpu.weight", description: "1~10000. 커널은 이 값을 weight × 1024 ÷ 100으로 다시 shares에 대응시켜 저장한다." },
            ]}
            assumptions={["Kubernetes v1.37.1 pkg/kubelet/cm 코드의 정수 나눗셈을 그대로 따른다.", "cgroup v2 노드다. v1 노드는 shares를 그대로 cpu.shares에 쓴다."]}
            interpretation="비율이 같으면 결과도 같다. 500m·1000m·2000m 세 Pod는 weight 20·39·79를 받아 커널 안에서 shares 205·399·809가 된다. CPU가 모자라면 셋이 약 1:2:4로 나눠 쓰고, 노드 CPU가 남으면 셋 다 limit까지 쓴다."
          />
          <CalculationWalkthrough
            title="세 Pod의 cpu.weight와 cpu.max"
            question="requests 500m·1000m·2000m, limits 500m·없음·2000m인 세 컨테이너의 cgroup 파일에는 각각 무엇이 적힐까?"
            scope="Kubernetes v1.37.1 kubelet, cgroup v2 노드, CPUCFSQuotaPeriod 기능 게이트 꺼짐(주기 100000µs 고정), cpuCFSQuota 기본 true다."
            steps={[
              { label: "A shares", expression: "500 × 1024 ÷ 1000", result: "512", reason: "MilliCPUToShares의 정수 나눗셈이다." },
              { label: "A weight", expression: "1 + (512 − 2) × 9999 ÷ 262142", result: "20", reason: "getCPUWeight가 낸 값을 커널은 20 × 1024 ÷ 100 ≈ 205 shares로 저장한다." },
              { label: "A cpu.max", expression: "500 × 100000 ÷ 1000", result: "50000 100000", reason: "MilliCPUToQuota가 내는, 3절의 바로 그 값이다." },
              { label: "B weight", expression: "1 + (1024 − 2) × 9999 ÷ 262142", result: "39", reason: "1000m → 1024 shares → 39. 커널 저장값은 399다." },
              { label: "B cpu.max", expression: "limit 없음", result: "max 100000", reason: "limit이 없으면 quota를 쓰지 않아 기본값 그대로다. 노드 CPU가 남는 한 멈추지 않는다." },
              { label: "C weight · cpu.max", expression: "2048 → 1 + 2046 × 9999 ÷ 262142 · 2000 × 100", result: "79 · 200000 100000", reason: "2 CPU는 100ms 주기에 200ms, 곧 두 CPU를 꽉 채워 쓸 수 있다." },
            ]}
            conclusion="requests는 비율(20:39:79)이고 limits는 100ms마다의 상한(50ms·없음·200ms)이다. B처럼 limit을 비우면 3절의 멈춤은 사라지는 대신, 노드가 바쁠 때 weight 비율만큼만 받는다."
            caveats={["Static CPU Manager 정책으로 Guaranteed Pod에 CPU를 전용 할당하는 경우는 cpuset이라는 다른 컨트롤러를 쓴다. 여기서는 기본 정책만 다룬다.", "limits.memory는 그대로 memory.max에 byte로 쓰인다. 2Gi = 2,147,483,648이다."]}
          />
          {code("kubelet-quota-shares", "MilliCPUToQuota · MilliCPUToShares")}
          {code("kubelet-cpu-weight", "shares → cpu.weight 선형식")}
          {code("kubelet-linux-resources", "spec → CRI LinuxContainerResources")}
          {code("weight-conversion", "커널의 weight ↔ shares")}
          <div id="paper-k8s-cpu-throttle" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Resource Management for Pods and Containers (2026-10-16 확인)" citeKey={1} href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">
              <q>cpu limits are enforced by CPU throttling</q> 같은 문서는 메모리 한도는 커널의 OOM kill로 집행된다고 적어 두 limit의 증상이 다름을 명시한다. CPU는 느려지고 메모리는 죽는다.
            </CitationBlock>
          </div>
        </section>

        <section id="memory-high-max" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. memory.high를 넘으면 느려지고 memory.max에서 회수에 실패하면 OOM이 발생한다</h2>
          <MemoryLinesViz />
          <div className={prose}>
            <p>
              메모리 컨트롤러에도 선이 두 종류 있다. memory.high를 넘으면 그 cgroup의 프로세스는 할당할 때마다 직접 회수를 강제당해 느려지지만 OOM killer는 불리지 않는다. 커널 문서는 이 보장을 한 문장으로 적어 둔다.
            </p>
            <p>
              극단적인 경우에는 high를 넘을 수도 있는데, 그 넘침을 막는 마지막 벽이 memory.max다. max에 닿고 회수로도 줄일 수 없으면 그 cgroup 안에서 OOM killer가 불려 점수가 가장 높은 프로세스가 SIGKILL을 받는다.
            </p>
          </div>
          <div className={prose}>
            <p>
              (가정) memory.max 2 GiB, memory.high 1.8 GiB인 컨테이너라면 1.8 GiB를 넘는 순간부터 할당이 느려지고 PSI memory가 오르며 memory.events의 high 카운터가 늘어난다. 운영자는 이 구간에서 경보를 받고 한도를 올릴지 재시작할지 고를 수 있다. high 없이 max만 있으면 느려지는 구간 없이 바로 137을 만난다.
            </p>
            <p>
              Kubernetes 기본 설정은 뒤쪽이다. v1.37.1 kubelet은 MemoryQoS 기능 게이트가 꺼진 기본 상태에서 memory.high에 "max"를 명시해 둔다. 게이트를 켜면 requests + factor × (limits − requests)를 high로 계산하지만 이 기능은 아직 alpha다.
            </p>
            <p>
              그래서 기본 Kubernetes 컨테이너의 메모리 장애는 경고 구간 없이 OOMKilled로 나타난다. 점수 계산과 137의 뜻, oom.group으로 함께 죽이는 규칙은 <a href="/cs/cloud/linux-memory-page-cache-oom#reclaim-path">메모리 글 8절</a>에 있다.
            </p>
          </div>
          {code("memory-high-max-doc", "memory.high · memory.max 정의")}
          {code("memory-high-guideline", "커널 문서의 운영 지침")}
          {code("kubelet-memory-high", "kubelet의 memory.high 처리")}
          <div id="paper-cgroup-v2-high" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Linux v6.12 Documentation/admin-guide/cgroup-v2.rst · memory.high" citeKey={2} href="https://raw.githubusercontent.com/torvalds/linux/v6.12/Documentation/admin-guide/cgroup-v2.rst">
              <q>Going over the high limit never invokes the OOM killer and under extreme conditions the limit may be breached.</q> 같은 문서의 Usage Guidelines는 high를 공격적으로 낮게 잡아도 프로세스가 죽는 대신 점진적으로 느려지므로 운영자가 관찰하며 고칠 수 있다고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="psi" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 사용률은 사용한 양을, PSI는 대기한 시간을 보여 준다</h2>
          <PsiSomeFullViz />
          <div className={prose}>
            <p>
              3절의 quota 멈춤과 6절의 느려짐은 사용률 지표에 잡히지 않는다. 사용률은 쓴 양을 세는데 두 증상은 못 쓰고 기다린 시간이기 때문이다. 그 시간을 세는 지표가 PSI(Pressure Stall Information)다. /proc/pressure/cpu·memory·io 세 파일은 시스템 전체를, cgroup 디렉터리의 cpu.pressure·memory.pressure·io.pressure는 그 cgroup을 보여 준다.
            </p>
          </div>
          <div className={prose}>
            <p>
              형식은 두 줄이다. some 줄은 적어도 한 작업이 그 자원 때문에 멈춰 있던 시간의 비율이고, full 줄은 일할 수 있는 작업 전부가 동시에 멈춘 비율이다. avg10·avg60·avg300은 최근 10·60·300초의 비율이고 total은 누적 µs다.
            </p>
            <p>
              메모리 글 4절의 서버처럼 자주 읽는 파일 page까지 비우며 버벅일 때 오르는 것이 memory의 full이고, 노드 CPU가 모자라 run queue에서 기다리는 시간이 cpu의 some이다.
            </p>
            <p>
              PSI 파일에 "some 150000 1000000"을 쓰면 1초 창에서 150ms 이상 멈출 때 poll()이 깨어나는 트리거가 된다. systemd-oomd는 이 트리거를 쓰지 않는다. 같은 memory.pressure 파일의 full avg10 값을 1초마다 읽다가, 설정한 한도를 정해진 시간 넘게 웃돌면 커널 OOM 전에 cgroup을 정리한다.
            </p>
            <p>
              3절의 quota 멈춤은 cpu.stat의 throttled_usec으로 직접 세는 쪽이 정확하니, 컨테이너 CPU를 진단할 때는 cpu.stat을 먼저 보고, 노드 전체의 경합은 cpu.pressure로 본다. 노드 수준 도구는 <a href="/cs/cloud/linux-observability-proc-psi-perf-ebpf#overview">서버를 관측하는 도구</a>에서 이어진다.
            </p>
          </div>
          {code("psi-doc", "PSI some·full 정의")}
          {code("psi-trigger", "PSI 트리거 형식")}
        </section>

        <section id="namespaces" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 네임스페이스 여덟 종류는 보이는 범위를 바꿔도 자원량은 바꾸지 않는다</h2>
          <NsproxySlotsViz />
          <div className={prose}>
            <p>
              1절의 옆 컨테이너가 다른 hostname을 보고 ps에 자기 프로세스만 보는 것은 namespace 때문이다. namespace는 커널의 전역 자원 하나를 여러 벌로 만들어 프로세스마다 다른 벌을 보여 주는 장치이고, 종류는 여덟이다.
            </p>
            <p>
              mount namespace는 마운트 표를 따로 갖고 PID namespace는 프로세스 번호를 따로 센다. network namespace는 장치와 주소, 포트, 라우팅 표, netfilter 규칙을 한 벌로 갖는다.
            </p>
            <p>
              나머지를 보면 UTS는 hostname을, IPC는 System V IPC와 메시지 큐를 나눈다. user namespace는 UID와 GID 대응을 바꾸고, cgroup namespace는 cgroup 루트를, time namespace는 boot clock과 monotonic clock의 오프셋을 바꾼다.
            </p>
          </div>
          <div className={prose}>
            <p>
              커널 안에서 프로세스는 struct nsproxy 하나를 가리키고, 그 안에 uts, ipc, mnt, pid, net, time, cgroup 일곱 namespace의 포인터가 들어 있다(user namespace는 자격 증명 쪽에 따로 있다). 컨테이너의 첫 프로세스는 clone 때 CLONE_NEWNS·CLONE_NEWPID 같은 플래그로 이 포인터 몇 개를 새 객체로 바꾼 프로세스다.
            </p>
            <p>
              바꾸지 않은 포인터는 호스트와 같은 객체를 가리킨다. 그래서 Kubernetes Pod 안의 컨테이너들은 같은 sandbox에서 만든 포인터를 물려받아 network·UTS·IPC를 함께 쓰고, mount·PID는 각자 새로 받는다.
            </p>
            <p>
              여덟 종류에 무엇이 빠져 있는지가 중요하다. 어느 namespace도 CPU 시간이나 메모리 양은 격리하지 않는다. 컨테이너 안에서 /proc/meminfo를 읽으면 노드 전체 메모리가 보이고, nproc은 노드의 CPU 수를 돌려준다.
            </p>
            <p>
              한도는 cgroup 파일에만 있어서 JVM이나 Go 런타임은 그 파일을 직접 읽어 자기 한도를 알아낸다. PID namespace의 PID 1 규칙과 좀비 수거는 <a href="/cs/cloud/linux-process-signals-pid1-fds#paper-pid-namespaces">프로세스·신호 글</a>에, network namespace에 veth를 꽂아 Pod IP를 주는 과정은 <a href="/cs/cloud/linux-network-interface-route-netfilter-dns#overview">패킷 경로 글</a>에 있다.
            </p>
          </div>
          {code("namespaces-man", "namespaces(7) 여덟 종류")}
          {code("nsproxy", "struct nsproxy")}
          {code("clone-flags", "CLONE_NEW* 플래그")}
          <div id="paper-namespaces-man" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Linux man-pages · namespaces(7) · git master (2026-10-17 확인)" citeKey={3} href="https://man7.org/linux/man-pages/man7/namespaces.7.html">
              <q>A namespace wraps a global system resource in an abstraction</q> 이어지는 표는 Cgroup·IPC·Network·Mount·PID·Time·User·UTS 여덟 종류와 각각이 격리하는 자원을 적는다. 메모리와 CPU 양은 어느 행에도 없다.
            </CitationBlock>
          </div>
        </section>

        <section id="capabilities" data-teach-level="4" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. root 권한은 41개 비트, 컨테이너의 출발점은 14개</h2>
          <CapBitmapViz />
          <div className={prose}>
            <p>
              1절의 bind 실패는 세 번째 축에서 나온다. 전통적인 유닉스에서는 UID 0이면 무엇이든 할 수 있었는데, 리눅스는 그 "무엇이든"을 capability라는 비트 41개(0~40)로 쪼갰다.
            </p>
            <p>
              프로세스는 다섯 집합(Permitted·Effective·Inheritable·Bounding·Ambient)을 갖고, /proc/PID/status의 CapEff가 지금 쓸 수 있는 비트를 16진수로 보여 준다. 1024 미만 포트에 bind하는 능력은 10번 CAP_NET_BIND_SERVICE라서, 이 비트가 없으면 bind()는 EACCES를 돌려준다.
            </p>
          </div>
          <div className={prose}>
            <p>
              Kubernetes 문서의 기본 컨테이너 예제에는 CapEff 00000000a80425fb가 나온다. 아래에서 이 숫자를 풀어 보면 14개 비트가 켜져 있고 10번도 그 안에 있다. 그래서 root로 도는 기본 컨테이너는 80번 포트에 bind할 수 있다.
            </p>
            <p>
              (가정) 1절의 옆 컨테이너는 runAsUser 1000으로 돌았기 때문에 실패했다. UID가 0이 아니면 execve 때 Permitted·Effective가 비워지고, Kubernetes는 Ambient 집합을 채우지 않아 capabilities.add만으로는 Effective에 비트가 남지 않는다. capabilities.add로 Bounding에 10번을 남기고 실행 파일에 setcap으로 파일 capability를 붙여야 execve 때 그 비트를 다시 얻는다.
            </p>
          </div>
          <CalculationWalkthrough
            title="CapEff 00000000a80425fb 읽기"
            question="기본 컨테이너의 capability bitmap에는 어떤 능력이 켜져 있고, 80번 포트에 bind할 수 있을까?"
            scope="Kubernetes 문서 security-context 예제의 값이다. 번호표는 Linux v6.12 include/uapi/linux/capability.h를 따른다. 16진수 한 자리는 비트 네 개다."
            steps={[
              { label: "자리 나누기", expression: "a8 04 25 fb", result: "비트 31~24 · 23~16 · 15~8 · 7~0", reason: "오른쪽 끝 fb가 비트 0~7이다." },
              { label: "fb", expression: "1111 1011", result: "0,1,3,4,5,6,7", reason: "CHOWN·DAC_OVERRIDE·FOWNER·FSETID·KILL·SETGID·SETUID. 2번 DAC_READ_SEARCH는 꺼져 있다." },
              { label: "25", expression: "0010 0101", result: "8,10,13", reason: "SETPCAP(8)·NET_BIND_SERVICE(10)·NET_RAW(13). 10번이 켜져 있으므로 root 컨테이너는 1024 미만에 bind할 수 있다." },
              { label: "04", expression: "0000 0100", result: "18", reason: "SYS_CHROOT. 12번 NET_ADMIN과 21번 SYS_ADMIN은 꺼져 있어 라우팅 표를 바꾸거나 mount할 수 없다." },
              { label: "a8", expression: "1010 1000", result: "27,29,31", reason: "MKNOD·AUDIT_WRITE·SETFCAP." },
              { label: "합계", expression: "7 + 3 + 1 + 3", result: "14개", reason: "containerd·Docker의 기본 집합이다. 41개 가운데 27개는 Bounding set에서도 빠져 있어 setuid 바이너리를 실행해도 얻지 못한다." },
            ]}
            conclusion="기본 컨테이너는 NET_BIND_SERVICE를 갖지만 runAsUser를 0이 아닌 값으로 두면 execve 때 집합이 비워진다. 80·443을 쓰려면 drop: [ALL]과 capabilities.add: [NET_BIND_SERVICE]로 Bounding에 10번만 남기고 실행 파일에 파일 capability(setcap cap_net_bind_service=+ep)를 붙이는 것이 가장 좁은 설정이다. Ambient를 채우지 않는 Kubernetes에서는 add만으로 Effective에 남지 않는다."
            caveats={["ns_capable은 그 네트워크 namespace를 소유한 user namespace 기준으로 확인한다. user namespace를 쓰는 rootless 컨테이너는 안에서 root처럼 보여도 호스트 자원에는 권한이 없다.", "allowPrivilegeEscalation: false는 커널의 no_new_privs 비트를 켜 setuid와 파일 capability로 execve 직전보다 권한이 늘어나는 길을 막는다. 기본값은 true다.", "containerd와 runc는 add한 비트를 첫 execve 직전의 Permitted에 넣으므로, setcap 실행 파일을 컨테이너 명령으로 바로 실행하면 권한이 늘어난 것이 아니어서 no_new_privs 아래에서도 10번이 남는다. 셸 스크립트를 거치면 셸을 실행할 때 Permitted가 비어, 뒤에 부르는 setcap 실행 파일은 비트를 얻지 못한다."]}
          />
          {code("cap-numbers", "capability 번호표")}
          {code("bind-cap-check", "bind()의 CAP_NET_BIND_SERVICE 확인")}
          {code("capabilities-bind-man", "capabilities(7) · NET_BIND_SERVICE")}
          {code("capabilities-man", "Bounding · Ambient 집합")}
          <div id="paper-k8s-security-context" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Configure a Security Context for a Pod or Container (2026-10-17 확인)" citeKey={4} href="https://kubernetes.io/docs/tasks/configure-pod-container/security-context/">
              <q>CapPrm: 00000000a80425fb</q> capabilities 필드를 주지 않은 컨테이너의 /proc/1/status 출력이다. 같은 문서는 allowPrivilegeEscalation이 no_new_privs 플래그를 직접 제어하며 기본값이 true라고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="kernel-source" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 커널은 할당한 CPU 시간을 다 쓰면 실행 대기열을 어떻게 멈출까?</h2>
          <SliceBucketViz />
          <div className={prose}>
            <p>
              이제 3절의 멈춤을 Linux v6.12 kernel/sched/fair.c에서 따라가 보자. cpu.max에 쓴 두 숫자는 core.c의 cpu_max_write → tg_set_cfs_bandwidth(9298행)로 들어가 task group의 cfs_bandwidth 구조체에 quota 50,000,000ns·period 100,000,000ns로 저장된다. quota는 1ms 이상, period는 1ms 이상 1초 이하여야 한다(9291–9313행).
            </p>
          </div>
          <div className={prose}>
            <p>
              실행 중인 스레드가 CPU를 쓸 때마다 스케줄러는 __account_cfs_rq_runtime(5812행)으로 그 CPU의 run queue가 가진 runtime_remaining에서 delta_exec를 뺀다.
            </p>
            <p>
              값이 0 이하가 되면 assign_cfs_rq_runtime이 cgroup 공용 통 cfs_b-&gt;runtime에서 slice 5ms를 꺼내 온다(5800–5808행). 통까지 비어 있으면 resched_curr로 현재 스레드를 내리고, 다음 스케줄 결정에서 check_cfs_rq_runtime(6488행)이 throttle_cfs_rq(5915행)를 불러 이 cgroup의 run queue 전체를 dequeue한다. 3절의 네 스레드가 내려오는 순간이다.
            </p>
            <p>
              100ms마다 hrtimer가 sched_cfs_period_timer → do_sched_cfs_period_timer(6279행)를 부른다. 이 함수는 nr_periods를 올리고 __refill_cfs_bandwidth_runtime(5748행)으로 통에 quota를 더하되 quota + burst에서 자른다.
            </p>
            <p>
              멈춘 run queue가 있었다면 nr_throttled을 올리고 distribute_cfs_runtime으로 runtime을 나눠 주며 unthrottle한다. cpu.stat을 읽으면 core.c의 cpu_cfs_stat_show(9583행)가 이 카운터들을 그대로 출력한다.
            </p>
          </div>
          <AlgorithmBlock
            title="100ms 주기 하나에서 quota가 소진되고 다시 채워지는 순서"
            input={["quota = 50,000µs, period = 100,000µs, burst = 0 (cpu.max \"50000 100000\")", "runtime(통) = 50,000µs, 각 CPU run queue의 runtime_remaining = 0", "네 스레드가 네 CPU에서 동시에 시작, 각각 15,000µs 일"]}
            steps={[
              { code: "on tick: rq.runtime_remaining -= delta_exec", note: "1ms마다 네 run queue에서 각각 1,000µs가 빠진다. 처음에는 0 이하라 바로 다음 줄로 간다." },
              { code: "if rq.runtime_remaining <= 0: amount = min(slice 5000, 통.runtime); 통.runtime -= amount; rq.runtime_remaining += amount", note: "네 run queue가 각각 5,000µs를 받아 통은 50,000 → 30,000. 5ms 뒤 다시 받아 10,000. 10ms 뒤에는 먼저 요청한 두 run queue가 5,000씩 가져가 통은 0이 되고, 나머지 둘은 0을 받는다. 3절의 12.5ms는 이 마지막 10,000을 넷이 2,500씩 고르게 나눈다고 단순화한 값이다." },
              { code: "if amount == 0: resched_curr(rq)", note: "3절의 단순화로는 12.5ms 시점(실제로는 몫을 못 받은 두 run queue가 10ms 시점), 통이 비어 amount 0. 현재 스레드를 내려 다음 스케줄 결정을 강제한다." },
              { code: "check_cfs_rq_runtime → throttle_cfs_rq: if !__assign(cfs_b, rq, 1ns): dequeue whole rq; list_add(throttled_cfs_rq)", note: "1ns도 못 받으므로 네 run queue 모두 dequeue. 스레드들은 runnable인 채로 돌지 않는다. unthrottle 때 run queue마다 멈춘 시간이 throttled_time에 더해진다." },
              { code: "at 100ms: period_timer → nr_periods++; 통.runtime = min(통.runtime + quota, quota + burst)", note: "통이 다시 50,000µs. burst가 0이라 지난 주기에 안 쓴 몫은 넘어오지 않는다." },
              { code: "if throttled list not empty: nr_throttled++; distribute_cfs_runtime(); unthrottle", note: "nr_throttled이 1이 되고 네 run queue가 runtime을 받아 다시 돈다. 남은 2,500µs × 4를 쓰고 요청이 끝난다." },
            ]}
            repeatUntil="주기마다 반복한다. 두 주기 연속 아무도 쓰지 않으면 timer가 idle로 멈췄다가 다음 할당 때 다시 시작한다."
            output="cpu.stat: nr_periods 2, nr_throttled 1, throttled_usec 350,000(요청 하나 기준, 네 run queue의 87.5ms 합). 사용률은 12%, 요청 지연은 102.5ms."
          />
          {code("cfs-assign", "실행 시간 차감과 slice 받기")}
          {code("cfs-slice", "slice 5ms와 주기별 refill")}
          {code("cfs-throttle", "throttle_cfs_rq")}
          {code("cfs-check", "check_cfs_rq_runtime")}
          {code("cfs-period-timer", "period timer")}
          {code("cpu-max-write", "cpu.max 쓰기와 범위 검사")}
          {code("cpu-weight-write", "cpu.weight 쓰기")}
          {code("cpu-stat-show", "cpu.stat 출력")}
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 볼 파일은 cpu.stat과 pressure, 고칠 곳은 limit과 capability</h2>
          <ShortExplainer spec={BOUNDARY_LEAD_SHORT} />
          <div className={prose}>
            <p>
              진단은 cgroup 디렉터리에서 시작한다. 컨테이너 안에서 cat /sys/fs/cgroup/cpu.stat을 읽어 nr_throttled·throttled_usec이 오르고 있으면 3절의 멈춤이 일어나는 중이다.
            </p>
            <p>
              memory.events의 high·max·oom_kill은 6절의 두 선 가운데 어디에 닿았는지를, cpu.pressure·memory.pressure의 some·full은 그 때문에 얼마나 멈췄는지를 알려 준다. 사용률 그래프는 이 셋 가운데 아무것도 보여 주지 않는다.
            </p>
            <p>
              CPU를 고치는 길은 셋이다. limit을 지우면 quota가 사라지고 weight 비율만 남아 노드가 바쁠 때만 느려진다. limit을 올리면 주기당 상한이 커져 멈춤이 줄지만 평균 사용률과는 다른 기준으로 잡아야 한다. 3절처럼 스레드 수 × 요청당 CPU 시간이 한 주기에 들어갈 만큼이어야 한다.
            </p>
            <p>
              cpu.max.burst를 주면 지난 주기에 안 쓴 몫을 다음 주기에 더 쓸 수 있지만 Kubernetes는 아직 이 파일을 노출하지 않는다. 멀티스레드 런타임은 GOMAXPROCS나 JVM의 ActiveProcessorCount를 limit에 맞춰 두면 한 주기 안에서 quota를 쪼개 쓰는 스레드가 줄어든다.
            </p>
            <p>
              메모리는 high와 max를 떨어뜨려 느려지는 구간을 만들라는 것이 커널 문서의 권장이다. 그런데 Kubernetes 기본값은 high를 쓰지 않으므로 애플리케이션 쪽 지표나 memory.events.max 증가로 경보를 대신한다.
            </p>
            <p>
              권한은 runAsNonRoot와 drop ALL에서 출발해 9절처럼 필요한 비트만 돌려주고, allowPrivilegeEscalation: false로 no_new_privs를 켠다. 이때 setcap 실행 파일은 셸을 거치지 않고 컨테이너 명령으로 바로 실행한다. 셸이 꼭 필요하면 Pod의 sysctl net.ipv4.ip_unprivileged_port_start를 80으로 낮춰 capability 없이 bind하는 방법이 있는데, hostNetwork를 쓰는 Pod에는 적용할 수 없다. namespace는 격리의 겉모습만 바꾸므로 "컨테이너 안이니 안전하다"는 가정은 Bounding set과 seccomp로 뒷받침해야 한다.
            </p>
            <p>
              위에 나온 수치는 kubelet·커널의 식에 가정한 spec을 넣어 손으로 계산한 것이지 실제 노드에서 잰 값이 아니다. slice 분배와 주기 중간 도착은 결과를 수 ms 바꾼다.
            </p>
            <p>
              이 바닥 위에서 Kubernetes가 requests 합으로 노드를 고르고 Allocatable을 계산하는 과정은 <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#overview">requests와 limits가 실제로 하는 일</a>에서, 멈춤이 liveness probe 실패와 재시작으로 번지는 경로는 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 Event</a>에서 이어진다.
            </p>
          </div>
          <ContentBoundary article="linux-containers-cgroup-namespace" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">12. 같은 사례로 다음 경계를 예상해 보자</h2>
          <ShortExplainer spec={REVIEW_LEAD_SHORT} />
          <div className={prose}>
            <p>
              3절의 앱이 스레드를 둘로 줄여 요청당 2 × 30ms를 쓴다면 quota 50ms는 벽시계 몇 ms에 바닥나고 요청은 몇 ms 걸릴까? (답: 3절)
            </p>
            <p>
              requests.cpu 250m인 Pod의 cpu.weight는 얼마이고, 커널은 그것을 shares 몇으로 저장할까? (답: 5절)
            </p>
            <p>
              CapEff가 00000000a80425fb인 컨테이너에서 ip route add를 실행하면 성공할까? 어느 비트가 결정할까? (답: 9절)
            </p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={linuxContainerTrees}
        projectMetas={{
          linux: { id: "linux", label: "Linux v6.12 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          kubernetes: { id: "kubernetes", label: "Kubernetes v1.37.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          "man-pages": { id: "man-pages", label: "Linux man-pages 원문", badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700" },
        }}
      />
    </>
  );
}
