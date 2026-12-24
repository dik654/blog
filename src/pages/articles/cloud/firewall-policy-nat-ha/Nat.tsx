import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FW_NAT_SHORT, FW_TRIAGE_SHORT } from "./viz/nat-ha.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NAT_RULES = `# (예시) nftables: 변환 규칙과 허용 규칙은 서로 다른 표에 있습니다
table ip nat {
  chain prerouting {
    type nat hook prerouting priority dstnat;
    ip daddr 203.0.113.10 tcp dport 443 dnat to 10.0.0.5:8443   # 들어올 때 목적지 변환
  }
  chain postrouting {
    type nat hook postrouting priority srcnat;
    ip saddr 10.0.0.0/24 oifname "wan0" masquerade               # 나갈 때 출발지·포트 변환
  }
}
table inet filter {
  chain forward {
    type filter hook forward priority filter; policy drop;
    ct state established,related accept
    ip daddr 10.0.0.5 tcp dport 8443 ct state new accept         # 바뀐 뒤의 주소로 허용
  }
}`;

const CT_BROKEN = `# (예시 출력) 방화벽에서: 변환은 맞았는데 응답이 돌아오지 않은 연결
$ conntrack -L -p tcp --orig-dst 203.0.113.10
tcp 6 112 SYN_SENT src=198.51.100.7 dst=203.0.113.10 sport=51000 dport=443 [UNREPLIED] src=10.0.0.5 dst=198.51.100.7 sport=8443 dport=51000`;

const CT_OK = `# (예시 출력) 정상: 양쪽으로 오간 연결
tcp 6 431999 ESTABLISHED src=198.51.100.7 dst=203.0.113.10 sport=51000 dport=443 src=10.0.0.5 dst=198.51.100.7 sport=8443 dport=51000 [ASSURED]`;

const SERVER_CHECK = `# (예시 출력) 서버에서: 듣는 주소와 포트
$ ss -ltnp | grep 8443
LISTEN 0 511 127.0.0.1:8443 0.0.0.0:* users:(("app",pid=2210,fd=6))    # 자기 자신에게만 열려 있음

# (예시 출력) 바깥에서: 연결은 됐지만 인증서에서 실패
$ openssl s_client -connect 203.0.113.10:443 -servername shop.example
verify error:num=10:certificate has expired`;

/** 본문 대응: 4(nat, 변환 셋과 포트 한도) → 5(triage, 처음 장면의 좁히기와 확인 명령). 주소·포트는 조립 파일의 공유 숫자. */
export default function Nat() {
  return (
    <>
      <section id="nat" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 주소 변환 세 가지와 포트 한도</h2>
        <ShortExplainer spec={FW_NAT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            주소 변환(NAT)에는 방향이 둘 있습니다. 밖에서 들어오는 패킷은 목적지를 바꿔야 안쪽 서버에 닿고, 안에서 나가는 패킷은 출발지를 바꿔야 응답이 돌아옵니다. 사설 주소는 인터넷에서 경로가 없어서, 출발지를 그대로 두면 상대가 답을 보낼 곳이 없습니다.
          </p>
        </div>
        <TermBreakdown
          title="주소 변환의 세 이름"
          description="무엇을 바꾸는지로 이름이 갈립니다. 예시 주소는 이 글의 공유 숫자입니다."
          items={[
            {
              term: "DNAT (목적지 변환)",
              description: "들어오는 패킷의 목적지 주소를 바꿉니다. 포트도 함께 바꾸면 흔히 포트 포워딩이라고 부릅니다.",
              example: "203.0.113.10:443 → 10.0.0.5:8443",
            },
            {
              term: "SNAT (출발지 변환)",
              description: "나가는 패킷의 출발지 주소를 바꿉니다. Linux의 MASQUERADE는 나가는 문의 현재 주소로 바꾸는 SNAT입니다.",
              example: "10.0.0.5 → 192.0.2.1",
            },
            {
              term: "PAT (포트까지 변환, NAPT)",
              description: "출발지 포트까지 바꿔 여러 서버가 공인 주소 하나를 나눠 씁니다. 표준 문서의 이름은 NAPT입니다.",
              example: "10.0.0.5:40001 → 192.0.2.1:61001",
              boundary: "한 목적지로 가는 동시 연결 수가 포트 수에 묶입니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 둘째 장면이 이 절의 핵심입니다. 변환 규칙은 통과를 허락하지 않습니다. 아래 Linux 예에서도 변환은 <code>nat</code> 표에, 허용은 <code>filter</code> 표에 따로 적혀 있고, 둘 중 하나만 있으면 연결은 되지 않습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NAT_RULES}</code>
          </pre>
          <p className="leading-7">
            허용 줄에 적는 주소도 눈여겨볼 곳입니다. Linux는 목적지 변환을 먼저 하고 그 뒤에 전달 규칙을 맞추므로 허용 줄에는 바뀐 뒤의 10.0.0.5와 8443을 적습니다. 그 순서는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks">netfilter 훅 순서</Link>가 정합니다. 다른 장비는 바뀌기 전 주소로 정책을 적기도 하니 그 장비의 처리 순서를 먼저 확인합니다.
          </p>
          <p className="leading-7">
            PAT에는 눈에 안 보이는 한도가 있습니다. 공인 주소 하나가 같은 목적지로 동시에 열 수 있는 연결 수는 바꿔 쓸 포트 수를 넘지 못합니다. 아래 장부는 그 한도와, 짧은 연결이 몰릴 때 얼마나 빨리 닿는지를 셉니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 공인 주소 하나의 포트 한도"
          question="공인 주소 하나로 같은 목적지에 동시에 몇 개의 연결을 열 수 있을까요?"
          scope="목적지 주소와 포트가 같은 연결만 셉니다. 목적지가 다르면 같은 포트를 다시 쓸 수 있습니다. 쓸 수 있는 포트 범위는 장비 설정에 따라 더 좁을 수 있습니다."
          steps={[
            { label: "포트 번호 전체", expression: "2의 16제곱", result: "65,536개", reason: "TCP와 UDP의 포트 번호는 16비트입니다." },
            { label: "쓸 수 있는 포트", expression: "65,536 − 1,024", result: "64,512개", reason: "0~1023은 잘 알려진 서비스용이라 변환에 쓰지 않는다고 둡니다." },
            { label: "동시에 남아 있는 연결", expression: "초당 1,000개 × 60초", result: "60,000개", reason: "초당 새 연결 수에 한 연결이 표에 남는 시간을 곱합니다(둘 다 가정)." },
            { label: "한도 대비", expression: "60,000 ÷ 64,512", result: "약 93%", reason: "조금만 더 몰려도 새 연결이 포트를 얻지 못합니다." },
            { label: "주소를 하나 더", expression: "64,512 × 2", result: "129,024개", reason: "공인 주소를 늘리면 한도가 주소 수만큼 늘어납니다." },
          ]}
          conclusion="공인 주소 하나는 같은 목적지로 64,512개까지 동시에 열 수 있고, 초당 1,000개가 60초씩 남으면 이미 93%입니다."
          caveats={["연결을 재사용하면 초당 새 연결 수 자체가 줄어듭니다. 주소를 늘리는 것보다 먼저 볼 곳입니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            변환은 서버 쪽 기록도 바꿉니다. 출발지를 바꾼 요청은 모두 변환 장비의 주소에서 온 것처럼 보여서, 주소 기반 차단과 접속 기록이 흐려집니다. 원래 주소를 따로 전달하는 방법은{" "}
            <Link to="/cs/cloud/l4-l7-load-balancing#tls-client-address">부하 분산 글의 원래 주소 전달</Link>에서 다룹니다.
          </p>
          <p className="leading-7">
            변환 장비 너머의 상대와 직접 연결을 맺는 문제는{" "}
            <Link to="/cs/p2p/nat-traversal#overview">NAT 통과</Link> 글이 따로 다룹니다. 세 가지 일을 모두 봤으니, 다음 절에서 처음 장면으로 돌아갑니다.
          </p>
        </div>
      </section>

      <section id="triage" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 443 허용인데 안 될 때 좁히는 순서</h2>
        <ShortExplainer spec={FW_TRIAGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            순서는 패킷이 지나는 순서와 같습니다. 방화벽 기록, 주소 변환, 돌아오는 길, 서버의 listen, TLS입니다. 앞 칸이 통과했는지 확인하지 않고 뒤 칸을 고치면 원인을 지나칩니다. 예를 들어 패킷이 방화벽에 오지도 않았는데 인증서를 새로 발급하는 식입니다.
          </p>
          <p className="leading-7">
            시작하기 전에 증상으로 절반을 가릅니다. 한참 기다리다 시간 초과가 나면 패킷이나 응답이 어딘가에서 조용히 버려진 것이라 앞의 세 칸을 봅니다. 곧바로 거절되면 서버까지는 닿은 것이라 넷째 칸을, 연결된 뒤 끊기면 다섯째 칸을 봅니다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">한 줄로 두 칸을 확인하는 법</h3>
          <p className="leading-7">
            Linux 방화벽이라면 세션 표의 한 줄이 둘째와 셋째 칸을 함께 보여 줍니다. 줄의 앞쪽 주소는 들어온 그대로이고 뒤쪽 주소는 돌아올 응답의 모양입니다. 뒤쪽에 10.0.0.5와 8443이 보이면 변환은 맞은 것이고, <code>[UNREPLIED]</code>는 그 응답이 이 방화벽으로 돌아온 적이 없다는 뜻입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{CT_BROKEN}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{CT_OK}</code>
          </pre>
          <p className="leading-7">
            응답이 돌아오지 않는 까닭은 둘 중 하나입니다. 서버가 답을 안 했거나, 답이 다른 길로 나갔거나입니다. 서버에서 패킷을 잡아 SYN이 들어오고 SYN-ACK가 나가는 것이 보이면 6절의 비대칭 경로이고, SYN조차 안 보이면 방화벽과 서버 사이의 경로를 봅니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{SERVER_CHECK}</code>
          </pre>
          <p className="leading-7">
            넷째 칸의 흔한 원인은 위 출력처럼 프로그램이 127.0.0.1에만 묶여 있는 경우입니다. 포트는 열려 있지만 바깥에서 온 연결은 받지 않습니다. 다섯째 칸에서는 인증서의 이름과 체인, 만료 시각을 보며 그 내용은{" "}
            <Link to="/cs/p2p/tls-fundamentals#handshake">TLS handshake</Link>와{" "}
            <Link to="/cs/cloud/expiry-certs-secrets-backup#overview">만료 관리</Link> 글에 있습니다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">한 사건을 끝까지 따라가기</h3>
          <p className="leading-7">
            처음 장면을 이 순서로 풀어 봅니다(가정한 사례).
          </p>
          <ol>
            <li>증상: 밖에서 203.0.113.10의 443으로 접속하면 20초쯤 뒤 시간 초과가 납니다. 거절이 아니라 무응답입니다.</li>
            <li>원인 찾기: 방화벽 기록에는 허용이 있고, 세션 표의 줄은 변환이 맞았지만 <code>[UNREPLIED]</code>입니다. 서버에서 잡아 보니 SYN-ACK가 다른 망 카드로 나갑니다.</li>
            <li>격리: 서버의 기본 경로가 방화벽 10.0.0.1이 아니라 관리망의 10.0.9.254를 가리키고 있었습니다.</li>
            <li>복구: 서비스 대역으로 들어온 연결의 응답이 10.0.0.1로 나가도록 경로를 고치자 줄이 <code>ESTABLISHED</code>로 바뀝니다.</li>
            <li>재발 방지: 서버를 올릴 때의 확인 목록에 "응답이 들어온 문으로 나가는가"를 넣고, 방화벽 요청서에 변환 뒤 주소와 포트를 함께 적게 합니다.</li>
          </ol>
          <p className="leading-7">
            서버 안에서 연결이 거절되거나 대기열이 넘치는 경우를 더 좁히는 순서는{" "}
            <Link to="/cs/cloud/linux-tcp-time-wait-ports-backlog#triage">TCP 글의 좁히기 절</Link>에 있습니다. 한 대의 방화벽에서 생기는 일은 여기까지이고, 다음 절은 그 방화벽이 죽을 때를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
