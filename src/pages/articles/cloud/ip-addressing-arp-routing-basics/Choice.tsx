import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ECMP_FLOWS_SHORT, ROUTE_CHOICE_SHORT } from "./viz/routing.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ROUTE_GET_OUTPUT = `(예시 출력, Linux. 경로 셋은 가정)
$ ip route
default via 192.168.0.1 dev eth0
192.168.1.0/24 via 192.168.0.2 dev eth0
192.168.1.128/25 via 192.168.0.3 dev eth0

$ ip route get 192.168.1.130
192.168.1.130 via 192.168.0.3 dev eth0 src 192.168.0.10   <- /25 경로의 다음 장비
$ ip route get 192.168.1.50
192.168.1.50 via 192.168.0.2 dev eth0 src 192.168.0.10    <- /25 범위 밖이라 /24 경로`;

const ECMP_OUTPUT = `(예시 출력, Linux. 비용이 같은 다음 장비가 둘인 경로)
$ ip route show 10.0.9.0/24
10.0.9.0/24 proto bgp metric 20
        nexthop via 10.0.1.2 dev eth0 weight 1
        nexthop via 10.0.1.3 dev eth1 weight 1

$ sysctl net.ipv4.fib_multipath_hash_policy
net.ipv4.fib_multipath_hash_policy = 0                    <- 0: 주소만, 1: 포트까지`;

/** 본문 대응: 5(route-choice) → 5(ecmp). 숫자는 머리 주석의 공유 숫자(192.168.1.130 → /25, 관리 거리 1 대 110, 비용 10 대 20). */
export default function Choice() {
  return (
    <>
      <section id="route-choice" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 경로가 겹치면 가장 길게 맞는 것부터 고릅니다</h2>
        <ShortExplainer spec={ROUTE_CHOICE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 긴 접두 일치(longest prefix match)가 맨 앞에 오는 이유는 범위가 좁은 경로일수록 그 목적지를 더 정확히 알기 때문입니다. 기본 경로는 모르면 이쪽이라는 뜻이고, /25 경로는 이 128개 주소는 저쪽이라는 뜻입니다. 둘이 겹치면 더 구체적으로 말한 쪽을 따릅니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 192.168.1.130이 타는 경로"
          question="경로표에 192.168.1.0/24, 192.168.1.128/25, 0.0.0.0/0이 있을 때 192.168.1.130은 어느 경로를 탈까요?"
          scope="접두 길이만 견주는 단계입니다. 세 경로의 출처와 비용은 이 단계에서 보지 않습니다."
          steps={[
            { label: "0.0.0.0/0", expression: "앞 0비트 비교", result: "맞음, 0비트 일치", reason: "비교할 비트가 없으므로 모든 주소가 맞습니다." },
            { label: "192.168.1.0/24", expression: "범위 .0 ~ .255", result: "맞음, 24비트 일치", reason: "앞 세 자리 192.168.1이 같습니다." },
            { label: "192.168.1.128/25", expression: "범위 .128 ~ .255", result: "맞음, 25비트 일치", reason: "130은 128과 255 사이에 있습니다." },
            { label: "가장 긴 것", expression: "0 < 24 < 25", result: "/25 경로", reason: "맞는 경로 가운데 접두가 가장 긴 하나만 씁니다." },
            { label: "목적지가 192.168.1.50이면", expression: "/25 범위 .128 ~ .255 밖", result: "/24 경로", reason: "/25에 맞지 않으므로 남은 둘 가운데 긴 /24가 이깁니다." },
          ]}
          conclusion="192.168.1.130은 25비트가 일치하는 /25 경로를, 192.168.1.50은 /24 경로를 탑니다."
          caveats={["접두 길이 비교는 출처나 비용보다 먼저입니다. 관리 거리가 아무리 좋은 /24도 /25를 이기지 못합니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            Linux에서는 <code>ip route get</code>이 이 계산의 답을 바로 보여 줍니다. 경로표를 눈으로 훑어 맞혀 보는 것보다 정확하고, 경로가 수백 줄이어도 한 줄로 끝납니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ROUTE_GET_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            이 규칙은 고장도 만듭니다. 누군가 시험하려고 넣은 /32 경로 하나가 남아 있으면 그 주소 하나만 엉뚱한 곳으로 갑니다. 넓은 경로는 멀쩡해서 다른 주소는 다 되므로 찾기 어렵습니다. 반대로 일부러 쓰기도 합니다. 넓은 범위는 한 길로 보내고 그 안의 일부만 더 긴 접두로 다른 길에 돌립니다.
          </p>
          <p className="leading-7">
            접두 길이까지 같은 경로가 둘이면 출처를 봅니다. 관리 거리(administrative distance)는 어느 출처를 더 믿을지를 장비가 정해 둔 숫자이고 작을수록 우선입니다. Cisco IOS 계열의 기본값 예시는 직접 연결 0, 정적 1, 외부 BGP 20, OSPF 110, 내부 BGP 200입니다. 장비 계열마다 이름과 값이 다릅니다.
          </p>
          <p className="leading-7">
            메트릭은 그다음입니다. 같은 프로토콜이 같은 목적지로 가는 길을 둘 알 때 그 프로토콜의 비용으로 고릅니다. OSPF의 비용과 BGP의 속성은 단위가 달라 서로 견줄 수 없고, 그래서 출처 사이에는 관리 거리라는 별도의 잣대가 있습니다. 관리 거리는 출처 사이, 메트릭은 출처 안의 비교입니다.
          </p>
          <p className="leading-7">
            관리 거리를 일부러 바꿔 쓰는 흔한 예가 예비 경로입니다. 정적 경로에 OSPF보다 큰 값을 주면 평소에는 OSPF 경로에 밀려 표에 올라가지 않다가, OSPF 경로가 사라졌을 때만 쓰입니다. Linux에는 관리 거리라는 개념이 없고 경로마다 붙는 <code>metric</code> 값이 작은 쪽을 먼저 씁니다.
          </p>
          <p className="leading-7">
            Linux 커널이 수많은 경로에서 가장 긴 일치를 빠르게 찾는 자료 구조와 정책 라우팅은{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#routing">Linux 네트워크 글의 라우팅 절</Link>이 다룹니다. 세 단계를 다 거치고도 남는 경로가 둘 이상이면 다음 절의 일이 됩니다.
          </p>
        </div>
      </section>

      <section id="ecmp" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 비용이 같은 길은 흐름 단위로 나눠 씁니다</h2>
        <ShortExplainer spec={ECMP_FLOWS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ECMP(Equal-Cost Multi-Path, 같은 비용 여러 경로)는 접두 길이, 출처, 비용이 모두 같은 경로를 버리지 않고 함께 쓰는 방식입니다. 흐름은 보통 출발지와 목적지의 주소, 포트 번호, 프로토콜이 같은 패킷들의 묶음, 곧 연결 하나를 말합니다. 같은 흐름은 해시가 같아 늘 같은 길을 탑니다.
          </p>
          <p className="leading-7">
            패킷마다 번갈아 보내지 않는 이유는{" "}
            <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#lacp">링크 묶음</Link>과 같습니다. 길마다 지연이 달라 도착 순서가 뒤바뀌면 TCP가 손실로 오해해 속도를 줄입니다. 그 대가도 같습니다. 큰 흐름 하나는 길 하나의 대역을 넘지 못하고, 큰 흐름 몇 개가 우연히 같은 길에 몰리면 한쪽만 찹니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ECMP_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            해시에 무엇을 넣는지는 설정입니다. Linux의 IPv4 기본값은 주소만 넣는 방식이라, 같은 두 서버 사이의 연결은 몇 개든 한 길로 갑니다. 포트까지 넣도록 바꾸면 연결마다 갈립니다. 장비마다 기본값이 다르므로, 한 길만 찬다는 증상을 보면 이 설정부터 확인합니다.
          </p>
          <p className="leading-7">
            ECMP는 고장을 찾기 어렵게 만들기도 합니다. 두 길 가운데 하나만 패킷을 버리면 연결의 절반쯤만 실패하고, 같은 서버로 가는 ping은 되는데 특정 연결만 안 되는 식으로 보입니다. 출발 포트를 바꿔 가며 여러 번 시도했을 때 일부만 실패한다면 길 하나를 의심합니다.
          </p>
          <p className="leading-7">
            길 하나가 죽으면 나누는 수가 바뀌어, 살아 있던 길의 흐름까지 다른 길로 옮겨 갈 수 있습니다. 라우터 사이라면 순서가 한 번 흐트러지는 정도지만, 뒤에 연결 상태를 기억하는 장비가 있으면 연결이 끊깁니다. 잎과 척추 구조에서 ECMP가 대역과 고장 뒤 용량을 어떻게 바꾸는지는{" "}
            <Link to="/cs/gpu/hw-network#fabric-oversubscription">서버 망 하드웨어 글</Link>에 계산이 있습니다. 원리는 여기까지이고, 다음 절은 이것을 고장 한 건에 순서대로 씁니다.
          </p>
        </div>
      </section>
    </>
  );
}
