import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import { ADDR_LIMITS_SHORT, FIELD_ORDER_SHORT } from "./viz/closing.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const FAULT_OUTPUT = `(예시 출력, Linux. 1절의 새 서버. 맞는 게이트웨이는 10.0.1.65)
$ ip -br addr show dev eth0
eth0    UP    10.0.1.70/26                 <- 주소와 접두 길이는 맞음

$ ip route
default via 10.0.1.56 dev eth0 onlink      <- 65를 56으로 뒤바꿔 적음
10.0.1.64/26 dev eth0 proto kernel scope link

$ ip neigh show 10.0.1.56
10.0.1.56 dev eth0 FAILED                  <- 그 주소에서 답하는 장비가 없음`;

/** 본문 대응: 6(field-check) → 7(limits) → review(prediction-questions). */
export default function Field() {
  return (
    <>
      <section id="field-check" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 다른 망으로만 연결이 안 될 때 원인을 좁히는 순서</h2>
        <ShortExplainer spec={FIELD_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            1절의 장면으로 돌아가자. 새 서버 10.0.1.70에서 같은 망의 이웃은 되는데 다른 망은 안 된다. 아래 순서는 서버 안에서 명령 하나로 볼 수 있는 것부터, 가까운 곳에서 먼 곳 차례로 늘어놓은 것이다.
          </p>
          <ol>
            <li>주소와 접두 길이: <code>ip -br addr</code>의 값이 받은 값과 같은지 본다(3절, 4절).</li>
            <li>기본 경로: <code>ip route</code>에 <code>default via</code>가 있고 받은 게이트웨이 주소와 같은지 본다(4절).</li>
            <li>고른 길: 안 되는 목적지를 <code>ip route get</code>에 넣어 <code>via</code>와 인터페이스가 예상과 같은지 본다(9절).</li>
            <li>게이트웨이의 MAC: <code>ip neigh</code>에서 게이트웨이가 <code>FAILED</code>가 아닌지 본다(2절).</li>
            <li>게이트웨이까지: 게이트웨이로 ping을 보낸다. 여기까지 되면 서버의 설정은 끝난 것이다.</li>
            <li>그 너머: <code>traceroute</code>나 <code>mtr</code>로 어느 장비에서 멈추는지 본다. 멈춘 장비의 경로표나 정책이 다음 대상이다.</li>
            <li>돌아오는 길: 가는 쪽이 끝까지 간다면 상대 쪽에 이 망으로 돌아오는 경로가 있는지 본다(7절).</li>
          </ol>
          <p className="leading-7">
            이 사례는 네 번째 확인에서 끝났다. 주소와 접두 길이는 맞았고 기본 경로도 있었지만, 게이트웨이 주소의 숫자 두 개가 뒤바뀌어 있었다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            기본 경로가 있다는 것만 보고 두 번째 확인을 넘기면 놓친다. 줄이 있는지가 아니라 값이 받은 값과 같은지를 봐야 하고, 값이 의심스러우면 이웃 표의 상태가 답을 준다. 같은 망의 이웃이 잘 됐던 것은 2절에서 본 대로 게이트웨이를 쓰지 않았기 때문이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 건을 끝까지 적은 기록</h3>
          <p className="leading-7">위 고장을 증상부터 재발 방지까지 한 줄씩 적으면 다음과 같다(가정).</p>
          <ol>
            <li>증상: 새 서버가 같은 망의 10.0.1.100에는 닿고, 다른 망의 10.0.1.130과 외부에는 닿지 않는다.</li>
            <li>원인: 기본 경로의 게이트웨이를 10.0.1.65가 아니라 10.0.1.56으로 적었다.</li>
            <li>격리: 같은 작업서로 올린 다른 서버들의 기본 경로를 한꺼번에 확인해 같은 오타가 없는지 봤다.</li>
            <li>복구: 기본 경로를 고치고, 다시 켜도 남도록 설정 파일에도 같은 값을 넣은 뒤 망 밖 목적지로 확인했다.</li>
            <li>재발 방지: 서버를 올린 뒤의 확인 항목에 같은 망 하나와 망 밖 하나로 보내는 ping을 함께 넣었다.</li>
          </ol>
          <p className="leading-7">
            복구 줄에서 설정 파일을 빠뜨리면 다음 재시작 때 고장이 돌아온다. <code>ip</code> 명령으로 바꾼 값은 메모리에만 있어, 배포판마다 다른 망 설정 파일에 적어야 남는다. 스위치의 실행 설정과 저장 설정이 다른 것과 같은 종류의 함정이다.
          </p>
          <p className="leading-7">
            게이트웨이 너머에서 멈추는 경우, 주소는 되는데 이름이 안 되는 경우, 일부 연결만 느린 경우까지 잇는 전체 순서는{" "}
            <Link to="/cs/cloud/network-fault-isolation">고장 좁히기 글</Link>에 있다. 같은 망의 이웃조차 안 된다면{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#triage">L2 스위칭 글의 좁히는 순서</Link>가 먼저다. 실무에 쓸 순서는 여기서 마치고, 남은 절에는 이 글의 경계를 적는다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 이 글이 다루지 않은 것과 버전 차이</h2>
        <ShortExplainer spec={ADDR_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            출력은 모두 Linux의 iproute2 형식을 본뜬 예시이며 주소와 MAC은 가정이다. 버전에 따라 칸의 순서와 표시가 조금씩 다르다. 관리 거리 숫자는 Cisco IOS 계열의 기본값 예시라서, 다른 계열은 같은 개념을 다른 이름과 다른 값으로 쓴다. 쓰는 장비의 설명서로 확인하자.
          </p>
          <p className="leading-7">
            ECMP의 해시 입력, 그리고 길이 죽었을 때 흐름이 얼마나 옮겨 가는지는 구현마다 다르다. 10절의 mod 2는 원리를 보이려는 가장 단순한 모형일 뿐이다. 실제 장비는 남은 흐름이 덜 움직이도록 다른 방식을 쓰기도 하고, Linux의 기본 해시 입력도 커널 버전에 따라 선택지가 늘었다.
          </p>
        </div>
        <CitationBlock
          source="RFC 826 · An Ethernet Address Resolution Protocol"
          citeKey={1}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc826"
        >
          <span>2절의 요청과 응답, 5절의 응답을 검증하는 장치가 없다는 설명의 근거다. 요청 없이 알리는 ARP와 주소 충돌 탐지는 RFC 5227이 정리한다.</span>
        </CitationBlock>
        <CitationBlock
          source="RFC 3021 · Using 31-Bit Prefixes on IPv4 Point-to-Point Links"
          citeKey={2}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc3021"
        >
          <span>3절에서 /31이 주소 둘을 모두 쓰는 근거다. 접두 길이 표기 자체는 RFC 4632(CIDR)에 있다.</span>
        </CitationBlock>
        <CitationBlock
          source="RFC 4861 · Neighbor Discovery for IP version 6"
          citeKey={3}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc4861"
        >
          <span>6절의 묻기(NS), 답하기(NA), 라우터 알림(RA)의 근거다. 묻는 그룹 주소를 끝 24비트로 만드는 규칙과 fe80::/10은 RFC 4291에 있다.</span>
        </CitationBlock>
        <CitationBlock
          source="RFC 1812 · Requirements for IP Version 4 Routers, 5.2.4.3절"
          citeKey={4}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc1812"
        >
          <span>9절에서 맞는 경로 가운데 가장 구체적인 것을 고른다는 규칙의 근거다.</span>
        </CitationBlock>
        <CitationBlock
          source="RFC 4271 · A Border Gateway Protocol 4 (BGP-4)"
          citeKey={5}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc4271"
        >
          <span>8절의 TCP 179번 포트와 지나온 AS 목록의 근거다. OSPF의 링크 상태와 최단 경로 계산은 RFC 2328에 있다.</span>
        </CitationBlock>
        <CitationBlock
          source="Linux 커널 문서 · IP Sysctl, fib_multipath_hash_policy"
          citeKey={6}
          type="spec"
          href="https://docs.kernel.org/networking/ip-sysctl.html"
        >
          <span>10절에서 기본값 0이 주소만, 1이 포트까지 해시에 넣는다는 설명의 근거다. 흐름 단위 해시를 쓰는 이유는 RFC 2992가 분석한다.</span>
        </CitationBlock>
        <ProgressiveDetail
          title="10.x나 192.168.x 주소는 왜 인터넷에서 안 보일까?"
          preview="사설 주소 범위라서 인터넷 경로표에 올라가지 않고, 나갈 때 주소를 바꿔야 한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16은 조직 안에서만 쓰기로 정한 범위라 인터넷의 라우터들이 경로를 갖고 있지 않은 것이다. 밖으로 나갈 때는 경계 장비가 출발 주소를 공인 주소로 바꾸는데, 이 주소 변환(NAT)은{" "}
              <Link to="/cs/cloud/firewall-policy-nat-ha">방화벽 글</Link>에서 다룬다. 그러면 이 글의 192.0.2.x와 2001:db8::는 무엇일까? 문서에 쓰라고 따로 떼어 둔 범위다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="서버에 망 카드가 둘이면 기본 경로도 둘일까?"
          preview="둘을 넣을 수는 있지만 metric이 작은 하나만 쓰여, 한쪽으로 들어온 요청의 답이 다른 쪽으로 나간다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              관리용과 서비스용처럼 인터페이스가 둘인 서버에 기본 경로를 둘 넣으면 metric이 작은 쪽만 쓰인다. 다른 쪽으로 들어온 요청의 답도 그 경로로 나가므로 사이의 방화벽이 버리거나 서버 스스로 버린다. 기본 경로는 하나만 두고 나머지 망은 정적 경로로 적거나, 들어온 인터페이스로 답하게 하는 정책 라우팅을 쓰면 된다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            빠진 것은 더 있다. 주소를 자동으로 나눠 주는 DHCP의 동작, 주소 변환, OSPF 영역 설계와 BGP 속성의 세부, 가상 망을 나누는 VRF, IPv6 주소 계획은 이 글 밖이다. 그래도 서버 한 대의 설정에서 생기는 고장을 좁히는 순서는 11절에서 끝까지 다뤘다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸고 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            10.0.1.70의 맞는 접두 길이는 /26인데 /25로 넣었다. 10.0.1.100, 10.0.1.20, 10.0.1.130 가운데 어느 목적지가 안 될까? (답: 3절, 4절)
          </p>
          <p className="leading-7">
            경로표에 192.168.1.128/25가 OSPF로, 192.168.1.0/24가 정적으로 들어 있다. 정적 경로의 관리 거리가 더 작은데 192.168.1.130은 어느 경로를 탈까? (답: 9절)
          </p>
          <p className="leading-7">
            비용이 같은 다음 장비 둘로 나뉘는 경로에서 같은 두 서버 사이에 연결 여덟 개를 열었더니 모두 한 길로만 간다. 해시에 무엇이 들어가고 있을까? (답: 10절)
          </p>
        </div>
      </section>
    </>
  );
}
