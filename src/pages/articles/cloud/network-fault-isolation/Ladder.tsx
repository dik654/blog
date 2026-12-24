import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PING_SHORT, PORTUP_SHORT, SPLIT_SHORT } from "./viz/order.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 min-w-0 overflow-x-auto rounded-lg bg-neutral-950 p-4 text-xs leading-6 text-neutral-100";

/** 본문 대응: 0(small-case, 여섯 칸을 명령으로) → 1(reach-split) → 2(ping-limits) → 3(port-up). 주소는 공유 사례 그대로. */
export default function Ladder() {
  return (
    <>
      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 주소 하나로 여섯 칸을 내려가 봅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 글이 끝까지 쓰는 사례입니다. 3층의 Linux 서버 한 대가 주소 10.0.10.25/24를 쓰고, 밖으로 나가는 문은 10.0.10.1입니다. 열려는 곳은 app.example.com이고 그 주소는 203.0.113.10입니다(모두 예시 주소). 신고는 "외부 사이트가 열리다 멈춘다"입니다. 아래에서 위로 칸마다 명령 하나씩으로 확인합니다.
          </p>
        </div>
        <pre className={PRE}>{`# ① 물리: 선이 살아 있나                                   (이하 모두 예시 출력)
$ ip -br link show eth0
eth0   UP   52:54:00:12:34:56 <BROADCAST,MULTICAST,UP,LOWER_UP>

# ② 주소: 주소를 받았나
$ ip -br addr show eth0
eth0   UP   10.0.10.25/24

# ③ 이웃: 문의 하드웨어 주소를 알아냈나
$ ip neigh show 10.0.10.1
10.0.10.1 dev eth0 lladdr 00:00:5e:00:01:01 REACHABLE

# ④ 문과 경로: 문에 닿나, 밖으로 갈 때 어느 문을 쓰나
$ ping -c 3 10.0.10.1
3 packets transmitted, 3 received, 0% packet loss
$ ip route get 203.0.113.10
203.0.113.10 via 10.0.10.1 dev eth0 src 10.0.10.25

# ⑤ 경계 너머: 숫자 주소로 연결이 열리나
$ nc -vz -w 5 203.0.113.10 443
Connection to 203.0.113.10 443 port [tcp/https] succeeded!

# ⑥ 이름과 앱: 이름이 주소로 바뀌나, 응답이 끝까지 오나
$ dig +short app.example.com
203.0.113.10
$ curl -v https://app.example.com/
* Connected to app.example.com (203.0.113.10) port 443
* TLSv1.3 (OUT), TLS handshake, Client hello (1):
  (여기서 멈춤)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            칸마다 실패하면 어떤 모양인지 알아야 통과를 통과로 읽을 수 있습니다. ①에서 LOWER_UP이 없고 NO-CARRIER가 보이면 선에 신호가 없는 것이라 케이블과 상대 포트를 봅니다. ②에서 주소가 비어 있거나 169.254로 시작하면 주소를 나눠 주는 서버에게서 받지 못한 것입니다. ③에서 FAILED나 INCOMPLETE면 같은 망 안에서 문을 불렀는데 답이 없었다는 뜻으로, 6절의 갈림길로 갑니다.
          </p>
          <p className="leading-7">
            ④의 두 번째 명령은 자주 빼먹습니다. ip route get은 그 목적지로 보낼 때 실제로 고를 문과 출발 주소를 한 줄로 보여 줍니다. 엉뚱한 문이나 다른 인터페이스가 나오면 경로표가 문제입니다. 경로를 고르는 규칙은{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#routing">라우팅 결정</Link>에 있습니다.
          </p>
          <p className="leading-7">
            이 사례는 ①부터 ⑤까지 모두 통과하고 ⑥의 이름 해석도 맞는데, 마지막 요청이 암호화 인사를 보낸 뒤에 멈춥니다. 연결은 열렸고 작은 것은 오갔는데 큰 것이 오지 않는 모양입니다. 답은 8절에서 나옵니다. 그 전에, 만약 중간 칸에서 실패했다면 어디로 가야 했는지를 차례로 봅니다.
          </p>
        </div>
      </section>

      <section id="reach-split" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 어디까지 되는지가 남은 후보를 정합니다</h2>
        <ShortExplainer spec={SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            <strong>문까지는 되는데 외부 주소가 안 될 때.</strong> 10.0.10.1에 ping이 된다면 내 서버의 선, 주소, 이웃 찾기는 끝났습니다. 남은 후보는 문 너머에 있습니다. 문 자신이 밖으로 가는 기본 경로를 갖고 있는지, 바깥 회선이 살아 있는지, 경계 장비가 내 사설 주소를 밖에서 쓸 수 있는 주소로 바꿔 주는지, 나가는 정책이 허용하는지입니다.
          </p>
          <p className="leading-7">
            이 가운데 주소 변환은 증상이 독특합니다. 사설 주소인 10.0.10.25는 바깥에서 돌아올 길이 없으므로, 나갈 때 주소를 바꿔 주지 않으면 패킷은 나가지만 답이 오지 않습니다. 보내는 쪽에서 보면 방화벽이 막은 것과 구분되지 않습니다. 경계 장비의 변환 기록과 정책 기록에 내 주소가 찍히는지를 봐야 가려집니다. 변환이 패킷의 어느 지점에서 일어나는지는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks">netfilter 훅의 자리</Link>가, 변환의 종류와 정책과의 관계는{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#nat">방화벽 글의 주소 변환 절</Link>이 설명합니다.
          </p>
          <p className="leading-7">
            외부 주소 확인은 ping 하나로 끝내지 않습니다. 밖의 서버나 중간 장비가 ICMP에 답하지 않도록 설정된 경우가 흔해서, ping 실패가 곧 경로 실패는 아닙니다. 3절의 ⑤처럼 실제로 쓸 포트에 TCP 연결을 시도해 함께 봅니다. 몇 번째 장비에서 멈추는지는 10절의 경로 추적으로 봅니다.
          </p>
          <p className="leading-7">
            <strong>숫자 주소로는 되는데 이름으로 안 될 때.</strong> 길은 멀쩡하고 이름을 주소로 바꾸는 단계가 문제입니다. 볼 것은 넷입니다. 서버가 쓰는 해석기에 닿는지(UDP와 TCP 53번이 막히지 않았는지), 그 해석기의 답이 맞는지, 다른 해석기에 같은 이름을 물었을 때 답이 같은지, 그리고 해석기에 묻기 전에 서버 안의 hosts 파일이나 캐시가 옛 답을 먼저 내놓고 있지 않은지입니다.
          </p>
        </div>
        <pre className={PRE}>{`$ dig app.example.com                    # 서버가 쓰는 해석기의 답과 상태(status: NOERROR / NXDOMAIN / SERVFAIL)
$ dig @192.0.2.53 app.example.com        # 다른 해석기에 같은 질문(주소는 예시)
$ getent hosts app.example.com           # 프로그램이 실제로 얻는 답(hosts 파일 → 해석기 순서를 따름)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            dig와 getent의 답이 다르면 서버 안의 설정(hosts 파일, 찾는 순서, 덧붙이는 도메인)을, 내 해석기만 틀리면 해석기를, 어느 해석기에 물어도 틀리면 등록된 기록 자체를 봅니다. 답이 "없음"인지 "실패"인지도 다릅니다. NXDOMAIN은 그런 이름이 없다는 확정된 답이고, SERVFAIL은 해석기가 답을 구하지 못했다는 뜻입니다.
          </p>
          <p className="leading-7">
            해석 과정을 단계별로 추적하는 법은{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#resolver-trace">이름 해석 추적</Link>에, 이름에서 사설 데이터까지의 전체 길은{" "}
            <Link to="/cs/cloud/cloud-networking-request-path">요청 경로 글</Link>에 있습니다.
          </p>
          <p className="leading-7">
            두 갈림길 모두 "되는 곳과 안 되는 곳의 경계"를 찾는 일입니다. 그런데 이 경계를 긋는 데 가장 많이 쓰는 도구가 ping이라는 점이 함정이 됩니다.
          </p>
        </div>
      </section>

      <section id="ping-limits" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. ping 성공은 "작은 ICMP가 한 번 오갔다"만 뜻합니다</h2>
        <ShortExplainer spec={PING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "모든 서버에 ping이 되니 망은 정상입니다"는 가장 흔한 오진입니다. ping은 ICMP라는 진단용 메시지를 수십 바이트 크기로 보내고 답을 받습니다. 서비스가 쓰는 것은 TCP나 UDP의 특정 포트이고, 크기는 1,500바이트에 가깝고, 양은 초당 수천 개입니다. 종류도 크기도 양도 다릅니다.
          </p>
          <p className="leading-7">
            그래서 ping이 통과해도 남는 것이 다섯 가지 있습니다. 방화벽은 ICMP를 허용하고 TCP 443만 막을 수 있습니다. 서버에 그 포트를 듣는 프로그램이 없을 수 있습니다.
          </p>
          <p className="leading-7">
            작은 패킷만 지나고 큰 패킷은 사라지는 구간이 있을 수 있습니다(8절). 여러 선을 묶었거나 같은 값의 길이 여럿인 구간에서는 흐름마다 다른 선을 타므로, ping이 탄 선은 멀쩡하고 서비스가 탄 선만 고장일 수 있습니다. 그리고 1% 손실은 ping 다섯 번에는 거의 안 걸리지만 TCP 전송 속도는 크게 떨어뜨립니다.
          </p>
          <p className="leading-7">
            반대 방향의 오진도 있습니다. 스위치나 라우터에 직접 ping을 보냈더니 답이 늦거나 가끔 빠진다고 장비 고장으로 보는 것입니다. 장비는 지나가는 패킷을 전용 회로로 빠르게 넘기고, 자기에게 온 ping은 일반 CPU가 낮은 우선순위로 처리합니다. 답이 늦는 것은 장비가 바쁘다는 뜻일 수는 있어도, 지나가는 트래픽이 늦는다는 뜻은 아닙니다. 판정은 장비 너머의 목적지까지 재서 내립니다.
          </p>
          <p className="leading-7">
            ping은 버릴 도구가 아니라 가장 아래 한 칸을 확인하는 도구입니다. "IP로 닿는 길이 있다"까지만 믿고, 그 위는 서비스가 실제로 쓰는 포트와 요청으로 확인합니다. 무엇이 멈췄는지 단계별로 보려면 curl -v 한 번이 ping 백 번보다 많은 것을 말해 줍니다. ping은 되는데 연결이 안 될 때 서버 쪽에서 볼 것은{" "}
            <Link to="/cs/cloud/linux-tcp-time-wait-ports-backlog#triage">TCP 좁히는 순서</Link>가 다룹니다.
          </p>
          <p className="leading-7">
            지금까지는 선이 살아 있다고 믿고 올라왔습니다. 그런데 링크 불이 켜져 있다는 사실도 ping과 비슷하게, 생각보다 적은 것만 말해 줍니다.
          </p>
        </div>
      </section>

      <section id="port-up" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 포트는 Up인데 통신이 안 될 때 보는 일곱 가지</h2>
        <ShortExplainer spec={PORTUP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            새 서버를 꽂았더니 링크 불은 들어오는데 문에도 ping이 안 됩니다. 3절의 ③에서 이웃 찾기가 FAILED로 나오는 경우입니다. 링크가 올라왔다는 것은 양쪽이 전기 신호나 빛을 주고받는다는 뜻일 뿐이고, 그 위에서 프레임이 전달되려면 스위치 안의 여러 조건이 맞아야 합니다. 그림의 순서대로 봅니다.
          </p>
          <p className="leading-7">
            먼저 포트가 속한 VLAN입니다. VLAN은 스위치 한 대를 여러 개의 분리된 망으로 나누는 번호이고, 포트가 다른 번호에 들어 있으면 문과 서로 보이지 않습니다. 다음은 스위치의 MAC 테이블입니다.
          </p>
          <p className="leading-7">
            스위치는 프레임이 들어온 포트와 보낸 쪽 하드웨어 주소를 적어 두는데, 서버의 주소가 그 포트에 적혀 있지 않다면 서버의 프레임이 스위치에 닿지 않았거나 들어오자마자 버려진 것입니다. 서버 쪽에서는 ARP, 곧 "이 IP의 하드웨어 주소가 무엇이냐"는 질문에 답이 왔는지를 봅니다.
          </p>
          <p className="leading-7">
            여기까지 맞는데도 안 되면 스위치가 일부러 막고 있는 경우를 봅니다. STP는 선이 고리 모양으로 이어져 프레임이 끝없이 도는 것을 막으려고 일부 포트의 전달을 멈추는 규약입니다. 포트가 막힘 상태면 링크는 Up인 채로 아무것도 지나가지 않습니다.
          </p>
          <p className="leading-7">
            새로 꽂은 포트는 고리가 없는지 확인하는 동안 수십 초 전달을 미루기도 해서, 서버가 켜지자마자 주소를 받으려다 시간 초과가 나는 일이 생깁니다. 포트에 걸린 필터(ACL)와 포트 보안도 같은 부류입니다. 포트 보안은 허용한 하드웨어 주소가 아니면 버리는 기능인데, 설정에 따라 포트를 내리지 않고 프레임만 조용히 버리므로 위반 카운터를 봐야 드러납니다.
          </p>
          <p className="leading-7">
            마지막은 프레임이 깨져서 오는 경우입니다. CRC 오류 카운터가 오르면 케이블, 광 모듈, 커넥터의 오염을 의심하고 바꿔 끼워 확인합니다. duplex 불일치는 한쪽은 양방향 동시 전송(full), 다른 쪽은 번갈아 전송(half)으로 동작하는 상태입니다. 한쪽을 자동 협상으로, 다른 쪽을 고정값으로 두면 생깁니다. 통신은 되지만 매우 느리고, 한쪽에는 충돌 카운터가, 다른 쪽에는 CRC 오류가 쌓입니다.
          </p>
        </div>
        <pre className={PRE}>{`# 스위치 쪽 (Cisco IOS 계열 형식의 예. 명령과 출력은 제조사·버전마다 다름)
switch# show interfaces status                          ! 포트별 상태·VLAN·duplex·속도
switch# show mac address-table interface Gi0/3          ! 이 포트에서 배운 MAC
switch# show spanning-tree interface Gi0/3              ! 전달(FWD)인지 막힘(BLK)인지
switch# show port-security interface Gi0/3              ! 위반 횟수와 동작 방식
switch# show interfaces Gi0/3 | include CRC|collisions  ! 오류 카운터

# 서버 쪽
$ ip neigh show 10.0.10.1          # FAILED / INCOMPLETE면 ARP 답이 없었음
$ ip -s link show eth0             # RX errors, dropped
$ ethtool eth0 | grep -E 'Speed|Duplex|Auto-negotiation'`}</pre>
        <ProgressiveDetail
          title="duplex 불일치는 요즘도 생기나요?"
          preview="주로 10·100 Mbps 구리선에서 생깁니다. 1G 구리선은 자동 협상이 필수라 드뭅니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              duplex 불일치는 한쪽만 속도와 duplex를 고정해 자동 협상이 깨질 때 생기며, 10·100 Mbps 구리선 시절의 대표적인 고장이었습니다. 구리선 1 Gbps(1000BASE-T)는 표준이 자동 협상을 요구하므로 같은 일이 드뭅니다. 지금은 오래된 장비, 산업용 기기, 속도를 일부러 낮춰 고정한 포트에서 주로 만납니다.
            </p>
            <p className="leading-7">
              광 링크에서는 duplex보다 양쪽 모듈의 종류와 속도, 오류 정정 방식이 맞는지가 같은 자리를 차지합니다. 링크가 올라오기 위한 조건은{" "}
              <Link to="/cs/gpu/hw-network#ethernet">서버 네트워크 기초</Link>가 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            일곱 가지를 순서대로 보는 까닭은 앞의 것이 뒤의 것의 전제이기 때문입니다. VLAN이 틀렸으면 ARP는 당연히 실패하므로 ARP를 붙들고 있을 이유가 없습니다. 각 기능이 어떻게 동작하는지는 L2 스위칭 글의{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#vlan-config">VLAN 확인</Link>,{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#stp">STP</Link>,{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#port-access">포트 보안</Link> 절에 있습니다. 랙 앞에서 케이블과 모듈을 다루는 실무는{" "}
            <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 현장 실무</Link>에 있습니다.
          </p>
          <p className="leading-7">
            아래 세 칸이 모두 통과했다면 이제 연결을 여는 단계입니다. 여기서는 실패하는 모양 자체가 단서가 됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
