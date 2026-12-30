import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SVI_GATEWAY_SHORT, TRUNK_MISMATCH_SHORT, VLAN_VERIFY_SHORT } from "./viz/vlan.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const VLAN_CONFIG = `(Cisco IOS 계열 예시. 포트 이름과 VLAN 이름은 가정, 버전마다 다를 수 있음)
switch# configure terminal
switch(config)# vlan 20
switch(config-vlan)# name app-servers
switch(config-vlan)# interface GigabitEthernet1/0/10
switch(config-if)# switchport mode access
switch(config-if)# switchport access vlan 20
switch(config-if)# end`;

const VLAN_CHECK_OUTPUT = `(예시 출력, Cisco IOS 계열 형식을 줄인 것)
switch# show vlan brief
VLAN Name            Status    Ports
1    default         active    Gi1/0/11, Gi1/0/12
20   app-servers     active    Gi1/0/10              <- ① 포트가 20번 줄에

switch# show interfaces trunk
Port       Mode    Status      Native vlan
Te1/1/1    on      trunking    1
Port       Vlans allowed on trunk
Te1/1/1    10,20                                     <- ② 허용 목록에 20

switch# show mac address-table vlan 20
  20    0200.0000.000b    DYNAMIC    Gi1/0/10        <- ③ 서버 MAC이 학습됨`;

/** 본문 대응: 1(vlan-config) → 2(trunk-mismatch) → 3(svi). 숫자는 머리 주석의 공유 숫자(VLAN 20, 10.0.10.1, 10.0.20.1). */
export default function Vlan() {
  return (
    <>
      <section id="vlan-config" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 포트를 VLAN에 추가하고 세 곳을 확인한 뒤 저장한다</h2>
        <ShortExplainer spec={VLAN_VERIFY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            새 서버 포트를 VLAN 20에 넣는 작업을 그대로 따라가 보자. VLAN을 만들지 않고 포트만 넣으면 장비에 따라 VLAN이 자동으로 생기기도 하고 포트가 비활성으로 남기도 하므로, 만드는 줄을 먼저 친 뒤 포트를 할당한다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{VLAN_CONFIG}</code>
          </pre>
          <p className="leading-7">
            확인할 곳은 그림의 세 곳이고 순서도 같다. <code>show vlan brief</code>에서는 포트가 20번 줄에 있는지, <code>show interfaces trunk</code>에서는 위쪽 trunk의 허용 목록에 20이 있는지 본다. 마지막으로 <code>show mac address-table vlan 20</code>에 서버 MAC이 배워졌는지 확인한다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{VLAN_CHECK_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            세 번째 확인이 비어 있어도 곧바로 고장이라고 단정할 수는 없는데, 서버가 아직 프레임을 한 번도 보내지 않았을 수 있기 때문이다. 이때는 서버에서 게이트웨이로 ping을 한 번 보낸 뒤 다시 본다. 그래도 없으면 서버 쪽 링크와 인터페이스 설정으로 넘어간다.
          </p>
          <p className="leading-7">
            저장은 확인한 뒤에 한다. 바꾼 내용은 running 설정에만 있어서 <code>copy running-config startup-config</code>로 옮겨야 재부팅 뒤에도 남는다. 거꾸로 이 성질이 안전장치가 되기도 하는데, 원격 작업 중 접속이 끊겼어도 저장 전이라면 재부팅으로 원래 상태로 돌아오기 때문이다.
          </p>
          <p className="leading-7">
            결국 순서는 바꾸고, 확인하고, 저장하고, 저장 전후 설정을 백업하는 것이다. 정해진 시간 안에 확정하지 않으면 스스로 되돌리는 기능을 가진 장비도 있지만 이름과 명령은 계열마다 다르다. 변경 전체를 계획하고 되돌리는 기준은{" "}
            <Link to="/cs/cloud/deploy-change-management#overview">배포와 변경 관리 글</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            스위치 한 대 안의 확인은 여기서 끝난다. 두 대의 설정이 서로 어긋나면 어떤 일이 벌어질까?
          </p>
        </div>
      </section>

      <section id="trunk-mismatch" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 트렁크 양쪽의 설정이 어긋나면 특정 VLAN만 끊길 수 있다</h2>
        <ShortExplainer spec={TRUNK_MISMATCH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 고장이 까다로운 까닭은 눈에 보이는 것이 전부 정상이라는 데 있다. 링크는 Up이고 다른 VLAN은 잘 되며, 각 스위치의 설정도 그 자체로는 틀린 곳이 없다. 틀린 것은 두 설정 사이의 관계라서 한쪽 화면만 봐서는 드러나지 않는다.
          </p>
          <p className="leading-7">
            흔한 원인은 새 VLAN을 추가하면서 경로에 있는 trunk 가운데 하나를 빠뜨리는 것이다. 서버와 가장 가까운 스위치만 고치고 위쪽 스위치의 허용 목록을 건드리지 않으면, 같은 스위치의 서버끼리는 통하는데 스위치를 건너면 안 되는 증상이 난다.
          </p>
          <p className="leading-7">
            허용 목록을 고칠 때도 함정이 있다. Cisco IOS 계열에서 <code>switchport trunk allowed vlan 20</code>은 목록을 20 하나로 바꿔 버리며, 더하려면 <code>add</code>를 붙여야 한다. 운영 중인 trunk에서 이 한 낱말을 빠뜨리면 다른 VLAN이 한꺼번에 끊기므로, 치기 전에 현재 목록부터 적어 둔다.
          </p>
          <p className="leading-7">
            native VLAN 불일치는 끊김이 아니라 섞임이라 더 위험하다. 일부 장비는 이웃 발견 프로토콜로 불일치를 로그에 경고하지만, 그 기능이 꺼져 있으면 아무 표시도 없다. 섞인 VLAN으로는 원래 닿으면 안 되는 서버에 닿을 수 있으니 보안 문제이기도 하다.
          </p>
          <p className="leading-7">
            지금까지는 같은 VLAN이 스위치를 건너는 이야기였다. 그러면 서로 다른 VLAN의 서버는 어떻게 만날까?
          </p>
        </div>
      </section>

      <section id="svi" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. VLAN 사이는 L3 스위치의 SVI가 잇는다</h2>
        <ShortExplainer spec={SVI_GATEWAY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            VLAN을 나누면 서로 다른 VLAN은 프레임 수준에서 완전히 남이 된다. 다시 이으려면 IP 주소를 보고 넘겨 주는 장치가 필요한데, 그 일을 스위치 안에서 하는 것이 L3 스위치다. L2 스위치가 MAC만 보고 같은 VLAN 안에서 포트를 고른다면, L3 스위치는 여기에 IP 경로표를 더한다.
          </p>
          <p className="leading-7">
            SVI는 VLAN마다 하나씩 만드는 가상 인터페이스이고, 서버가 게이트웨이로 쓰는 주소가 여기에 붙는다. Cisco IOS 계열 예시로는 <code>interface Vlan20</code> 아래에 주소를 주고 <code>show ip interface brief</code>로 상태를 본다. 서버가 게이트웨이의 MAC을 알아내는 과정은{" "}
            <Link to="/cs/cloud/ip-addressing-arp-routing-basics#arp-resolve">ARP 절</Link>에서 이어진다.
          </p>
          <p className="leading-7">
            게이트웨이에 ping이 안 갈 때 SVI 상태부터 보는 이유는 그림의 마지막 장면에 있다. 그 VLAN에 살아 있는 포트가 하나도 없으면 SVI가 내려가고, 내려간 SVI의 망은 경로표에서 빠진다. 새 VLAN과 SVI만 먼저 만든 직후에 흔히 보는 모습이다.
          </p>
          <p className="leading-7">
            VLAN 사이를 잇는 자리는 통제 지점이기도 하다. 어떤 VLAN이 어느 VLAN에 닿아도 되는지를 여기서 거르며, 그 정책을 구역 단위로 짜는 법은{" "}
            <Link to="/cs/isms-aml/isms-security-infra#zone-flow-policy">보안 인프라 글</Link>에 있다. 여기까지는 선이 한 줄뿐인 망이었고, 다음 절에서는 선이 하나 더 꽂힌다.
          </p>
        </div>
      </section>
    </>
  );
}
