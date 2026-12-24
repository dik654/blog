import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LINK_BUNDLE_SHORT, PORT_ACCESS_SHORT } from "./viz/bundle.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const BOND_OUTPUT = `(예시 출력, Linux bonding. 줄이고 주소는 가정)
$ cat /proc/net/bonding/bond0
Bonding Mode: IEEE 802.3ad Dynamic link aggregation
Transmit Hash Policy: layer3+4 (1)
MII Status: up
LACP rate: fast
Active Aggregator Info:
        Aggregator ID: 1
        Number of ports: 2
        Partner Mac Address: 02:00:00:00:00:1b   <- 상대 장비 ID

Slave Interface: eth0
MII Status: up
Speed: 10000 Mbps
Aggregator ID: 1                                 <- 두 선이 같은 번호
Slave Interface: eth1
MII Status: up
Speed: 10000 Mbps
Aggregator ID: 1`;

/** 본문 대응: 5(lacp) → 5(port-access). 숫자는 머리 주석의 공유 숫자(10G 둘, 해시 6·9·14 mod 2, 10G 상한). */
export default function Bundle() {
  return (
    <>
      <section id="lacp" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 묶은 링크는 흐름마다 선 하나를 고릅니다</h2>
        <ShortExplainer spec={LINK_BUNDLE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            묶음이 프레임을 번갈아 보내지 않는 이유는 순서입니다. 한 연결의 프레임을 두 선에 번갈아 실으면 선마다 지연이 조금씩 달라 도착 순서가 뒤바뀌고, TCP는 이를 손실로 오해해 속도를 줄입니다. 그래서 같은 흐름은 같은 선에만 싣고, 흐름을 가르는 기준으로 해시를 씁니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 흐름 셋이 타는 선"
          question="10G 선 두 개를 묶었을 때 흐름 세 개는 각각 어느 선을 탈까요?"
          scope="해시 값 6, 9, 14는 설명용 가정입니다. 실제 값은 주소와 포트 번호, 장비가 쓰는 해시 방식에 따라 달라집니다."
          steps={[
            { label: "흐름 1", expression: "6 mod 2", result: "0 → 선 0", reason: "해시를 선 수 2로 나눈 나머지가 선 번호입니다." },
            { label: "흐름 2", expression: "9 mod 2", result: "1 → 선 1", reason: "주소나 포트가 다르면 해시가 달라져 다른 선이 될 수 있습니다." },
            { label: "흐름 3", expression: "14 mod 2", result: "0 → 선 0", reason: "흐름 1과 값은 달라도 나머지가 같아 같은 선에 겹칩니다." },
            { label: "선마다 합계", expression: "선 0: 흐름 1, 3 / 선 1: 흐름 2", result: "2 대 1", reason: "흐름 수가 적으면 반반으로 나뉜다는 보장이 없습니다." },
            { label: "흐름이 하나뿐일 때", expression: "6 mod 2, 매 프레임 같은 값", result: "선 0만 사용, 상한 10G", reason: "같은 흐름은 해시가 변하지 않아 선 1을 한 번도 쓰지 않습니다." },
          ]}
          conclusion="묶음의 합계는 20G지만 흐름 하나의 상한은 선 하나인 10G이고, 전체 대역은 흐름이 여럿일 때만 채워집니다."
          caveats={["한 선이 끊기면 나머지가 선 수 1로 다시 계산되어 모든 흐름이 남은 선으로 옮겨 갑니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            해시에 무엇을 넣을지는 설정입니다. MAC 주소만 넣으면 게이트웨이를 거치는 트래픽은 목적지 MAC이 모두 같아 한 선에 몰립니다. IP와 포트 번호까지 넣으면 연결마다 값이 달라져 더 고르게 퍼집니다. Linux bonding에서는 <code>xmit_hash_policy</code>로 layer2, layer2+3, layer3+4 가운데 고릅니다.
          </p>
          <p className="leading-7">
            놓치기 쉬운 점은 방향마다 해시가 따로라는 것입니다. 서버가 보내는 쪽은 서버의 설정이, 서버가 받는 쪽은 스위치의 설정이 정합니다. 서버만 layer3+4로 바꾸면 올라가는 트래픽만 퍼지고, 내려오는 트래픽은 그대로 한 선에 몰릴 수 있습니다.
          </p>
          <p className="leading-7">
            묶음 상태는 Linux에서 <code>cat /proc/net/bonding/bond0</code>으로 봅니다. 읽을 것은 모드가 802.3ad인지, 선마다 상태가 up인지, 그리고 선마다 적힌 묶음 번호와 상대 장비 ID가 같은지입니다. 번호가 서로 다르면 두 선이 한 묶음으로 협상되지 않은 것입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{BOND_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            협상 없이 묶는 정적 묶음도 있지만 확인 절차가 없다는 것이 약점입니다. 한쪽 선이 다른 스위치에 잘못 꽂혀도 계속 보내서 프레임이 사라집니다. LACP는 응답이 끊긴 선을 묶음에서 빼며, 상대에게 제어 프레임을 30초마다 받을지 1초마다 받을지를 고릅니다. 양쪽 가운데 하나는 먼저 말을 거는 active여야 협상이 시작됩니다.
          </p>
          <p className="leading-7">
            스위치 두 대에 걸친 묶음은 표준이 아니라 장비 회사마다 이름과 구현이 다른 기능입니다. 같은 계열 두 대끼리만 되고, 펌웨어는 한 대씩 올려야 하며, 두 대의 버전이 다른 시간을 지원하는지 설명서로 확인합니다. 스위치 설정 없이 쓰는 active-backup 모드도 있지만 한 번에 선 하나만 씁니다.
          </p>
          <p className="leading-7">
            같은 해시 분산을 라우터가 경로 여러 개에 쓰는 것이 ECMP입니다. 원리는{" "}
            <Link to="/cs/cloud/ip-addressing-arp-routing-basics#route-choice">경로 고르기 절</Link>에서, 데이터센터 패브릭에서의 쓰임은{" "}
            <Link to="/cs/gpu/hw-network#fabric-oversubscription">서버 네트워크 기초 글</Link>에서 이어집니다. 선 이야기는 여기까지이고, 마지막으로 그 포트에 무엇을 꽂아도 되는지를 봅니다.
          </p>
        </div>
      </section>

      <section id="port-access" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 포트 보안은 몇 대인지 세고 802.1X는 누구인지 묻습니다</h2>
        <ShortExplainer spec={PORT_ACCESS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            두 기능은 막는 대상이 다릅니다. 포트 보안은 한 포트에 몇 대가 보이는지를 제한하고, 802.1X는 꽂은 기기가 허락된 것인지를 확인합니다. 회의실이나 사무 공간처럼 누구나 선을 꽂을 수 있는 포트에서는 둘 다 쓸모가 있습니다.
          </p>
          <p className="leading-7">
            서버실 포트에 포트 보안을 거는 일은 신중해야 합니다. 가상 머신이 늘거나 NIC를 바꾸면 한 포트의 MAC 수가 정상적으로 변하고, 그때마다 포트가 꺼지면 장애를 스스로 만드는 셈입니다. 서버 포트는 보통 이 기능보다 배선 기록과 VLAN 분리로 다룹니다.
          </p>
          <p className="leading-7">
            802.1X를 켠 포트에서 링크는 Up인데 아무것도 안 된다면 인증 전 상태일 수 있습니다. 통과 전에는 인증 프레임만 지나가기 때문입니다. 스위치의 인증 세션 상태와 인증 서버의 거절 기록을 함께 봐야 원인이 나옵니다. 인증 서버에 닿지 못할 때 포트를 열지 막을지도 미리 정해 두는 값입니다.
          </p>
          <p className="leading-7">
            이제 일곱 장면이 모두 열렸습니다. 다음 절은 이 지식을 고장 한 건에 순서대로 적용합니다.
          </p>
        </div>
      </section>
    </>
  );
}
