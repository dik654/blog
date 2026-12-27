import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FW_ASYMMETRIC_SHORT, FW_SESSION_LIFE_SHORT, FW_STATEFUL_SHORT } from "./viz/state.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const STATEFUL_RULES = `# (예시) nftables: 들어오는 443 한 줄만 열고, 응답은 기억으로 통과시킨다
table inet filter {
  chain input {
    type filter hook input priority filter; policy drop;
    ct state established,related accept   # 세션 표에 있는 연결의 패킷
    tcp dport 443 ct state new accept      # 새 연결은 443만
  }
}`;

const TABLE_FULL = `# (예시 출력) 표가 가득 찼을 때
$ sysctl net.netfilter.nf_conntrack_count net.netfilter.nf_conntrack_max
net.netfilter.nf_conntrack_count = 262144
net.netfilter.nf_conntrack_max = 262144
$ dmesg | tail -n 1
nf_conntrack: table full, dropping packet`;

const ROUTE_GET = `# (예시 출력) 서버에서: 클라이언트로 가는 응답이 어느 길로 나가나
$ ip route get 198.51.100.7
198.51.100.7 via 10.0.9.254 dev eth1 src 10.0.9.5    # 들어온 문은 eth0(방화벽 10.0.0.1 쪽)인데 관리망 eth1로 나감`;

/** 본문 대응: 1(stateful) → 2(session-table) → 3(asymmetric). 시간 값은 Linux conntrack 기본값, 주소·포트는 가정. */
export default function State() {
  return (
    <>
      <section id="stateful" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 응답 규칙이 없는데 응답이 나가는 까닭은?</h2>
        <ShortExplainer spec={FW_STATEFUL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            연결을 기억하는 방화벽을 상태 기반(stateful) 방화벽이라고 부른다. 허용한 연결을 세션 표에 적어 두고, 그 뒤의 패킷은 규칙표보다 세션 표와 먼저 맞춰 본다. 그래서 규칙에는 연결을 여는 방향 한 줄만 적으면 된다.
          </p>
          <p className="leading-7">
            기억이 없는 비상태(stateless) 규칙은 반대로 패킷 하나하나를 규칙과만 맞춘다. 응답도 그냥 "나가는 패킷"이라, 클라이언트의 임시 포트 범위를 향하는 반대 방향 규칙을 따로 열어야 한다. 범위가 넓은 만큼 의도하지 않은 패킷도 함께 지나간다.
          </p>
          <p className="leading-7">
            Linux에서는 이 차이가 규칙 한 줄로 보인다. 아래 예의 <code>ct state established,related accept</code>가 "세션 표에 있는 연결이면 통과"이고, 새 연결을 여는 줄은 443 하나뿐이다. 응답을 위한 줄은 어디에도 없다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{STATEFUL_RULES}</code>
          </pre>
          <p className="leading-7">
            클라우드에서도 같은 구분이 이름만 바뀌어 나온다. 서버에 붙이는 규칙 묶음은 대개 상태 기반이고 서브넷 경계의 규칙은 비상태인 경우가 많은데, 어느 쪽인지에 따라 응답 방향을 열어야 하는지가 갈린다. 그 비교는{" "}
            <Link to="/cs/cloud/cloud-networking-request-path#names">요청 경로 글</Link>에 있다.
          </p>
          <p className="leading-7">
            기억이 편리한 만큼 대가도 있다. 표에는 크기가 있고, 표의 줄은 그 연결을 처음부터 본 장비에만 있다. 이 두 가지 대가를 하나씩 살펴보자.
          </p>
        </div>
      </section>

      <section id="session-table" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 세션 표의 줄을 지우는 시간, 가득 찼을 때 버려지는 새 연결</h2>
        <ShortExplainer spec={FW_SESSION_LIFE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            TCP는 연결을 끝낼 때 FIN이나 RST라는 표시를 보내므로 방화벽이 그것을 보고 줄을 지운다. 문제는 끝 표시 없이 조용해진 연결이다. 한쪽 장비가 꺼졌거나 중간에서 끊긴 연결은 유휴 상한이 될 때까지 표에 남는데, Linux의 기본 상한은 432,000초다.
          </p>
          <p className="leading-7">
            UDP에는 시작과 끝 표시가 아예 없다. 그래서 처음 나간 패킷으로 주소와 포트의 짝을 한 줄로 만들고, 그 짝으로 돌아오는 패킷을 응답으로 통과시킨다. 끝은 마지막 패킷 뒤로 정해진 시간이 지나면 지우는 것으로 대신한다.
          </p>
        </div>
        <CitationBlock
          source="Linux kernel · nf_conntrack-sysctl 문서 (2026-12-24 확인)"
          citeKey={1}
          type="spec"
          href="https://www.kernel.org/doc/html/latest/networking/nf_conntrack-sysctl.html"
        >
          <code>nf_conntrack_tcp_timeout_established - default 432000 (5 days) / nf_conntrack_udp_timeout - default 30 / nf_conntrack_udp_timeout_stream - default 120. This extended timeout will be used in case there is an UDP stream detected.</code>
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            이 시간이 짧으면 오래 조용한 UDP 흐름의 응답이 버려지기 때문에, 음성 통화나 VPN 같은 앱은 주기적으로 작은 패킷을 보내 줄을 살려 둔다. 주소 변환 장비에 대해서는 RFC 4787이 UDP 항목을 2분보다 빨리 지우지 말라고 요구하지만, 실제 값은 장비마다 다르다.
          </p>
          <p className="leading-7">
            표가 가득 차면 증상이 묘하다. 이미 열린 연결은 줄이 있으니 멀쩡하고, 새 연결만 줄을 만들지 못해 버려진다. 사용자 쪽에서는 "일부만, 가끔 안 된다"로 보여 서버나 앱을 먼저 의심하게 된다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{TABLE_FULL}</code>
          </pre>
          <p className="leading-7">
            상한을 올리기 전에 무엇이 줄을 쏟아 내는지부터 찾는다. 예를 들어 초당 2,000개의 연결이 새로 생기고 한 줄이 평균 120초 남는다면 표에는 늘 240,000줄쯤 있다(가정). 여기에 포트 스캔이나 끝 표시 없이 버려진 연결이 더해지면 상한을 넘는다.
          </p>
          <p className="leading-7">
            Linux에서 표의 크기를 정하는 값과 가득 찼을 때의 커널 동작은{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#conntrack">conntrack 절</Link>에서, 짧은 연결이 포트와 표를 함께 소진하는 사례는{" "}
            <Link to="/cs/cloud/linux-tcp-time-wait-ports-backlog#conntrack">TIME_WAIT 글</Link>에서 깊이 다룬다. 크기를 봤으니 남은 질문은 표가 "어느 장비에 있느냐"다.
          </p>
        </div>
      </section>

      <section id="asymmetric" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 가는 길과 오는 길이 다를 때의 끊김</h2>
        <ShortExplainer spec={FW_ASYMMETRIC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            세션 표의 줄이 생기는 곳은 첫 패킷을 본 장비뿐이다. 그래서 가는 패킷과 오는 패킷이 서로 다른 방화벽을 지나면, 오는 쪽 방화벽은 처음 보는 연결의 중간 패킷을 받게 되고 그것을 버린다. 이런 상황의 이름이 비대칭 경로다.
          </p>
          <p className="leading-7">
            비대칭 경로는 일부러 만들지 않아도 생긴다. 회선이 둘이거나, 같은 비용의 경로 여럿에 나눠 보내거나, 서버에 망 카드가 둘인데 기본 경로가 들어온 쪽과 다른 쪽을 가리킬 때다. 가는 길만 그린 구성도에서는 드러나지 않는다.
          </p>
          <p className="leading-7">
            증상은 "클라이언트가 SYN만 되풀이한다"이다. 까다로운 점은 방화벽 A의 기록에 허용만 남는다는 것이다. 버린 쪽은 B이므로 B의 기록에서 "세션 없음" 같은 사유로 버린 줄을 찾아야 한다. 서버 쪽에서는 응답이 나가는 길을 한 줄로 확인할 수 있다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ROUTE_GET}</code>
          </pre>
          <p className="leading-7">
            Linux 서버 자신도 같은 일을 한다. 출발지 검사(<code>rp_filter</code>)를 엄격 모드로 켜면, 패킷이 들어온 문이 그 출발지로 되돌아가는 가장 좋은 길이 아닐 때 그 패킷을 버린다. 커널 기본값은 꺼짐이지만 배포판이 켜 두는 경우가 있어 망 카드가 둘인 서버에서 확인한다.
          </p>
          <p className="leading-7">
            고치는 길은 둘이다. 하나는 오가는 패킷이 같은 방화벽을 지나게 경로를 묶는 것이고, 방화벽이 출발지를 자기 주소로 바꿔 응답을 끌어오는 방법도 여기에 든다. 다른 하나는 두 방화벽이 세션을 나눠 갖는 것인데, 9절의 이중화에서 다시 나온다.
          </p>
          <p className="leading-7">
            연결 기억이 만드는 두 가지 고장은 여기까지다. 남은 셋째 일은 주소를 바꾸는 규칙이다.
          </p>
        </div>
      </section>
    </>
  );
}
