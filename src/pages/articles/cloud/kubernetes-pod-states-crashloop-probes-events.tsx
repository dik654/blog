import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import BackoffClockViz from "./kubernetes-pod-states-crashloop-probes-events/viz/BackoffClockViz";
import BackoffWindowViz from "./kubernetes-pod-states-crashloop-probes-events/viz/BackoffWindowViz";
import ContainerStateViz from "./kubernetes-pod-states-crashloop-probes-events/viz/ContainerStateViz";
import EventFilterViz from "./kubernetes-pod-states-crashloop-probes-events/viz/EventFilterViz";
import PendingBranchViz from "./kubernetes-pod-states-crashloop-probes-events/viz/PendingBranchViz";
import PhaseVsStatusViz from "./kubernetes-pod-states-crashloop-probes-events/viz/PhaseVsStatusViz";
import ProbeWindowViz from "./kubernetes-pod-states-crashloop-probes-events/viz/ProbeWindowViz";
import ProbeStormViz from "./kubernetes-pod-states-crashloop-probes-events/viz/ProbeStormViz";
import { PODSTATE_BOUNDARY, PODSTATE_OVERVIEW, PODSTATE_REVIEW, PODSTATE_SOURCE } from "./kubernetes-pod-states-crashloop-probes-events/viz/section-flows.shorts";
import { codeRefs } from "./kubernetes-pod-states-crashloop-probes-events/codeRefs";
import { k8sPodStatesTrees } from "./kubernetes-pod-states-crashloop-probes-events/fileTree";
import KubernetesSeriesLocator, { KubernetesMapReturn } from "./kubernetes-shared/KubernetesSeriesLocator";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function KubernetesPodStatesCrashloopProbesEventsArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. RESTARTS 200인 CrashLoopBackOff Pod는 지금 무엇을 하고 있을까?</h2>
          <ShortExplainer spec={PODSTATE_OVERVIEW} />
          <KubernetesSeriesLocator current="health" question="Pod가 목표 상태에 닿지 못했을 때 현재 단계와 실패 원인은 어디에 남을까?" bridge="checkout Pod가 어느 단계에서 멈췄는지 Condition과 Event로 찾는 방법을 확대한다." />
          <div className={prose}>
            <p>
              공식 문서의 예시 출력에 <code>alessandras-pod 0/1 CrashLoopBackOff 200 2d9h</code>라는 줄이 있다. 이틀 반 동안 200번 재시작한 Pod다. 이 줄을 놓고 "지금 무엇을 하는 중이고 어디부터 볼 것인가"를 물었을 때 "계속 재시작 중"이라고 답하면 절반만 맞다. 시간의 대부분은 다음 재시작을 기다리며 보내고, 그 기다림의 길이는 kubelet 소스에 상수로 적혀 있다.
            </p>
            <p>
              답부터 적으면, kubectl의 STATUS 열에 나오는 Pending, ContainerCreating, ImagePullBackOff, CrashLoopBackOff, OOMKilled는 Pod의 phase가 아니라 kubelet이 컨테이너를 어느 단계에서 멈춰 세웠는지 보여 주는 단어들이다.
            </p>
            <p>
              그중 CrashLoopBackOff는 "컨테이너가 죽어서 10초, 20초, 40초, 80초, 160초, 300초로 두 배씩 늘어나는 대기 중"이라는 뜻인데, 10분 넘게 살아남으면 10초부터 다시 센다.
            </p>
            <p>
              왜 그 단어가 붙었는지는 Pod가 아니라 Event가 말해 준다. 그런데 Event는 1시간이 지나면 사라지고 같은 내용은 묶여서 기록된다.
            </p>
            <p>그래서 Kubernetes v1.37.1 원문과 공식 문서를 따라가며, 컨테이너 하나의 시계 위에서 상태 단어가 어느 코드에서 나오는지, probe 기본값이 어떻게 재시작을 만드는지, Event를 어떤 순서로 읽어야 하는지를 추적해 보자.
            </p>
            <p>
              requests와 limits가 Pending과 OOMKilled를 만드는 쪽은 <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#overview">requests·limits·Allocatable 글</a>이 맡고, 컨테이너가 신호를 받아 죽는 리눅스 쪽 바닥은 <a href="/cs/cloud/linux-process-signals-pid1-fds#overview">프로세스·신호·PID 1</a>에 있다. 시리즈 지도는 <a href="/cs/cloud/kubernetes-concept-map#overview">Kubernetes 개념 지도</a>다.</p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. STATUS 열은 phase가 아니라 "어느 단계에서 멈췄나"의 표시</h2>
          <PhaseVsStatusViz />
          <div className={prose}>
            <p>
              바깥에서 보면 Pod 하나의 삶은 네 칸이다. API 서버에 만들어진 뒤 노드를 기다리다가, 노드가 정해지면 kubelet이 볼륨·네트워크·이미지를 준비해 컨테이너를 띄우고, 돌던 컨테이너가 끝나면 restartPolicy에 따라 다시 띄우거나 Pod를 끝낸다. Pod API의 phase는 이 가운데 Pending, Running, Succeeded, Failed, Unknown 다섯 값만 가진다.
            </p>
            <p>
              kubectl get pods의 STATUS 열은 이 phase를 그대로 보여 주지 않는다. 컨테이너가 Waiting이면 그 reason(ContainerCreating·ImagePullBackOff·CrashLoopBackOff)을, Terminated면 그 reason(OOMKilled·Error·Completed)을, 삭제 중이면 Terminating을 대신 내놓는다.
            </p>
            <p>
              공식 문서도 "Status, a kubectl display field for user intuition"을 phase와 혼동하지 말라고 note로 적어 두었다.
            </p>
            <p>
              그래서 phase가 Pending인 Pod가 STATUS에는 ContainerCreating으로, phase가 Running인 Pod가 STATUS에는 CrashLoopBackOff로 나온다.
            </p>
            <p>이 단어들을 왼쪽 칸부터 오른쪽 칸 순서로 따라가 보자. 4절은 노드를 못 받은 Pending과 노드는 받았는데 못 뜨는 ContainerCreating·ImagePullBackOff를, 3·6절은 떴다가 죽기를 반복하는 CrashLoopBackOff를, 7~8절은 그 죽음을 만드는 probe를, 9절은 모든 단어의 이유를 적어 두는 Event를 다룬다.</p>
          </div>
          {code("status-vs-phase-doc", "STATUS ≠ phase라는 note")}
        </section>

        <section id="backoff-clock" data-teach-level="0" data-calculation-explained className="scroll-mt-20 [&>figure[data-calculation-explained]_li>span:last-child]:min-w-0">
          <h2 className="mb-6 text-2xl font-bold">3. 일곱 번 죽은 컨테이너의 14초 실행과 610초 대기</h2>
          <BackoffClockViz />
          <div className={prose}>
            <p>(가정) 설정 파일이 없어서 뜨자마자 2초 만에 exit 1로 죽는 컨테이너가 있다고 하자. 첫 크래시 뒤 kubelet은 장부에 10초만 적어 두고 바로 다시 띄운다. 또 2초 만에 죽으면 이번에는 10초를, 그다음부터는 20초, 40초, 80초, 160초를 기다리는데, 일곱 번째 크래시 뒤에는 320초가 아니라 상한 300초에서 잘리고 그 뒤로는 죽을 때마다 300초다.</p>
            <p>일곱 번 죽기까지 컨테이너가 실제로 돈 시간은 7 × 2 = 14초, 기다린 시간은 0 + 10 + 20 + 40 + 80 + 160 + 300 = 610초다. 전체 624초 가운데 98%가 대기인 셈이다.</p>
            <p>그러니 1절에서 물은 "지금 무엇을 하는 중인가"의 답은 "다음 재시작을 기다리는 중"이다. kubectl describe로 보면 State는 Waiting, Reason은 CrashLoopBackOff, Last State는 Terminated·Exit Code 1로 나온다.</p>
            <p>이 시계에는 초기화 규칙이 하나 있다. 어느 재시작에서 컨테이너가 10분(600초) 넘게 살아남으면 kubelet은 장부를 지우고, 그 뒤의 크래시를 첫 크래시처럼 10초부터 센다.
            </p>
            <p>
              이 규칙으로 1절의 RESTARTS 200·AGE 2d9h를 읽어 보자. 200번이 모두 300초 대기였다면 약 17시간이라 57시간을 채우지 못하므로, 10분 넘게 살아남았다가 다시 죽은 구간이 그 사이에 여러 번 섞여 있었다는 뜻이 된다. 단순한 설정 오류가 아니라 간헐적으로 죽는 원인을 찾아야 한다는 첫 단서가 이 네 숫자에서 나온다.</p>
          </div>
          <CalculationWalkthrough
            title="크래시 일곱 번의 시계와 RESTARTS 200의 역산"
            question="2초 만에 죽는 컨테이너는 일곱 번째 크래시까지 얼마를 돌고 얼마를 기다리며, RESTARTS 200·AGE 2d9h는 무엇을 말해 줄까?"
            scope="kubelet.go의 initialCrashLoopBackOff 10초·MaxCrashLoopBackOff 300초·HasExpiredFunc 600초를 쓴다. 실행 2초와 '즉시 다시 죽는다'는 가정이다. jitter는 없다."
            steps={[
              { label: "대기 수열", expression: "0 → 10 → 20 → 40 → 80 → 160 → min(320, 300)", result: "0·10·20·40·80·160·300초", reason: "첫 크래시는 장부가 비어 바로 띄우면서 Next가 10초를 적는다. 그 뒤로는 Next가 재시작 직전에 두 배로 늘리되 상한에서 자르므로, 일곱 번째 크래시 뒤부터 상한이다." },
              { label: "일곱 번의 실행", expression: "7 × 2", result: "14초", reason: "컨테이너가 실제로 프로세스를 돌린 시간이다. 로그는 이 14초 안에서만 나온다." },
              { label: "일곱 번의 대기", expression: "0 + 10 + 20 + 40 + 80 + 160 + 300", result: "610초", reason: "이 동안 STATUS는 CrashLoopBackOff, event는 'Back-off restarting failed container'다." },
              { label: "대기 비율", expression: "610 ÷ (14 + 610)", result: "98%", reason: "'계속 재시작 중'이 아니라 '거의 항상 기다리는 중'이라는 뜻이다. 재시작 횟수가 늘수록 비율은 100%에 가까워진다." },
              { label: "200번이 전부 상한이었다면", expression: "200 × (300 + 2)", result: "≈ 16.8시간", reason: "AGE 2d9h ≈ 57시간보다 훨씬 짧다." },
              { label: "남는 40시간의 뜻", expression: "57 − 16.8", result: "≈ 40시간의 '살아남은' 구간", reason: "10분 넘게 살아남으면 장부가 초기화되어 다음 크래시를 첫 크래시처럼 다시 센다. 57시간은 그런 초기화가 여러 번 섞여야 채워지니, 간헐적 원인(의존성·메모리·probe)을 의심할 근거가 된다." },
            ]}
            conclusion="CrashLoopBackOff는 상태라기보다 대기 중이라는 표시이고, RESTARTS와 AGE의 비율은 '항상 죽는가, 가끔 죽는가'를 가르는 첫 숫자다."
            caveats={["대기 시각의 기준은 kubelet이 확인한 시각이 아니라 컨테이너의 FinishedAt이다. kubelet이 늦게 확인해도 대기가 그만큼 길어지지 않는다.", "ReduceDefaultCrashLoopBackOffDecay(alpha)를 켜면 1·2·4·8·16·32·60초가 되고, 1.35부터 beta인 KubeletCrashLoopBackOffMax로는 노드별 상한을 1~300초에서 바꿀 수 있다(10절)."]}
          />
          {code("crashloop-constants", "10초·300초 상수")}
          {code("restart-backoff-doc", "문서의 10s, 20s, 40s… 설명")}
        </section>

        <section id="pending-two-kinds" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. 두 종류의 Pending: 노드가 없거나, 있는데 못 뜨거나</h2>
          <PendingBranchViz />
          <div className={prose}>
            <p>
              phase Pending은 컨테이너가 하나도 뜨지 않았다는 말일 뿐이라, 원인을 찾으려면 둘로 나눠야 한다. 첫째는 spec.nodeName이 비어 있는 Pending이다. scheduler가 노드를 못 고른 상태이고, event에는 FailedScheduling과 <code>0/3 nodes are available: 3 Insufficient cpu.</code> 같은 이유가 남는다.
            </p>
            <p>
              자원 부족 말고도 nodeSelector·affinity 불일치, taint를 견딜 toleration 부재, PVC가 아직 PV에 묶이지 않은 경우(volume binding)가 이 갈래에 든다. kubelet은 이런 Pod를 아직 모르니 노드 쪽을 뒤져도 아무것도 없다.
            </p>
            <p>
              둘째는 nodeName이 채워진 Pending이다. kubelet이 Pod를 받아 sandbox(네트워크 namespace와 pause 컨테이너)를 만들고, 볼륨을 붙이고, 이미지를 받는 동안 STATUS는 ContainerCreating이다.
            </p>
            <p>
              여기서 막히면 event에 FailedCreatePodSandBox(CNI 실패), FailedMount(볼륨), Failed/ErrImagePull(이미지)이 남는다. 공식 디버깅 문서는 이 상태를 Waiting이라 부르며 "가장 흔한 원인은 이미지 pull 실패"라고 적는다.
            </p>
            <p>이미지 실패는 두 단어로 나타나는데, 방금 실패한 순간은 ErrImagePull이고 재시도를 미루는 동안은 ImagePullBackOff다. 미루는 간격은 CrashLoopBackOff와 같은 장부 구조를 써서 10초에서 300초까지 두 배씩 늘어난다. 이미지 이름이 틀리면 InvalidImageName, imagePullPolicy가 Never인데 노드에 이미지가 없으면 ErrImageNeverPull이 뜨며, 이 둘은 기다려도 낫지 않는다.</p>
            <p>그러니 Pending을 보면 먼저 <code>kubectl get pod -o wide</code>로 NODE 열이 비었는지 본다. 비었으면 scheduler의 event를, 채워졌으면 그 노드 kubelet이 남긴 event를 읽는다. </p>
            <p>이 열 하나가 고칠 곳을 가른다. 비어 있으면 scheduler 쪽의 requests·affinity·taint를, 채워져 있으면 노드 쪽의 CNI·스토리지·레지스트리 인증을 손본다. 다만 노드 쪽 갈래에 남은 InvalidImageName과 ErrImageNeverPull은 CNI·스토리지·레지스트리 인증이 아니라 Pod spec의 이미지 이름이나 imagePullPolicy를 고쳐야 한다.</p>
          </div>
          {code("pending-waiting-doc", "Pending과 Waiting을 나눈 문서")}
          {code("image-pull-errors", "ErrImagePull · ImagePullBackOff 정의")}
        </section>

        <section id="names" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. 컨테이너 상태는 Waiting·Running·Terminated 셋, 단어는 reason</h2>
          <ContainerStateViz />
          <div className={prose}>
            <p>앞 절의 단어들이 데이터 모델 어디에 있는지 짚어 보자. Pod의 status.containerStatuses[]에는 컨테이너마다 state(현재)와 lastState(직전)가 있고, 둘 다 Waiting·Running·Terminated 중 하나다. 이 가운데 Waiting과 Terminated에는 reason 문자열이 붙는다.
            </p>
            <p>
              ContainerCreating, ImagePullBackOff, CrashLoopBackOff는 Waiting의 reason이고 OOMKilled, Error, Completed는 Terminated의 reason이다. kubectl의 STATUS 열은 바로 이 reason을 꺼내 보여 준다.</p>
            <p>CrashLoopBackOff라는 reason은 kubelet의 컨테이너 런타임 관리자가 "아직 backoff 창 안이라 지금은 띄우지 않는다"고 판단할 때 돌려주는 오류의 이름이다. 3절의 대기가 끝나 컨테이너를 띄우면 state는 Running이 되면서 CrashLoopBackOff가 사라지고, 다시 죽으면 돌아온다. 공식 문서가 CrashLoopBackOff를 상태라기보다 "backoff 지연 메커니즘이 작동 중"이라는 표시로 설명하는 이유다.</p>
            <p>RESTARTS 열은 containerStatuses[].restartCount의 합이다. 여기서 재시작이란 restartPolicy가 Always(기본)나 OnFailure일 때 kubelet이 같은 Pod 안에서 컨테이너를 새로 만드는 일이지, Pod를 다른 노드로 옮기는 일이 아니다. 옮기는 일은 <a href="/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready#overview">Pod가 노드에 닿기까지</a>에서 다루는 컨트롤러의 몫이다.</p>
            <p>상태 단어 가운데 OOMKilled만은 kubelet이 아니라 커널에서 시작한다. 컨테이너가 memory limit에 닿아 커널 OOM killer가 SIGKILL을 보내면 런타임이 exit code 137과 reason OOMKilled를 기록하고, kubelet은 그것을 Terminated·lastState에 옮겨 적는다.
            </p>
            <p>
              그 뒤의 재시작과 backoff는 다른 크래시와 똑같이 3절의 시계를 탄다. 왜 137인지와 OOM 증거 세 곳은 <a href="/cs/cloud/linux-memory-page-cache-oom#exit-137">리눅스 메모리 글 10절</a>에 있다.</p>
          </div>
        </section>

        <section id="backoff-mechanism" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. kubelet은 재시작 직전에 다음 대기를 두 배로 적고 FinishedAt부터 센다</h2>
          <BackoffWindowViz />
          <div className={prose}>
            <p>
              3절의 시계를 만드는 부품은 둘이다. 하나는 client-go의 flowcontrol.Backoff로, 키마다 현재 대기와 마지막 갱신 시각을 적어 두는 장부다. 다른 하나는 kubelet의 컨테이너 런타임 관리자에 있는 doBackOff 함수인데, 컨테이너를 띄우기 전에 이 장부를 확인한다. 장부의 키가 Pod UID와 컨테이너 이름이라 같은 Pod의 두 컨테이너도 따로 센다.
            </p>
            <p>
              doBackOff는 먼저 그 컨테이너의 마지막 종료 상태(Exited)를 찾는다. 없으면 첫 시작이므로 바로 띄우고, 있으면 종료 시각 FinishedAt을 기준으로 "지금 − FinishedAt &lt; 현재 대기"인지 본다.
            </p>
            <p>
              참이면 Warning event <code>Back-off restarting failed container</code>를 남기고 ErrCrashLoopBackOff를 돌려줘 이번 sync에서는 띄우지 않는다. 거짓이면 Next를 불러 다음 대기를 두 배(상한 300초)로 적어 두고 컨테이너를 띄운다. "다음 대기"가 정해지는 때는 재시작이 성공한 뒤가 아니라 재시작 직전인 셈이다.
            </p>
            <p>만료 규칙은 Next와 IsInBackOffSince 둘 다에서 확인한다. 기본 flowcontrol은 2 × 상한이 지나면 장부를 지우는데, kubelet은 HasExpiredFunc를 명시적으로 600초로 적었다. FinishedAt − 마지막 갱신 &gt; 600초, 곧 컨테이너가 마지막 재시작 뒤 10분 넘게 살다가 죽었으면 장부를 새로 만들어 10초부터 센다. 상한을 100초로 바꿔도 이 600초는 그대로다.</p>
          </div>
          <AlgorithmBlock
            title="컨테이너를 다시 띄우기 전 doBackOff가 하는 일"
            input={[
              "container: 2초 만에 exit 1로 죽는 컨테이너, FinishedAt = 방금",
              "backoff 장부: key = (Pod UID, 컨테이너 이름), 시작 10s, 상한 300s, 만료 600s",
              "이번 sync 시각 now (kubelet은 Pod를 주기적으로, 그리고 상태 변화마다 sync)",
            ]}
            steps={[
              { code: "cStatus = 마지막 Exited 컨테이너 상태; if none: return (바로 띄움)", note: "첫 시작이거나 Terminated 기록이 없으면 backoff 대상이 아니다." },
              { code: "ts = cStatus.FinishedAt; key = GetBackoffKey(pod, container)", note: "기준 시각은 kubelet이 확인한 시각이 아니라 컨테이너가 끝난 시각이다." },
              { code: "if backOff.IsInBackOffSince(key, ts):   # now − ts < 현재 대기 ?", note: "첫 크래시 직후에는 장부에 항목이 없어 false다. 두 번째 크래시부터는 FinishedAt 뒤로 장부의 대기가 지나기 전까지 true다." },
              { code: "    event(Warning, BackOff, 'Back-off restarting failed container'); return ErrCrashLoopBackOff", note: "이 오류 이름이 containerStatuses[].state.waiting.reason = CrashLoopBackOff가 된다. event는 9절의 spam filter에 걸려 25개 뒤에는 5분에 하나만 새로 기록된다." },
              { code: "backOff.Next(key, ts)   # 없거나 만료면 10s로 새로, 있으면 ×2, 300s에서 자름", note: "첫 크래시: 10s 기록. 둘째: 20s. … 여섯째: min(320, 300) = 300s. FinishedAt − lastUpdate > 600s면 만료라 다시 10s다." },
              { code: "return false   # 컨테이너를 띄움, restartCount += 1", note: "띄운 컨테이너가 또 2초 만에 죽으면 다음 sync에서 3번 줄이 true가 되어 방금 적은 대기만큼 기다린다." },
            ]}
            repeatUntil="컨테이너가 600초 넘게 살아남아 장부가 만료되거나, restartPolicy가 Never여서 재시작하지 않거나, Pod가 삭제될 때까지 반복한다."
            output="3절 시계: 실행 2초 → 즉시 재시작 → 2 → 대기 10 → 2 → 20 → 2 → 40 → 2 → 80 → 2 → 160 → 2 → 300 → 2 → 300 → …. STATUS에는 대기 중 CrashLoopBackOff와 실행 중 Running(2초)이 번갈아 보인다."
          />
          {code("do-backoff", "doBackOff 원문")}
          {code("backoff-next", "Next · IsInBackOffSince 원문")}
          {code("crashloop-expiry", "HasExpiredFunc 600초")}
        </section>

        <section id="probes" data-teach-level="4" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 1초 timeout·10초 주기·3회, 기본값 probe는 30초면 재시작한다</h2>
          <ProbeWindowViz />
          <div className={prose}>
            <p>
              컨테이너가 스스로 죽지 않아도 kubelet이 죽이는 경로가 있는데, livenessProbe다. probe의 네 필드 기본값은 API 기본값 함수에 있다. timeoutSeconds 1, periodSeconds 10, successThreshold 1, failureThreshold 3이고 initialDelaySeconds는 0이다.
            </p>
            <p>
              그러니 아무 숫자도 적지 않은 liveness는 10초마다 한 번 검사해 1초 안에 답이 없으면 실패로 세고, 연속 세 번 실패하면 컨테이너를 죽여 재시작시킨다. 응답이 멈춘 순간부터 재면 최대 약 30초다. 첫 실패 검사가 이미 진행 중이라면 그 뒤 두 번(20초)과 timeout 1초면 되지만, 직전 검사가 성공한 바로 뒤에 멈추면 첫 실패 검사까지 최대 10초를 더 기다려야 하기 때문이다.
            </p>
            <p>
              readinessProbe는 같은 기본값으로 같은 검사를 하지만 결과가 다르다. 실패해도 죽이지 않고 Pod의 Ready 조건을 false로 바꿔 Service의 EndpointSlice에서 빼며, 한 번(successThreshold 1) 성공하면 돌아온다. 그렇다면 두 probe는 얽혀 있을까? 공식 문서는 서로 의존하지 않는다고 caution으로 적어 둔다. readiness가 실패해 트래픽을 안 받는 중에도 liveness는 따로 돌고, 실패하면 재시작된다.
            </p>
            <p>startupProbe는 liveness를 미루는 장치다. 뜨는 데 오래 걸리는 앱에 liveness의 initialDelaySeconds를 크게 잡으면 그만큼 교착 감지가 늦어진다. 대신 같은 검사를 startupProbe에 failureThreshold 30 · periodSeconds 10으로 두면, 최대 300초 동안 liveness가 꺼져 있다가 startup이 한 번 성공한 순간부터 liveness가 넘겨받는다.
            </p>
            <p>
              300초 안에 한 번도 성공하지 못하면 컨테이너는 죽고 3절의 시계를 탄다.</p>
            <p>다른 글에서 본 현상과 가장 자주 만나는 숫자는 timeoutSeconds 1초다. JVM의 GC pause나 <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#cpu-throttle">CPU limit의 throttling(100ms 주기에서 최대 87.5ms 멈춤)</a>이 몇 개 겹치면 /healthz 응답이 1초를 넘길 수 있고, 그런 일이 10초 간격으로 세 번 이어지면 멀쩡히 일하던 컨테이너가 재시작된다. 재시작은 다시 CPU를 쓰고 backoff를 만든다.</p>
          </div>
          <CalculationWalkthrough
            title="기본값 probe가 재시작을 만들기까지"
            question="아무 숫자도 적지 않은 livenessProbe는 응답이 멈춘 컨테이너를 몇 초 만에 죽이고, startupProbe 30 × 10은 무엇을 바꿀까?"
            scope="pkg/apis/core/v1/defaults.go의 SetDefaults_Probe 값(1·10·1·3)과 공식 probe 문서의 startupProbe 예시(failureThreshold 30, periodSeconds 10)를 쓴다. 첫 검사는 컨테이너 시작 직후에 바로 돈다고 본다."
            steps={[
              { label: "한 회차의 실패 판정", expression: "응답 > timeoutSeconds 1초", result: "실패 1회", reason: "HTTP면 2xx·3xx가 아니거나 1초 안에 답이 없을 때, exec면 종료 코드가 0이 아닐 때다." },
              { label: "연속 실패 창", expression: "failureThreshold 3 × periodSeconds 10", result: "최대 약 30초", reason: "t = 0·10·20초의 세 검사가 모두 실패하면 20초 시점(+ timeout 1초)에 재시작이 결정된다. 응답이 t = 0 검사 직후에 멈췄다면 실패 검사가 10·20·30초가 되니 약 30초가 최대다. 그 사이 한 번이라도 성공하면 카운터는 0으로 돌아간다." },
              { label: "readiness의 같은 창", expression: "3 × 10", result: "최대 약 30초 뒤 endpoint 제거", reason: "죽이지는 않는다. 성공 한 번(successThreshold 1)에 복귀하므로 복구는 최대 10초다." },
              { label: "startupProbe 창", expression: "30 × 10", result: "300초", reason: "이 동안 liveness와 readiness는 돌지 않는다. 한 번 성공하면 즉시 liveness가 시작된다." },
              { label: "startup 실패의 결과", expression: "300초 동안 성공 0회", result: "컨테이너 종료 → restartPolicy", reason: "재시작이면 3절의 backoff가 그대로 적용된다. 뜨는 데 6분 걸리는 앱은 영원히 뜨지 못한다." },
            ]}
            conclusion="기본값 probe는 '30초 안에 세 번 1초를 넘기면 재시작'이라는 뜻이다. 느린 시작은 startupProbe에, 의존성 확인은 readiness에 맡기고 liveness는 프로세스 자체가 멈췄는지만 보게 두는 것이 8절의 폭풍을 막는 배치다."
            caveats={["timeoutSeconds를 올리면 교착 감지가 그만큼 늦어진다. 올리기 전에 왜 1초를 넘기는지(throttling·GC·의존성 대기)부터 확인한다.", "exec probe는 컨테이너 안에서 프로세스를 띄우므로 CPU limit 안에서 돌고, 그 자체가 throttling의 원인이 될 수 있다."]}
          />
          {code("probe-defaults", "SetDefaults_Probe 원문")}
          {code("startup-probe-doc", "startupProbe 30 × 10 예시")}
          {code("probes-independent-doc", "두 probe는 서로 독립")}
        </section>

        <section id="restart-storm" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. liveness가 DB를 확인하면 DB 30초 장애가 서비스 전체 재시작이 된다</h2>
          <ProbeStormViz />
          <div className={prose}>
            <p>
              (가정) replica 세 개짜리 Deployment가 /healthz에서 DB 연결까지 확인하고, 그 경로를 livenessProbe에 걸어 두었다. 그런데 DB가 30초 동안 응답하지 않는다. 세 Pod의 /healthz는 모두 1초 timeout을 넘기고, 10초 간격으로 세 번 실패해 failureThreshold 3에 닿는다. kubelet 세 대가 거의 동시에 세 컨테이너를 죽이고 다시 띄운다.
            </p>
            <p>
              재시작 중인 컨테이너는 readiness가 성공할 수 없으니 세 주소가 모두 EndpointSlice에서 빠진다. 보낼 곳을 잃은 Service는 모든 요청에 5xx를 낸다. DB가 멈춘 동안 "DB 오류"로 일부 요청만 실패하던 장애가, probe를 거치며 "서비스 전체가 없는" 장애로 바뀐 것이다.
            </p>
            <p>
              DB가 30초 뒤 돌아와도 끝이 아니다. 재시작된 컨테이너가 DB 없는 동안 다시 죽었다면 10초, 20초 backoff를 기다려야 한다. 그래서 복구는 DB가 살아난 시점이 아니라 backoff가 끝나는 시점부터 replica 하나씩 이뤄진다.
            </p>
            <p>같은 확인을 readinessProbe에만 두면 다르게 흘러간다. DB가 멈춘 동안 세 Pod는 endpoint에서 빠질 뿐 죽지 않고, DB가 돌아오면 다음 검사 한 번(최대 10초)에 세 주소가 모두 돌아온다. 서비스가 비는 시간은 비슷하지만 재시작도 backoff도 없고 캐시와 연결 풀도 살아 있다.
            </p>
            <p>
              liveness에는 "이 프로세스가 스스로 회복할 수 없는 상태(교착·무한 루프)인가"만 묻게 하고 의존성은 readiness로 보내라는 것이, 공식 문서가 두 probe를 분리해 둔 이유다.</p>
            <p>사례의 숫자는 가정이지만 구조는 소스 사실을 조합한 것이다. 기본값 1·10·3(7절), 재시작 중 Ready=false, 두 probe의 독립(문서 caution), 재시작마다 적용되는 backoff(6절)가 그것이다. 실제 사고 사례와 SRE 관점의 대책(의존성 격리·점진적 롤아웃·PDB)은 <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes SRE 글</a>에서 이어진다.</p>
          </div>
          <div id="paper-k8s-probes" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Configure Liveness, Readiness and Startup Probes (website main 2f85f280, 2026-10-17 확인)" citeKey={1} href="https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/">
              <q>The readiness and liveness probes do not depend on each other to succeed.</q> 같은 문서의 startupProbe 절은 failureThreshold 30 · periodSeconds 10으로 "a maximum of 5 minutes (30 * 10 = 300s)"를 주고, 한 번도 성공하지 못하면 컨테이너가 죽어 restartPolicy를 따른다고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="events" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. 1시간 뒤 사라지고, 묶이고, 25개 뒤엔 5분에 하나인 Event</h2>
          <EventFilterViz />
          <div className={prose}>
            <p>
              앞 절들의 단어가 "무엇"이라면 Event는 "왜"다. FailedScheduling의 Insufficient cpu, FailedMount의 볼륨 이름, Back-off restarting failed container, Unhealthy의 probe 응답 본문이 모두 Event의 message에 있다. 다만 세 가지 제약이 걸려 있어 Event를 그대로 읽으면 빠지는 것이 생긴다.
            </p>
            <p>
              첫째, 보존이 1시간이다. kube-apiserver의 EventTTL 기본값이 1시간이라 그 뒤에는 etcd에서 지워지므로, 어제 밤의 CrashLoopBackOff 원인은 오늘 아침 kubectl로 볼 수 없다. 장애 직후에 <code>kubectl get events -A --sort-by=.metadata.creationTimestamp</code>로 받아 두거나 event exporter로 로그 저장소에 흘려 두어야 한다.
            </p>
            <p>둘째, 묶인다. kubelet 같은 보내는 쪽은 메시지만 다른 같은 종류(source·object·type·reason)의 event가 10분 안에 10개를 넘으면 하나로 합치고 메시지 앞에 <code>(combined from similar events):</code>를 붙인다. 완전히 같은 event는 새로 만들지 않고 count를 올리기 때문에 describe에는 <code>x15 over 3m</code>처럼 한 줄로 보일 뿐이다.
            </p>
            <p>
              셋째, 걸러진다. 한 source가 한 객체에 대해 처음 25개는 바로 보내지만 그 뒤로는 300초에 1개씩만 통과시킨다. 두 시간째 죽고 있는 컨테이너의 BackOff event가 "5분에 한 번"만 갱신되는 까닭이다.</p>
            <p>그래서 읽는 순서가 생긴다. Pod의 event는 <code>--field-selector involvedObject.name=&lt;pod&gt;</code>로 시간순으로 보되, 소유자 사슬마다 따로 본다. ResourceQuota 거절(FailedCreate)은 Pod가 아니라 ReplicaSet에, 스케줄 실패와 BackOff는 Pod에, NodeNotReady는 Node에 남는다.
            </p>
            <p>
              Pod의 event가 비어 있어도 "아무 일도 없다"고 볼 수 없다. Pod 객체가 아직 안 생겼거나, 1시간이 지났거나, 걸러졌을 수 있다. 컨테이너가 죽은 이유 자체는 event가 아니라 <code>kubectl logs --previous</code>와 describe의 Last State·Exit Code에서 본다.</p>
          </div>
          {code("event-ttl", "EventTTL 1시간")}
          {code("event-aggregation", "10개·600초·25개·1/300 상수")}
        </section>

        <section id="source-trace" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 원문의 상수 세 개, 장부 하나, 확인 함수 하나</h2>
          <ShortExplainer spec={PODSTATE_SOURCE} />
          <div className={prose}>
            <p>Kubernetes v1.37.1의 pkg/kubelet/kubelet.go를 열면 165~180행에 MaxCrashLoopBackOff(= v1beta1.MaxContainerBackOff 300초), initialCrashLoopBackOff 10초, MaxImageBackOff 300초가 있고 226행에 imageBackOffPeriod 10초가 있다.
            </p>
            <p>
              353~372행의 newCrashLoopBackOff가 두 feature gate와 kubelet 설정을 읽어 시작값·상한을 정하고, 1087~1090행이 flowcontrol.NewBackOff(base, boMax)로 장부를 만든 뒤 HasExpiredFunc를 600초로 덮어쓴다.</p>
            <p>장부 자체는 staging/src/k8s.io/client-go/util/flowcontrol/backoff.go에 있다. Next(96~109행)는 항목이 없거나 만료됐으면 시작값으로 새로 만들고, 있으면 두 배로 늘려 상한에서 자른다. IsInBackOffSince(119~130행)는 "eventTime 이후 지난 시간 &lt; 현재 대기"를 돌려주며, 기본 만료(182~187행)인 2 × 상한은 kubelet이 600초로 바꿔 두었다.</p>
            <p>확인 함수는 pkg/kubelet/kuberuntime/kuberuntime_manager.go 2077~2109행의 doBackOff다. 2080~2089행에서 마지막 Exited 상태를 찾고 2093~2095행에서 FinishedAt과 키를 정한 다음, 창 안이면 2096~2104행이 BackOff event와 ErrCrashLoopBackOff를 내고 창 밖이면 2107~2108행이 Next를 부른다. 6절 의사코드의 여섯 줄은 이 함수의 순서 그대로다.</p>
            <p>probe 기본값은 pkg/apis/core/v1/defaults.go 275~288행 SetDefaults_Probe에, 이미지 단계의 단어는 pkg/kubelet/images/types.go 28~41행에 있다.
            </p>
            <p>
              EventTTL은 pkg/controlplane/apiserver/options/options.go 129행과 162행의 --event-ttl을, 집계·spam 상수는 staging/src/k8s.io/client-go/tools/record/events_cache.go 36~48행과 185행을 보면 된다.
            </p>
            <p>
              feature gate 단계는 pkg/features/kube_features.go 1754~1757행(KubeletCrashLoopBackOffMax: 1.32 alpha, 1.35 beta·기본 on)과 2044~2046행(ReduceDefaultCrashLoopBackOffDecay: 1.33 alpha·기본 off)에 적혀 있다.</p>
          </div>
          {code("crashloop-newbackoff", "newCrashLoopBackOff 원문")}
          {code("max-container-backoff", "MaxContainerBackOff 300s")}
          {code("crashloop-feature-gates", "KubeletCrashLoopBackOffMax 단계")}
          {code("reduced-decay-gate", "ReduceDefaultCrashLoopBackOffDecay 단계")}
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. STATUS 한 단어로는 알 수 없는 실패 원인과 복구 시점</h2>
          <ShortExplainer spec={PODSTATE_BOUNDARY} />
          <div className={prose}>
            <p>
              Pending이라는 phase 하나에는 scheduler가 노드를 고르지 못한 경우와 kubelet이 이미지·네트워크·볼륨을 준비하지 못한 경우가 함께 들어간다. NODE가 비었는지, Event의 reporting controller가 누구인지 확인하기 전에는 어느 제어 루프가 멈췄는지 알 수 없다.
            </p>
            <p>
              CrashLoopBackOff도 원인이 아니라 다음 재시작을 미루고 있다는 표시다. 직전 컨테이너의 종료 이유는 Last State·Exit Code와 이전 로그에 있고, backoff가 언제 풀릴지는 FinishedAt과 현재 지연 장부에 있다.
            </p>
            <p>
              Event도 완전한 이력은 아니다. 같은 사건을 합치고 보내는 속도를 제한하며 기본 1시간 뒤 삭제하므로, Event가 없다는 사실만으로 실패가 없었다고 결론 내릴 수 없다.
            </p>
            <p>
              probe 값이나 backoff 상한을 바꾸면 감지 시간·재시작 빈도·의존성 장애의 전파 범위가 함께 바뀐다. 어떤 값을 고를지는 이 메커니즘만으로 정할 수 없고, 서비스의 허용 지연과 실패 기준이 있어야 한다.
            </p>
            <p>
              여기서 본 시계는 kubelet 상수로 손으로 계산한 값이지 실제 클러스터에서 측정한 결과가 아니다. 운영 환경에서 증거를 보존하고 probe·limit·배포 정책을 고르는 과정은 <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes 운영</a>에서 이어진다.
            </p>
            <p>
              컨테이너가 아니라 노드가 죽었을 때 Pod가 다른 노드로 옮겨 가는 데 걸리는 약 6분의 시계는 <a href="/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready#overview">Pod가 노드에 닿기까지</a>에서, Deployment가 새 ReplicaSet으로 Pod를 갈아 끼우는 쪽은 <a href="/cs/cloud/kubernetes-controllers-reconcile-deployment-job#overview">컨트롤러와 reconcile</a>에서 이어진다.</p>
          </div>
          <KubernetesMapReturn current="health" />
          <ContentBoundary article="kubernetes-pod-states-crashloop-probes-events" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">12. 같은 컨테이너로 다음 시계를 예상해 보자</h2>
          <ShortExplainer spec={PODSTATE_REVIEW} />
          <div className={prose}>
            <p>kubelet 설정으로 maxContainerRestartPeriod를 100초로 두면 3절의 컨테이너가 일곱 번 죽기까지의 대기 수열과 총 대기 시간은 어떻게 바뀔까? 만료 600초도 바뀔까? (답: 3·6·10절)</p>
            <p>livenessProbe에 periodSeconds 5, failureThreshold 6을 적으면 응답이 멈춘 컨테이너는 최대 몇 초 만에 재시작될까? 기본값과 비교해 무엇이 같고 무엇이 다를까? (답: 7절)</p>
            <p>두 시간째 CrashLoopBackOff인 Pod의 describe에 BackOff event가 <code>x37 over 2h</code>로만 보인다. 왜 재시작 횟수보다 적게 보이며, 어제의 첫 크래시 원인을 보려면 어디를 봐야 할까? (답: 9절)</p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={k8sPodStatesTrees}
        projectMetas={{
          kubernetes: { id: "kubernetes", label: "Kubernetes v1.37.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          website: { id: "website", label: "kubernetes/website 공식 문서", badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700" },
        }}
      />
    </>
  );
}
