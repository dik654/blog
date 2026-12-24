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
        <h2 className="mb-6 text-2xl font-bold">1. 서버가 도착했고, 설치 화면에 디스크가 이상하게 보입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 서버 한 대가 랙에 올라왔습니다. 4TB 디스크 네 개를 주문했는데, OS 설치 화면에는 디스크가 한 개만 보이거나 아예 안 보입니다. 서버는 다른 건물에 있어 모니터를 꽂으러 갈 수도 없습니다. 무엇부터 해야 할까요? 아래 그림이 그 순서를 1분 안에 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={BRINGUP_SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            막히는 까닭은 순서에 있습니다. 설치 화면에 디스크가 보이려면 디스크를 어떻게 묶을지가 먼저 정해져야 하고, 그 설정 화면을 멀리서 보려면 원격 관리 장치가 먼저 살아 있어야 합니다. 앞 단계가 뒤 단계의 전제라서, 건너뛴 단계는 뒤에서 반드시 다시 하게 됩니다.
          </p>
          <p className="leading-7">
            이 글은 그 순서를 처음부터 끝까지 한 번 걷습니다. 서버급 부품이 데스크톱과 무엇이 다른지는{" "}
            <Link to="/cs/gpu/hw-server-vs-desktop#serviceability">서버와 데스크톱</Link>이, 랙에 올리고 선을 꽂는 손기술은{" "}
            <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 현장 실무</Link>가 다룹니다. 여기서는 전원을 넣기 직전부터 서비스 망에 붙이기 직전까지만 봅니다.
          </p>
          <p className="leading-7">
            지금은 여덟 칸의 순서만 기억해도 됩니다. 다음 절부터 한 칸씩 열어, 무엇을 확인하고 어떤 명령으로 읽는지 봅니다.
          </p>
        </div>
        <ContentBoundary article="server-bringup-raid-lvm" />
      </section>

      <section id="hardware-check" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 전원을 넣기 전에 네 가지를 맞춰 봅니다</h2>
        <ShortExplainer spec={HARDWARE_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            전원을 넣기 전에 확인하는 이유는 비용입니다. 메모리가 두 장 모자란 것을 지금 알면 뚜껑을 열어 세면 끝이지만, 서비스에 넣은 뒤에 알면 서버를 빼고 사용자를 옮기는 작업이 됩니다. 이 글의 서버는 CPU 2개, 메모리 16장, 4TB 디스크 4개라고 가정합니다.
          </p>
          <p className="leading-7">
            가장 자주 틀리는 것은 전원입니다. 전원 장치가 두 개여도 둘이 같은 전원선에 꽂혀 있으면 차단기 하나에 서버가 꺼집니다. 눈으로 선을 따라가 서로 다른 줄인지 확인하고, 가능하면 한쪽을 뽑아 서버가 버티는지 봅니다. 두 줄에 전력을 얼마씩 실을지는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#why-two">전력 인입 경로</Link> 글의 몫입니다.
          </p>
          <p className="leading-7">
            일련번호와 랙 위치를 적는 일은 지루하지만, 디스크가 죽은 날 값을 합니다. 감시 화면은 "네 번째 칸 디스크 고장"이라고만 말하고, 현장 사람은 그 서버가 어느 랙 몇 번째 칸인지 기록으로 찾습니다. 기록이 틀리면 멀쩡한 서버의 디스크를 뽑습니다.
          </p>
          <p className="leading-7">
            네 쌍이 모두 맞으면 전원을 넣어도 됩니다. 하나라도 어긋나면 여기서 멈추는 편이 쌉니다.
          </p>
        </div>
      </section>

      <section id="bmc" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. BMC: OS가 없어도 응답하는 두 번째 입구</h2>
        <ShortExplainer spec={BMC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            BMC(Baseboard Management Controller)는 메인보드에 따로 붙은 작은 관리용 컴퓨터입니다. 서버 본체와 전원도, 네트워크 포트도, 운영체제도 따로라서 본체가 꺼져 있거나 OS가 멈춰도 응답합니다. 새 서버에는 아직 OS가 없으므로, 처음 하는 원격 작업은 전부 이 입구로 들어갑니다.
          </p>
          <p className="leading-7">
            그림의 두 점을 구분해 보세요. 분홍 원은 관리자가 보내는 명령과 키 입력이고, 하늘색 네모는 서버에서 돌아오는 화면과 기록, 서버로 들어가는 설치 이미지입니다. BMC가 하는 일은 결국 이 둘을 본체 대신 중계하는 것입니다.
          </p>
          <p className="leading-7">
            말을 거는 방법은 두 가지입니다. 오래된 방식은 IPMI이고 지금 표준은 HTTPS와 JSON을 쓰는 Redfish입니다. 서버 회사마다 관리 화면의 이름과 모양은 다르지만, 이 두 규격으로 묻는 법은 같습니다. Redfish 자원 구조는{" "}
            <Link to="/cs/gpu/hw-server-vs-desktop#paper-redfish">서버와 데스크톱 글의 Redfish 절</Link>에 있습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{BMC_COMMANDS}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{BMC_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            위 출력은 새벽 4시 11분에 전원 한 줄이 끊겼고 이중화가 깨졌다고 말합니다. OS 로그에는 이런 줄이 없습니다. 서버가 이유 없이 꺼졌다는 신고를 받으면 이 기록부터 읽습니다. 예시의 비밀번호를 인자로 주지 않은 이유는{" "}
            <Link to="/cs/cloud/ops-automation-partial-failure#secret-leak">자동화 글의 비밀 누출 절</Link>에서 다룹니다.
          </p>
          <p className="leading-7">
            함정은 이 장치의 힘입니다. 전원을 끄고, 화면을 보고, 다른 이미지로 부팅시킬 수 있으니 BMC를 얻은 사람은 서버를 얻은 것입니다. 그래서 서비스 망과 나눈 관리망에만 연결하고, 출고 때의 기본 계정을 바꾸고, 펌웨어를 올립니다. 반대로 관리망이 멈추면 장애 때 손이 없어지므로 관리망도 따로 이중화합니다.
          </p>
          <p className="leading-7">
            원격 입구는 이것으로 열렸습니다. 다음 절은 그 입구로 처음 들어가 보는 화면, 펌웨어 설정입니다.
          </p>
        </div>
      </section>

      <section id="firmware-bios" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. BIOS/UEFI 화면에서는 여섯 가지만 봅니다</h2>
        <ShortExplainer spec={BIOS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            설정 화면에는 항목이 수백 개지만 OS를 깔기 전에 볼 것은 많지 않습니다. 기준은 하나입니다. 나중에 바꾸려면 재부팅해야 하는 것, 그리고 서버마다 달라지면 증상이 달라지는 것을 지금 정합니다.
          </p>
          <p className="leading-7">
            UEFI는 옛 BIOS를 대신하는 펌웨어 규격입니다. 부팅 방식이 UEFI인지 옛 호환 방식인지에 따라 설치 프로그램이 만드는 파티션 모양이 달라집니다. 한 묶음의 서버가 두 방식으로 섞이면 복구 절차도 두 벌이 되므로 하나로 통일합니다.
          </p>
          <p className="leading-7">
            부팅 순서는 설치할 때와 설치한 뒤가 다릅니다. 네트워크로 설치하는 환경에서 네트워크 부팅을 맨 앞에 둔 채 운영하면, 재부팅한 서버를 설치 서버가 다시 밀어 버리는 사고가 납니다. 설치가 끝나면 OS 디스크를 첫째로 돌려놓습니다.
          </p>
          <p className="leading-7">
            시계는 사소해 보이지만 설치를 막습니다. 보드 시계가 몇 년 전으로 가 있으면 패키지 저장소의 인증서가 아직 유효하지 않은 것으로 보여 설치가 실패합니다. 부팅 뒤 시간이 어떻게 이어지는지는 9절에서, 부팅 순서 전체는{" "}
            <Link to="/cs/cloud/linux-systemd-boot-change-incidents#boot-chain">부팅 사슬 글</Link>에서 봅니다.
          </p>
          <p className="leading-7">
            같은 값을 수십 대에 손으로 넣으면 한두 대는 틀립니다. 따라서 값을 BMC로 읽어 기록해 두고 서버끼리 비교합니다. 한 대만 전원 정책이 다른 것은 정전이 난 날에야 드러나는데, 비교표에서는 설치 당일에 보입니다.
          </p>
          <p className="leading-7">
            펌웨어 쪽은 이 정도면 OS를 깔 준비가 됩니다. 남은 큰 결정은 디스크를 어떻게 묶느냐이고, 다음 세 절이 그것을 다룹니다.
          </p>
        </div>
      </section>
    </>
  );
}
