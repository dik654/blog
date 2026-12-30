import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { L2_LIMITS_SHORT, L2_TRIAGE_SHORT } from "./viz/field.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const FAULT_OUTPUT = `(예시 출력, Cisco IOS 계열 형식. 고장 상태)
switch# show mac address-table address 0200.0000.000b
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    0200.0000.000b    DYNAMIC     Gi1/0/10     <- VLAN 20이어야 하는데 1

switch# show interfaces Gi1/0/10 switchport
Administrative Mode: dynamic auto                  <- access로 고정되지 않음
Access Mode VLAN: 1 (default)`;

/** 본문 대응: 6(triage) → 7(limits, 출처) → review(prediction-questions). 사례는 1절의 서버 A·B, VLAN 20. */
export default function Field() {
  return (
    <>
      <section id="triage" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 같은 VLAN 안에서 연결이 안 될 때 원인을 좁히는 순서</h2>
        <ShortExplainer spec={L2_TRIAGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            1절의 장면으로 돌아가자. 새 서버 B가 같은 VLAN 20의 서버 A에 닿지 않는다. 아래 순서는 싸게 확인할 수 있는 것부터, 그리고 확인 한 번이 남은 가능성을 크게 지우도록 늘어놓았다.
          </p>
          <ol>
            <li>링크: 포트가 up인지, err-disabled로 꺼져 있지 않은지 본다. 꺼져 있으면 8절의 원인 확인이 먼저다.</li>
            <li>포트의 VLAN: 서버 포트가 access 모드, VLAN 20인지 확인한다(4절의 첫 확인).</li>
            <li>MAC 학습: 서버 B의 MAC이 VLAN 20, 꽂은 포트에 보이는지 찾는다(2절). 없으면 서버 쪽, 다른 포트면 배선 문제다.</li>
            <li>경로의 trunk: 두 서버가 다른 스위치에 있으면 사이의 trunk마다 허용 목록에 20이 있어야 한다(5절).</li>
            <li>STP: 경로의 포트가 막혀 있는지, 루트가 엉뚱한 장비인지 본다(8절).</li>
            <li>서버 안: 묶음의 선마다 묶음 번호가 같은지(9절), 서버가 태그를 붙여 보내고 있지 않은지 살핀다.</li>
            <li>여기까지 정상이면 주소와 마스크, ARP로 넘어간다.</li>
          </ol>
          <p className="leading-7">
            이 사례는 세 번째 확인에서 끝났다. 서버 B의 MAC이 표에 있기는 한데 VLAN 번호가 달랐다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            MAC이 보인다는 것은 선과 링크와 서버가 살아 있다는 뜻이고, VLAN 1에 보인다는 것은 포트가 기본 VLAN에 남아 있다는 뜻이다. 포트 설정을 보니 access 모드로 고정하는 줄과 VLAN을 주는 줄이 빠져 있었다. 표 한 줄이 선, 서버, 설정 가운데 어디가 문제인지를 한 번에 갈라 준 셈이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 건을 끝까지 적은 기록</h3>
          <p className="leading-7">위 고장을 증상에서 재발 방지까지 한 줄씩 적으면 다음과 같다(가정).</p>
          <ol>
            <li>증상: 새 서버 B가 같은 VLAN 20의 서버 A와 게이트웨이 10.0.20.1에 닿지 않는데 링크는 Up이다.</li>
            <li>원인: 포트 Gi1/0/10에 VLAN 할당 줄이 빠져 기본 VLAN 1에 남아 있었다.</li>
            <li>격리: 같은 작업에서 추가한 다른 포트들의 VLAN 번호를 한꺼번에 확인해 같은 누락이 없는지 살폈다.</li>
            <li>복구: access 모드와 VLAN 20을 넣고, 4절의 세 곳을 확인한 뒤 저장했다.</li>
            <li>재발 방지: 포트 추가 작업서에 설정 뒤 세 곳 확인과 저장을 한 묶음으로 넣었다.</li>
          </ol>
          <p className="leading-7">
            스위치 밖까지 이어지는 전체 순서, 곧 게이트웨이는 되는데 외부가 안 되거나 주소는 되는데 이름이 안 되는 경우는{" "}
            <Link to="/cs/cloud/network-fault-isolation">고장 좁히기 글</Link>과{" "}
            <Link to="/cs/cloud/ip-addressing-arp-routing-basics#field-check">주소와 라우팅 글의 확인 절</Link>이 잇는다. 실무에 쓸 순서는 여기까지이고, 남은 절에는 이 글의 경계를 적는다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 이 글이 다루지 않은 것과 버전 차이</h2>
        <ShortExplainer spec={L2_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            명령과 출력은 Cisco IOS 계열과 Linux 형식의 예시다. 같은 기능이라도 장비 계열에 따라 명령 이름, 기본값, 출력 칸이 다르다. MAC 항목을 지우는 시간 300초나 STP 우선순위 32768 같은 숫자도 흔한 기본값일 뿐 보장된 값이 아니므로, 쓰는 장비의 설명서로 확인한다.
          </p>
          <p className="leading-7">
            표준의 이름도 한 번 정리해 두자. VLAN 태그와 지금의 스패닝 트리는 IEEE 802.1Q에, 링크 묶음은 802.1AX(예전 이름 802.3ad)에, 포트 인증은 802.1X에 있다. RSTP는 802.1w로 나온 뒤 802.1D를 거쳐 802.1Q로 합쳐졌다.
          </p>
          <p className="leading-7">
            IEEE 표준 원문은 이 글을 쓰면서 직접 열어 대조하지 못했다. 표준 위원회의 안내 페이지, RFC, Linux 커널 문서로 확인되는 범위만 적었고, 타이머 값처럼 표준 본문에만 있는 숫자에는 널리 쓰이는 기본값이라는 표시를 붙였다.
          </p>
        </div>
        <CitationBlock
          source="RFC 7042 · IANA Considerations and IETF Protocol and Documentation Usage for IEEE 802 Parameters, 부록 B"
          citeKey={1}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc7042"
        >
          <code>0x8100 IEEE Std 802.1Q - Customer VLAN Tag Type</code>
          <span> — 3절의 태그 표시 값 0x8100을 뒷받침한다.</span>
        </CitationBlock>
        <CitationBlock
          source="Linux 커널 문서 · Linux Ethernet Bonding Driver HOWTO, xmit_hash_policy"
          citeKey={2}
          type="spec"
          href="https://docs.kernel.org/networking/bonding.html"
        >
          <q>hash = source MAC[5] XOR destination MAC[5] XOR packet type ID … slave number = hash modulo slave count</q>
          <span> — 9절에서 해시를 선 수로 나눈 나머지를 쓰고, layer3+4에서도 연결 하나는 여러 선에 걸치지 않는다고 한 설명의 근거다.</span>
        </CitationBlock>
        <CitationBlock
          source="RFC 3580 · IEEE 802.1X RADIUS Usage Guidelines, 1.1절 용어"
          citeKey={3}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc3580"
        >
          <q>A Supplicant is an entity that is being authenticated by an Authenticator.</q>
          <span> — 10절에서 신청자, 인증자, 인증 서버 세 역할을 나눈 근거다.</span>
        </CitationBlock>
        <ProgressiveDetail
          title="VLAN 번호 4,094개로 모자라면 어떻게 할까?"
          preview="큰 데이터센터는 프레임을 IP 패킷에 한 번 더 싸는 방식으로 번호 공간을 넓힌다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              VLAN 번호 12비트는 한 조직의 망에는 넉넉하지만, 고객마다 망을 따로 주는 큰 데이터센터에는 모자란다. 그래서 이더넷 프레임을 IP 패킷에 한 번 더 싸고 24비트 번호를 붙이는 방식(VXLAN 등)을 쓰는 것이다. 이 글의 태그와 trunk는 그 바깥 포장 아래에서 그대로 쓰인다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="서버 안에도 스위치가 있을까?"
          preview="Linux bridge가 같은 규칙으로 MAC을 배우고, bond가 스위치의 묶음과 짝을 이룬다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              가상 머신이나 컨테이너를 얹은 서버 안에는 소프트웨어 스위치인 bridge가 있고, 2절과 같은 규칙으로 MAC을 배운다. 흔히 bond 위에 bridge를 얹어 가상 머신들이 묶은 선으로 나가는 구성이다. Linux bridge는 STP가 기본으로 꺼져 있다는 점이 다르다. 자세한 동작은{" "}
              <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge">Linux bridge 절</Link>과{" "}
              <Link to="/cs/cloud/kubernetes-network-packet-path#pod-boundary">Kubernetes 패킷 경로 글</Link>에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            빠진 것은 더 있다. 여러 VLAN을 묶어 계산하는 스패닝 트리 변형, 멀티캐스트 처리, 서비스 품질 설정, 스위치 포트에 거는 필터는 이 글의 일곱 장면 밖이다. 그래도 고장 한 건을 좁히는 순서는 11절에서 끝까지 적었다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 결과는 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2절의 표에 서버 A와 서버 B가 모두 적힌 뒤 서버 B가 300초 넘게 아무것도 보내지 않았다. 그다음 서버 A가 서버 B에게 보낸 첫 프레임은 서버 C에게도 갈까? (답: 2절)
          </p>
          <p className="leading-7">
            8절의 세 스위치에서 우선순위를 아무도 바꾸지 않았다면 루트는 어느 스위치일까? 스위치 1의 우선순위만 4096으로 낮추면 어느 구간의 포트가 막히는지도 따져 보자. (답: 8절)
          </p>
          <p className="leading-7">
            10G 선 두 개를 묶은 서버에서 대용량 복사 하나와 작은 연결 하나가 동시에 돈다. 두 흐름의 해시 나머지가 모두 0이면 선 1은 얼마나 쓰이고, 복사의 상한은 얼마일까? (답: 9절)
          </p>
        </div>
      </section>
    </>
  );
}
