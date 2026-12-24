import type { MapCard } from "./types.ts";

/**
 * 칸: 서버 올리기. 랙에 올린 서버의 하드웨어·원격 관리·디스크 묶음·OS·첫 보안 설정을 정하는 자리입니다.
 * 서버급 부품과 원격 관리(BMC)는 /cs/gpu/hw-server-vs-desktop에, 디스크 종류는 /cs/gpu/hw-storage-comparison에,
 * 파일 시스템은 /cs/cloud/linux-vfs-mount-page-cache-fsync에 있습니다. RAID 수준 비교와 첫 보안 설정은 층을 채웠습니다.
 * 네트워크 저장소 접속(NFS·iSCSI·multipath)과 로그인 실패 잠금(PAM)은 블로그 글이 없어 층을 채웠고, 블록과 파일 공유의 차이는
 * /cs/cloud/kubernetes-pvc-pv-storageclass-csi의 접근 모드와 같은 이야기라 링크합니다.
 * 근거: Linux 커널 md 문서, lvm(8), sshd_config(5), DMTF Redfish, nfs(5), RFC 7143(iSCSI), multipath-tools, pam_faillock(8). 서버 회사의 관리 도구 이름은 쓰지 않고 BMC로 적습니다.
 */
export const SERVER_CARDS: readonly MapCard[] = [
  {
    id: "server-bringup",
    layer: "server",
    part: "hw",
    kind: "실무",
    concept: "새 서버 올리는 순서",
    question: "새 서버를 랙에 올려 서비스에 넣기까지 어떤 순서로 확인하고 설정할까?",
    aliases: ["서버 설치 절차는?", "OS 깔기 전에 무엇을 봐?", "BIOS 설정은 무엇을 바꿔?", "서버 입고 점검은?"],
    prereq: [],
    deeper: [
      { label: "서버 입고·RAID·LVM: 전원을 넣기 전에 네 가지를 맞춰 봅니다", href: "/cs/cloud/server-bringup-raid-lvm#hardware-check" },
      { label: "서버와 데스크톱: 서버 기능 확인", href: "/cs/gpu/hw-server-vs-desktop#serviceability" },
      { label: "랙 앞 현장 실무", href: "/cs/gpu/dc-rack-floor-practice" },
    ],
    tiers: {
      basic: {
        text: "하드웨어 확인(부품 수량·전원 두 줄이 다른 전원선에 꽂혔나) → BMC 주소와 계정 설정 → 펌웨어(BIOS·디스크 컨트롤러·NIC) 버전 맞추기 → BIOS 설정(부팅 순서·가상화·전원 정책) → RAID 구성 → OS 설치와 파티션 → 첫 보안 설정 → 감시 등록 순서입니다. 한 대씩 손으로 하지 말고 확인 목록과 스크립트로 같은 결과를 냅니다.",
      },
      zoom: {
        text: "앞 단계가 뒤 단계의 전제입니다. 예를 들어 BMC가 먼저 살아 있어야 나머지를 원격으로 하고, RAID가 정해져야 OS가 깔릴 디스크가 보입니다.",
        figure: {
          kind: "flow",
          caption: "서버 한 대가 서비스에 들어가기까지",
          steps: [
            { label: "하드웨어 확인", note: "부품·전원 두 줄·배선" },
            { label: "BMC 설정", note: "관리망 주소, 기본 계정 바꾸기", tone: "accent" },
            { label: "펌웨어·BIOS", note: "버전 맞추기, 부팅·전원 설정" },
            { label: "RAID·OS·파티션", note: "디스크 묶음 → 설치", tone: "store" },
            { label: "첫 보안 설정·감시 등록", note: "그다음에야 서비스 망에 연결", tone: "warn" },
          ],
          links: ["원격 작업 준비", "부팅 준비", "디스크 결정", "마무리"],
        },
      },
    },
  },
  {
    id: "bmc-oob",
    layer: "server",
    part: "hw",
    kind: "원리",
    concept: "BMC와 대역 외 관리",
    question: "OS가 멈춘 서버를 원격으로 다시 켜고 화면을 보려면 무엇을 쓸까? 그 망은 왜 따로 둘까?",
    aliases: ["BMC는 무엇이야?", "IPMI와 Redfish는 무엇이야?", "관리망은 왜 분리해?", "원격 콘솔은 어떻게 봐?"],
    prereq: ["server-bringup"],
    deeper: [{ label: "서버 입고·RAID·LVM: BMC: OS가 없어도 응답하는 두 번째 입구", href: "/cs/cloud/server-bringup-raid-lvm#bmc" }, { label: "서버와 데스크톱: 원격 관리와 Redfish", href: "/cs/gpu/hw-server-vs-desktop#paper-redfish" }],
    tiers: {
      basic: {
        text: "BMC는 메인보드에 따로 붙은 작은 관리용 컴퓨터로, OS와 상관없이 전원 켜고 끄기, 원격 화면·키보드, 센서 값, 하드웨어 이벤트 기록, 가상 미디어 연결을 합니다. 서버 전체를 쥐는 장치라서 서비스 망과 분리한 관리망에 두고, 기본 계정을 바꾸고, 펌웨어를 최신으로 유지합니다.",
        source: { label: "DMTF Redfish", href: "https://redfish.dmtf.org/" },
      },
      deep: {
        text: "옛 방식은 IPMI(`ipmitool`로 센서·이벤트 기록·전원 명령)이고, 지금은 HTTPS와 JSON으로 같은 일을 하는 Redfish가 표준으로 쓰입니다. BMC는 서버 전원이 꺼져 있어도 대기 전원으로 살아 있습니다. 관리망 자체가 멈추면 장애 때 원격 복구 수단이 없어지므로, 관리망 스위치와 회선도 서비스 망과 따로 이중화합니다.",
      },
    },
  },
  {
    id: "raid-levels",
    layer: "server",
    part: "disk",
    kind: "실무",
    concept: "RAID 수준 고르기",
    question: "4TB 디스크 4개로 RAID 0·1·5·10을 만들면 쓸 수 있는 용량과 견디는 고장 수는 각각 얼마일까?",
    aliases: ["RAID 5와 10 차이는?", "RAID 최소 디스크 수는?", "RAID 0은 언제 써?", "RAID 용량 계산은?"],
    prereq: ["server-bringup"],
    deeper: [
      { label: "서버 입고·RAID·LVM: 4TB 디스크 네 개로 만드는 RAID 0, 1, 5, 10", href: "/cs/cloud/server-bringup-raid-lvm#raid-levels" },
      { label: "스토리지 비교: SATA·NVMe·SAS", href: "/cs/gpu/hw-storage-comparison" },
      { label: "AI 클러스터 스토리지", href: "/cs/gpu/ai-cluster-storage-io" },
    ],
    tiers: {
      basic: {
        text: "RAID 0(최소 2개)은 16TB를 다 쓰지만 한 개만 죽어도 전부 잃습니다. RAID 1(보통 2개 거울)은 둘 중 하나만큼 씁니다. RAID 5(최소 3개)는 한 개 분량을 패리티에 써 12TB이고 한 개 고장을 견딥니다. RAID 10(거울 쌍을 잇는 전통적 1+0 기준 최소 4개)은 거울 두 쌍을 이어 8TB이고, 쌍마다 하나씩은 죽어도 됩니다. Linux md의 raid10은 배치 방식이 달라 더 적은 수로도 만듭니다.",
        source: { label: "Linux 커널 문서: md(RAID)", href: "https://docs.kernel.org/admin-guide/md.html" },
      },
      zoom: {
        text: "용량과 견디는 고장 수, 쓰기 성능을 나란히 놓으면 어느 수준을 고를지 보입니다(디스크 4TB × 4 기준).",
        figure: {
          kind: "compare",
          caption: "4TB × 4개로 만든 RAID",
          columns: [
            { title: "RAID 0 · RAID 1", tone: "warn", items: ["RAID 0: 최소 2개, 16TB, 고장 0개 견딤", "RAID 1: 2개 거울, 4TB(1개 분량), 1개 견딤", "0은 임시 데이터, 1은 OS 디스크에"] },
            { title: "RAID 5", tone: "base", items: ["최소 3개", "12TB(N−1개 분량)", "1개 견딤", "작은 쓰기마다 패리티 계산·읽기"] },
            { title: "RAID 10", tone: "accent", items: ["최소 4개(전통적 1+0)", "8TB(N/2개 분량)", "쌍마다 1개 견딤", "쓰기 빠르고 재구성이 짧음"] },
          ],
        },
      },
    },
  },
  {
    id: "raid-rebuild-risk",
    layer: "server",
    part: "disk",
    kind: "원리",
    concept: "재구성 중 위험과 RAID ≠ 백업",
    question: "RAID 5에서 디스크 하나가 죽어 재구성하는 동안 왜 위험하고, RAID가 있는데도 백업이 따로 필요한 이유는?",
    aliases: ["RAID 재구성(rebuild)은 무엇이야?", "RAID는 백업이야?", "RAID 6은 왜 써?", "핫 스페어는 무엇이야?"],
    prereq: ["raid-levels"],
    deeper: [
      { label: "서버 입고·RAID·LVM: 재구성이 끝날 때까지는 여유가 0개입니다", href: "/cs/cloud/server-bringup-raid-lvm#raid-rebuild" },
      { label: "날짜가 되면 터지는 것: 백업", href: "/cs/cloud/expiry-certs-secrets-backup" },
      { label: "백업 및 재해복구", href: "/cs/isms-aml/isms-backup-recovery" },
    ],
    tiers: {
      basic: {
        text: "재구성은 남은 디스크를 처음부터 끝까지 읽어 빠진 데이터를 다시 만드는데, 그동안 하나만 더 죽거나 읽기 오류가 나도 RAID 5는 데이터를 잃습니다. 디스크가 클수록 재구성이 길어 위험한 시간도 깁니다. 또 RAID는 실수로 지운 파일·랜섬웨어·잘못된 쓰기를 모든 디스크에 똑같이 즉시 반영하므로 백업이 아닙니다.",
      },
      deep: {
        text: "같은 시기에 산 디스크는 비슷한 때 닳으므로 한 개가 죽으면 다음도 가깝다고 보고, 고장을 두 개 견디는 RAID 6이나 거울 방식을 고릅니다. 예비 디스크(핫 스페어)를 두면 사람이 오기 전에 재구성이 시작돼 위험한 시간이 줄어듭니다. 백업은 다른 장치·다른 장소에 두고, 실제로 복구해 보는 시험으로만 쓸 수 있는지 확인합니다.",
      },
    },
  },
  {
    id: "partition-lvm",
    layer: "server",
    part: "disk",
    kind: "원리",
    concept: "파티션과 LVM",
    question: "OS를 깔 때 파티션을 어떻게 나누고, LVM은 나중에 무엇을 쉽게 해 줄까?",
    aliases: ["LVM은 무엇이야?", "PV·VG·LV는 무엇이야?", "/var를 따로 나누는 이유는?", "디스크를 늘리려면?"],
    prereq: ["raid-levels"],
    deeper: [
      { label: "서버 입고·RAID·LVM: 파티션을 나누는 이유와 LVM이 해 주는 일", href: "/cs/cloud/server-bringup-raid-lvm#partition-lvm" },
      { label: "파일이 디스크에 닿기까지: mount", href: "/cs/cloud/linux-vfs-mount-page-cache-fsync" },
      { label: "디스크가 찼다는 말의 네 계정", href: "/cs/cloud/linux-disk-full-inode-deleted-files" },
    ],
    tiers: {
      basic: {
        text: "로그·데이터처럼 갑자기 불어나는 곳(/var, 데이터 디렉터리)을 루트와 나눠 두면, 그쪽이 가득 차도 OS가 멈추지 않습니다. LVM은 디스크(PV)를 묶어 저장 공간 풀(VG)을 만들고 거기서 논리 볼륨(LV)을 잘라 쓰는 층이라, 디스크를 더하거나 볼륨을 늘리는 일을 서버를 세우지 않고 할 수 있습니다.",
        source: { label: "lvm(8) 설명서", href: "https://man7.org/linux/man-pages/man8/lvm.8.html" },
      },
      deep: {
        text: "볼륨을 늘릴 때는 `lvextend`로 LV를 늘린 뒤 그 위 파일 시스템도 늘려야 합니다(`-r` 옵션이나 xfs_growfs·resize2fs). XFS는 줄이기를 사실상 지원하지 않으므로(최신 xfs_growfs에 마지막 구역 일부만 줄이는 제한적 구현이 있을 뿐) 처음부터 크게 잡지 않고 풀에 여유를 남깁니다. 스냅샷 기능도 있지만 같은 디스크 안에 있어 백업을 대신하지 못합니다.",
      },
    },
  },
  // ── 네트워크 저장소 붙이기 ─────────────────────────────────────
  {
    id: "nfs-hang",
    layer: "server",
    part: "netstore",
    kind: "실무",
    concept: "NFS 마운트 멈춤",
    question: "NFS 서버가 잠깐 멈췄더니 클라이언트 서버에서 df와 ls가 멈추고 프로세스가 D 상태로 쌓였다. 왜 그렇고, 마운트 옵션의 무엇을 볼까?",
    aliases: ["NFS hard와 soft 차이는?", "Stale file handle은 무엇이야?", "NFS 때문에 load average가 올라?", "NFS는 어떤 포트를 열어야 해?"],
    prereq: ["loadavg-vs-cpu", "df-vs-du"],
    owners: ["linux-load-average-system-demand"],
    deeper: [
      { label: "VFS와 마운트", href: "/cs/cloud/linux-vfs-mount-page-cache-fsync#mount" },
      { label: "Linux 서버 장애 지도: load average가 세는 것", href: "/cs/cloud/linux-server-interview-incident-map#names" },
      { label: "AI 클러스터 스토리지", href: "/cs/gpu/ai-cluster-storage-io" },
    ],
    tiers: {
      basic: {
        text: "기본값인 hard 마운트는 서버가 답할 때까지 요청을 끝없이 다시 보냅니다. 데이터는 안전하지만 그 파일을 건드린 프로세스는 끊을 수 없는 대기(D 상태)로 멈추고, D 상태도 load average에 세어 숫자가 치솟습니다. 서버가 돌아오면 멈췄던 곳부터 이어 갑니다. soft 마운트는 정한 횟수만큼 재시도한 뒤 오류를 돌려 멈추지 않지만, 쓰던 중이면 파일이 깨질 수 있습니다.",
        source: { label: "nfs(5) 설명서: hard·soft·timeo·retrans", href: "https://man7.org/linux/man-pages/man5/nfs.5.html" },
      },
      deep: {
        text: "`nfsstat -m`이나 `mount -t nfs,nfs4`로 실제 옵션(버전, hard, timeo, retrans, proto)을 봅니다. NFSv4는 TCP 2049 하나만 쓰지만 v3는 rpcbind(111)와 마운트 데몬 등 여러 포트가 필요해 방화벽 규칙이 달라집니다. 'Stale file handle'은 서버 쪽에서 내보낸 디렉터리를 지우거나 다시 만들어 클라이언트가 쥔 핸들이 무효해진 것이라 다시 마운트합니다. 부팅 때 망이 올라오기 전에 마운트를 시도하지 않도록 fstab에 `_netdev`나 자동 마운트를 씁니다.",
      },
    },
  },
  {
    id: "iscsi-multipath",
    layer: "server",
    part: "netstore",
    kind: "실무",
    concept: "iSCSI와 multipath",
    question: "iSCSI 디스크를 스위치 두 대로 경로 두 개를 붙였더니 같은 디스크가 sdb와 sdc 두 개로 보인다. 무엇으로 묶고, 한 경로가 끊기면 어떻게 될까?",
    aliases: ["iSCSI는 무엇이야?", "multipath는 왜 써?", "같은 디스크가 두 번 보여", "multipath -ll은 무엇을 보여 줘?", "저장 망은 왜 따로 둬?"],
    prereq: ["block-vs-file", "mtu-blackhole"],
    deeper: [{ label: "스토리지 비교: 엔터프라이즈 디스크", href: "/cs/gpu/hw-storage-comparison" }],
    tiers: {
      basic: {
        text: "iSCSI는 디스크 명령(SCSI)을 TCP 3260에 실어 원격 디스크를 서버의 블록 장치로 붙입니다. 경로마다 세션이 하나씩 생겨 OS는 같은 디스크를 경로 수만큼 따로 봅니다. dm-multipath가 디스크 고유 ID(WWID)로 둘을 묶어 /dev/mapper/ 아래 장치 하나로 만들고, 한 경로가 끊기면 남은 경로로 I/O를 옮깁니다. 묶지 않고 sdb에 바로 파일 시스템을 만들면 그 경로가 끊길 때 I/O 오류가 납니다.",
        source: { label: "RFC 7143: iSCSI 프로토콜", href: "https://www.rfc-editor.org/rfc/rfc7143" },
      },
      deep: {
        text: "`multipath -ll`로 묶인 장치와 경로마다 active·failed 상태를, `iscsiadm -m session`으로 세션을 봅니다. 모든 경로가 끊겼을 때 I/O를 쌓아 두고 기다릴지(queue_if_no_path, no_path_retry) 바로 오류를 낼지 정하는데, 기다리게 하면 NFS hard 마운트처럼 프로세스가 멈춥니다. 저장 트래픽은 흔히 서비스 망과 다른 VLAN·전용 NIC로 나누고, 점보 프레임을 쓰면 서버·스위치·저장 장치 경로 전체의 MTU를 맞춥니다.",
        source: { label: "multipath-tools 저장소", href: "https://github.com/opensvc/multipath-tools" },
      },
      zoom: {
        text: "경로가 둘이어도 파일 시스템은 묶은 장치 하나 위에 만들어야 경로 장애가 위로 올라오지 않습니다.",
        figure: {
          kind: "flow",
          caption: "iSCSI 디스크 하나가 경로 두 개로 붙는 모습",
          steps: [
            { label: "파일 시스템", note: "/dev/mapper/mpatha 위에 만듦", tone: "accent" },
            { label: "dm-multipath", note: "WWID가 같은 sdb·sdc를 하나로 묶음" },
            { label: "경로 A: sdb / 경로 B: sdc", note: "NIC·스위치를 서로 다르게", tone: "base" },
            { label: "저장 장치의 디스크(LUN) 하나", note: "TCP 3260", tone: "store" },
          ],
          links: ["I/O", "살아 있는 경로로", "iSCSI 세션 두 개"],
        },
      },
    },
  },
  {
    id: "block-vs-file",
    layer: "server",
    part: "netstore",
    kind: "원리",
    concept: "블록 저장과 파일 공유",
    question: "NFS로 붙인 저장소와 iSCSI로 붙인 저장소는 무엇이 다르고, 서버 여러 대가 같은 볼륨을 동시에 쓰려면 어느 쪽이어야 할까?",
    aliases: ["NAS와 SAN 차이는?", "iSCSI 디스크를 서버 두 대에 같이 마운트해도 돼?", "블록 스토리지와 파일 스토리지는?"],
    prereq: ["partition-lvm"],
    deeper: [
      { label: "PVC·PV·StorageClass: 접근 모드", href: "/cs/cloud/kubernetes-pvc-pv-storageclass-csi#paper-access-modes" },
      { label: "AI 클러스터 스토리지", href: "/cs/gpu/ai-cluster-storage-io" },
    ],
    tiers: {
      basic: {
        text: "파일 공유(NFS)는 저장 서버가 파일 시스템을 들고 있고 클라이언트는 '이 파일의 여기를 읽어 줘'처럼 파일 단위로 묻습니다. 그래서 여러 서버가 동시에 마운트할 수 있습니다. 블록(iSCSI)은 디스크 자체를 넘겨 받는 서버가 그 위에 파일 시스템을 만듭니다. ext4·XFS 같은 보통 파일 시스템을 두 서버가 동시에 마운트하면 서로의 캐시와 변경을 몰라 깨지므로, 한 번에 한 서버만 붙이거나 클러스터 파일 시스템을 씁니다.",
      },
      zoom: {
        text: "파일 시스템이 어느 쪽에 있느냐가 동시 사용 가능 여부를 가릅니다. Kubernetes의 접근 모드(여러 노드에서 쓰기 RWX, 한 노드 RWO)도 같은 구분입니다.",
        figure: {
          kind: "compare",
          caption: "파일 시스템이 어디에 있나",
          columns: [
            { title: "파일 공유 (NFS)", tone: "store", items: ["저장 서버가 파일 시스템을 가짐", "파일 단위로 요청", "여러 서버 동시 마운트 가능", "잠금·일관성은 저장 서버가 조정"] },
            { title: "블록 (iSCSI)", tone: "accent", items: ["받는 서버가 파일 시스템을 만듦", "블록 번호 단위로 읽고 씀", "보통 한 번에 한 서버만", "동시에 쓰려면 클러스터 파일 시스템"] },
          ],
        },
      },
    },
  },
  // ── OS와 첫 보안 ───────────────────────────────────────────────
  {
    id: "post-install-hardening",
    layer: "server",
    part: "os",
    kind: "실무",
    concept: "설치 직후 보안 설정",
    question: "OS를 막 깐 서버를 서비스 망에 붙이기 전에 무엇을 먼저 설정할까?",
    aliases: ["서버 초기 보안 설정은?", "root 로그인을 막는 이유는?", "SSH 비밀번호 로그인을 끄려면?", "sudo 권한은 어떻게 나눠?"],
    prereq: ["server-bringup"],
    deeper: [
      { label: "서버 입고·RAID·LVM: 서비스 망에 붙이기 전에 잠그는 것들", href: "/cs/cloud/server-bringup-raid-lvm#hardening" },
      { label: "인증과 권한 관리", href: "/cs/isms-aml/isms-auth-management" },
      { label: "SRE로 서버 보기: 설정 표류", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#config-drift" },
    ],
    tiers: {
      basic: {
        text: "보안 업데이트 적용, 개인 계정과 sudo 권한 나누기, SSH는 키 로그인만 허용하고 root 직접 로그인 끄기, 쓰지 않는 서비스 끄기, 서버 자체 방화벽에서 필요한 포트만 열기, 시간 동기(NTP), 로그를 중앙으로 보내기입니다. 이 목록을 문서가 아니라 구성 관리 도구의 '원하는 상태'로 적어야 서버마다 같고 나중에 표류를 잡습니다.",
        source: { label: "sshd_config(5): PermitRootLogin·PasswordAuthentication", href: "https://man.openbsd.org/sshd_config" },
      },
      deep: {
        text: "SSH 설정을 바꿀 때는 지금 접속한 세션을 닫지 않고 새 창에서 키 로그인이 되는지 먼저 확인합니다. `sshd -t`로 설정 문법을 검사한 뒤 다시 읽게 하면 잘못된 설정으로 자기를 잠그는 일을 막습니다. sudo는 그룹 단위로 주고, 누가 언제 무엇을 실행했는지 기록이 남게 합니다.",
      },
    },
  },
  {
    id: "pam-lockout",
    layer: "server",
    part: "os",
    kind: "실무",
    concept: "로그인 실패 잠금(PAM)",
    question: "보안 점검에서 '로그인 5회 실패 시 계정 잠금'을 요구받았다. Linux에서는 어디에 설정하고, 잠긴 계정은 어떻게 풀까?",
    aliases: ["PAM은 무엇이야?", "pam_faillock은 어떻게 써?", "계정 잠금 임계값 설정은?", "잠긴 계정 풀기는?", "pam_tally2는 어디 갔어?"],
    prereq: ["post-install-hardening", "ssh-refused-timeout"],
    deeper: [{ label: "인증과 권한 관리: 비밀번호 정책", href: "/cs/isms-aml/isms-auth-management#password-policy" }],
    tiers: {
      basic: {
        text: "SSH·콘솔·su 같은 로그인 경로는 인증을 PAM에 맡기고, PAM은 /etc/pam.d/ 아래 서비스별 파일에 적힌 모듈을 순서대로 부릅니다. 실패 횟수 잠금은 pam_faillock 모듈이 맡고, /etc/security/faillock.conf에서 deny(몇 번 실패하면), fail_interval(몇 초 안에), unlock_time(몇 초 뒤 풀림)을 정합니다. 잠긴 계정은 `faillock --user 이름 --reset`으로 풉니다.",
        source: { label: "pam_faillock(8) 설명서", href: "https://man7.org/linux/man-pages/man8/pam_faillock.8.html" },
      },
      deep: {
        text: "PAM 줄의 순서와 제어 표시가 결과를 바꿉니다. sufficient 모듈이 성공하면 뒤 줄은 보지 않으므로, 실패를 세는 줄이 그 뒤에 있으면 세지 못합니다. 그래서 pam.d 파일을 손으로 고치기보다 배포판이 주는 관리 도구를 쓰는 편이 안전하고, 손으로 고친 내용은 그 도구가 덮어쓰기도 합니다(도구와 파일 이름은 배포판·버전마다 다름). root는 even_deny_root를 주지 않으면 잠기지 않고, SSH 키 로그인은 비밀번호 단계를 거치지 않아 실패 횟수에 잡히지 않을 수 있습니다. 옛 pam_tally2는 Linux-PAM 1.5.0에서 빠졌습니다. 영구 잠금은 남이 일부러 틀려 계정을 잠그는 길이 되므로 풀림 시간을 둡니다.",
        source: { label: "pam(8) 설명서", href: "https://man7.org/linux/man-pages/man8/pam.8.html" },
      },
    },
  },
];
