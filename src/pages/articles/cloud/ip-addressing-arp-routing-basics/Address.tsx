import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ARP_SPOOF_SHORT, NDP_NEIGHBOR_SHORT, WRONG_MASK_SHORT } from "./viz/address.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const WRONG_MASK_OUTPUT = `(예시 출력, Linux. 맞는 값은 10.0.1.70/26, 게이트웨이 10.0.1.65)
$ ip -br addr show dev eth0
eth0    UP    10.0.1.70/24                      <- /26이어야 하는데 /24

$ ip route
default via 10.0.1.65 dev eth0
10.0.1.0/24 dev eth0 proto kernel scope link    <- .0 ~ .255 전체를 직접 찾음

$ ip route get 10.0.1.130
10.0.1.130 dev eth0 src 10.0.1.70               <- via가 없음: 게이트웨이를 안 거침`;

const ARPING_OUTPUT = `(예시 출력, Linux arping. MAC은 가정)
$ arping -c 2 -I eth0 10.0.1.20
Unicast reply from 10.0.1.20 [02:00:00:00:00:0B]  0.7ms
Unicast reply from 10.0.1.20 [02:00:00:00:00:0C]  0.9ms   <- 같은 IP에 MAC이 둘`;

const NDP_OUTPUT = `(예시 출력, Linux. 주소는 문서용 범위)
$ ip -6 neigh show dev eth0
2001:db8:1::b dev eth0 lladdr 02:00:00:00:00:0b REACHABLE
fe80::1 dev eth0 lladdr 02:00:00:00:00:01 router STALE     <- router: RA를 보낸 장비

$ ip -6 route
2001:db8:1::/64 dev eth0 proto ra
default via fe80::1 dev eth0 proto ra                      <- 기본 경로가 링크 로컬 주소`;

/** 본문 대응: 1(mask-gateway) → 2(arp-spoofing) → 3(ndp). 숫자는 머리 주석의 공유 숫자(10.0.1.70/26, 게이트웨이 10.0.1.65). */
export default function Address() {
  return (
    <>
      <section id="mask-gateway" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 마스크와 게이트웨이를 잘못 넣으면 일부만 안 됩니다</h2>
        <ShortExplainer spec={WRONG_MASK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            세 가지 실수의 공통점은 전부가 아니라 일부만 안 된다는 것입니다. 그래서 발견이 늦습니다. 올린 직후 옆 서버로 ping을 한 번 보내 보고 끝내면 셋 다 통과합니다. 어떤 목적지가 안 되는지의 무늬가 원인을 가리키므로, 확인할 목적지를 같은 망 하나와 망 밖 하나로 미리 정해 둡니다.
          </p>
          <p className="leading-7">
            마스크가 넓을 때 실패하는 이유는 2절의 규칙 그대로입니다. 서버는 10.0.1.130을 같은 망이라고 판단했으므로 게이트웨이에 넘기지 않고 직접 ARP로 묻습니다. 하지만 그 주소는 실제로는 다른 망에 있어 브로드캐스트가 닿지 않고, 답이 없으니 프레임을 만들지 못합니다.
          </p>
          <p className="leading-7">
            마스크가 좁을 때는 반대로 통신이 됩니다. 이웃에게 갈 패킷을 게이트웨이로 보내도 게이트웨이가 다시 같은 망으로 돌려보내 주기 때문입니다. 대신 길이 한 번 꺾이고, 게이트웨이가 방화벽이면 같은 망 사이의 통신이 뜻밖에 정책에 걸립니다. 느리거나 가끔 막히는 증상으로 나타납니다.
          </p>
          <p className="leading-7">
            확인은 세 명령이면 됩니다. <code>ip -br addr</code>은 주소와 접두 길이를, <code>ip route</code>는 기본 경로와 직접 연결된 망을, <code>ip route get</code>은 목적지 하나에 대해 서버가 실제로 고른 길을 보여 줍니다. 아래는 마스크를 넓게 넣은 서버의 출력입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{WRONG_MASK_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            마지막 줄에서 읽을 것은 <code>via</code>가 있느냐입니다. 다른 망의 주소인데 <code>via</code> 없이 <code>dev eth0</code>만 나오면 서버가 그 주소를 직접 찾겠다는 뜻이고, 마스크가 넓다는 증거입니다. 반대로 같은 망 이웃인데 <code>via 10.0.1.65</code>가 붙어 나오면 마스크가 좁은 것입니다.
          </p>
          <p className="leading-7">
            게이트웨이 주소가 틀린 경우는 <code>ip neigh</code>에서 그 주소가 <code>FAILED</code>로 보입니다. 주소를 다른 망의 것으로 적었다면 서버가 설정 자체를 거부하기도 합니다. 주소를 자동으로 나눠 주는 DHCP 환경에서는 서버가 아니라 나눠 주는 쪽의 설정이 틀린 것이므로, 같은 망의 다른 서버도 같은 값을 받았는지 봅니다. 이 절의 세 무늬만 기억해도 9절까지 건너뛰고 10절로 가도 됩니다.
          </p>
        </div>
      </section>

      <section id="arp-spoofing" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. ARP는 응답을 의심하지 않습니다</h2>
        <ShortExplainer spec={ARP_SPOOF_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ARP 스푸핑이 되는 이유는 ARP가 서로 믿는 장비만 있는 망을 전제로 만들어졌기 때문입니다. 응답에는 서명도 없고, 받는 쪽은 자기가 물었던 적이 있는지도 따지지 않는 구현이 많습니다. 그래서 같은 망에 들어온 장비 하나가 다른 장비들의 ARP 테이블을 바꿀 수 있습니다.
          </p>
          <p className="leading-7">
            공격의 전제는 같은 망 안에 있어야 한다는 것입니다. ARP는 라우터를 넘지 못하므로 밖에서는 할 수 없습니다. 그래서 망을 작게 나누는 것과, 포트에 꽂히는 기기를 가리는 것이 첫 방어입니다. 뒤쪽은{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#port-access">L2 스위칭 글의 포트 보안 절</Link>이 다룹니다.
          </p>
          <p className="leading-7">
            요청 없이 오는 ARP를 모두 막을 수는 없습니다. 묻지 않았는데 보내는 ARP(gratuitous ARP)에는 정상 용도가 있습니다. 이중화한 장비 한 쌍에서 예비 쪽이 주소를 넘겨받으면, 이 주소는 이제 내 MAC이라고 알려 이웃들의 표를 고칩니다. 이것이 막히면 전환 뒤에도 이웃들이 죽은 장비로 프레임을 보냅니다.
          </p>
          <p className="leading-7">
            그래서 스위치는 내용을 보고 가립니다. 주소를 나눠 줄 때 어느 포트의 어느 MAC에 어느 IP가 나갔는지 기억해 두고, 그 짝과 맞지 않는 ARP 응답만 버립니다. 일부 장비에서 dynamic ARP inspection이라 부르는 기능이고, 이름과 설정은 계열마다 다릅니다. 주소를 손으로 넣은 서버는 짝을 따로 등록해야 합니다.
          </p>
          <p className="leading-7">
            현장에서 더 자주 만나는 것은 공격이 아니라 주소 충돌입니다. 같은 IP를 두 서버에 넣으면 두 서버가 번갈아 답해서 이웃의 표가 계속 바뀌고, 연결이 몇 초마다 끊겼다 이어집니다. <code>arping</code>은 ARP 요청을 직접 보내 누가 답하는지 보여 주므로 이를 바로 가립니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ARPING_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            답한 MAC이 둘이면 그 MAC을 스위치의 MAC 테이블에서 찾아 어느 포트에 꽂힌 장비인지 따라갑니다. 주소를 넣기 전에 같은 명령으로 그 주소가 비어 있는지 먼저 물어보는 습관이 충돌을 막습니다. 다음 절은 같은 일을 IPv6가 어떻게 하는지 봅니다. IPv4만 쓰는 망이라면 7절로 건너뛰어도 됩니다.
          </p>
        </div>
      </section>

      <section id="ndp" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. IPv6는 ARP 대신 NDP로 이웃을 찾습니다</h2>
        <ShortExplainer spec={NDP_NEIGHBOR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NDP(Neighbor Discovery Protocol, 이웃 발견)는 ARP가 하던 일에 몇 가지를 더 맡습니다. MAC을 찾는 것 말고도 라우터를 찾고, 망의 접두를 받아 주소를 스스로 만들고, 그 주소를 다른 장비가 이미 쓰는지 확인합니다. 모두 ICMPv6 메시지로 오갑니다.
          </p>
          <p className="leading-7">
            멀티캐스트로 묻는 것이 ARP와 가장 다른 점입니다. ARP 요청은 같은 망의 모든 장비가 받아서 자기 것인지 따져 봐야 합니다. NDP의 묻기는 대상 주소의 끝 24비트로 만든 그룹에만 가므로, 끝자리가 같은 소수의 장비만 받습니다. IPv6에는 브로드캐스트라는 개념이 없습니다.
          </p>
          <p className="leading-7">
            링크 로컬 주소는 IPv4에 익숙한 사람이 처음 막히는 곳입니다. <code>fe80::</code>으로 시작하는 이 주소는 인터페이스가 올라오면 자동으로 붙고, 같은 선 안에서만 뜻이 있습니다. 여러 인터페이스에 같은 범위가 있으므로 이 주소로 ping을 보낼 때는 <code>ping fe80::1%eth0</code>처럼 어느 인터페이스인지 붙여야 합니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NDP_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            출력에서 기본 경로의 다음 장비가 링크 로컬 주소인 것은 고장이 아니라 정상입니다. 라우터는 자기 링크 로컬 주소로 RA(Router Advertisement, 라우터 알림)를 보내고, 서버는 그 주소를 기본 경로로 삼습니다. IPv6 망의 접두가 대부분 /64인 것도 서버가 뒤 64비트를 스스로 채우는 이 방식 때문입니다.
          </p>
          <p className="leading-7">
            가장 흔한 고장은 방화벽에서 ICMP를 통째로 막는 습관을 IPv6에 그대로 옮기는 것입니다. IPv4에서는 ping만 안 되고 끝나지만, IPv6에서는 이웃 찾기와 라우터 알림이 ICMPv6라서 통신 자체가 끊깁니다. 가짜 RA로 기본 경로를 가로채는 공격도 있어, 스위치에서 서버 포트로 들어오는 RA를 버리는 설정을 함께 씁니다. 주소 쪽은 여기까지이고, 다음 절부터는 라우터의 경로표로 넘어갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
