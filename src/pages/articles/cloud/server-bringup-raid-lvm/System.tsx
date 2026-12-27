import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HARDENING_SHORT, LVM_SHORT } from "./viz/system.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const LVM_COMMANDS = `# RAID 장치를 PV로, PV를 풀(VG)로, 풀에서 LV 세 개
pvcreate /dev/md0
vgcreate vg0 /dev/md0
lvcreate -L 50G  -n root vg0
lvcreate -L 100G -n var  vg0
lvcreate -L 2T   -n data vg0

# /var 가 찼을 때: LV와 그 위 파일 시스템을 함께 50G 늘림
lvextend -r -L +50G /dev/vg0/var

# 풀이 모자랄 때: 새 거울 장치를 PV로 만들어 풀에 더함
pvcreate /dev/md1
vgextend vg0 /dev/md1

# 읽기: 풀에 남은 공간, LV 목록, 장치가 쌓인 모양
vgs
lvs
lsblk`;

const VGS_OUTPUT = `(예시 출력) vgs — 8TB 장치는 2의 거듭제곱 단위로 약 7.28t 로 보인다
  VG  #PV #LV #SN Attr   VSize  VFree
  vg0   1   3   0 wz--n- <7.28t <5.13t`;

const SSHD_CONFIG = `# /etc/ssh/sshd_config (또는 sshd_config.d/ 아래 조각 파일)
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes

# 문법 검사 → 다시 읽기 (서비스 이름은 배포판에 따라 sshd 또는 ssh)
sshd -t && systemctl reload sshd`;

const FIREWALL_RULES = `(예시 출력) nft list ruleset — 관리망 10.0.10.0/24(가정)에서 오는 SSH만 허용
table inet filter {
  chain input {
    type filter hook input priority 0; policy drop;
    ct state established,related accept
    iif "lo" accept
    ip saddr 10.0.10.0/24 tcp dport 22 accept
  }
}`;

const TIME_OUTPUT = `(예시 출력) chronyc tracking — 시간 서버와의 차이
Reference ID    : 0A000A01 (ntp1.example.internal)
Stratum         : 3
System time     : 0.000021400 seconds fast of NTP time
Leap status     : Normal`;

/** 본문 대응: 5(partition-lvm, PV 8TB → VG → root 50G · var 100G · data 2T) → 6(hardening). */
export default function System() {
  return (
    <>
      <section id="partition-lvm" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 파티션은 왜 나누고 LVM은 무엇을 해 주나</h2>
        <ShortExplainer spec={LVM_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            디스크 전체를 루트 하나로 쓰면 설치는 가장 쉽다. 그런데 로그가 폭주해 공간이 다 차는 순간 OS도 같이 멈춘다. 임시 파일을 못 쓰고, 로그인 기록을 못 남기고, 고치러 들어간 사람의 명령마저 실패하니, 갑자기 불어나는 자리는 루트와 나눠 둘 일이다.
          </p>
          <p className="leading-7">
            나누는 대상은 대개 로그와 패키지 캐시가 쌓이는 <code>/var</code>, 서비스 데이터가 쌓이는 자리, 나머지 루트의 셋이다. 이렇게 두면 <code>/var</code>가 가득 차도 그 안의 프로그램만 쓰기에 실패하고, 관리자는 들어와서 치울 수 있다.
          </p>
          <p className="leading-7">
            문제는 크기를 미리 알 수 없다는 데 있다. 고정 파티션으로 나누면 한쪽은 남고 한쪽은 모자랄 때 경계를 옮기기 어려운데, LVM은 디스크와 파일 시스템 사이에 층을 하나 넣어 이 경계를 나중에 옮길 수 있게 한다.
          </p>
        </div>
        <TermBreakdown
          title="LVM의 세 층"
          items={[
            {
              term: "PV (Physical Volume)",
              description: "LVM이 쓰도록 표시한 디스크나 RAID 장치 하나다.",
              example: "5절에서 만든 RAID 10 장치 8TB를 PV 1로 만든다.",
              boundary: "PV 자체에는 고장 보호가 없다. 보호는 그 아래 RAID가 맡는다.",
            },
            {
              term: "VG (Volume Group)",
              description: "PV 여럿을 모은 저장 공간 풀이다. 이름을 붙여 부른다.",
              example: "vg0은 PV 1 하나로 시작해 8TB이고, PV 2를 더하면 12TB가 된다.",
              boundary: "풀에 넣는 PV는 보호 수준을 맞춘다. 보호 없는 디스크 하나를 더하면 그 디스크에 걸친 LV가 함께 위험해진다.",
            },
            {
              term: "LV (Logical Volume)",
              description: "풀에서 잘라 낸 조각이다. 이 위에 파일 시스템을 만들어 마운트한다.",
              example: "root 50G, var 100G, data 2T를 자르고 나머지는 풀에 남긴다.",
              boundary: "LV를 늘려도 그 위 파일 시스템은 저절로 커지지 않는다. 함께 늘려야 한다.",
            },
          ]}
        />
        <div className={PROSE}>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{LVM_COMMANDS}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{VGS_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            출력의 VFree가 풀에 남은 공간이다. 그림은 계산하기 쉽게 8TB를 8,000G로 어림했지만(가정) 실제 화면은 2의 거듭제곱 단위를 쓴다. 그래서 8TB 장치가 약 7.28t로 보이고, 세 LV를 자른 뒤 남은 공간도 5.85가 아니라 약 5.13t로 나온다. 숫자가 줄어든 것이 아니라 단위가 다를 뿐이다.
          </p>
          <p className="leading-7">
            늘릴 때의 함정은 두 단계라는 점이다. <code>lvextend</code>는 LV만 늘리므로 그 위 파일 시스템은 따로 늘려야 <code>df</code>에 반영되는데, <code>-r</code> 옵션이 이 둘을 한 번에 한다. LV만 늘려 놓고 "늘렸는데 그대로다"라고 묻는 일이 흔하다.
          </p>
          <p className="leading-7">
            반대 방향은 쉽지 않다. XFS는 줄이기를 사실상 지원하지 않고 ext4는 마운트를 풀어야 줄일 수 있다. 그래서 처음부터 넉넉히 나눠 주지 않고 작게 자른 뒤, 풀에 여유를 남겼다가 필요한 쪽에 더한다. 위 예에서 풀에 3분의 2 이상을 남긴 것도 그 때문이다.
          </p>
          <p className="leading-7">
            LVM에는 스냅샷도 있다. 어느 순간의 모습을 잠깐 붙잡아 두는 기능이라 큰 변경 직전에 쓸모 있지만, 원본과 같은 풀, 같은 디스크 위에 있다. 디스크 묶음을 잃으면 함께 사라지니 6절의 백업을 대신하지 못한다.
          </p>
          <p className="leading-7">
            마운트가 무엇인지는{" "}
            <Link to="/cs/cloud/linux-vfs-mount-page-cache-fsync#mount">VFS와 mount 글</Link>에서, 가득 찼을 때 어느 계정이 찬 것인지 가리는 법은{" "}
            <Link to="/cs/cloud/linux-disk-full-inode-deleted-files#diagnose">디스크가 찼다는 말의 네 계정</Link> 글에서 다룬다. 저장 쪽의 층은 이것으로 다 쌓았다.
          </p>
        </div>
      </section>

      <section id="hardening" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 서비스 망에 붙이기 전에 잠그는 것들</h2>
        <ShortExplainer spec={HARDENING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            막 설치한 서버가 가장 약하다. 패치는 설치 이미지가 만들어진 날에 멈춰 있고, 설치할 때 만든 계정 하나가 비밀번호로 열려 있다. 이대로 망에 붙이면 자동으로 주소를 훑는 프로그램이 먼저 찾아오므로, 붙이기 전에 다섯 가지를 한다.
          </p>
          <p className="leading-7">
            첫째는 SSH다. 비밀번호 로그인을 끄고 키로만 받으면 비밀번호를 찍어 보는 공격은 시도할 자리가 없어진다. root로 바로 들어오는 길도 막는데, 사람마다 자기 계정으로 들어와 필요한 때만 권한을 올려야 누가 무엇을 했는지 남기 때문이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{SSHD_CONFIG}</code>
          </pre>
          <p className="leading-7">
            이 설정을 만지다 사람이 자기를 가두는 사고가 난다. 지금 세션을 닫지 않은 채 <code>sshd -t</code>로 문법을 검사하고, 다시 읽게 한 뒤, 새 창에서 키 로그인이 되는지 본다. 그래도 잠겼다면 3절의 BMC 원격 화면이 남은 입구인 셈이다.
          </p>
        </div>
        <div className="my-6">
          <CitationBlock source="OpenBSD manual · sshd(8), -t" citeKey={2} href="https://man.openbsd.org/sshd">
            <q>Test mode. Only check the validity of the configuration file and sanity of the keys. This is useful for updating sshd reliably as configuration options may change.</q>
          </CitationBlock>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            둘째는 서버 자체의 방화벽이다. 망 입구에 방화벽이 있어도, 같은 망 안의 다른 서버가 뚫렸을 때 막아 줄 것은 이 서버의 규칙뿐이다. 기본을 거부로 두고 필요한 포트만 연다. 규칙이 패킷의 어느 지점에서 적용되는지는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks">netfilter 글</Link>에 있다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FIREWALL_RULES}</code>
          </pre>
          <p className="leading-7">
            셋째는 계정이다. 설치용 공용 계정을 없애고 사람마다 계정을 만들며, 관리자 권한은 개인이 아니라 그룹에 준다. 사람이 떠나면 그룹에서 빼는 것으로 끝나고, 권한을 올려 실행한 명령은 기록에 남는다. 정책 쪽 기준은{" "}
            <Link to="/cs/isms-aml/isms-auth-management">인증과 권한 관리</Link> 글에서 다룬다.
          </p>
          <p className="leading-7">
            넷째는 시간이다. 서버 시계가 틀리면 인증서 검사가 실패하고 여러 서버의 로그를 시간순으로 맞출 수 없으니, 시간 동기 프로그램을 켜고 실제로 맞았는지 읽어 본다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{TIME_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            다섯째는 패치와 로그다. 보안 업데이트를 올리고 로그를 서버 밖의 수집 서버로 보낸다. 침입한 쪽이 가장 먼저 지우는 것이 그 서버의 로그이기 때문이다. 자동 업데이트를 켤지는 따로 정해야 한다. 켜 두면 배포 절차 모르게 패키지가 바뀌는 길이 생기는데, 그 사고는{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#change-path">SRE로 서버 보기</Link> 글에 있다.
          </p>
          <p className="leading-7">
            이 다섯 가지를 문서의 점검표로만 두면 서버마다 조금씩 달라진다. 구성 관리 도구의 "원하는 상태"로 적어 두면 모든 서버에 같은 값이 들어가고, 나중에 손으로 바뀐 서버도 찾아낸다. 그 방식은{" "}
            <Link to="/cs/cloud/ops-automation-partial-failure#config-tool">운영 자동화 글</Link>이 이어 갈 몫이다.
          </p>
          <p className="leading-7">
            잠그는 일까지 끝나면 감시에 등록하고 서비스 망에 붙인다. 무엇을 지켜볼지는{" "}
            <Link to="/cs/cloud/observability-oncall">관측과 온콜</Link> 글의 몫이고, 여기서는 디스크 묶음의 상태와 남은 공간 두 가지가 알림으로 오는지만 확인하면 된다.
          </p>
        </div>
      </section>
    </>
  );
}
