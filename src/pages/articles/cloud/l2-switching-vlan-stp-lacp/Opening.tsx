import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { L2_SUMMARY_SHORT, MAC_LEARN_SHORT } from "./viz/forwarding.shorts";
import { VLAN_TAG_SHORT } from "./viz/vlan.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const MAC_TABLE_OUTPUT = `(예시 출력, Cisco IOS 계열 형식. MAC과 포트는 가정)
switch# show mac address-table vlan 20
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  20    0200.0000.000a    DYNAMIC     Gi1/0/1
  20    0200.0000.000b    DYNAMIC     Gi1/0/2

(예시 출력, Linux bridge. 같은 표를 서버 안에서 볼 때)
$ bridge fdb show br br0 | grep -v permanent
02:00:00:00:00:0a dev eth1 vlan 20 master br0
02:00:00:00:00:0b dev eth2 vlan 20 master br0`;

/** 본문 대응: S(overview, 1분 요약) → B(mac-learning) → 0(vlan-tag). 숫자는 l2-switching-vlan-stp-lacp.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 스위치에 꽂았는데 옆 서버에 안 닿을 때</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 서버를 랙에 올리고 스위치에 꽂았습니다. 링크 불은 들어왔고 주소도 맞게 넣었는데 바로 옆 서버로 ping이 가지 않습니다. 이때 먼저 볼 것은 서버가 아니라, 스위치가 프레임을 어느 포트로 보낼지 정하는 규칙입니다. 아래 그림이 그 규칙을 1분 안에 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={L2_SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글은 그림의 일곱 장면을 순서대로 엽니다. 스위치가 주소를 배우는 법, 망을 나누는 번호표, 스위치 사이를 잇는 선, 고리를 막는 장치, 선을 묶는 법, 포트에 꽂는 기기를 가리는 법입니다. 절마다 짧은 그림을 먼저 보고, 문단에서는 이유와 함정과 확인 명령을 짚습니다.
          </p>
          <p className="leading-7">
            명령은 Cisco IOS 계열과 Linux 예시로 적습니다. 장비 계열과 버전에 따라 이름과 출력이 다르므로 형식보다 무엇을 확인하는지를 가져가면 됩니다. IP 주소와 게이트웨이, 경로 선택은{" "}
            <Link to="/cs/cloud/ip-addressing-arp-routing-basics#overview">주소와 라우팅 기초 글</Link>이 맡고, 서버 안의 가상 스위치는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge">Linux bridge 절</Link>이 다룹니다.
          </p>
          <p className="leading-7">
            지금은 배우고, 찾고, 모르면 모두에게 보낸다는 순서만 기억하면 됩니다. 다음 절에서 그 표가 실제로 채워지는 과정을 한 줄씩 봅니다.
          </p>
        </div>
        <ContentBoundary article="l2-switching-vlan-stp-lacp" />
      </section>

      <section id="mac-learning" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 스위치는 출발지를 배우고 목적지를 찾습니다</h2>
        <ShortExplainer spec={MAC_LEARN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            스위치가 배우는 것은 출발지뿐입니다. 목적지는 배우는 대상이 아니라 찾는 대상이어서, 한 번도 프레임을 보낸 적 없는 서버는 표에 없습니다. 그래서 서버의 MAC이 표에 없다는 관찰은 서버가 조용하거나, 링크가 내려갔거나, 다른 포트에 꽂혔다는 세 가지로 좁혀집니다.
          </p>
          <p className="leading-7">
            확인은 MAC 하나를 표에서 찾는 것으로 시작합니다. Cisco IOS 계열 예시는 <code>show mac address-table address &lt;MAC&gt;</code>이고 Linux bridge에서는 <code>bridge fdb show</code>입니다. 읽을 칸은 세 개입니다. VLAN 번호, 포트, 그리고 배운 항목인지 손으로 적어 넣은 항목인지를 가르는 종류 칸입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MAC_TABLE_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            예시처럼 두 서버가 같은 VLAN 20의 서로 다른 포트에 보이면 스위치 쪽은 정상입니다. 한쪽이 다른 VLAN 번호로 보이면 포트 설정이, 엉뚱한 포트에 보이면 배선이 틀린 것입니다. 같은 MAC이 두 포트를 오가며 바뀌면 7절의 고리나 이중 연결을 의심합니다.
          </p>
          <p className="leading-7">
            flooding에는 덜 알려진 함정이 하나 있습니다. 스위치의 MAC 항목은 흔히 300초 뒤에 지워지는데, 라우터가 가진 IP와 MAC의 짝은 그보다 오래 남는 경우가 많습니다. 그러면 조용한 서버로 가는 프레임이 답이 올 때까지 계속 모든 포트로 퍼집니다. 남의 트래픽이 여러 포트에서 보이면 두 시간의 차이부터 확인합니다.
          </p>
          <p className="leading-7">
            여기까지가 스위치 한 대, 망 하나의 이야기입니다. 다음 절은 한 스위치 안에서 망을 여러 개로 나누는 번호표를 봅니다.
          </p>
        </div>
      </section>

      <section id="vlan-tag" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. VLAN은 flooding의 경계이고 trunk는 번호표를 붙입니다</h2>
        <ShortExplainer spec={VLAN_TAG_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            VLAN을 나누는 실무적인 이유는 2절의 flooding입니다. 브로드캐스트와 모르는 목적지 프레임은 VLAN 전체에 퍼지므로, 한 VLAN이 커질수록 모든 서버가 남의 프레임을 더 많이 받습니다. VLAN은 그 퍼짐을 끊는 경계이고, 스위치는 MAC 테이블도 VLAN마다 따로 찾습니다.
          </p>
          <p className="leading-7">
            포트는 두 종류로 기억하면 충분합니다. access 포트는 VLAN 하나에 속하고 서버와 태그 없는 프레임을 주고받습니다. trunk 포트는 여러 VLAN을 한 선으로 나르며 프레임마다 4바이트 태그를 붙입니다. 가상 머신 여러 대를 얹는 서버는 서버 쪽 포트도 trunk로 받아 서버 안에서 태그를 다룹니다.
          </p>
          <p className="leading-7">
            태그의 번호 칸이 12비트라서 번호는 4,096가지이고, 0과 4095가 예약이라 1부터 4094까지 씁니다. 태그 4바이트만큼 프레임이 길어지므로, 태그를 모르는 오래된 장비나 최대 길이를 빠듯하게 맞춘 구간에서는 큰 프레임만 사라지는 일이 생깁니다.
          </p>
          <p className="leading-7">
            native VLAN은 편의 기능이지만 사고의 출발점이기도 합니다. 태그 없는 프레임이 어느 VLAN인지를 양쪽 스위치가 각자 정하기 때문입니다. 그래서 쓰지 않는 번호로 옮겨 두거나 native에도 태그를 붙이는 설정을 쓰는 곳이 많습니다. 양쪽이 어긋났을 때의 증상은 5절에서 봅니다.
          </p>
          <p className="leading-7">
            프레임에 번호가 붙는 원리는 이것으로 충분합니다. 다음은 그 번호를 실제로 포트에 넣고 확인하는 순서입니다.
          </p>
        </div>
      </section>
    </>
  );
}
