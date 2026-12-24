import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOOP_STORM_SHORT, STP_ROOT_SHORT } from "./viz/loop.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const STP_OUTPUT = `(예시 출력, Cisco IOS 계열 형식을 줄인 것. 주소와 포트는 가정)
switch3# show spanning-tree vlan 20
VLAN0020
  Spanning tree enabled protocol rstp
  Root ID    Priority    4116                 <- 4096 + VLAN 번호 20
             Address     0200.0000.001b       <- 의도한 루트(스위치 1)인가
  Bridge ID  Priority    32788                <- 32768 + 20, 이 스위치
             Address     0200.0000.002c

Interface      Role Sts Cost      Prio.Nbr Type
Te1/1/1        Root FWD 2000      128.49   P2p   <- 루트로 가는 포트
Te1/1/2        Altn BLK 2000      128.50   P2p   <- 막아 둔 예비 길
Gi1/0/10       Desg FWD 20000     128.10   P2p Edge  <- 서버 포트`;

/** 본문 대응: 4(loop-storm) → 4(stp). 숫자는 머리 주석의 공유 숫자(…1B·…0A·…2C, 32768 → 4096, 30~50초). */
export default function Loop() {
  return (
    <>
      <section id="loop-storm" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 선 하나가 고리를 만들면 브로드캐스트가 멈추지 않습니다</h2>
        <ShortExplainer spec={LOOP_STORM_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2절의 flooding 규칙에는 받은 프레임을 전에 본 적이 있는지 따지는 단계가 없습니다. 길이 하나일 때는 문제가 없지만, 고리가 생기면 같은 프레임이 돌아와 또 복사됩니다. IP 패킷은 장비를 지날 때마다 TTL이 줄어 언젠가 버려지는데, 이더넷 프레임에는 그런 칸이 없습니다.
          </p>
          <p className="leading-7">
            증상은 서버 한 대가 아니라 망 전체에서 한꺼번에 납니다. 스위치 CPU가 치솟아 관리 접속이 느려지고, 여러 포트의 불이 같은 박자로 깜빡이고, 로그에 같은 MAC이 포트를 오간다는 경고가 쏟아집니다. 작업 직후에 이런 모습이면 원인은 대개 방금 한 배선입니다.
          </p>
          <p className="leading-7">
            그래서 첫 조치는 분석이 아니라 방금 꽂은 선을 뽑는 것입니다. 관리 접속이 이미 안 되면 장비 앞에 가서 뽑아야 하므로, 배선 작업은 손이 닿는 곳에 사람이 있을 때 합니다. 사고 중의 역할과 기록은{" "}
            <Link to="/cs/gpu/dc-incident-response#overview">데이터센터 장애 대응 글</Link>의 순서를 따릅니다.
          </p>
          <p className="leading-7">
            포트별로 브로드캐스트 양에 상한을 두는 기능도 있지만, 피해를 줄일 뿐 고리를 없애지는 못합니다. 고리 자체를 끊는 장치가 다음 절의 주제입니다.
          </p>
        </div>
      </section>

      <section id="stp" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. STP는 루트를 뽑고 남는 포트를 막습니다</h2>
        <ShortExplainer spec={STP_ROOT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            STP가 하는 일은 한 문장입니다. 스위치 하나를 기준점인 루트로 뽑고, 모든 스위치가 루트까지 가장 싼 길 하나만 남긴 채 나머지 포트를 막습니다. 고리는 길이 둘일 때 생기므로 길을 하나로 줄이면 사라집니다. 막힌 포트는 링크가 올라와 있어도 데이터를 보내지 않으므로, 선을 꽂았는데 트래픽이 없다고 해서 고장은 아닙니다.
          </p>
          <p className="leading-7">
            루트 선정에서 운영자가 정할 것은 우선순위입니다. 기본값이 흔히 32768이라 그대로 두면 MAC 주소가 가장 작은 스위치, 대개 가장 오래된 장비가 루트가 됩니다. 그러면 트래픽이 구석의 낡은 스위치를 거쳐 돕니다. 중심 스위치의 우선순위를 낮추고, 예비 루트도 그다음 값으로 정해 둡니다.
          </p>
          <p className="leading-7">
            그림에서 어느 포트를 막을지는 두 단계로 정해졌습니다. 먼저 루트까지의 비용이 작은 쪽이 이기고, 비용이 같으면 브리지 ID가 작은 쪽이 그 구간의 주인이 됩니다. 비용은 링크 속도에서 나오므로, 느린 선과 빠른 선이 섞인 망에서는 그림과 다른 포트가 막힙니다.
          </p>
          <p className="leading-7">
            확인 명령은 Cisco IOS 계열 예시로 <code>show spanning-tree vlan 20</code>입니다. 읽을 것은 루트의 브리지 ID가 의도한 장비인지, 그리고 이 스위치의 포트마다 역할과 상태가 무엇인지입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{STP_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            옛 STP는 포트를 열기 전에 타이머를 두 번(기본 15초씩) 기다렸고, 건너편 길이 끊긴 것을 알아채는 데 최대 20초가 더 걸렸습니다. RSTP는 이웃끼리 제안과 동의를 주고받아 타이머를 기다리지 않고 엽니다. 다만 VLAN마다 따로 계산하는 변형을 기본으로 쓰는 장비가 많아, 계열을 섞을 때는 서로 맞는 방식인지 설명서로 확인합니다.
          </p>
          <p className="leading-7">
            PortFast와 BPDU Guard는 짝으로 켭니다. PortFast만 켠 포트에 스위치를 꽂으면 대기 없이 열려 그 순간 고리가 생기기 때문입니다. PortFast가 없으면 반대 문제가 납니다. 부팅한 서버가 포트가 열리기를 기다리다 주소 받기에 실패합니다.
          </p>
          <p className="leading-7">
            BPDU Guard가 끈 포트는 err-disabled 상태가 됩니다. 이 상태는 포트 보안 위반이나 링크가 너무 자주 오르내리는 경우처럼, 보호 기능이 포트를 스스로 끈 결과를 통틀어 부르는 이름입니다. Cisco IOS 계열 예시 <code>show interfaces status err-disabled</code>가 포트별 원인을 보여 줍니다.
          </p>
          <p className="leading-7">
            살리는 순서는 원인을 먼저 없애고 포트를 껐다 켜는 것입니다. 일정 시간 뒤 자동으로 살리는 타이머도 있지만, 고리 방지로 꺼진 포트를 자동 복구에 맡기면 고리가 주기적으로 되살아납니다. 랙 앞에서 포트와 선을 확인하는 요령은{" "}
            <Link to="/cs/gpu/dc-rack-floor-practice#overview">랙 앞 현장 실무 글</Link>에 있습니다.
          </p>
          <p className="leading-7">
            고리를 막으면 남는 선은 쉬게 됩니다. 두 선을 모두 쓰고 싶다면 방법이 달라야 하고, 그것이 다음 절입니다.
          </p>
        </div>
      </section>
    </>
  );
}
