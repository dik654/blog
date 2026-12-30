import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BIOS_SHORT, BMC_SHORT, BRINGUP_SUMMARY_SHORT, HARDWARE_CHECK_SHORT } from "./viz/opening.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const BMC_COMMANDS = `# IPMI: 전원 상태, 하드웨어 이벤트 기록 (비밀번호는 인자 -P가 아니라 파일 -f 로)
ipmitool -I lanplus -H <BMC 주소> -U <계정> -f <비밀번호 파일> chassis power status
ipmitool -I lanplus -H <BMC 주소> -U <계정> -f <비밀번호 파일> sel list

# Redfish: 같은 정보를 HTTPS + JSON으로
curl -s --netrc-file <인증 파일> https://<BMC 주소>/redfish/v1/Systems`;

const BMC_OUTPUT = `(예시 출력)
Chassis Power is on
   1 | 03/02/2026 | 04:11:52 | Power Supply #0x52 | Power Supply AC lost | Asserted
   2 | 03/02/2026 | 04:11:53 | Power Unit #0x01 | Power redundancy lost | Asserted`;

/** 본문 대응: S(overview, 1분 요약) → B(hardware-check) → 0(bmc) → 1(firmware-bios). 숫자는 server-bringup-raid-lvm.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 새 서버의 설치 화면에 디스크가 예상과 다르게 보인다</h2>
        <ShortExplainer spec={BRINGUP_SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 서버 한 대가 랙에 올라왔다. 4TB 디스크 네 개를 주문했는데 OS 설치 화면에는 디스크가 한 개만 보이거나 아예 안 보이고, 서버는 다른 건물에 있어 모니터를 꽂으러 갈 수도 없다. 무엇부터 해야 할까? 위 그림이 그 순서를 1분 안에 보여 준다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            막히는 까닭은 순서에 있다. 설치 화면에 디스크가 보이려면 디스크를 어떻게 묶을지가 먼저 정해져야 하고, 그 설정 화면을 멀리서 보려면 원격 관리 장치가 먼저 살아 있어야 한다. 앞 단계가 뒤 단계의 전제라서, 건너뛴 단계는 뒤에서 반드시 다시 하게 된다.
          </p>
          <p className="leading-7">
            그러니 처음부터 끝까지 그 순서대로 한 번 걸어 보자. 서버급 부품이 데스크톱과 무엇이 다른지는{" "}
            <Link to="/cs/gpu/hw-server-vs-desktop#serviceability">서버와 데스크톱</Link>에서, 랙에 올리고 선을 꽂는 손기술은{" "}
            <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 현장 실무</Link>에서 다룬다. 여기서 보는 구간은 전원을 넣기 직전부터 서비스 망에 붙이기 직전까지다.
          </p>
          <p className="leading-7">
            지금은 여덟 칸의 순서만 기억해 두면 충분하고, 다음 절부터 한 칸씩 열어 무엇을 확인하고 어떤 명령으로 읽는지 본다.
          </p>
        </div>
        <ContentBoundary article="server-bringup-raid-lvm" />
      </section>

      <section id="hardware-check" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 전원을 넣기 전에 맞춰 볼 네 가지</h2>
        <ShortExplainer spec={HARDWARE_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            전원을 넣기 전에 확인하는 것은 비용 때문이다. 메모리가 두 장 모자란 것을 지금 알면 뚜껑을 열어 세면 끝이지만, 서비스에 넣은 뒤에 알면 서버를 빼고 사용자를 옮기는 작업이 된다. 이 글의 서버는 CPU 2개, 메모리 16장, 4TB 디스크 4개라고 가정한다.
          </p>
          <p className="leading-7">
            가장 자주 틀리는 것은 전원이다. 전원 장치가 두 개여도 둘이 같은 전원선에 꽂혀 있으면 차단기 하나에 서버가 꺼지므로, 눈으로 선을 따라가 서로 다른 줄인지 확인하고 가능하면 한쪽을 뽑아 서버가 버티는지 본다. 두 줄에 전력을 얼마씩 실을지는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#why-two">전력 인입 경로</Link> 글의 몫이다.
          </p>
          <p className="leading-7">
            일련번호와 랙 위치를 적는 일은 지루해도 디스크가 죽은 날 값을 한다. 감시 화면은 "네 번째 칸 디스크 고장"이라고만 말하고, 현장 사람은 그 서버가 어느 랙 몇 번째 칸인지를 기록에서 찾는다. 기록이 틀리면 멀쩡한 서버의 디스크를 뽑게 된다.
          </p>
          <p className="leading-7">
            네 쌍이 모두 맞으면 전원을 넣어도 된다. 하나라도 어긋나면 여기서 멈추는 편이 싸다.
          </p>
        </div>
      </section>

      <section id="bmc" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. BMC가 있으면 운영체제가 없어도 서버에 접속할 수 있다</h2>
        <ShortExplainer spec={BMC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            BMC(Baseboard Management Controller)는 메인보드에 따로 붙은 작은 관리용 컴퓨터다. 서버 본체와 전원도, 네트워크 포트도, 운영체제도 따로라서 본체가 꺼져 있거나 OS가 멈춰도 응답한다. 새 서버에는 아직 OS가 없으니 처음 하는 원격 작업은 전부 이 입구로 들어간다.
          </p>
          <p className="leading-7">
            그림의 두 점을 구분해 보자. 분홍 원은 관리자가 보내는 명령과 키 입력이고, 하늘색 네모는 서버에서 돌아오는 화면과 기록, 그리고 서버로 들어가는 설치 이미지다. BMC가 하는 일은 결국 이 둘을 본체 대신 중계하는 것이다.
          </p>
          <p className="leading-7">
            말을 거는 방법은 두 가지인데, 오래된 방식이 IPMI이고 지금 표준은 HTTPS와 JSON을 쓰는 Redfish다. 서버 회사마다 관리 화면의 이름과 모양은 달라도 이 두 규격으로 묻는 법은 같다. Redfish 자원 구조는{" "}
            <Link to="/cs/gpu/hw-server-vs-desktop#paper-redfish">서버와 데스크톱 글의 Redfish 절</Link>에 있다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{BMC_COMMANDS}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{BMC_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            위 출력은 새벽 4시 11분에 전원 한 줄이 끊겨 이중화가 깨졌다고 말한다. OS 로그에는 이런 줄이 없으니, 서버가 이유 없이 꺼졌다는 신고를 받으면 이 기록부터 읽는다. 예시에서 비밀번호를 인자로 주지 않은 이유는{" "}
            <Link to="/cs/cloud/ops-automation-partial-failure#secret-leak">자동화 글의 비밀 누출 절</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            함정은 이 장치의 힘에 있다. 전원을 끄고, 화면을 보고, 다른 이미지로 부팅시킬 수 있으니 BMC를 얻은 사람은 서버를 얻은 것이다. 그래서 서비스 망과 나눈 관리망에만 연결하고, 출고 때의 기본 계정을 바꾸고, 펌웨어를 올린다. 반대로 관리망이 멈추면 장애 때 손이 없어지므로 관리망도 따로 이중화한다.
          </p>
          <p className="leading-7">
            원격 입구는 이것으로 열렸다. 이 입구로 처음 들어가 보게 되는 화면이 펌웨어 설정이다.
          </p>
        </div>
      </section>

      <section id="firmware-bios" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. BIOS/UEFI 화면에서 볼 것은 여섯 가지</h2>
        <ShortExplainer spec={BIOS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            설정 화면에는 항목이 수백 개지만 OS를 깔기 전에 볼 것은 많지 않다. 기준은 하나로, 나중에 바꾸려면 재부팅해야 하는 값과 서버마다 달라지면 증상도 달라지는 값을 지금 정한다.
          </p>
          <p className="leading-7">
            UEFI는 옛 BIOS를 대신하는 펌웨어 규격이다. 부팅 방식이 UEFI냐 옛 호환 방식이냐에 따라 설치 프로그램이 만드는 파티션 모양이 달라지는데, 한 묶음의 서버에 두 방식이 섞이면 복구 절차도 두 벌이 되므로 하나로 통일한다.
          </p>
          <p className="leading-7">
            부팅 순서는 설치할 때와 설치한 뒤가 다르다. 네트워크로 설치하는 환경에서 네트워크 부팅을 맨 앞에 둔 채 운영하면, 재부팅한 서버를 설치 서버가 다시 밀어 버리는 사고가 난다. 그래서 설치가 끝나면 OS 디스크를 첫째로 돌려놓는다.
          </p>
          <p className="leading-7">
            시계는 사소해 보여도 설치를 막는다. 보드 시계가 몇 년 전으로 가 있으면 패키지 저장소의 인증서가 아직 유효하지 않은 것으로 보여 설치가 실패한다. 부팅 뒤 시간이 어떻게 이어지는지는 9절에서, 부팅 순서 전체는{" "}
            <Link to="/cs/cloud/linux-systemd-boot-change-incidents#boot-chain">부팅 사슬 글</Link>에서 본다.
          </p>
          <p className="leading-7">
            같은 값을 수십 대에 손으로 넣으면 한두 대는 틀리기 마련이라, 값을 BMC로 읽어 기록해 두고 서버끼리 비교한다. 한 대만 전원 정책이 다르다는 사실은 정전이 난 날에야 드러나지만, 비교표에서는 설치 당일에 보인다.
          </p>
          <p className="leading-7">
            펌웨어 쪽은 이 정도면 OS를 깔 준비가 된다. 남은 큰 결정은 디스크를 어떻게 묶느냐이고, 다음 세 절이 그것을 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
