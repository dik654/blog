import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import StackPathViz from "./linux-vfs-mount-page-cache-fsync/viz/StackPathViz";
import VfsObjectsViz from "./linux-vfs-mount-page-cache-fsync/viz/VfsObjectsViz";
import MountTreeViz from "./linux-vfs-mount-page-cache-fsync/viz/MountTreeViz";
import MountPropagationViz from "./linux-vfs-mount-page-cache-fsync/viz/MountPropagationViz";
import OverlayStackViz from "./linux-vfs-mount-page-cache-fsync/viz/OverlayStackViz";
import CopyUpViz from "./linux-vfs-mount-page-cache-fsync/viz/CopyUpViz";
import ExpiryWindowViz from "./linux-vfs-mount-page-cache-fsync/viz/ExpiryWindowViz";
import DirtyableMemoryViz from "./linux-vfs-mount-page-cache-fsync/viz/DirtyableMemoryViz";
import DataModeViz from "./linux-vfs-mount-page-cache-fsync/viz/DataModeViz";
import BlockQueueViz from "./linux-vfs-mount-page-cache-fsync/viz/BlockQueueViz";
import WritePathViz from "./linux-vfs-mount-page-cache-fsync/viz/WritePathViz";
import DirtyThresholdViz from "./linux-vfs-mount-page-cache-fsync/viz/DirtyThresholdViz";
import { codeRefs } from "./linux-vfs-mount-page-cache-fsync/codeRefs";
import { linuxVfsWriteTrees } from "./linux-vfs-mount-page-cache-fsync/fileTree";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  VFS_ANSWERS,
  VFS_DIRTY,
  VFS_FSYNC,
  VFS_OVERLAY,
  VFS_OVERVIEW,
  VFS_REVIEW,
  VFS_SOURCE,
} from "./linux-vfs-mount-page-cache-fsync/viz/sections.shorts";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function LinuxVfsMountPageCacheFsyncArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. write()는 성공했는데 정전 뒤 파일은 왜 비었을까</h2>
          <ShortExplainer spec={VFS_OVERVIEW} />
          <div className={prose}>
            <p>
              (가정) 16 GiB 서버에서 앱이 100 MiB 로그를 write()로 쓰고 "저장 완료"를 찍었는데, 20초 뒤 정전이 났고 재부팅해 보니 비어 있는 파일. 같은 서버의 다른 앱은 컨테이너 이미지 안의 파일에 한 줄을 덧붙이느라 1초를 썼다. 세 번째 앱은 디스크 공간이 충분한데도 쓸 때마다 수십 ms씩 멈췄다.
            </p>
            <p>
              세 사건은 결국 한 가지를 묻는다. 프로그램이 쓴 바이트는 어떤 길로 디스크에 닿고, 그 길의 어디에서 멈출까?
            </p>
            <p>
              답부터 말하면 write()는 디스크가 아니라 page cache에 적고 돌아온다. 디스크로 가는 주된 때는 flusher가 30초 넘은 dirty page를 쓸 때, dirty 합계가 가용 메모리의 10%를 넘을 때, 그리고 앱이 fsync()를 부를 때다.
            </p>
            <p>
              fsync()는 데이터 writeback과 저널 commit, 장치 캐시 flush를 모두 기다리고서야 돌아온다. 그보다 앞에는 경로 이름을 inode로 바꾸는 VFS와 그 경로를 맡을 파일시스템을 정하는 mount 표가 있다. 컨테이너 이미지라면 overlayfs가 lower layer의 파일을 처음 쓸 때 통째로 복사(copy_up)한다.
            </p>
            <p>
              <a href="/cs/cloud/linux-disk-full-inode-deleted-files#overview">디스크 가득 참·inode·지운 파일</a>은 "한 mount 안의 inode 회계"로 범위를 좁히면서 VFS와 mount, page cache, fsync를 당연한 바닥으로 두었다. 여기서는 그 바닥을 Linux v6.12 원문으로 쌓아 올린다.
            </p>
            <p>
              page cache가 메모리 장부에서 차지하는 자리는{" "}
              <a href="/cs/cloud/linux-memory-page-cache-oom#small-case">메모리 글</a>에서 다뤘으므로 이번에는 그 cache에 적힌 dirty page가 디스크로 내려가는 쪽을 본다. Kubernetes의 PVC mount와 emptyDir·이미지 layer가 이 위에 놓이는 모습은 <a href="/cs/cloud/kubernetes-pvc-pv-storageclass-csi#overview">PVC·PV·StorageClass·CSI</a>에서 이어진다.
            </p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 이름에서 장치까지 여섯 칸</h2>
          <StackPathViz />
          <div className={prose}>
            <p>
              바깥에서 보면 길은 여섯 칸이다. 프로그램이 "/var/log/app.log"라는 이름으로 open()을 부르면 커널은 이름을 조각내 inode를 찾고, 그 경로가 어느 파일시스템에 속하는지는 mount 표를 보고 정한다.
            </p>
            <p>
              write()는 그 inode의 page cache에 바이트를 적고 dirty 표시를 남긴다. 나중에 커널 스레드가 dirty page를 블록 층으로 내려보내면, 블록 층이 장치에 요청을 보내고 장치가 완료를 알린다.
            </p>
          </div>
          <div className={prose}>
            <p>
              첫 두 칸을 맡는 것이 VFS(Virtual File System)다. ext4, xfs, tmpfs, overlay, nfs는 코드가 전부 다른데도 프로그램이 똑같은 open/read/write를 쓸 수 있는 것은 이 층 덕분이다.
            </p>
            <p>
              셋째 칸 mount에는 컨테이너 볼륨과 이미지 layer가 걸린다. 넷째·다섯째 칸은 page cache와 writeback인데, 1절의 정전이 바로 이 사이에서 났다. 여섯째 칸의 블록 층과 장치는 iostat가 들여다보는 곳이다.
            </p>
            <p>
              내려가는 순서는 이름(3절), mount(4절), overlay(5절), dirty page(6절), fsync(7절), 장치(9절)다. 칸마다 "어디서 멈추는가"를 표시해 가며 내려가 보자.
            </p>
          </div>
        </section>

        <section id="vfs-objects" data-teach-level="0" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 경로 하나가 dentry 넷, 파일 inode 하나, file 하나로</h2>
          <VfsObjectsViz />
          <div className={prose}>
            <p>
              open("/var/log/app.log")이 들어오면 커널은 경로를 "/", "var", "log", "app.log" 네 조각으로 나누고 조각마다 dentry(directory entry)를 찾는다. dentry는 이름 하나와 그 이름이 가리키는 inode의 쌍이며, RAM에만 있고 디스크에는 저장되지 않는다. 다음 조회를 빠르게 하려고만 존재하는 것이다.
            </p>
            <p>
              이 dentry들의 모음이 dcache다. "/", "var", "log"의 dentry도 각자 디렉터리 inode를 가리키지만, 위 그림과 이 절에서는 app.log 파일의 inode만 따라간다.
            </p>
          </div>
          <div className={prose}>
            <p>
              조각마다 먼저 lookup_fast가 dcache를 본다. 네 조각이 모두 cache에 있으면 디스크를 한 번도 읽지 않고 inode까지 이어진다. 빠진 조각이 있으면 lookup_slow가 그 파일시스템의 lookup()을 불러 디스크에서 디렉터리를 읽고, 새 dentry를 cache에 넣는다.
            </p>
            <p>
              파일이 수백만 개인 디렉터리에서 ls가 느린 까닭도 이 느린 경로가 이름마다 불리기 때문이다.
            </p>
            <p>
              inode는 파일 그 자체로, 크기·권한·시각·데이터 블록 위치를 들고 있다. 디스크에 있는 것을 메모리로 복사해 쓰다가 바뀌면 되쓴다. 하드 링크처럼 여러 dentry가 한 inode를 가리킬 수도 있고, 이름이 다 지워져도 누군가 열어 둔 동안에는 inode가 남는다.
            </p>
            <p>
              디스크 글에서 "지운 파일이 공간을 안 돌려주는" 사건을 만든 재료가 바로 이 둘이었다.
            </p>
            <p>
              open()이 마지막으로 하는 일은 file 구조 하나를 만드는 것이다. 이 구조는 dentry를 가리키고 inode에서 가져온 file_operations(그 파일시스템의 read·write·fsync 함수 표)를 채운 채 프로세스의 fd 표에 들어간다.
            </p>
            <p>
              그 뒤 write(fd, …)는 fd로 file을 찾아 그 표의 write를 부르니, 어느 파일시스템 코드가 실행될지는 이 순간 이미 정해진 셈이다. VFS를 "switch"라고 부르는 것도 그래서다.
            </p>
          </div>
          {code("vfs-overview", "VFS 개요와 dcache")}
          {code("vfs-inode-file", "dentry → inode → file")}
          {code("dcache-lookup", "lookup_fast와 lookup_slow")}
        </section>

        <section id="mount" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. 어느 dentry에 어느 파일시스템이 얹혔나: mount 표</h2>
          <MountTreeViz />
          <div className={prose}>
            <p>
              경로를 따라가다 다른 파일시스템이 얹힌 dentry를 만나면 커널은 그 지점에서 얹힌 파일시스템의 루트 dentry로 갈아탄다. 어느 dentry 위에 무엇이 얹혔는지 적어 둔 것이 mount 표인데, path-lookup 문서는 이 표가 dcache와 밀접하게 엮여 있다고 적는다.
            </p>
            <p>
              예컨대 /var/log가 별도 파티션이면 "log" 조각에서 ext4의 다른 superblock으로 넘어간다.
            </p>
          </div>
          <div className={prose}>
            <p>
              bind mount는 파일시스템을 새로 만들지 않고 같은 dentry 트리를 다른 지점에서 한 번 더 보이게 하는 mount다. mount --bind /data/logs /srv/app/logs를 부르면 커널의 do_loopback이 원본 mount 구조를 clone_mnt로 복제해 새 지점에 접붙인다.
            </p>
            <p>
              데이터는 한 벌인데 이름이 둘인 셈이다. 컨테이너 런타임이 호스트 디렉터리를 컨테이너 안에 보여 주는 "볼륨"이 정확히 이것이라, 볼륨에 쓰는 속도는 호스트 파일시스템 속도 그대로다.
            </p>
            <p>
              기본 bind는 그 디렉터리만 옮겨 올 뿐 아래의 서브마운트는 따라오지 않는다. MS_REC(mount --rbind)를 주어야 재귀로 따라온다. 그 뒤에 호스트에서 새로 마운트한 것이 컨테이너 안에도 나타날지는 전파 유형이 정한다.
            </p>
          </div>
          <MountPropagationViz />
          <div className={prose}>
            <p>
              shared면 양방향으로 건너가고 private이면 끊기며, slave면 호스트에서 컨테이너로 한 방향만 흐른다. 컨테이너 런타임의 기본은 private이고, Kubernetes volumeMount의 mountPropagation: HostToContainer가 slave다.
            </p>
            <p>
              프로세스는 저마다 mount namespace 하나에 속해 그 namespace의 mount 표를 본다. 컨테이너가 자기만의 "/"를 갖는 것은 새 mount namespace에서 pivot_root로 루트를 바꿨기 때문이다.
            </p>
            <p>
              namespace 전체 그림은 <a href="/cs/cloud/linux-containers-cgroup-namespace#overview">컨테이너는 cgroup과 namespace다</a>에 있으니, 여기서는 프로세스마다 mount 표가 다를 수 있다는 사실만 가져다 쓴다.
            </p>
          </div>
          {code("mount-bind-man", "mount(2): bind mount")}
          {code("mount-propagation-man", "mount_namespaces(7): 전파 유형")}
          {code("do-loopback", "do_loopback: 복제해서 접붙이기")}
        </section>

        <section id="overlayfs" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. lower의 파일을 처음 고치면 통째로 복사된다: overlayfs</h2>
          <ShortExplainer spec={VFS_OVERLAY} />
          <div className={prose}>
            <p>
              컨테이너 이미지는 layer 여러 장을 겹친 것이고, 커널에서 이 겹침을 구현하는 파일시스템이 overlayfs다. mount -t overlay overlay -olowerdir=/l1:/l2:/l3,upperdir=/u,workdir=/w /merged처럼 읽기 전용 lower 여러 개와 쓰기 가능한 upper 하나를 합쳐 /merged 하나로 보여 준다.
            </p>
          </div>
          <OverlayStackViz />
          <div className={prose}>
            <p>
              lowerdir은 오른쪽이 가장 아래 layer이고 왼쪽이 가장 위다. 그래서 이미지의 base layer가 오른쪽 끝에, 마지막 RUN의 layer가 왼쪽 끝에 온다.
            </p>
            <p>
              같은 이름이 여러 layer에 있으면 위쪽이 보이는데, 디렉터리끼리는 합쳐지지만 파일은 위쪽이 아래쪽을 가린다. 컨테이너가 실행 중에 만드는 변경은 모두 upper에만 적힌다. 컨테이너를 지울 때 upper만 지우고 lower는 다른 컨테이너와 계속 나눠 쓸 수 있는 까닭이다.
            </p>
            <p>
              1절의 두 번째 사건은 여기서 난다. lower에 있는 100 MiB 파일에 한 줄을 덧붙이려고 쓰기 모드로 열면, overlayfs는 그 파일부터 upper로 복사한다.
            </p>
          </div>
          <CopyUpViz />
          <div className={prose}>
            <p>
              이것이 copy_up이며, 부모 디렉터리 만들기 → 같은 메타데이터로 빈 파일 만들기 → 데이터 100 MiB 복사 → 확장 속성 복사 순서로 진행한다. 한 줄은 복사가 끝나야 적힌다. 그다음부터는 upper의 일반 파일이라 빠르다. 1초를 잡아먹은 것은 한 줄이 아니라 100 MiB 복사였다.
            </p>
            <p>
              그러니 자주 쓰는 데이터는 이미지 안이 아니라 볼륨(4절의 bind mount)에 둔다. 로그·DB 파일·캐시가 이미지 layer 위에 있으면 첫 쓰기마다 copy_up이 나고 upper가 커진다. 이미지를 빌드하며 큰 파일을 만들었다가 지워도 아래 layer에 남는 것도 같은 구조 때문이다.
            </p>
          </div>
          {code("overlay-layers", "upper·lower·workdir")}
          {code("overlay-multi-lower", "lower 여러 장 쌓기")}
          {code("overlay-copy-up", "copy_up 순서")}
          <div id="paper-overlayfs" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Linux v6.12 · Documentation/filesystems/overlayfs.rst · Non-directories (2026-10-17 확인)" citeKey={1} href="https://raw.githubusercontent.com/torvalds/linux/v6.12/Documentation/filesystems/overlayfs.rst">
              <q>the file is first copied from the lower filesystem to the upper filesystem (copy_up).</q> 같은 절은 쓰기 열기·메타데이터 변경·하드 링크 생성이 copy_up을 일으키고,
              읽기·쓰기로 열었어도 실제로 수정하지 않으면 복사가 불필요할 수 있으며, 복사가 끝난 뒤의 접근은 upper 파일로 바로 간다고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="dirty-pages" data-teach-level="3" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. dirty page는 30초·10%에서 내려가고, 앱은 20%에서 멈춘다</h2>
          <ShortExplainer spec={VFS_DIRTY} />
          <div className={prose}>
            <p>
              write()는 사용자 버퍼를 page cache의 page로 복사하고 그 page에 dirty 표시를 남기는 데까지만 한다. 메모리 글에서 본 page cache의 page 가운데 디스크 원본과 내용이 달라진 것이 dirty page다. 복사가 끝나면 write()는 바로 돌아온다. 1절의 앱이 "저장 완료"를 찍던 순간, 100 MiB는 전부 RAM에만 있었다.
            </p>
            <p>
              dirty page를 디스크로 내려보내는 계기는 셋이다. 첫째, 커널 flusher 스레드가 dirty_writeback_centisecs(기본 500 = 5초)마다 깨어나 dirty_expire_centisecs(기본 3,000 = 30초)보다 오래된 page를 쓴다. 그래서 가만히 두면 30~35초 사이에 써진다.
            </p>
          </div>
          <ExpiryWindowViz />
          <div className={prose}>
            <p>
              둘째, dirty 합계가 dirty_background_ratio(기본 10%)를 넘으면 flusher가 곧바로 쓰기 시작한다. 셋째, dirty 합계가 dirty_ratio(기본 20%)를 넘으면 쓰기를 하던 프로세스 자신이 balance_dirty_pages 안에 멈춰 서서 writeback을 기다린다. 공간이 남는데 쓰기가 멈추던 1절의 세 번째 사건이 이 셋째 계기다.
            </p>
          </div>
          <DirtyableMemoryViz />
          <div className={prose}>
            <p>
              두 비율의 분모는 RAM 전체가 아니다. 커널 문서는 "빈 page와 회수 가능한 page를 더한 가용 메모리"라고 적고, 코드는 빈 page에서 커널 예약을 뺀 값에 file LRU를 더한다.
            </p>
            <p>
              anonymous page는 여기 들어가지 않는다. 앱이 메모리를 많이 쓰는 서버일수록 분모가 작아져, 같은 양의 dirty page로도 20%에 더 빨리 닿는다.
            </p>
          </div>
          <CalculationWalkthrough
            title="가용 12,288 MiB 서버의 두 한계선"
            question="dirty page가 얼마나 쌓이면 flusher가 깨어나고, 얼마에서 앱이 멈출까?"
            scope="mm/page-writeback.c의 global_dirtyable_memory와 domain_dirty_limits를 MiB 단위로 따라간다. (가정) 빈 page − 예약 + file LRU = 12,288 MiB, page 4 KiB, dirty_background_ratio 10, dirty_ratio 20, bytes 설정 없음, 일반 작업."
            steps={[
              { label: "가용 page 수", expression: "12,288 MiB × 256 page/MiB", result: "3,145,728 page", reason: "이것이 분모다. RAM 16 GiB가 아니라 dirty가 될 수 있는 자리만 센다." },
              { label: "bg 비율의 정수화", expression: "⌊10 × 4,096 ÷ 100⌋", result: "409 / 4,096", reason: "비율을 PAGE_SIZE 기준 분수로 바꾸는데, 정수 나눗셈이라 409.6이 409가 된다." },
              { label: "bg_thresh", expression: "409 × 3,145,728 ÷ 4,096", result: "314,112 page ≈ 1,227 MiB", reason: "flusher가 배경 writeback을 시작하는 선이다. 정수화 때문에 정확히 10%인 1,228.8 MiB보다 조금 낮다." },
              { label: "thresh", expression: "⌊20 × 4,096 ÷ 100⌋ × 3,145,728 ÷ 4,096", result: "628,992 page ≈ 2,457 MiB", reason: "819 × 768의 결과이며, 여기서 쓰는 프로세스가 멈춘다." },
              { label: "freerun 상한", expression: "(1,227 + 2,457) ÷ 2", result: "1,842 MiB", reason: "dirty_freerun_ceiling이다. 이 선부터 쓰는 쪽이 장치 속도에 맞춰 짧게 멈추기 시작한다." },
              { label: "100 MiB 로그", expression: "100 < 1,227", result: "아무 일도 안 일어남", reason: "두 선 아래라 30초 만료가 유일한 계기다. 그 사이에 정전이 나면 전부 사라진다." },
            ]}
            conclusion="100 MiB 한 번은 30~35초 뒤에, 4 GiB 연속 쓰기는 1,227 MiB에서 flusher가, 2,457 MiB에서 앱이 멈춘다. 멈춤을 줄이려면 dirty_bytes를 장치가 1~2초에 쓸 수 있는 양으로 낮춰 자주 조금씩 내려보내게 한다."
            caveats={["분모 12,288 MiB는 가정이다. 실제로는 page cache가 커지고 줄면서 초 단위로 움직인다.", "cgroup v2에서는 memcg마다 같은 식을 그 cgroup의 가용 메모리에 적용한 한계선이 따로 있다(domain_dirty_limits의 memcg 분기).", "실시간(rt/dl) 작업은 두 선을 1/4 + 전역 한도/32만큼 더 높게 받는다."]}
          />
          <DirtyThresholdViz />
          {code("dirty-sysctl", "dirty_* sysctl 정의")}
          {code("dirty-defaults", "기본값 10·20·500·3000")}
          {code("dirtyable-memory", "분모: global_dirtyable_memory")}
          {code("domain-dirty-limits", "domain_dirty_limits 계산")}
          {code("wb-periodic-flush", "flusher의 두 검사")}
        </section>

        <section id="fsync" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. fsync가 기다리는 셋: writeback, 저널 commit, 장치 flush</h2>
          <ShortExplainer spec={VFS_FSYNC} />
          <div className={prose}>
            <p>
              30초를 기다릴 수 없는 프로그램은 fsync(fd)를 부른다. fsync(2) man page의 정의로는, 수정된 데이터를 장치로 옮기고 장치의 쓰기 캐시까지 비운 뒤 장치가 완료를 보고할 때까지 막힌다. 이때 쓰는 것은 파일 데이터만이 아니어서 inode 메타데이터까지 포함된다.
            </p>
            <p>
              다만 그 파일이 들어 있는 디렉터리 항목까지 디스크에 닿았다고 보장하지는 않으므로, 새로 만든 파일이라면 디렉터리 fd에도 fsync를 해야 한다.
            </p>
            <p>
              ext4(기본 data=ordered)의 fsync를 따라가면 세 단계가 나온다. ① file_write_and_wait_range로 그 파일의 dirty page를 쓰기 시작해 완료를 기다린다. 100 MiB가 dirty였다면 이 자리에서 장치로 가는 양도 100 MiB.
            </p>
            <p>
              ② ext4_fsync_journal로 이 inode가 속한 저널 트랜잭션의 commit을 기다린다. 크기·블록 위치 같은 메타데이터는 저널에 적혀야 크래시 뒤에 복구된다. ③ 장치가 휘발성 쓰기 캐시를 쓰고 있으면 blkdev_issue_flush로 그 캐시를 비운다. 셋이 다 끝나야 fsync가 돌아온다.
            </p>
            <p>
              fdatasync는 ②에서 "데이터를 다시 읽는 데 필요한 메타데이터"만 기다리므로, 크기 변경은 쓰되 mtime 갱신은 건너뛴다. 로그처럼 덧붙이기만 하는 파일이라면 fsync 대신 fdatasync를 써서 저널 commit을 기다리는 일을 줄일 수 있다.
            </p>
          </div>
          <DataModeViz />
          <div className={prose}>
            <p>
              data=ordered는 데이터를 저널링하지 않는데도 크래시 뒤에 쓰레기 데이터가 보이지 않는다. 메타데이터 트랜잭션을 commit하기 전에 관련 데이터 블록을 먼저 쓰기 때문이다. data=writeback은 이 순서를 지키지 않아 크기는 늘었는데 내용은 옛 블록인 파일이 생길 수 있고, data=journal은 데이터까지 저널에 두 번 쓰느라 가장 느리다.
            </p>
            <p>
              commit=5(초)는 트랜잭션이 저널에 닫히는 최대 간격이어서, fsync가 없으면 최대 5초치 메타데이터를 잃을 수 있다. 데이터는 더하다. 6절의 30초가 지나야 쓰기 시작하므로 그보다 오래된 것도 잃을 수 있다고 ext4 문서가 적는다. 1절의 정전이 그 경우였다.
            </p>
          </div>
          <AlgorithmBlock
            title="ext4 data=ordered에서 fsync(fd)가 돌아오기까지"
            input={["fd → file → inode (/var/log/app.log, ext4)", "dirty page 100 MiB, 블록 미할당(delalloc)", "저널 트랜잭션 T 열림, commit=5", "장치 쓰기 캐시 있음(barrier 기본 on), 500 MB/s"]}
            steps={[
              { code: "if !file.f_op.fsync: return -EINVAL", note: "VFS 입구인 vfs_fsync_range다. ext4는 여기에 ext4_sync_file을 등록해 두었다." },
              { code: "if !datasync and inode.I_DIRTY_TIME: mark_inode_dirty_sync(inode)", note: "lazytime으로 미뤄 둔 시각 갱신은 fsync일 때만 함께 쓰고 fdatasync는 건너뛴다." },
              { code: "file_write_and_wait_range(file, 0, LLONG_MAX)", note: "① 블록을 할당하고 100 MiB를 장치로 보낸 뒤 완료를 기다린다. (가정) 500 MB/s면 약 0.2초이고, 그동안 프로세스는 D 상태다." },
              { code: "tid = datasync ? inode.i_datasync_tid : inode.i_sync_tid", note: "② 기다릴 트랜잭션을 고른다. fdatasync는 데이터 접근에 필요한 메타데이터가 바뀐 마지막 트랜잭션만 본다." },
              { code: "if JBD2_BARRIER and !trans_will_send_data_barrier(tid): needs_barrier = true", note: "그 트랜잭션의 commit이 자체 flush를 내보내지 않을 때만 ③을 따로 하겠다고 표시한다. flush를 두 번 하지 않으려는 것이다." },
              { code: "ext4_fc_commit(journal, tid)   # commit을 기다림", note: "저널에 메타데이터가 적히고 commit 블록이 쓰일 때까지 기다린다. data=ordered라 ①의 데이터는 이미 장치에 가 있다." },
              { code: "if needs_barrier: blkdev_issue_flush(bdev)", note: "③ 장치 쓰기 캐시를 비운다. iostat의 f/s가 1 늘고 f_await에 그 시간이 잡힌다. 블록 층은 flush를 한 번에 하나만 실행하므로 다른 fsync와 겹치면 두 배 걸릴 수 있다." },
              { code: "return file_check_and_advance_wb_err(file) or ret", note: "writeback 중에 I/O 오류가 있었다면 여기서 처음 보고된다. fsync의 반환값을 꼭 확인해야 하는 이유다." },
            ]}
            output="fsync가 0을 돌려주면 100 MiB와 그 메타데이터는 장치의 비휘발 영역에 있다. 디렉터리 항목은 별도 fsync(dirfd) 전까지 보장되지 않는다."
          />
          <WritePathViz />
          {code("fsync-man", "fsync(2) 정의와 한계")}
          {code("ext4-data-modes", "ext4 data 모드와 commit")}
          <div id="paper-fsync-man" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Linux man-pages 6.9.1 · fsync(2) (2026-10-17 확인)" citeKey={2} href="https://man7.org/linux/man-pages/man2/fsync.2.html">
              <q>Calling fsync() does not necessarily ensure that the entry in the directory containing the file has also reached disk.</q> 같은 page는 fsync가 장치의 디스크 캐시를
              비우는 것까지 포함하며 장치가 완료를 보고할 때까지 막힌다고 적고, fdatasync는 데이터를 다시 읽는 데 필요하지 않은 메타데이터(st_atime·st_mtime)는 쓰지 않는다고 적는다.
            </CitationBlock>
          </div>
          <div id="paper-ext4-commit" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Linux v6.12 · Documentation/admin-guide/ext4.rst · commit=nrsec (2026-10-17 확인)" citeKey={3} href="https://raw.githubusercontent.com/torvalds/linux/v6.12/Documentation/admin-guide/ext4.rst">
              <q>due to delayed allocation even older data can be lost on power failure since writeback of those data begins only after time set in /proc/sys/vm/dirty_expire_centisecs.</q>{" "}
              commit의 기본값 5초는 메타데이터 손실 상한일 뿐이고, 데이터는 6절의 dirty 만료 규칙을 따른다는 뜻이다.
            </CitationBlock>
          </div>
        </section>

        <section id="kernel-source" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 원문에서 확인하는 분모, 두 선, 세 단계</h2>
          <ShortExplainer spec={VFS_SOURCE} />
          <div className={prose}>
            <p>
              Linux v6.12 mm/page-writeback.c의 기본값은 74행 dirty_background_ratio = 10, 91행 vm_dirty_ratio = 20, 102행 dirty_writeback_interval = 500, 109행 dirty_expire_interval = 3000이다.
            </p>
            <p>
              분모를 세는 global_dirtyable_memory(347–371행)는 빈 page에서 totalreserve_pages를 빼고(351–356행) 비활성·활성 file LRU를 더한다(358–359행).
            </p>
            <p>
              두 선은 domain_dirty_limits(377–430행)가 긋는다. 비율을 PAGE_SIZE 기준 분수로 바꾼 다음(383–385행) ratio × available ÷ PAGE_SIZE로 thresh와 bg_thresh를 구한다(410–418행). 6절의 1,227과 2,457이 바로 이 두 줄에서 나온다.
            </p>
            <p>
              flusher가 깨어나 하는 두 검사는 fs/fs-writeback.c에 있다.
            </p>
            <p>
              wb_check_background_flush(2194–2209행)는 wb_over_bg_thresh면 for_background로 끝까지 쓴다. wb_check_old_data_flush(2212–2240행)는 마지막 주기 flush에서 dirty_writeback_interval × 10 ms가 지났으면 for_kupdate로 오래된 page를 쓴다. 두 함수를 차례로 부르는 것은 wb_do_writeback의 몫.
            </p>
            <p>
              fsync의 VFS 입구는 fs/sync.c의 vfs_fsync_range(180–189행)다. 184행에서 fsync 메서드가 없는 파일시스템은 EINVAL로 걸러지고, 186–187행이 I_DIRTY_TIME을 처리한 뒤 188행이 file_operations의 fsync를 부른다. fsync(218행)와 fdatasync(223행)는 datasync 인자가 0이냐 1이냐만 다르다.
            </p>
            <p>
              7절의 세 단계를 ext4에서 구현한 것이 fs/ext4/fsync.c의 ext4_sync_file(129–180행)이다. 158행이 데이터 writeback을 기다리고, 167행이 ext4_fsync_journal(97–115행)로 commit을 기다리며, 170–174행이 blkdev_issue_flush다.
            </p>
            <p>
              bind mount는 fs/namespace.c의 do_loopback(2755–2800행)이다. 2764행이 원본 경로를 찾고, 2782행의 __do_loopback(2728–2750행)이 clone_mnt 또는 copy_tree로 mount 구조를 복제하면, 2788행의 graft_tree가 새 지점에 접붙인다. 새 superblock은 만들어지지 않는다.
            </p>
          </div>
          {code("vfs-fsync", "vfs_fsync_range 입구")}
          {code("ext4-sync-file", "ext4_sync_file 세 단계")}
        </section>

        <section id="block-iostat" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. await에는 대기열이 들어 있고, %util은 SSD의 포화를 말하지 않는다</h2>
          <BlockQueueViz />
          <div className={prose}>
            <p>
              writeback과 fsync가 내려보낸 요청은 블록 층의 큐에 들어가 합쳐진(merge) 뒤 장치로 나간다. 이 층을 들여다보는 도구가 iostat -x이고, 열의 정의는 sysstat의 man page에 있다.
            </p>
          </div>
          <div className={prose}>
            <p>
              r/s·w/s는 초당 완료된 읽기·쓰기 요청 수, rkB/s·wkB/s는 그 양, rqm/s는 보내기 전에 합쳐진 요청 수다. 6절의 flusher가 연속된 dirty page를 모아 보내면 w/s는 낮은데 wkB/s는 높고 wareq-sz(평균 요청 크기)가 크게 나온다.
            </p>
            <p>
              await는 요청이 처리되기까지의 평균 ms로, 대기열에서 기다린 시간과 실제 처리 시간을 합친 값이다. aqu-sz는 평균 대기열 길이다. w_await와 aqu-sz가 함께 오르면 장치가 못 따라가 큐가 쌓이는 것이고, 그 큐 뒤에 선 fsync는 그만큼 늦게 돌아온다.
            </p>
            <p>
              f/s와 f_await는 flush 요청의 수와 시간이라, 7절의 ③이 여기에 잡힌다. 블록 층은 flush를 한 번에 하나만 실행하므로, 여러 프로세스가 동시에 fsync하면 f_await가 두 배로 보일 수 있다고 man page가 적는다.
            </p>
            <p>
              %util은 I/O 요청이 장치에 나가 있던 시간의 비율이다. 요청을 하나씩 처리하는 장치라면 100% 근처가 포화지만, 병렬로 처리하는 RAID·SSD에서는 성능 한계를 뜻하지 않는다. NVMe의 %util 100%를 보고 디스크가 꽉 찼다고 판단하면 틀린다.
            </p>
            <p>
              포화는 await와 aqu-sz가 오르는지로 본다. 공간이 남는데 쓰기가 멈추는 사건을 어떤 순서로 진단할지는{" "}
              <a href="/cs/cloud/linux-disk-full-inode-deleted-files#read-only-latency">디스크 글 11절</a>에 있다.
            </p>
          </div>
          {code("iostat-columns", "iostat -x 열 정의")}
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 볼 숫자는 Dirty·Writeback과 await, 고칠 곳은 fsync 정책</h2>
          <ShortExplainer spec={VFS_ANSWERS} />
          <div className={prose}>
            <p>
              1절의 세 사건을 다시 읽으면 답이 하나씩 나온다. 정전 뒤의 빈 파일은 write()가 page cache까지만 적었고 30초 만료 전에 전원이 나간 결과이니 fsync(또는 fdatasync)와 디렉터리 fsync가 답이다. 이미지 파일에 한 줄 쓰는 데 걸린 1초는 overlayfs의 copy_up이므로 그 파일을 볼륨으로 옮긴다.
            </p>
            <p>
              공간이 남는데 쓰기가 멈춘 것은 dirty 합계가 dirty_ratio에 닿아 balance_dirty_pages에서 기다린 것이다. 이때는 dirty_bytes를 장치가 1~2초에 쓸 수 있는 양으로 낮춰 자주 조금씩 내려보내게 한다.
            </p>
            <p>
              볼 숫자는 /proc/meminfo의 Dirty와 Writeback(지금 RAM에만 있는 양과 장치로 가는 중인 양), iostat -x의 w_await·aqu-sz·f_await, 그리고 /proc/pressure/io의 some이다. Dirty가 6절의 bg_thresh 근처에 오래 머물면 장치가 쓰기 속도를 못 따라가는 것이고, PSI io가 오르면 누군가 D 상태로 writeback을 기다리는 중이다.
            </p>
            <p>
              fsync 정책은 데이터의 가치에 맞춰 정한다. DB의 커밋 로그는 트랜잭션마다 fdatasync, 접근 로그는 주기적 fsync나 아예 30초 만료에 맡기기, 임시 파일은 fsync 없음이 흔한 선택이다. fsync 한 번이 곧 장치 flush 한 번이라 초당 수천 번 부르면 f_await가 지배한다.
            </p>
            <p>
              컨테이너에서는 상태를 가진 데이터를 overlay upper가 아니라 볼륨에 둔다. Kubernetes라면 emptyDir와 hostPath, PVC가 모두 4절의 bind mount로 컨테이너 안에 들어온다는 점만 기억하면 된다. 그 mount가 어디서 오는지는{" "}
              <a href="/cs/cloud/kubernetes-pvc-pv-storageclass-csi#overview">PVC·PV·StorageClass·CSI</a>에서 이어진다.
            </p>
            <p>
              여기 나온 수치는 가용 메모리와 장치 속도를 가정하고 커널 식을 손으로 계산한 값이지, 실제 커널을 돌려 잰 것이 아니다. 실제 서버의 분모는 /proc/meminfo의 MemFree·Active(file)·Inactive(file)로, 두 선은 /proc/sys/vm/dirty_*로, 장치 캐시 유무는 장치별 cache_type으로 다시 확인해야 한다.
            </p>
          </div>
          <ContentBoundary article="linux-vfs-mount-page-cache-fsync" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 같은 사례로 다음 경계 예상해 보기</h2>
          <ShortExplainer spec={VFS_REVIEW} />
          <div className={prose}>
            <p>
              같은 서버에서 앱이 anonymous 메모리를 6 GiB 더 써서 가용 메모리가 6,144 MiB가 되면 bg_thresh와 thresh는 각각 얼마일까? 정수화까지 넣어 계산해 보자. (답: 6절)
            </p>
            <p>
              fdatasync로 로그를 덧붙이다가 ftruncate로 파일을 줄였다면, 그다음 fdatasync는 메타데이터를 기다릴까 건너뛸까? (답: 7절)
            </p>
            <p>
              이미지 layer에 있는 100 MiB 파일을 읽기 전용(O_RDONLY)으로 열어 읽기만 하면 copy_up이 일어날까? 쓰기·읽기(O_RDWR)로 열고 아무것도 쓰지 않으면 어떨까? (답: 5절)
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
        fileTrees={linuxVfsWriteTrees}
        projectMetas={{
          linux: { id: "linux", label: "Linux v6.12 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          "man-pages": { id: "man-pages", label: "Linux man-pages 6.9.1", badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700" },
          sysstat: { id: "sysstat", label: "sysstat v12.7.6 iostat(1)", badgeClass: "bg-amber-500/10 border-amber-500 text-amber-700" },
        }}
      />
    </>
  );
}
