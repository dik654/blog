import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MTU_SHORT, SYN_SHORT } from "./viz/transport.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 min-w-0 overflow-x-auto rounded-lg bg-neutral-950 p-4 text-xs leading-6 text-neutral-100";

/** 본문 대응: 4(syn-rst, 127초 계산) → 4(mtu, 3절 사례의 답: 1500·1400·1460·1360·1372). */
export default function Transport() {
  return (
    <>
      <section id="syn-rst" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 바로 거절당하는 것과 한참 뒤에 포기하는 것은 다른 고장입니다</h2>
        <ShortExplainer spec={SYN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            TCP 연결은 클라이언트가 SYN이라는 첫 패킷을 보내면서 시작합니다. 서버가 SYN-ACK으로 답하고 클라이언트가 다시 ACK을 보내면 열립니다. 연결이 안 될 때 화면에 뜨는 말은 크게 둘입니다. connection refused와 connection timed out. 둘은 첫 SYN이 어떤 운명을 맞았는지를 그대로 말해 줍니다.
          </p>
          <p className="leading-7">
            <strong>refused는 답을 받은 것입니다.</strong> SYN이 상대 호스트에 도착했고, 그 포트를 듣는 프로그램이 없어서 상대의 운영체제가 RST(연결을 받지 않겠다는 패킷)를 돌려보냈습니다. 그래서 즉시 실패합니다. 길은 끝까지 살아 있다는 증거이므로 망을 더 볼 필요가 없습니다. 서버에서 프로그램이 죽었는지, 다른 포트나 다른 주소(예: 자기 자신만 뜻하는 127.0.0.1)에서 듣고 있는지를 봅니다.
          </p>
          <p className="leading-7">
            <strong>timed out은 아무 답도 받지 못한 것입니다.</strong> 클라이언트는 SYN을 보내고 기다리다, 간격을 두 배씩 늘려 가며 다시 보내고, 정해진 횟수를 채우면 포기합니다. 답이 없는 이유는 셋 중 하나입니다. 가는 길 어딘가에서 SYN이 버려졌거나(방화벽이 말없이 버림, 경로 없음), 서버가 받았지만 대기열이 차서 버렸거나, 서버의 답이 돌아오는 길에서 사라졌습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · timed out까지 걸리는 시간"
          question="Linux 클라이언트는 답 없는 SYN을 몇 초 동안 붙들고 있을까요?"
          scope="Linux 기본값(tcp_syn_retries 6, 첫 재전송 대기 1초)입니다. 프로그램이 자체 시간 제한을 두면 그보다 먼저 끝납니다."
          steps={[
            { label: "재전송 시각", expression: "1, 2, 4, 8, 16, 32초 뒤", result: "여섯 번 다시 보냄", reason: "답이 없으면 대기 시간을 두 배로 늘립니다." },
            { label: "여섯 번째까지", expression: "1 + 2 + 4 + 8 + 16 + 32", result: "63초", reason: "마지막 재전송이 나가는 시각입니다." },
            { label: "마지막 대기", expression: "63 + 64", result: "127초", reason: "마지막 재전송 뒤에도 그다음 간격만큼 기다린 뒤 포기합니다." },
          ]}
          conclusion="기본 설정이면 2분 남짓 뒤에야 timed out이 뜹니다. '한참 멈춰 있다가 실패'는 그 자체로 '답이 없었다'는 정보입니다."
          caveats={["다른 운영체제는 횟수와 간격이 달라 더 일찍 포기합니다. 브라우저와 curl의 --connect-timeout 같은 설정도 이 시간을 줄입니다."]}
        />
        <CitationBlock
          source="tcp(7) · Linux manual page, tcp_syn_retries (2026-12-24 확인)"
          citeKey={1}
          type="spec"
          href="https://man7.org/linux/man-pages/man7/tcp.7.html"
        >
          연결을 여는 SYN을 다시 보내는 최대 횟수이며, 기본값 6은 약 127초 동안 재시도하는 것에 해당한다고 적습니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            경계가 깔끔하지 않은 경우가 둘 있습니다. 방화벽 정책에는 말없이 버리는 방식(drop)과 거절을 알려 주는 방식(reject)이 있어서, reject로 설정된 방화벽은 서버 대신 RST나 "닿을 수 없음" ICMP를 돌려보냅니다.
          </p>
          <p className="leading-7">
            이때도 화면에는 refused가 뜨므로, refused가 꼭 서버 자신의 답이라고 단정할 수는 없습니다. 또 같은 망의 상대가 이웃 찾기에 답하지 않으면 "no route to host"라는 세 번째 말이 뜹니다. 이것은 6절의 영역입니다.
          </p>
          <p className="leading-7">
            가르는 방법은 양쪽에서 보는 것입니다. 클라이언트에서는 SYN을 보낸 채 멈춘 연결이 있는지, 서버에서는 그 SYN이 실제로 들어오는지를 봅니다.
          </p>
        </div>
        <pre className={PRE}>{`# 클라이언트: 답을 기다리는 연결
$ ss -tn state syn-sent
# 서버: 443을 듣는 프로그램과 주소                     (예시 출력)
$ ss -ltnp | grep ':443'
LISTEN 0 511 0.0.0.0:443 0.0.0.0:* users:(("nginx",pid=812,fd=6))
# 서버: SYN이 들어오기는 하는가
$ sudo tcpdump -ni any 'tcp port 443 and tcp[tcpflags] & tcp-syn != 0'
# 서버: 대기열이 넘친 적이 있는가(값이 늘고 있으면 넘치는 중)
$ nstat -az TcpExtListenOverflows TcpExtListenDrops`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            서버에서 SYN이 보이는데 답이 나가지 않으면 서버 안(대기열, 서버 자신의 방화벽)이고, SYN이 아예 안 보이면 서버 바깥의 길입니다. 답이 나가는데 클라이언트가 못 받는다면 돌아오는 길입니다. 갈 때와 올 때의 길이 달라 한쪽 방화벽이 연결의 앞부분을 보지 못한 경우가 여기에 들며,{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#asymmetric">방화벽 글의 비대칭 경로 절</Link>이 다룹니다.
          </p>
          <p className="leading-7">
            대기열이 둘로 나뉘어 있고 각각 언제 넘치는지는{" "}
            <Link to="/cs/cloud/linux-tcp-time-wait-ports-backlog#listen-queues">listen 대기열</Link>이, 방화벽이 연결을 기억하는 표가 가득 찼을 때의 증상은{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#conntrack">conntrack 절</Link>이 다룹니다.
          </p>
          <p className="leading-7">
            3절의 사례는 이 단계를 통과했습니다. 연결은 열렸고, 멈춘 것은 그 뒤입니다. 다음 절이 그 답입니다.
          </p>
        </div>
      </section>

      <section id="mtu" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 작은 ping은 되고 큰 전송만 멈추면 패킷 크기를 봅니다</h2>
        <ShortExplainer spec={MTU_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            3절의 curl은 연결을 열고 첫 인사를 보낸 뒤 멈췄습니다. 첫 인사는 수백 바이트라 지나갔고, 서버가 돌려보내는 인증서 묶음은 몇 킬로바이트라 꽉 채운 패킷 여러 개로 나뉘어 옵니다. 그 꽉 찬 패킷만 길 어딘가에서 사라진 것입니다. 로그인 화면은 뜨는데 파일 올리기가 멈추고, 짧은 명령은 되는데 긴 출력에서 굳는 것도 같은 모양입니다.
          </p>
          <p className="leading-7">
            길의 구간마다 한 번에 실을 수 있는 패킷 크기의 상한이 있고, 이것을 MTU(Maximum Transmission Unit)라고 합니다. 이더넷의 기본은 1,500바이트입니다. 그런데 터널이나 암호화 구간은 겉에 헤더를 하나 더 씌우느라 안쪽에 실을 수 있는 크기가 줄어듭니다. 사례에서는 어제 저녁 교체한 회선이 그런 구간이고, 안쪽 상한이 1,400입니다(가정).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 조각에 싣는 데이터와 확인용 ping 크기"
          question="MTU 1500과 1400에서 TCP 한 조각의 데이터는 각각 몇 바이트이고, 1400을 확인하는 ping 크기는 얼마일까요?"
          scope="IPv4, 옵션 없는 IP 헤더 20바이트와 TCP 헤더 20바이트 기준입니다. TCP 옵션을 쓰면 실제 데이터는 조금 더 줄어듭니다."
          steps={[
            { label: "MSS (1500)", expression: "1500 − 20 − 20", result: "1,460바이트", reason: "양쪽은 연결을 열 때 SYN에 이 값을 적어 서로 알립니다." },
            { label: "MSS (1400)", expression: "1400 − 20 − 20", result: "1,360바이트", reason: "좁은 구간을 지나려면 한 조각이 이 크기 이하여야 합니다." },
            { label: "통과하는 ping", expression: "1372 + 8 + 20", result: "1,400바이트", reason: "ping의 -s는 데이터 크기라서 ICMP 헤더 8과 IP 헤더 20이 더해집니다." },
            { label: "막히는 ping", expression: "1472 + 8 + 20", result: "1,500바이트", reason: "내 쪽 MTU에는 꽉 차게 맞지만 1400 구간에는 들어가지 않습니다." },
          ]}
          conclusion="양쪽 끝은 자기 MTU 1500만 보고 MSS 1460을 약속했는데, 길 중간이 1400입니다. 끝과 끝은 중간의 사정을 모릅니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            원래는 이 사정을 알려 주는 장치가 있습니다. 요즘 운영체제는 TCP 패킷에 "중간에서 쪼개지 마라"(DF) 표시를 붙여 보냅니다. 좁은 구간 앞의 라우터는 쪼갤 수 없으니 버리고, 대신 보낸 쪽에 "쪼개야 하는데 금지돼 있다, 이 구간의 상한은 1400이다"라는 ICMP 메시지를 돌려보냅니다. 보낸 쪽은 이것을 받고 크기를 줄여 다시 보냅니다. 이 과정을 Path MTU Discovery(PMTUD)라고 합니다.
          </p>
        </div>
        <CitationBlock
          source="RFC 1191 · Path MTU Discovery (2026-12-24 확인)"
          citeKey={2}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc1191"
        >
          DF 비트를 켠 데이터그램이 다음 구간의 MTU보다 크면 라우터는 그것을 버리고, 다음 구간의 MTU를 담은 ICMP Destination Unreachable(fragmentation needed and DF set) 메시지를 출발지로 돌려보내도록 정합니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            고장은 이 ICMP가 중간에서 막힐 때 납니다. "ICMP는 위험하니 전부 막는다"는 방화벽 정책이 흔한 원인입니다. 보낸 쪽은 알림을 받지 못한 채 같은 크기로 다시 보내고, 같은 자리에서 또 버려집니다. 연결은 열려 있고 작은 패킷은 오가는데 큰 것만 조용히 사라지므로 블랙홀이라고 부릅니다. RFC 2923이 이 문제를 따로 다룹니다.
          </p>
          <p className="leading-7">
            확인은 쪼개기 금지 표시를 켠 ping으로 크기를 바꿔 가며 합니다. 아래 출력에서 문(10.0.10.1)이 직접 "상한 1400"이라고 답하는 것은 내 쪽에서 나가는 방향의 알림은 살아 있다는 뜻입니다. 사례에서 사라진 것은 반대 방향, 곧 바깥 서버가 받아야 할 알림입니다.
          </p>
        </div>
        <pre className={PRE}>{`$ ping -c 2 -M do -s 1472 203.0.113.10                   # (예시 출력)
From 10.0.10.1 icmp_seq=1 Frag needed and DF set (mtu = 1400)
$ ping -c 2 -M do -s 1372 203.0.113.10
1380 bytes from 203.0.113.10: icmp_seq=1 ttl=52 time=11.8 ms
$ tracepath -n 203.0.113.10                              # 구간별 상한을 한 번에
 1:  10.0.10.1        0.5ms pmtu 1400`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            고치는 방법은 셋이고, 내가 손댈 수 있는 것부터 고릅니다. 첫째는 그 ICMP 종류를 방화벽에서 허용하는 것으로, 원인을 바로잡는 정석이지만 남의 방화벽이면 손댈 수 없습니다. 둘째는 경계 장비가 지나가는 SYN의 MSS 값을 좁은 구간에 맞게 고쳐 쓰는 것(MSS clamping)입니다.
          </p>
          <p className="leading-7">
            사례에서는 1360으로 고치면 양쪽이 처음부터 작은 조각을 보내므로 알림에 기대지 않게 됩니다. 셋째는 구간의 MTU를 같게 맞추는 것으로, 내가 관리하는 망 안에서 큰 프레임(점보 프레임)을 일부 구간에만 켰을 때의 해법입니다.
          </p>
        </div>
        <pre className={PRE}>{`# Linux를 경계 장비로 쓸 때의 예: 지나가는 SYN의 MSS를 나가는 길의 MTU에 맞춤
$ sudo iptables -t mangle -A FORWARD -p tcp --tcp-flags SYN,RST SYN -j TCPMSS --clamp-mss-to-pmtu
# 끝 서버에서: ICMP 없이도 크기를 줄여 보는 탐색을 켬 (0 끔, 1 블랙홀을 감지하면 켬, 2 항상 켬)
$ sudo sysctl -w net.ipv4.tcp_mtu_probing=1`}</pre>
        <ProgressiveDetail
          title="IPv6와 UDP에서는 무엇이 다른가요?"
          preview="IPv6는 중간 라우터가 아예 쪼개지 않고, MSS 고쳐 쓰기는 TCP에만 통합니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              IPv6에서는 중간 라우터가 패킷을 쪼개지 않습니다. 크면 버리고 ICMPv6 Packet Too Big을 돌려보낼 뿐이라, 이 메시지를 막으면 같은 블랙홀이 더 쉽게 생깁니다. IPv6가 모든 구간에 요구하는 최소 MTU는 1,280바이트입니다(RFC 8200, RFC 8201).
            </p>
            <p className="leading-7">
              MSS 고쳐 쓰기는 TCP의 SYN을 고치는 것이라 UDP에는 효과가 없습니다. UDP 위에서 동작하는 프로토콜은 스스로 작은 크기에서 시작하거나 크기를 탐색합니다. 터널을 겹쳐 쓰는 환경의 계산은{" "}
              <Link to="/cs/cloud/kubernetes-network-packet-path#mtu-egress">Kubernetes 패킷 경로의 MTU 절</Link>에 있습니다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            사례의 답은 이렇게 닫힙니다. 어제 저녁 바뀐 회선의 상한이 1400인데 바깥 서버로 가야 할 알림이 길에서 막혔고, 그래서 꽉 찬 응답만 사라졌습니다. 경계 장비에서 MSS를 1360으로 고쳐 쓰자 멈추던 요청이 끝까지 옵니다. 그런데 이 결론에 이르기까지 "패킷이 어디까지 갔는가"를 눈으로 본 적은 아직 없습니다. 다음 두 절이 그 도구입니다.
          </p>
        </div>
      </section>
    </>
  );
}
