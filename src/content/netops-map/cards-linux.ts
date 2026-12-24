import type { MapCard } from "./types.ts";

/**
 * 칸: Linux 살피기. 서버 안에서 어느 자원이 문제인지 명령으로 가리는 자리입니다.
 * 부하 평균·메모리·디스크·systemd 재시작은 cloud 카테고리의 Linux 글들이 깊게 다루므로 대부분 링크 카드로 둡니다.
 * SSH 접속 실패의 refused·timeout 구분과 포트 변경 시 SELinux, start·enable 차이는 글에 짧게만 있어 층을 더했습니다.
 * 근거: proc_loadavg(5), free(1), sshd_config(5), semanage-port(8), systemctl(1). 배포판마다 다른 이름은 그렇다고 밝힙니다.
 */
export const LINUX_CARDS: readonly MapCard[] = [
  {
    id: "first-commands",
    layer: "linux",
    kind: "실무",
    concept: "처음 1분의 명령",
    question: "느리다는 연락을 받고 서버에 들어갔다. 처음 1분 동안 어떤 명령으로 무엇을 볼까?",
    aliases: ["서버 접속하자마자 무엇을 쳐?", "uptime·dmesg·vmstat 순서는?", "어느 자원이 문제인지 빨리 보려면?"],
    prereq: [],
    deeper: [
      { label: "리눅스 서버 장애: 증상을 자원 하나로 좁히는 순서", href: "/cs/cloud/linux-server-interview-incident-map#case" },
      { label: "서버를 관측하는 도구: USE", href: "/cs/cloud/linux-observability-proc-psi-perf-ebpf#use-grid" },
    ],
    tiers: {
      basic: {
        text: "uptime(부하 추세) → dmesg 끝부분(커널 오류·OOM) → vmstat 1(실행 대기·I/O 대기·스왑) → free -h(available) → df -h·iostat(디스크) → ss -s·네트워크 오류 → top 순으로, CPU·메모리·디스크·네트워크 중 어느 자원이 포화·오류인지 먼저 가립니다. 자세한 순서와 숫자 읽기는 링크한 글에 있습니다.",
      },
    },
  },
  {
    id: "loadavg-vs-cpu",
    layer: "linux",
    kind: "원리",
    concept: "부하 평균과 CPU 사용률",
    question: "load average가 30인데 CPU 사용률은 낮다. 무엇이 다른 숫자일까?",
    aliases: ["load average는 무엇을 세?", "부하 평균이 높은데 CPU는 놀아", "load average는 CPU 수와 비교해?"],
    prereq: ["first-commands"],
    deeper: [
      { label: "리눅스 서버 장애: 부하 평균의 정의", href: "/cs/cloud/linux-server-interview-incident-map#mechanism" },
      { label: "커널과 프로세스: R/S/D/Z", href: "/cs/cloud/linux-kernel-process-syscall-scheduler" },
    ],
    tiers: {
      basic: {
        text: "Linux의 부하 평균은 실행 중이거나 실행을 기다리는 작업(R)과 디스크 응답 같은 것을 끊을 수 없게 기다리는 작업(D)의 수를 1·5·15분으로 평활한 값입니다. CPU 사용률은 CPU가 바빴던 시간의 비율입니다. 그래서 디스크·네트워크 저장소가 느리면 CPU가 놀아도 부하 평균이 오릅니다.",
        source: { label: "proc_loadavg(5) 설명서", href: "https://man7.org/linux/man-pages/man5/proc_loadavg.5.html" },
      },
    },
  },
  {
    id: "free-available",
    layer: "linux",
    kind: "원리",
    concept: "free와 available",
    question: "free 출력에서 free는 거의 0인데 available은 크다. 메모리가 모자란 걸까?",
    aliases: ["Linux 메모리는 왜 다 쓰고 있어?", "buff/cache는 무엇이야?", "available을 봐야 하는 이유는?"],
    prereq: ["first-commands"],
    deeper: [{ label: "리눅스 메모리: used가 아니라 available", href: "/cs/cloud/linux-memory-page-cache-oom" }],
    tiers: {
      basic: {
        text: "아닙니다. Linux는 남는 메모리를 파일 캐시로 채워 두고 필요하면 비워 주므로 free가 작은 것은 정상입니다. available은 스왑 없이 새 프로그램에 내줄 수 있는 양의 추정치라 이것이 판단 기준입니다. available이 줄고 스왑 사용과 메모리 압박 지표가 오를 때가 문제입니다.",
        source: { label: "free(1) 설명서", href: "https://man7.org/linux/man-pages/man1/free.1.html" },
      },
    },
  },
  {
    id: "df-vs-du",
    layer: "linux",
    kind: "실무",
    concept: "df와 du가 다를 때",
    question: "df는 디스크가 꽉 찼다는데 du로 더해 보면 한참 모자란다. 사라진 용량은 어디에 있을까?",
    aliases: ["df와 du 차이는?", "삭제했는데 용량이 안 돌아와", "inode가 바닥났어", "lsof +L1은 무엇을 보여 줘?"],
    prereq: ["first-commands"],
    deeper: [{ label: "디스크가 찼다는 말의 네 계정", href: "/cs/cloud/linux-disk-full-inode-deleted-files#deleted-open" }],
    tiers: {
      basic: {
        text: "흔한 답은 '지웠지만 아직 열려 있는 파일'입니다. 프로그램이 연 로그를 지우면 이름(du가 세는 것)은 사라져도 블록(df가 세는 것)은 그 프로그램이 닫을 때까지 남습니다. `lsof +L1`로 찾아 프로그램을 재시작하거나 로그를 다시 열게 합니다. 이 밖에 inode 고갈(df -i)과 예약 블록도 확인합니다.",
      },
    },
  },
  {
    id: "ssh-refused-timeout",
    layer: "linux",
    kind: "실무",
    concept: "SSH 접속 실패",
    question: "SSH가 안 된다. 'Connection refused'와 'Connection timed out'은 각각 어디를 먼저 보게 할까? 포트를 바꿨더니 안 되면?",
    aliases: ["SSH 접속이 안 될 때 순서는?", "sshd가 떠 있는지 어떻게 봐?", "SSH 포트를 2222로 바꿨더니 안 돼", "auth.log는 어디 있어?"],
    prereq: ["syn-retry-vs-rst"],
    deeper: [
      { label: "리눅스 서버 장애: SSH가 안 될 때", href: "/cs/cloud/linux-server-interview-incident-map" },
      { label: "systemd 부팅과 재시작: 진단", href: "/cs/cloud/linux-systemd-boot-change-incidents#diagnose" },
    ],
    tiers: {
      basic: {
        text: "refused는 서버까지 닿았는데 그 포트를 듣는 sshd가 없거나 방화벽이 거부 응답을 보낸 것이라, 서버 안의 sshd 상태와 listen 포트를 봅니다. timed out은 응답이 없는 것이라 경로·방화벽 drop·서버 다운을 봅니다. 연결은 되는데 로그인이 거절되면 인증 로그(배포판에 따라 auth.log 또는 secure, 또는 journal)를 봅니다.",
      },
      deep: {
        text: "서버 안에서는 `systemctl status sshd`(Debian 계열은 서비스 이름이 ssh), `ss -ltnp | grep ssh`, 방화벽 규칙, `journalctl -u sshd` 순서입니다. 포트를 바꿀 때는 sshd_config의 Port, 방화벽 허용, 그리고 SELinux가 켜진 배포판이면 새 포트를 SSH용으로 등록(`semanage port -a -t ssh_port_t -p tcp 2222`)까지 세 가지가 모두 맞아야 sshd가 그 포트에 붙습니다.",
        source: { label: "semanage-port(8) 설명서", href: "https://man7.org/linux/man-pages/man8/semanage-port.8.html" },
      },
    },
  },
  {
    id: "systemctl-enable",
    layer: "linux",
    kind: "원리",
    concept: "start·enable·daemon-reload",
    question: "서비스를 start했는데 재부팅 뒤에 안 떴다. start와 enable은 무엇이 다르고, 유닛 파일을 고친 뒤 daemon-reload는 왜 할까?",
    aliases: ["systemctl enable은 무엇을 해?", "enable --now는 무엇이야?", "daemon-reload를 안 하면?", "재부팅 뒤 서비스가 안 떠"],
    prereq: ["first-commands"],
    deeper: [
      { label: "systemd 부팅과 재시작: 순서와 의존", href: "/cs/cloud/linux-systemd-boot-change-incidents#ordering" },
      { label: "systemd 부팅과 재시작: 재시작 한도", href: "/cs/cloud/linux-systemd-boot-change-incidents#restart-limit" },
    ],
    tiers: {
      basic: {
        text: "start는 지금 한 번 켜는 것이고, enable은 부팅 때 켜지도록 대상(target)에 연결을 거는 것이라 둘은 따로입니다. `enable --now`가 둘을 함께 합니다. 유닛 파일을 고치면 systemd가 읽어 둔 옛 내용을 쓰므로 `daemon-reload`로 다시 읽힌 뒤 재시작해야 바뀐 설정이 적용됩니다.",
        source: { label: "systemctl(1) 설명서", href: "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html" },
      },
      deep: {
        text: "`systemctl is-enabled`와 `is-active`로 두 상태를 따로 확인합니다. enable은 유닛의 [Install] 절(예: WantedBy=multi-user.target)을 보고 연결을 만들므로 이 절이 없으면 enable이 되지 않습니다. 패키지가 설치하는 원본 유닛을 직접 고치면 업데이트 때 덮이므로 `systemctl edit`로 덧붙이는 설정 파일을 씁니다.",
      },
    },
  },
];
