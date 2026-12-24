import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LB_DSR_SHORT, LB_HEALTHY_FAIL_SHORT, LB_STICKY_SHORT } from "./viz/ops.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const DSR_SERVER = `# (예시) Linux 서버를 DSR 뒤에 둘 때: VIP를 갖되 ARP로는 알리지 않습니다
$ ip addr add 203.0.113.20/32 dev lo
$ sysctl -w net.ipv4.conf.all.arp_ignore=1      # 요청이 들어온 망 카드에 붙은 주소일 때만 ARP에 답함
$ sysctl -w net.ipv4.conf.all.arp_announce=2    # ARP를 보낼 때 그 망의 주소만 출발지로 씀`;

const DIRECT_CHECK = `# (예시 출력) 분산기를 건너뛰어 서버 한 대씩 같은 요청을 보냅니다
$ curl -s -o /dev/null -w '%{http_code} %{time_total}s\\n' --resolve shop.example:8080:10.0.1.11 http://shop.example:8080/orders
200 0.041s
$ curl -s -o /dev/null -w '%{http_code} %{time_total}s\\n' --resolve shop.example:8080:10.0.1.12 http://shop.example:8080/orders
200 0.038s
$ curl -s -o /dev/null -w '%{http_code} %{time_total}s\\n' --resolve shop.example:8080:10.0.1.13 http://shop.example:8080/orders
500 0.012s        # 서버 C만 실패: 검사 주소 /healthz는 200인데 /orders는 500`;

/** 본문 대응: 4(sticky) → 5(dsr) → 6(healthy-but-failing, 처음 장면의 둘째 사건). 주소는 조립 파일의 공유 숫자, 응답 값은 가정. */
export default function Ops() {
  return (
    <>
      <section id="sticky" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 사용자를 같은 서버로: 얻는 것과 잃는 것</h2>
        <ShortExplainer spec={LB_STICKY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            서버가 로그인 정보나 장바구니를 자기 메모리에만 두면, 그 사용자의 다음 요청이 다른 서버로 가는 순간 정보가 없습니다. 연결 유지(sticky)는 같은 사용자를 같은 서버로 계속 보내 이 문제를 덮는 기능입니다. 앱을 고치지 않고 켤 수 있어 자주 쓰입니다.
          </p>
          <p className="leading-7">
            사용자를 알아보는 표식은 두 가지입니다. L7 프록시는 첫 응답에 쿠키를 심고 다음 요청의 쿠키를 읽어 서버를 정합니다. 쿠키를 볼 수 없는 L4는 출발지 주소를 해시합니다. 주소 방식은 주소 변환 뒤의 많은 사용자가 주소 하나로 보일 때 한 서버에 몰립니다.
          </p>
          <p className="leading-7">
            잃는 것은 셋입니다. 그 서버가 죽으면 세션도 함께 사라집니다. 서버를 늘려도 이미 고정된 사용자는 옮겨 가지 않아 새 서버가 한동안 한가합니다. 그리고 3절의 연결 비우기가 길어집니다. 고정된 사용자가 떠날 때까지 그 서버를 내릴 수 없기 때문입니다.
          </p>
          <p className="leading-7">
            그래서 연결 유지는 고치는 것이 아니라 미루는 것에 가깝습니다. 세션을 서버 밖의 공용 저장소에 두거나, 서명한 토큰에 담아 클라이언트가 들고 다니게 하면 어느 서버가 받아도 됩니다. 그때는 고정을 끄고 6절의 단순한 규칙으로 돌아갑니다.
          </p>
          <p className="leading-7">
            연결 유지는 이 정도로 정리하고, 다음 절은 방향을 바꿔 응답 쪽의 길을 봅니다.
          </p>
        </div>
      </section>

      <section id="dsr" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 응답이 분산기를 건너뛰는 DSR</h2>
        <ShortExplainer spec={LB_DSR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지의 그림에서는 응답도 분산기를 거쳐 나갔습니다. 요청은 작고 응답이 큰 서비스, 예를 들어 파일 내려받기나 영상에서는 분산기가 지나가는 양의 대부분이 응답입니다. DSR(Direct Server Return)은 요청만 분산기를 지나게 하고 응답은 서버가 클라이언트에게 직접 보내게 합니다.
          </p>
          <p className="leading-7">
            방법은 IP 주소를 건드리지 않는 것입니다. 분산기는 패킷의 목적지 IP를 VIP 그대로 두고, 같은 망에 있는 서버의 MAC 주소로만 바꿔 보냅니다. 서버는 자기에게 붙여 둔 VIP로 온 패킷이라 받아들이고, 출발지를 VIP로 적어 곧바로 답합니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{DSR_SERVER}</code>
          </pre>
          <p className="leading-7">
            서버가 VIP를 갖게 되면 새 문제가 생깁니다. 누군가 "이 주소의 주인이 누구냐"고 ARP로 물을 때 서버가 답하면, 이웃이 서버를 주인으로 배워 요청이 분산기를 건너뜁니다. 그래서 VIP는 밖으로 나가는 망 카드가 아닌 루프백에 붙이고, 위의 두 설정으로 ARP에서 그 주소를 감춥니다.
          </p>
        </div>
        <CitationBlock
          source="Linux kernel · ip-sysctl 문서, arp_ignore (2026-12-24 확인)"
          citeKey={2}
          type="spec"
          href="https://www.kernel.org/doc/html/latest/networking/ip-sysctl.html"
        >
          <code>1 - reply only if the target IP address is local address configured on the incoming interface</code>
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            포기하는 것도 분명합니다. 분산기는 응답을 보지 못하므로 내용을 읽는 L7 기능을 쓸 수 없고, 응답 코드로 서버 상태를 짐작할 수도 없습니다. 연결이 끝났는지도 한쪽 방향만 보고 추정해야 합니다. MAC만 바꾸는 방식은 분산기와 서버가 같은 2계층 망에 있어야 합니다.
          </p>
          <p className="leading-7">
            같은 주소에 두 장비가 답할 때 생기는 혼란은{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#ha">방화벽 이중화 절</Link>의 split brain과 같은 종류입니다. 구조는 모두 봤습니다. 다음 절은 처음 장면의 둘째 사건, 초록인데 실패하는 경우로 돌아갑니다.
          </p>
        </div>
      </section>

      <section id="healthy-but-failing" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 상태 검사는 초록인데 사용자는 실패할 때</h2>
        <ShortExplainer spec={LB_HEALTHY_FAIL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            초록 불은 "검사가 확인한 그것"만 보증합니다. 검사가 포트 연결만 본다면 프로그램이 떠 있다는 사실만 알 수 있습니다. 그 프로그램이 데이터베이스에 붙지 못해 모든 요청에 오류를 내도 포트는 열려 있으므로 검사는 통과합니다.
          </p>
          <p className="leading-7">
            그렇다고 검사를 한없이 깊게 만들면 반대 사고가 납니다. 검사 주소가 공용 데이터베이스까지 확인하면, 그 데이터베이스가 잠깐 느려진 순간 모든 서버가 동시에 실패로 판정되어 한꺼번에 빠집니다. 검사는 "이 서버만의 문제"를 가려내는 깊이까지만 둡니다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">분산기를 건너뛰어 반으로 가르기</h3>
          <p className="leading-7">
            가장 빨리 좁히는 방법은 같은 요청을 서버에 직접 보내는 것입니다. 직접 보내도 실패하면 서버 안쪽이고, 직접 보내면 되는데 분산기를 거치면 실패하면 그 사이 구간입니다. 세 대를 하나씩 찔러 보면 일부 서버만의 문제인지도 함께 드러납니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{DIRECT_CHECK}</code>
          </pre>
          <p className="leading-7">
            직접 보내면 모두 성공하는데 분산기를 거칠 때만 실패한다면 볼 곳은 셋입니다. 분산기가 서버 묶음에 적어 둔 포트가 실제 서비스 포트와 같은지, 분산기의 응답 제한 시간이 요청보다 짧지 않은지, 분산기가 붙이거나 바꾸는 헤더를 서버가 거부하지 않는지입니다.
          </p>
          <p className="leading-7">
            가끔만 실패한다면 유휴 시간을 봅니다. 분산기는 서버와의 연결을 닫지 않고 다시 쓰는데, 서버가 조용한 연결을 먼저 닫아 버리면 분산기가 이미 닫힌 연결에 요청을 실어 실패합니다. 서버의 유휴 제한을 분산기보다 길게 두면 닫는 쪽이 언제나 분산기가 됩니다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">한 사건을 끝까지 따라가기</h3>
          <p className="leading-7">
            위 출력의 사례를 순서대로 적어 봅니다(가정한 사례).
          </p>
          <ol>
            <li>증상: 감시 화면은 세 대 모두 초록인데 주문 요청의 3분의 1쯤이 오류입니다.</li>
            <li>원인 찾기: 서버 세 대에 직접 같은 요청을 보내니 서버 C만 500을 돌려주고, C의 /healthz는 200입니다.</li>
            <li>격리: 서버 C에 연결 비우기를 걸어 새 요청을 끊습니다. 오류 비율이 0으로 내려갑니다.</li>
            <li>복구: C의 앱 기록에서 데이터베이스 접속 정보가 옛 값인 것을 찾아 고치고, 직접 요청으로 200을 확인한 뒤 목록에 되돌립니다.</li>
            <li>재발 방지: /healthz가 이 서버의 데이터베이스 연결 하나를 실제로 써 보게 바꾸고, 배포 절차에 "서버에 직접 요청" 확인을 넣습니다.</li>
          </ol>
          <p className="leading-7">
            서버 한 대가 느려져 연결을 못 받는 경우는{" "}
            <Link to="/cs/cloud/linux-tcp-time-wait-ports-backlog#listen-queues">listen 대기열</Link>에서, 분산기 앞에서 막히는 경우는{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#triage">방화벽 글의 좁히기 절</Link>에서 이어집니다. 두 장면을 모두 풀었으니 다음 절은 이 글의 경계를 정리합니다.
          </p>
        </div>
      </section>
    </>
  );
}
