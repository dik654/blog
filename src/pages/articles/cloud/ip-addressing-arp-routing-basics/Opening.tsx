import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ADDR_SUMMARY_SHORT, ARP_RESOLVE_SHORT } from "./viz/opening.shorts";
import { SUBNET_SPLIT_SHORT } from "./viz/address.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NEIGH_OUTPUT = `(예시 출력, Linux. 주소와 MAC은 가정)
$ ip neigh show dev eth0
10.0.1.20 lladdr 02:00:00:00:00:0b REACHABLE    <- 방금 확인된 이웃
10.0.1.1  lladdr 02:00:00:00:00:01 STALE        <- 한동안 안 썼음. 쓸 때 다시 확인
10.0.1.30 FAILED                                <- 물었지만 답이 없음`;

/** 본문 대응: S(overview, 1분 요약) → B(arp-resolve) → 0(subnet-calc). 숫자는 ip-addressing-arp-routing-basics.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 옆 서버에는 연결되는데 다른 망에만 연결되지 않는 이유</h2>
        <ShortExplainer spec={ADDR_SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 서버에 주소를 넣었더니 같은 랙의 서버로는 ping이 가는데 다른 층의 서버나 인터넷으로는 가지 않는다. 선과 스위치가 멀쩡하다는 뜻이니 남는 의심은 서버가 패킷을 누구에게 넘길지 정하는 규칙이고, 위 그림은 그 규칙을 1분 안에 보여 준다.
          </p>
          <p className="leading-7">
            앞쪽은 서버 한 대가 하는 일이다. 같은 망인지 가리는 마스크와 상대의 MAC을 알아내는 ARP를 보고, 둘 중 하나를 잘못 넣으면 어떤 증상이 나는지 확인한다. 뒤쪽은 라우터의 몫이라, 경로가 어디서 오고 여럿 가운데 어느 것을 고르는지를 다룬다.
          </p>
          <p className="leading-7">
            확인 명령은 Linux의 <code>ip</code> 명령으로 적고, 라우터 쪽 숫자는 Cisco IOS 계열의 예시로 적는다. 스위치가 프레임을 포트로 보내는 규칙과 VLAN은{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#overview">L2 스위칭 글</Link>의 몫이고, Linux 커널이 경로표를 찾는 구조는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#routing">Linux 네트워크 글의 라우팅 절</Link>에서 다룬다. 바쁘면 그림과 4절, 11절만 읽어도 고장 한 건은 좁힐 수 있다.
          </p>
        </div>
        <ContentBoundary article="ip-addressing-arp-routing-basics" />
      </section>

      <section id="arp-resolve" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. ARP는 IP 주소를 쓰는 장치에 MAC 주소를 묻는다</h2>
        <ShortExplainer spec={ARP_RESOLVE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ARP(Address Resolution Protocol)는 주소가 두 겹이라서 필요하다. IP 주소는 최종 목적지를 가리키고 MAC 주소는 같은 선 위에서 바로 다음에 받을 장비를 가리키는데, 스위치는 MAC만 보고 프레임을 옮긴다. 그러니 서버는 보내기 전에 다음 장비의 MAC을 알아야 한다.
          </p>
          <p className="leading-7">
            이 절의 핵심은 다른 망으로 보낼 때 묻는 상대가 게이트웨이로 바뀐다는 점이다. ARP 요청은 브로드캐스트라 라우터를 넘지 못하니 다른 망의 서버는 그 요청을 들을 수 없다. 그래서 서버는 망 밖으로 가는 모든 패킷을 게이트웨이의 MAC에 실어 보내고, IP 목적지만 원래 상대로 남긴다.
          </p>
          <p className="leading-7">
            1절의 증상도 이 구분에서 나온다. 같은 망의 서버와 통신할 때는 게이트웨이를 한 번도 쓰지 않으므로, 옆 서버가 된다는 사실은 게이트웨이 설정이 맞는지에 대해 아무것도 말해 주지 않는다.
          </p>
          <p className="leading-7">
            서버가 지금 아는 이웃은 <code>ip neigh</code>로 본다. 줄마다 IP 주소와 알아낸 MAC, 상태가 나오는데 눈여겨볼 것은 상태다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NEIGH_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            <code>FAILED</code>는 물었는데 답이 없었다는 뜻이라 범위를 크게 좁혀 준다. 그 주소가 같은 망에 없거나, 꺼져 있거나, 사이의 스위치에서 VLAN이 어긋난 것이다. 게이트웨이 주소가 이 상태라면 망 밖 통신은 모두 안 된다. 반면 <code>STALE</code>은 고장이 아니라 다음에 쓸 때 다시 확인하겠다는 표시다.
          </p>
          <p className="leading-7">
            스위치의 MAC 테이블과 헷갈리기 쉽지만 서로 다른 표다. ARP 테이블은 IP 주소로 MAC을 찾는 표이고 서버와 라우터에 있으며, MAC 테이블은 MAC으로 포트를 찾는 표이고 스위치에 있다. 뒤쪽은{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#mac-learning">L2 스위칭 글의 MAC 학습 절</Link>에서 다룬다. 다음 절에서는 같은 망인지 가리는 기준인 마스크를 계산해 보자.
          </p>
        </div>
      </section>

      <section id="subnet-calc" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 접두 길이가 1 늘면 주소 공간이 반으로 나뉜다</h2>
        <ShortExplainer spec={SUBNET_SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            주소 뒤의 <code>/26</code>은 접두 길이다. 32비트 주소 가운데 앞에서 몇 비트가 망을 가리키는지를 적은 것으로, 예전 표기인 마스크 255.255.255.192와 같은 뜻이다. 남은 비트가 호스트 부분이며, 그 비트 수에 따라 망 하나에 들어가는 주소의 수가 정해진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · /26, /27, /31에 서버 몇 대"
          question="10.0.1.0/24를 더 작게 나누면 망이 몇 개 생기고 망마다 서버를 몇 대 둘 수 있을까?"
          scope="IPv4 주소 32비트 기준이다. 쓸 수 있는 수에는 게이트웨이가 쓰는 주소 하나가 들어 있다."
          steps={[
            { label: "/26의 호스트 비트", expression: "32 − 26", result: "6비트", reason: "전체 32비트에서 망 부분을 뺀 나머지가 호스트 부분이다." },
            { label: "/26 망 하나의 주소", expression: "2⁶", result: "64개", reason: "6비트로 만들 수 있는 값의 가짓수다." },
            { label: "/24 안의 /26 수", expression: "256 ÷ 64", result: "4개 (시작 .0 · .64 · .128 · .192)", reason: "접두가 2비트 늘었으니 두 번 반으로 쪼개진 셈이다." },
            { label: "/26에 둘 수 있는 서버", expression: "64 − 2", result: "62대", reason: "첫 주소는 망 자체를, 끝 주소는 브로드캐스트를 가리켜 장비에 줄 수 없다." },
            { label: "/27", expression: "2⁵ = 32, 32 − 2", result: "32개씩 8개 망, 망마다 30대", reason: "같은 계산에서 호스트 비트만 5로 바뀐다." },
            { label: "/30", expression: "2² = 4, 4 − 2", result: "2대", reason: "장비 둘을 잇는 선에 쓰던 옛 방식이라 주소 넷 가운데 둘을 버린다." },
            { label: "/31", expression: "2¹ = 2, 빼지 않음", result: "2대", reason: "장비가 둘뿐인 선에는 브로드캐스트가 필요 없다는 규칙(RFC 3021)에 따라 두 주소를 모두 쓴다." },
          ]}
          conclusion="/26은 64개씩 4개 망에 62대, /27은 32개씩 8개 망에 30대이며, 2를 빼지 않는 것은 점대점 선의 /31뿐이다."
          caveats={["클라우드의 가상 망은 망마다 주소를 몇 개 더 예약하므로 쓸 수 있는 수가 이보다 적다. 제공자의 문서를 확인해야 한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            실무에서는 거꾸로 푸는 계산을 더 자주 한다. 어떤 주소가 어느 조각에 속하는지는 조각의 크기로 경계를 세면 알 수 있다. /26은 64 간격이라 10.0.1.70은 64와 128 사이, 곧 10.0.1.64/26에 속하고, 그 조각의 브로드캐스트는 다음 경계 바로 앞인 10.0.1.127이다.
          </p>
          <p className="leading-7">
            게이트웨이에는 관례로 조각의 첫 번째나 마지막 쓸 수 있는 주소를 준다. 규칙이 아니라 약속이라 조직마다 다르다. 새 서버를 올릴 때 주소 하나만 받지 말고 주소, 접두 길이, 게이트웨이 세 값을 함께 받아 적어 두면 다음 절의 실수를 피할 수 있다.
          </p>
          <p className="leading-7">
            /31은 스위치와 스위치, 라우터와 라우터를 잇는 선에 쓴다. 선이 수백 개인 데이터센터라면 선마다 주소 둘을 아끼는 차이가 크게 쌓인다. 주소 하나짜리인 /32는 장비 자신을 가리키는 루프백 주소나 서버 한 대로 가는 경로에 쓰고, 실제 배치 예는{" "}
            <Link to="/cs/gpu/b300-switchless-network#addressing">스위치 없는 서버 망 글의 주소 절</Link>에 있다. 계산은 여기까지다. 다음 절에서는 이 값을 잘못 넣으면 어떤 일이 생기는지 본다.
          </p>
        </div>
      </section>
    </>
  );
}
