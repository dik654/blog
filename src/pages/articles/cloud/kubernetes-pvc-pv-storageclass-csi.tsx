import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import VolumeStaircaseViz from "./kubernetes-pvc-pv-storageclass-csi/viz/VolumeStaircaseViz";
import NodeFailureVolumeClockViz from "./kubernetes-pvc-pv-storageclass-csi/viz/NodeFailureVolumeClockViz";
import StagePublishViz from "./kubernetes-pvc-pv-storageclass-csi/viz/StagePublishViz";
import SyncUnboundBranchViz from "./kubernetes-pvc-pv-storageclass-csi/viz/SyncUnboundBranchViz";
import BindWritesViz from "./kubernetes-pvc-pv-storageclass-csi/viz/BindWritesViz";
import ReclaimPathsViz from "./kubernetes-pvc-pv-storageclass-csi/viz/ReclaimPathsViz";
import { codeRefs } from "./kubernetes-pvc-pv-storageclass-csi/codeRefs";
import { kubernetesStorageTrees } from "./kubernetes-pvc-pv-storageclass-csi/fileTree";
import KubernetesSeriesLocator, { KubernetesMapReturn } from "./kubernetes-shared/KubernetesSeriesLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PVC_BLACK_BOX, PVC_LIMITS, PVC_NAMES, PVC_REVIEW, PVC_SOURCE, PVC_WFFC } from "./kubernetes-pvc-pv-storageclass-csi/viz/sections.shorts";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

function StorageIncidentViz() {
  return (
    <figure className="not-prose my-6 space-y-3" aria-label="PVC가 Bound여도 Pod가 기다리는 두 경로">
      {[
        ["처음 배치", "PVC Bound", "디스크 · 존 a", "Pod · 존 c", "node affinity 불일치"],
        ["노드 장애", "옛 Pod 강제 삭제", "디스크 · worker-a", "새 Pod · worker-b", "Multi-Attach 대기"],
      ].map(([caseName, pvc, volume, pod, result]) => (
        <div key={caseName} className="grid gap-2 rounded-xl border border-border p-3 text-sm sm:grid-cols-[5.5rem_repeat(3,1fr)_minmax(8rem,1.2fr)] sm:items-center">
          <strong className="text-primary">{caseName}</strong>
          {[pvc, volume, pod].map((item) => <span key={item} className="rounded-lg bg-muted px-3 py-2 text-center">{item}</span>)}
          <span className="font-bold text-rose-600 sm:text-right">→ {result}</span>
        </div>
      ))}
      <figcaption className="text-xs text-muted-foreground">Bound는 PVC와 PV의 연결이 끝났다는 표시일 뿐이고, 배치·attach·mount는 그 뒤에 따로 진행된다.</figcaption>
    </figure>
  );
}

function ImmediateBindingViz() {
  return (
    <figure className="not-prose my-6 grid gap-4 md:grid-cols-2" aria-label="Immediate와 WaitForFirstConsumer의 순서 차이">
      <div className="rounded-xl border border-rose-500/40 p-4">
        <strong className="text-sm text-rose-600">Immediate</strong>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-lg bg-muted px-3 py-2">PVC</span><span>→</span><span className="rounded-lg bg-muted px-3 py-2">존 a 디스크</span><span>→</span><span className="rounded-lg border border-rose-500/50 px-3 py-2">Pod 배치 불가</span>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Pod의 메모리 조건을 알기도 전에 디스크 위치부터 굳는다.</p>
      </div>
      <div className="rounded-xl border border-emerald-500/40 p-4">
        <strong className="text-sm text-emerald-700 dark:text-emerald-300">WaitForFirstConsumer</strong>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-lg bg-muted px-3 py-2">Pod 조건</span><span>→</span><span className="rounded-lg bg-muted px-3 py-2">존 c 선택</span><span>→</span><span className="rounded-lg border border-emerald-500/50 px-3 py-2">존 c 디스크</span>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">스케줄러가 실행 위치를 고른 뒤에야 같은 존에 디스크를 만든다.</p>
      </div>
    </figure>
  );
}

export default function KubernetesPvcPvStorageClassCsiArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. PVC는 Bound인데 Pod는 왜 디스크를 기다릴까</h2>
          <StorageIncidentViz />
          <KubernetesSeriesLocator current="storage" question="PVC의 저장 요구는 어느 단계에서 실제 디스크와 Node의 mount로 바뀔까?" bridge="checkout Pod가 볼륨을 요구할 때 PVC가 실제 mount로 바뀌는 과정을 확대해 본다." />
          <div className={prose}>
            <p>(가정) 존 세 개짜리 클러스터에 PostgreSQL Pod 하나를 올린다. 20Gi PVC를 만들자 몇 초 만에 Bound가 됐는데도 Pod는 Pending에 멈췄고, 이벤트에는 "node(s) didn't match PersistentVolume's node affinity"가 남았다.</p>
            <p>그 문제를 고친 지 몇 주 뒤 노드 하나가 죽자, 이번에는 옛 Pod를 강제로 지워 띄운 새 Pod가 "Multi-Attach error"를 내며 몇 분이 지나도 ContainerCreating에 머물렀다. PVC를 디스크 자체로 보면 두 사건이 설명되지 않지만, "조건을 적은 청구서"로 보면 한 줄로 풀린다.</p>
            <p>답부터 말하면 PVC는 용량·접근 모드·클래스를 적은 청구서다. PV 컨트롤러가 이 청구서를 실제 디스크를 가리키는 PV 하나와 1:1로 묶는다.</p>
            <p>묶인 디스크는 Pod가 배치된 노드에 붙고(attach), 노드에서 한 번 마운트된(stage) 다음 Pod마다 다시 마운트돼야(publish) 컨테이너가 파일을 쓸 수 있다. 계단마다 담당 컨트롤러가 다르고 남기는 이벤트도 다르니 "PVC Bound"는 첫 계단이 끝났다는 뜻일 뿐이다.</p>
            <p>Kubernetes v1.37.1 원문과 CSI 명세로 그 계단을 하나씩 따라가고, 노드가 죽었을 때 디스크가 새 노드로 가기까지 왜 6분이 더 걸리는지 조건식까지 읽어 보자.</p>
            <p>디스크를 마운트하는 커널 쪽 바닥(VFS·mount·bind mount)은 <a href="/cs/cloud/linux-vfs-mount-page-cache-fsync#overview">파일이 디스크에 닿기까지</a>의 몫이고, 노드가 NotReady로 판정되는 50초와 toleration 300초는 <a href="/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready#overview">Pod가 Node에 오르기까지</a>에 있다.</p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 청구서 하나가 디렉터리 하나가 되기까지 거치는 다섯 담당자</h2>
          <ShortExplainer spec={PVC_BLACK_BOX} />
          <div className={prose}>
            <p>바깥에서 본 흐름은 다섯 칸이다. 사용자가 PVC를 만들면 PV 컨트롤러가 맞는 PV를 찾거나 StorageClass로 새로 만들게 하고, Pod가 노드에 배치되면 attach-detach 컨트롤러가 디스크를 그 노드에 붙인다.</p>
            <p>노드의 kubelet은 디스크를 한 번 포맷·마운트한 뒤 Pod마다 그 마운트를 Pod의 디렉터리로 다시 묶는다. 마지막으로 PVC가 지워지면 디스크를 지울지 남길지를 PV의 reclaimPolicy가 정한다.</p>
            <p>이 칸들은 세 프로세스에 흩어져 있다. PV 컨트롤러와 attach-detach 컨트롤러는 kube-controller-manager 안에 있고, 디스크를 실제로 만들고 붙이는 CSI 호출은 스토리지 벤더가 배포한 sidecar(external-provisioner, external-attacher)가 맡으며, 마운트는 각 노드의 kubelet이 노드 플러그인을 불러 처리한다.</p>
            <p>그러니 똑같은 "볼륨 문제"라도 증거는 PVC 이벤트, VolumeAttachment 객체, Pod 이벤트, kubelet 로그 가운데 서로 다른 곳에 남는다.</p>
            <p>어떤 스토리지(블록·파일·오브젝트)를 고를지는 <a href="/cs/cloud/cloud-storage-database-selection#overview">클라우드 저장소 선택</a>의 주제이고, 디스크가 꽉 찼을 때의 inode·예약 블록 회계는 <a href="/cs/cloud/linux-disk-full-inode-deleted-files#overview">디스크 풀 장애</a>의 주제다. 여기서는 "PVC가 어떻게 컨테이너의 디렉터리가 되고 어디서 멈추는가"만 끝까지 본다.</p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 존 a에 만든 디스크는 존 c 노드의 Pod를 기다리게 한다</h2>
          <ImmediateBindingViz />
          <div className={prose}>
            <p>(가정) 클러스터는 존 a·b·c에 노드가 두 대씩이고, StorageClass fast는 volumeBindingMode를 적지 않아 기본값 Immediate다.</p>
            <p>20Gi RWO PVC를 만들자 PV 컨트롤러는 맞는 PV가 없는 것을 보고 곧장 프로비저닝을 시작했고, Pod 정보가 없는 external-provisioner는 임의의 존 a에 디스크를 만들었다. 몇 초 뒤 PV가 생기고 PVC는 Bound다.</p>
            <p>그다음 PostgreSQL Pod가 메모리 8Gi를 요청한다. 존 a의 두 노드는 남은 메모리가 4Gi씩이라 걸러지는데, 8Gi가 남은 노드는 존 c에만 있다. 하필 이 PV의 nodeAffinity가 존 a라서 존 c 노드까지 걸러진다.</p>
            <p>결국 여섯 노드가 전부 탈락하고 "0/6 nodes are available: 2 Insufficient memory, 4 node(s) didn't match PersistentVolume's node affinity" 이벤트가 남는다. 디스크는 이미 만들어졌고 PVC는 Bound라 되돌릴 길도 없다.</p>
            <p>StorageClass를 WaitForFirstConsumer로 바꾸면 순서가 뒤집힌다. PVC는 Pod가 생길 때까지 Pending으로 기다리고, 스케줄러가 메모리를 보고 존 c 노드를 먼저 고른 뒤 PVC에 그 노드를 적어 주면 그제야 external-provisioner가 존 c에 디스크를 만든다.</p>
            <p>"디스크 → Pod"였던 순서가 "Pod → 디스크"로 바뀌는 것, 이것이 첫 번째 메커니즘이다.</p>
          </div>
          <div id="paper-sc-binding-mode" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Storage Classes · Volume binding mode (website main, 2026-10-17 확인)" citeKey={1} href="https://kubernetes.io/docs/concepts/storage/storage-classes/#volume-binding-mode">
              <q>When unset, Immediate mode is used by default.</q> 같은 절은 Immediate에서 토폴로지 제약이 있는 스토리지가 Pod의 스케줄 조건을 모른 채 만들어져 "This may result in unschedulable Pods"라고 적고, WaitForFirstConsumer를 쓸 때 Pod spec에 nodeName을 쓰면 스케줄러가 우회되어 PVC가 pending에 남는다고 경고한다.
            </CitationBlock>
          </div>
        </section>

        <section id="names" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. 두 포인터, 네 단계의 상태, 노드 단위의 접근 모드</h2>
          <ShortExplainer spec={PVC_NAMES} />
          <div className={prose}>
            <p>앞에서 본 과정에 표준 이름을 붙이자. 사용자가 만드는 청구서가 PersistentVolumeClaim(PVC)이고, 실제 디스크를 가리키는 클러스터 자원이 PersistentVolume(PV)이다. 둘을 묶는 일을 바인딩이라 하는데, 컨트롤러 설계 주석은 이를 두 포인터로 정의한다.</p>
            <p>PV.spec.claimRef가 PVC를, PVC.spec.volumeName이 PV를 가리키고, API에 트랜잭션이 없어 두 번에 나눠 저장한다. 한쪽만 적으면 HA 컨트롤러 두 개가 같은 PV를 두 PVC에 묶어 데이터를 잃을 수 있기 때문이다.</p>
            <p>PV의 phase는 네 가지다. Available은 아직 어떤 PVC도 가리키지 않는 상태, Bound는 묶인 상태, Released는 PVC가 지워졌는데 디스크는 아직 정리하지 않은 상태, Failed는 자동 정리가 실패한 상태다. 핵심은 Released로, 데이터가 남아 있어 다른 PVC가 이 PV를 받을 수 없다.</p>
            <p>PV를 미리 만들어 두는 방식이 정적 프로비저닝이고, 맞는 PV가 없을 때 StorageClass가 가리키는 provisioner로 새로 만드는 방식이 동적 프로비저닝이다.</p>
            <p>storageClassName을 비운 PVC는 기본 클래스(주석 storageclass.kubernetes.io/is-default-class: "true")를 받지만, 빈 문자열 ""로 명시하면 동적 프로비저닝이 꺼진다.</p>
            <p>기본 클래스가 없는 클러스터에서 storageClassName 없이 만든 PVC는 "no persistent volumes available for this claim and no storage class is set"을 남기고 Pending에 머문다.</p>
            <p>흔히 오해하는 자리가 접근 모드다. ReadWriteOnce(RWO)는 "노드 하나가 읽고 쓸 수 있다"는 뜻이라 같은 노드의 Pod 여러 개가 동시에 쓸 수 있고, Pod 하나로 제한하려면 v1.29에서 stable이 된 ReadWriteOncePod(RWOP)를 써야 한다.</p>
            <p>게다가 문서가 못 박듯 접근 모드는 마운트 뒤의 쓰기 보호를 강제하지 않는다. RWO·ROX·RWX는 PVC와 PV를 맞추는 조건이자 어느 노드에 붙일 수 있는지의 제약일 뿐이며, Pod 단위로 실제 제약을 거는 것은 RWOP뿐이다.</p>
          </div>
          {code("pv-bind-design", "두 포인터와 두 단계 저장 (설계 주석)")}
          {code("pv-default-retain", "수동 PV의 기본 reclaimPolicy")}
          <div id="paper-access-modes" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Persistent Volumes · Access Modes (website main, 2026-10-17 확인)" citeKey={2} href="https://kubernetes.io/docs/concepts/storage/persistent-volumes/#access-modes">
              <q>ReadWriteOnce access mode still can allow multiple pods to access (read from or write to) that volume when the pods are running on the same node.</q> 같은 절은 ReadWriteOncePod를 v1.29 stable로 표시하고 CSI 볼륨과 csi-provisioner v3.0.0+, csi-attacher v3.3.0+가 필요하다고 적는다. 접근 모드가 마운트 뒤 쓰기 보호를 강제하지 않는다는 주의도 같은 절에 있다.
            </CitationBlock>
          </div>
        </section>

        <section id="wffc" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. WaitForFirstConsumer: 스케줄러가 PVC에 노드 이름을 적어 주는 약속</h2>
          <ShortExplainer spec={PVC_WFFC} />
          <div className={prose}>
            <p>3절에서 순서를 뒤집은 장치는 어떻게 움직일까? PV 컨트롤러는 묶이지 않은 PVC를 볼 때마다 StorageClass의 volumeBindingMode를 읽는다.</p>
            <p>WaitForFirstConsumer인데 PVC에 아직 노드 이름이 없으면 Normal 이벤트 "waiting for first consumer to be created before binding"만 남기고 아무것도 만들지 않는다. 오류가 아니라 설계된 대기다.</p>
            <p>스케줄러 쪽에서는 volumebinding 플러그인이 일한다. 필터 단계에서 노드마다 Pod의 모든 PVC를 검사해, 이미 묶인 PV의 nodeAffinity가 맞는지, 묶이지 않은 PVC에 그 노드에서 쓸 수 있는 PV가 있는지, 저장 용량이 충분한지를 본다.</p>
            <p>점수까지 매겨 노드를 고르면 Reserve 단계에서 동적 프로비저닝 대상 PVC에 주석 volume.kubernetes.io/selected-node = 노드 이름을 쓴다. 이 주석을 본 external-provisioner가 그 노드의 존에 디스크를 만들고, PV 컨트롤러가 그 PV를 PVC에 묶는다.</p>
            <p>nodeName 함정은 이 구조에서 나온다. Pod spec에 spec.nodeName을 직접 적으면 스케줄러가 그 Pod를 아예 보지 않으니 Reserve 단계가 없고 주석도 생기지 않는다.</p>
            <p>그 결과 PVC는 WaitForFirstConsumer 이벤트만 되풀이하며 영원히 Pending이고, Pod는 ContainerCreating에서 볼륨을 기다린다. 특정 노드에 고정하려면 nodeSelector kubernetes.io/hostname을 써서 스케줄러를 거쳐야 한다.</p>
          </div>
          {code("pv-wffc-event", "WaitForFirstConsumer 이벤트 문구")}
          {code("sched-volume-reasons", "스케줄러가 노드를 거르는 네 가지 이유")}
          {code("sched-assume-selected-node", "selected-node 주석을 쓰는 곳")}
        </section>

        <section id="csi-path" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. 만들고, 붙이고, 노드에 한 번 마운트하고, Pod마다 다시 묶는 디스크</h2>
          <VolumeStaircaseViz />
          <div className={prose}>
            <p>PVC가 Bound가 된 뒤의 세 계단은 CSI(Container Storage Interface) 명세의 네 상태로 설명된다. CreateVolume을 거치면 CREATED, ControllerPublishVolume이면 NODE_READY, NodeStageVolume이면 VOL_READY, NodePublishVolume이면 PUBLISHED다.</p>
            <p>앞의 두 호출은 컨트롤러 플러그인이, 뒤의 두 호출은 각 노드에서 도는 노드 플러그인이 받는다.</p>
            <p>Kubernetes는 이 호출을 직접 하지 않고 객체와 sidecar를 거친다. PVC가 생기면 external-provisioner가 StorageClass의 parameters를 CreateVolumeRequest.parameters에 담아 CreateVolume을 부른 뒤 PV 객체를 만든다.</p>
            <p>Pod가 노드에 묶이면 attach-detach 컨트롤러가 VolumeAttachment 객체를 만들고, external-attacher가 그 객체를 보고 ControllerPublishVolume을 불러 status.attached를 true로 바꾼다. NFS처럼 붙인다는 개념이 없는 드라이버는 CSIDriver 객체에 attachRequired: false를 적어 이 계단을 통째로 건너뛴다.</p>
          </div>
          <StagePublishViz />
          <div className={prose}>
            <p>노드에서는 kubelet이 두 번 마운트한다. MountDevice는 NodeStageVolume을 불러 디스크를 포맷한 뒤 노드 전역 staging 경로에 한 번 마운트하고, SetUpAt은 Pod마다 NodePublishVolume을 불러 그 staging 경로를 Pod의 volumes 디렉터리에 bind mount한다.</p>
            <p>같은 노드의 Pod 두 개가 같은 PV를 쓰면 stage는 한 번, publish는 두 번이다. RWO가 Pod 단위가 아니라 노드 단위인 이유가 이 두 겹 구조에 있다. bind mount 자체가 커널에서 무엇인지는 <a href="/cs/cloud/linux-vfs-mount-page-cache-fsync#overview">VFS·mount 글</a>에서 볼 수 있다.</p>
            <p>해제는 역순이다. Pod가 사라지면 NodeUnpublish, 그 노드의 마지막 Pod까지 사라지면 NodeUnstage, 이어 ControllerUnpublish로 노드에서 떼고, PVC가 지워질 때 reclaimPolicy가 Delete면 DeleteVolume을 부른다. 8절의 "6분"은 이 역순에서 ControllerUnpublish 앞에 끼는 대기 시간이다.</p>
          </div>
          {code("csi-spec-lifecycle", "CSI 명세 Figure 6")}
          {code("csi-attach-va", "VolumeAttachment를 만드는 Attach")}
          {code("csi-node-stage", "NodeStageVolume 호출 (MountDevice)")}
          {code("csi-node-publish", "NodePublishVolume 호출 (SetUpAt)")}
        </section>

        <section id="controller-source" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 원문은 PV를 찾고, 없으면 기다리거나 만들고, 찾으면 네 번 저장한다</h2>
          <ShortExplainer spec={PVC_SOURCE} />
          <div className={prose}>
            <p>묶이지 않은 PVC를 처리하는 본체는 Kubernetes v1.37.1 pkg/controller/volume/persistentvolume/pv_controller.go의 syncUnboundClaim(332행부터)이다.</p>
          </div>
          <SyncUnboundBranchViz />
          <div className={prose}>
            <p>338행은 StorageClass에서 WaitForFirstConsumer 여부를 읽고, 344행은 이미 있는 Available PV 가운데 용량·접근 모드·클래스가 맞는 것을 찾는다. 3절의 Immediate 사례는 여기서 PV를 못 찾고 아래로 내려간다.</p>
            <p>354~363행은 PVC에 storageClassName이 없으면 기본 클래스를 채우고 sync를 다시 시작한다. 그다음에 오는 switch는 세 갈래다.</p>
            <p>366~370행은 WaitForFirstConsumer인데 노드 주석이 없으면 이벤트만 남긴다. 371~380행은 클래스가 있을 때 provisionClaim으로 비동기 프로비저닝을 시작하고, 381~382행은 둘 다 아닐 때 FailedBinding "no persistent volumes available for this claim and no storage class is set"을 남긴다.</p>
            <p>PVC가 Pending에 머무는 세 가지 이유가 바로 이 세 줄이다. 차례로 5절의 설계된 대기, 3절의 동적 프로비저닝, 4절의 기본 클래스 없는 PVC에 대응한다.</p>
          </div>
          <BindWritesViz />
          <div className={prose}>
            <p>PV를 찾았거나 만들었으면 1095행의 bind가 네 번 저장한다. 순서는 PV.spec.claimRef(1105행), PV phase Bound(1111행), PVC.spec.volumeName과 bind-completed 주석(1117행), PVC phase Bound(1123행)다.</p>
            <p>어느 저장이 실패해도 함수는 그냥 돌아가고 다음 syncClaim이 남은 단계를 잇는다. 4절의 "두 포인터"가 실제로는 네 번의 API 쓰기이기 때문에 kubectl get pv와 get pvc의 STATUS가 몇 초 어긋나 보이기도 한다.</p>
            <p>PVC가 지워지면 syncVolume(563행)은 PV의 claimRef가 가리키는 PVC를 찾지 못하고, 672~681행에서 phase를 Released로 바꾼 뒤 682행의 reclaimVolume을 부른다.</p>
            <p>reclaimVolume(1181행)은 Retain이면 로그 한 줄로 끝내고, Delete면 deleteVolumeOperation을 예약해 CSI DeleteVolume으로 실제 디스크를 지운다.</p>
          </div>
          {code("pv-sync-unbound", "syncUnboundClaim 원문")}
          {code("pv-bind", "bind의 네 번 저장")}
          {code("pv-released", "Released로 바꾸는 곳")}
          {code("pv-reclaim-policy", "reclaimVolume 세 갈래")}
          {code("sched-find-pod-volumes", "FindPodVolumes 네 가지 불리언")}
        </section>

        <section id="node-failure" data-teach-level="5" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 노드가 죽으면 unhealthy 판정 뒤 6분을 더 기다려야 떨어지는 디스크</h2>
          <NodeFailureVolumeClockViz />
          <div className={prose}>
            <p>1절의 두 번째 사건을 보자. (가정) worker-a에서 StatefulSet의 PostgreSQL Pod가 돌던 중에 kubelet이 멈췄다.</p>
            <p>50초 뒤 node lifecycle 컨트롤러가 Ready를 Unknown으로 바꾸고 unreachable taint를 단다. 모든 Pod가 기본으로 가진 toleration 300초가 지나면 Pod 삭제가 요청되지만, kubelet이 종료를 확인해 주지 못하니 Pod는 Terminating에 남고 StatefulSet 컨트롤러는 같은 이름의 새 Pod를 만들지 않는다.</p>
            <p>Kubernetes 문서(Force Delete StatefulSet Pods)가 드는 대로 kubelet이 돌아오거나, Node 객체를 지우거나, Pod를 강제 삭제해야 옛 Pod가 사라진다. Node에 out-of-service taint를 달아도 Pod가 강제 삭제된다.</p>
            <p>(가정) 운영자가 worker-a의 전원이 꺼진 것을 확인하고 t ≈ 350 s에 옛 Pod를 강제 삭제하면, 그제야 StatefulSet 컨트롤러가 새 Pod를 만들고 스케줄러가 worker-b에 배치한다. 살아 있을 수 있는 노드에서 이렇게 지우면 같은 이름의 Pod 둘이 같은 데이터를 쓸 위험이 있다.</p>
            <p>이 시계는 <a href="/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready#overview">Pod가 Node에 오르기까지</a>에 있고, 여기서는 그다음에 디스크가 따라오는 시계만 본다.</p>
            <p>attach-detach 컨트롤러는 desired state(어느 노드에 어떤 볼륨이 있어야 하나)와 actual state(실제로 어디에 붙어 있나)를 비교한다. 새 Pod 때문에 desired는 worker-b인데 actual은 "worker-a에 attach, 아직 mount 중"이다.</p>
            <p>MountedByNode는 노드가 자기 status에 보고하는 값이라, 죽은 worker-a의 마지막 보고가 그대로 남아 있다.</p>
            <p>컨트롤러는 마운트 중인 볼륨을 떼지 않으니 detach를 건너뛰고, worker-b의 새 Pod에는 FailedAttachVolume "Multi-Attach error … Volume is already exclusively attached to one node, waiting on detach before it can be attached to another node"가 남는다.</p>
            <p>이 교착을 푸는 것이 ReconcilerMaxWaitForUnmountDuration 6분인데, 조건이 하나 더 붙는다. 코드의 조건식이 forceDetach = !isHealthy && 6분 경과 && 기능 플래그 미차단이라 노드가 Ready가 아니어야 한다.</p>
            <p>건강한 노드에서는 unmount가 끝나지 않아도 6분이 지났다고 강제로 떼지 않는다. 그래서 "Multi-Attach는 6분 지나면 저절로 풀린다"는 반만 맞고, 노드는 살아 있는데 Pod가 둘인 경우(RWO PVC를 replicas 2 Deployment가 쓰는 경우)에는 영원히 풀리지 않는다.</p>
            <p>아래 의사코드는 reconciler.go 165~300행의 detach 결정을 한 줄씩 펼친 것이고, 줄마다 worker-a 사례의 값을 설명에 적었다.</p>
          </div>
          <AlgorithmBlock
            title="attach-detach 컨트롤러가 볼륨 하나를 뗄지 정하는 순서 (100 ms마다)"
            input={[
              "attached = {volume: pv-pg, node: worker-a, MountedByNode: true (마지막 보고)}",
              "desired = {volume: pv-pg, node: worker-b} (옛 Pod 강제 삭제 뒤의 새 Pod)",
              "maxWaitForUnmountDuration = 6 min, disableForceDetachOnTimeout = false",
              "worker-a Ready 조건 = Unknown",
            ]}
            steps={[
              { code: "if desired.has(volume, node): continue", note: "옛 Pod 객체가 지워져 worker-a에는 이 볼륨이 있어야 할 이유가 없으니 아래로 내려간다. Terminating으로 남아 있는 동안에는 여기서 걸려 6분 시계가 시작하지 않는다." },
              { code: "elapsed = SetDetachRequestTime(volume, node)", note: "처음 보는 순간의 detach 요청 시각을 기록한다. 옛 Pod가 지워진 t ≈ 350 s(가정)가 출발점이다." },
              { code: "expired = elapsed > 6 min", note: "t ≈ 350 s + 360 s = 710 s가 돼야 참이 된다. 그때까지는 아래 줄에서 매번 건너뛴다." },
              { code: "isHealthy = nodeReady(node)", note: "worker-a는 Unknown이라 false다. 건강한 노드였다면 true여서 forceDetach는 영원히 false다." },
              { code: "forceDetach = !isHealthy && expired && !disableForceDetachOnTimeout", note: "세 조건이 모두 참이 되는 t ≈ 710 s부터 true다." },
              { code: "if MountedByNode && !forceDetach && !hasOutOfServiceTaint: continue", note: "710 s 전에는 '아직 마운트 중'이라 건너뛰고, 그동안 새 Pod에는 Multi-Attach 경고가 뜬다. out-of-service taint가 있으면 이 줄을 곧장 통과한다." },
              { code: "verifySafeToDetach = !expired && !hasOutOfServiceTaint; DetachVolume(volume, verifySafeToDetach)", note: "강제 detach에서는 안전 확인을 생략하고 떼어 낸다. 로그에는 'maxWaitForUnmountDuration expired, force detaching'이 남는다." },
            ]}
            repeatUntil="actual state에서 worker-a의 attach가 사라지면 다음 reconcile이 worker-b에 attach를 시작한다."
            output="worker-b에 VolumeAttachment가 만들어지고 external-attacher가 붙인 다음, kubelet이 NodeStage·NodePublish를 마치면 Pod가 Running이 된다."
          />
          <CalculationWalkthrough
            title="노드 장애부터 새 Pod가 디스크를 쓰기까지"
            question="운영자가 toleration이 끝나자마자 옛 Pod를 강제 삭제해도 PostgreSQL Pod가 다른 노드에서 디스크를 다시 쓰기까지 얼마나 걸릴까?"
            scope="kube-controller-manager·kube-apiserver admission·attach-detach 컨트롤러의 v1.37.1 기본값을 더한다. 옛 Pod를 t ≈ 350 s에 강제 삭제한다고 가정하고, 스케줄·이미지 pull·드라이버의 attach 시간은 α로 두며, 실측이 아니다."
            steps={[
              { label: "NotReady 판정", expression: "NodeMonitorGracePeriod", result: "50 s", reason: "Lease 갱신이 끊긴 뒤 Ready를 Unknown으로 바꾸기까지의 시간이다(v1.32부터 50 s)." },
              { label: "삭제 요청·강제 삭제", expression: "50 + DefaultTolerationSeconds 300", result: "≈ 350 s", reason: "기본 toleration이 끝나면 삭제가 요청되어 Pod가 Terminating이 된다. 새 Pod는 (가정) 운영자가 이때 옛 Pod를 강제 삭제해서 생긴다." },
              { label: "detach 대기", expression: "350 + ReconcilerMaxWaitForUnmountDuration 360", result: "≈ 710 s", reason: "옛 Pod가 지워져 worker-a가 desired state에서 빠진 시각부터 6분이며, 이 시점에 강제 detach하려면 노드가 unhealthy여야 한다." },
              { label: "다시 붙이기", expression: "710 + α", result: "≈ 12 min + α", reason: "worker-b에 attach, NodeStage, NodePublish가 끝나야 Pod가 Running이다. α는 드라이버마다 다르다." },
            ]}
            conclusion="350초에 바로 강제 삭제해도 새 Pod가 디스크를 쓰기까지 노드 장애 뒤 약 12분이 걸리고, 아무도 손대지 않으면 StatefulSet Pod는 옛 노드가 돌아올 때까지 넘어가지 않는다. 뒤의 6분은 out-of-service taint로 없앨 수 있다."
            caveats={["강제 삭제가 350초보다 늦으면 뒤의 시각도 그만큼 밀린다.", "건강한 노드에서 unmount가 끝나지 않는 경우(RWO를 Pod 둘이 쓰는 경우)는 이 계산에 들어 있지 않으며 영원히 기다린다."]}
          />
          {code("adc-six-minutes", "6분 기본값과 주석")}
          {code("adc-force-detach", "forceDetach 조건식")}
          {code("adc-multi-attach", "Multi-Attach 이벤트 두 문구")}
        </section>

        <section id="reclaim-protection" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. PVC를 지워도 디스크가 남을지는 PV를 누가 만들었는지에 달렸다</h2>
          <ReclaimPathsViz />
          <div className={prose}>
            <p>같은 PV라도 기본값이 갈리는 자리가 있다. 관리자가 직접 만든 PV는 reclaimPolicy를 비우면 Retain이고(core/v1 defaults.go 328~330행), StorageClass가 동적으로 만든 PV는 클래스의 reclaimPolicy를 따르되 클래스에 적지 않으면 Delete다.</p>
            <p>그래서 동적 프로비저닝 환경에서 PVC를 지우면 대개 디스크도 사라지고, 정적 PV를 쓰는 환경에서는 PV가 Released로 남는다.</p>
            <p>Retain 뒤의 Released PV는 재사용할 수 없다. 문서의 절차는 PV 객체 삭제(백엔드 디스크는 남음) → 데이터 정리 → 디스크 삭제이거나, 같은 디스크를 가리키는 PV를 새로 만드는 것이다.</p>
            <p>데이터를 지키려고 Retain을 골랐다면 "Released PV가 쌓이는 것"이 정상 상태이니, 이것을 지우는 운영 절차가 따로 있어야 한다.</p>
            <p>삭제 쪽에는 보호 장치가 둘 있다. Pod가 쓰는 PVC는 지워도 finalizer kubernetes.io/pvc-protection 때문에 Terminating에 머물다가 마지막 Pod가 사라져야 실제로 지워지고, PVC가 묶인 PV도 kubernetes.io/pv-protection으로 같은 보호를 받는다.</p>
            <p>"PVC가 Terminating에서 안 움직인다"면 kubectl describe pvc의 Used By에 Pod가 남아 있다는 뜻이다.</p>
            <p>StatefulSet에는 한 겹이 더 있다. volumeClaimTemplates가 Pod마다 PVC를 만드는데, persistentVolumeClaimRetentionPolicy의 기본값이 whenDeleted: Retain, whenScaled: Retain이라 StatefulSet을 지우거나 줄여도 PVC는 남는다.</p>
            <p>다시 늘리면 같은 이름의 PVC가 같은 데이터로 붙는다. 이 기능(StatefulSetAutoDeletePVC)은 v1.32에서 stable이 됐고, 지우고 싶으면 whenDeleted: Delete를 명시해야 한다.</p>
          </div>
          <div id="paper-retain" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Persistent Volumes · Reclaiming / Retain (website main, 2026-10-17 확인)" citeKey={3} href="https://kubernetes.io/docs/concepts/storage/persistent-volumes/#retain">
              <q>But it is not yet available for another claim because the previous claimant's data remains on the volume.</q> 같은 절은 관리자가 PV를 지우고(외부 디스크는 남음) 데이터를 정리한 뒤 디스크를 지우거나 같은 디스크로 새 PV를 만들라고 적는다. Storage Classes 문서는 클래스에 reclaimPolicy를 적지 않으면 Delete라고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. PVC가 Bound여도 데이터 복구와 중복 쓰기는 보장되지 않는다</h2>
          <ShortExplainer spec={PVC_LIMITS} />
          <div className={prose}>
            <p>PVC의 <code>Bound</code>는 PVC와 PV 객체가 서로를 가리킨다는 뜻이다. 백엔드 디스크가 건강한지, 파일시스템이 손상되지 않았는지, 백업에서 복원할 수 있는지까지는 이 상태에 담기지 않는다.</p>
            <p>RWO도 한 Pod만 쓸 수 있다는 뜻이 아니라 한 노드에만 붙을 수 있다는 뜻이다. 같은 노드의 여러 Pod가 같은 볼륨을 publish할 수 있고, 분단된 옛 노드의 실제 쓰기가 멈췄는지는 Kubernetes 객체만으로 확인할 수 없다.</p>
            <p><code>reclaimPolicy: Retain</code>도 백업은 아니다. PVC를 지운 뒤 외부 디스크를 남겨 둘 뿐이라 잘못된 쓰기와 파일 손상은 그대로 남는다. <code>Delete</code>는 객체 삭제를 백엔드 삭제까지 전파하므로 복원 경로가 따로 없으면 손실이 확정된다.</p>
            <p>바인딩 모드·접근 모드·reclaimPolicy는 이 메커니즘의 동작을 고르는 API다. 실제 스토리지 제품, 복제 수, 스냅샷·백업·복구 목표를 고르는 일은 <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes 운영</a>의 실무 판단으로 넘긴다.</p>
            <p>여기 나온 시간 수치는 v1.37.1 기본값을 더한 것이고 실제 클러스터를 돌려 잰 값이 아니다. 드라이버의 attach·stage 시간, StatefulSet의 옛 Pod를 지우는 시점, 클라우드 쪽 API 지연은 환경마다 다르다.</p>
            <p>Pod가 Running이 된 뒤 종료될 때 디스크와 연결이 어떤 순서로 정리되는지는 <a href="/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#overview">Pod 종료와 rollout</a>에서 이어진다.</p>
          </div>
          <KubernetesMapReturn current="storage" />
          <ContentBoundary article="kubernetes-pvc-pv-storageclass-csi" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 같은 사례로 다음 경계 예상해 보기</h2>
          <ShortExplainer spec={PVC_REVIEW} />
          <div className={prose}>
            <p>3절의 클러스터에서 StorageClass를 WaitForFirstConsumer로 바꾼 뒤 Pod spec에 spec.nodeName: worker-c1을 직접 적으면 PVC와 Pod는 각각 어떤 상태에 머무를까? (답: 5절)</p>
            <p>8절에서 worker-a가 죽지 않고 살아 있는데, 같은 RWO PVC를 쓰는 Deployment의 replicas를 2로 올려 두 번째 Pod가 worker-b에 갔다면 6분 뒤 무슨 일이 일어날까? (답: 8절)</p>
            <p>관리자가 직접 만든 PV와 StorageClass가 만든 PV를 모두 reclaimPolicy 없이 두고 PVC를 지우면, 두 PV의 phase와 백엔드 디스크는 어떻게 달라질까? (답: 9절)</p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={kubernetesStorageTrees}
        projectMetas={{
          kubernetes: { id: "kubernetes", label: "Kubernetes v1.37.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          "csi-spec": { id: "csi-spec", label: "CSI 명세 (master, 2026-10-17)", badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700" },
        }}
      />
    </>
  );
}
