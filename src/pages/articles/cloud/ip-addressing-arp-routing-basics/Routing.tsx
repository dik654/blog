import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OSPF_BGP_SHORT, STATIC_DYNAMIC_SHORT } from "./viz/routing.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ROUTE_OUTPUT = `(예시 출력, Linux 서버. 주소는 가정)
$ ip route
default via 10.0.1.1 dev eth0 proto static            <- 기본 경로
10.0.1.0/24 dev eth0 proto kernel scope link          <- 주소를 넣으면 자동으로 생기는 연결 경로
10.0.2.0/24 via 10.0.1.2 dev eth0 proto static        <- 사람이 넣은 정적 경로
10.0.9.0/24 via 10.0.1.3 dev eth0 proto bird          <- 라우팅 데몬이 넣은 동적 경로`;

/** 본문 대응: 4(route-sources) → 4(ospf-bgp). 숫자는 머리 주석의 공유 숫자(OSPF 비용 10·10·30, AS 65001~65003). */
export default function Routing() {
  return (
    <>
      <section id="route-sources" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 라우팅 표의 경로는 누가 추가할까?</h2>
        <ShortExplainer spec={STATIC_DYNAMIC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            경로표의 한 줄은 목적지 범위와 다음 장비의 짝이다. 라우터는 목적지까지의 전체 길을 알지 못하고, 이 범위로 가는 패킷은 저 장비에게 넘긴다는 것만 안다. 이 다음 장비를 흔히 다음 홉(next hop)이라 부르며, 경로표에 줄이 생기는 길은 세 가지다.
          </p>
          <p className="leading-7">
            첫째는 인터페이스에 주소를 넣으면 그 망으로 가는 줄이 저절로 생기는 연결 경로다. 둘째는 사람이 적는 정적 경로, 셋째는 라우팅 프로토콜이 이웃에게 받아 넣는 동적 경로다. Linux의 <code>ip route</code> 출력에서는 <code>proto</code> 칸을 보면 어느 쪽에서 온 줄인지 알 수 있다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ROUTE_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            정적 경로의 약점은 그림의 세 번째 장면에 있다. 다음 장비가 죽어도 줄이 남아 패킷이 조용히 사라지는 것이다. 다만 다음 장비와 직접 이은 선이 내려가면 대부분의 장비가 그 경로를 표에서 빼기는 한다. 그렇다면 언제가 문제일까? 바로 사이에 스위치가 있어 선은 살아 있는데 상대만 죽은 경우다.
          </p>
          <p className="leading-7">
            그렇다고 동적 라우팅이 늘 나은 것은 아니다. 밖으로 나가는 길이 하나뿐인 서버나 작은 사무실 망에는 주고받을 소식이 없어, 프로토콜을 돌리면 설정과 고장 지점만 늘어난다. 서버 대부분이 기본 경로 한 줄로 충분한 까닭이다. 동적 라우팅은 갈래가 여럿이고 그 가운데 하나가 죽어도 저절로 돌아가야 할 때 쓴다.
          </p>
          <p className="leading-7">
            기본 경로는 특별한 종류가 아니라 접두 길이가 0인 경로다. 0비트만 맞으면 되니 모든 주소가 여기에 맞는 셈이고, 그래서 9절에서 볼 규칙에 따라 다른 어떤 경로보다 나중에 쓰이게 된다. 그럼 기본 경로조차 없다면 어떨까? 그런 장비는 표에 없는 목적지의 패킷을 버리고 도달할 수 없다는 ICMP 오류를 돌려준다.
          </p>
          <p className="leading-7">
            경로가 가는 길만 정한다는 점도 자주 놓친다. 돌아오는 패킷은 상대 쪽 장비들의 경로표를 따로 탄다. 가는 길은 맞는데 답이 안 오는 고장의 상당수는 돌아오는 쪽 경로가 빠진 것이다. 사람이 적는 경로는 여기까지이고, 다음 절에서는 장비끼리 주고받는 두 방식을 본다.
          </p>
        </div>
      </section>

      <section id="ospf-bgp" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. OSPF는 연결 구조를 보고 BGP는 거쳐 온 경로를 본다</h2>
        <ShortExplainer spec={OSPF_BGP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            두 프로토콜은 쓰는 자리가 다르다. OSPF는 한 조직이 관리하는 망 안에서 쓰는 내부 라우팅 프로토콜(IGP)이고, BGP는 서로 다른 조직의 망을 잇는 데 쓴다. 이때 조직 하나를 AS(Autonomous System, 자율 시스템)라는 단위로 부르며, 인터넷은 AS들이 BGP로 이어진 것이다.
          </p>
          <p className="leading-7">
            OSPF가 돌아가는 길을 빠르게 찾는 것은 모든 라우터가 같은 지도를 갖기 때문이다. 선 하나가 끊기면 그 사실만 퍼뜨리고 각자 지도에서 다시 계산하면 된다. 비용은 보통 선의 대역에서 나와 빠른 선일수록 낮다. 망이 커지면 지도와 계산이 무거워지므로 영역(area)으로 나누고 영역 밖은 요약만 받는다.
          </p>
          <p className="leading-7">
            BGP는 지도를 주지 않는다. 다른 조직에 내부 구조를 다 보여 줄 수도 없고 인터넷 전체의 지도는 너무 크다. 대신 이 범위는 나를 거치면 갈 수 있다는 사실과 지나온 AS 목록을 알린다. 목록에 자기 번호가 이미 있으면 고리이므로 받지 않는다.
          </p>
          <p className="leading-7">
            BGP는 비용이 아니라 정책으로 경로를 고른다. 요금이 싼 회선을 먼저 쓴다거나 특정 이웃에게는 일부 범위만 알린다는 결정을 속성과 필터로 적는다. 목록이 짧은 경로를 고르는 것은 여러 기준 가운데 하나일 뿐이며, 운영자가 준 선호 값이 그보다 앞선다.
          </p>
          <p className="leading-7">
            고장을 볼 때는 이웃 관계부터 확인한다. 두 프로토콜 모두 이웃이 맺어져야 경로를 받기 때문이다. BGP는 TCP 179번 포트로 세션을 맺으니 사이의 방화벽이 그 포트를 막으면 세션도 경로도 없고, OSPF는 양쪽의 영역 번호, 타이머, 망 마스크가 맞아야 이웃이 된다. 상태를 보는 명령은 장비 계열마다 다르다.
          </p>
          <p className="leading-7">
            BGP가 조직 사이에서만 쓰이는 것은 아니다. 랙 스위치마다 AS 번호를 주고 BGP만으로 데이터센터 망을 짜는 설계가 있고(RFC 7938), Kubernetes의 일부 망 플러그인은 노드가 BGP로 Pod 주소 범위를 알린다. 뒤쪽 예는{" "}
            <Link to="/cs/cloud/kubernetes-network-packet-path#calico-path">Kubernetes 패킷 경로 글</Link>에 있다. 서버만 다룬다면 두 프로토콜의 자리와 이웃이라는 낱말만 챙겨 가면 된다.
          </p>
        </div>
      </section>
    </>
  );
}
