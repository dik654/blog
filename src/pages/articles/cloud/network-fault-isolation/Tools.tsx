import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CAPTURE_SHORT, TRACE_SHORT } from "./viz/tools.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 min-w-0 overflow-x-auto rounded-lg bg-neutral-950 p-4 text-xs leading-6 text-neutral-100";

/** 본문 대응: 5(capture, tcpdump 위치와 읽는 법) → 5(traceroute, TTL과 mtr 손실 읽기). */
export default function Tools() {
  return (
    <>
      <section id="capture" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. tcpdump는 "어디까지 갔는가"를 보려고 겁니다</h2>
        <ShortExplainer spec={CAPTURE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "보냈다"는 쪽과 "못 받았다"는 쪽이 맞설 때, 양쪽 말을 다 믿어도 답이 나오지 않습니다. 선 위를 실제로 지나간 패킷을 봐야 합니다. tcpdump는 인터페이스를 지나는 패킷을 조건에 맞는 것만 골라 한 줄씩 보여 주는 도구입니다. 중요한 것은 명령 옵션보다 어디에 거느냐입니다.
          </p>
          <p className="leading-7">
            원칙은 양 끝에서 동시에, 그리고 반씩 가르기입니다. 보내는 쪽에서 나가는 것이 보이고 받는 쪽에서 들어오는 것이 안 보이면 그 사이 어딘가입니다. 그러면 사이의 장비 하나를 골라 그 앞과 뒤에서 다시 잡습니다. 앞에는 있고 뒤에 없으면 그 장비가 버린 것이고, 앞에도 없으면 더 앞쪽입니다. 방화벽과 스위치에도 대부분 자체 캡처 기능이나 포트를 복제해 내보내는 기능이 있어 같은 방식으로 씁니다.
          </p>
        </div>
        <pre className={PRE}>{`# 클라이언트(10.0.10.25)에서: 나가는 SYN과 돌아오는 답            (예시 출력)
$ sudo tcpdump -ni eth0 'host 203.0.113.10 and tcp port 443'
09:10:01.000 IP 10.0.10.25.51514 > 203.0.113.10.443: Flags [S], seq 1000, win 64240, options [mss 1460,...], length 0
09:10:02.001 IP 10.0.10.25.51514 > 203.0.113.10.443: Flags [S], seq 1000, ...     # 1초 뒤 같은 SYN
09:10:04.003 IP 10.0.10.25.51514 > 203.0.113.10.443: Flags [S], seq 1000, ...     # 2초 뒤 또

# 정상이라면 이렇게 이어짐
... > 203.0.113.10.443: Flags [S], ...        # SYN
... > 10.0.10.25.51514: Flags [S.], ...       # SYN-ACK (점은 ACK)
... > 203.0.113.10.443: Flags [.], ...        # ACK → 연결 열림`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            읽는 법은 꺾쇠 안의 글자입니다. S는 SYN, 점은 ACK, R은 RST, F는 FIN, P는 데이터를 바로 올려 달라는 표시입니다. 위 첫 출력처럼 같은 번호의 [S]만 1초, 2초 간격으로 되풀이되면 7절의 "답이 없음"이고, [S] 바로 뒤에 [R.]이 오면 거절입니다.
          </p>
          <p className="leading-7">
            8절의 사례라면 연결은 열리고, 서버 쪽 캡처에서 length 1460짜리 같은 조각이 간격을 늘려 가며 다시 나가는 모습이 보입니다. SYN 줄의 options에 적힌 mss 값으로 양쪽이 약속한 크기도 확인할 수 있습니다.
          </p>
          <p className="leading-7">
            조건은 처음부터 좁게 겁니다. 상대 주소와 포트로 묶고, -n으로 주소를 이름으로 바꾸지 않게 합니다. -n을 빼면 tcpdump가 줄마다 이름을 찾느라 DNS 질문을 만들어 내고, 그 질문이 캡처에 섞입니다. 주소 변환을 지나는 길이라면 변환 앞뒤에서 출발 주소가 달라지므로, 뒤쪽에서는 바뀌지 않는 값(목적지 주소와 포트)으로 조건을 겁니다.
          </p>
        </div>
        <pre className={PRE}>{`# 운영 서버에서: 개수나 크기를 묶어 파일로 저장하고 다른 곳에서 엶
$ sudo tcpdump -ni eth0 -c 2000 -w /var/tmp/syn-443.pcap 'host 203.0.113.10 and tcp port 443'
$ sudo tcpdump -ni eth0 -s 96 -G 60 -W 10 -w '/var/tmp/cap-%H%M%S.pcap' 'tcp port 443'
#   -c 개수에서 멈춤 · -s 패킷 앞 96바이트만 · -G 60초마다 새 파일 · -W 파일 10개에서 끝`}</pre>
        <CitationBlock
          source="tcpdump(1) · 설명서 (2026-12-24 확인)"
          citeKey={3}
          type="spec"
          href="https://www.tcpdump.org/manpages/tcpdump.1.html"
        >
          -n은 주소(호스트 주소, 포트 번호 등)를 이름으로 바꾸지 않게 하고, -c는 정한 개수를 받은 뒤 끝내며, -w는 패킷을 해석해 출력하는 대신 파일에 그대로 씁니다. -G는 정한 초마다 저장 파일을 바꾸고 -W와 함께 쓰면 파일 수를 제한합니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            운영 서버에서 걸 때 지킬 것이 셋 있습니다. 끝이 정해지지 않은 캡처를 켜 두지 않습니다(디스크가 찹니다). 캡처 파일에는 암호화되지 않은 내용과 주소가 그대로 담기므로 보관 기간과 볼 수 있는 사람을 제한합니다. 그리고 보내는 쪽 캡처에 "잘못된 체크섬"이 보여도 바로 오류로 읽지 않습니다. 네트워크 카드가 체크섬 계산을 대신하는 설정이면 캡처 시점에는 아직 값이 채워지지 않았을 뿐입니다.
          </p>
          <p className="leading-7">
            캡처로 볼 수 없는 것도 있습니다. 서버가 받은 뒤 커널 안에서 버린 패킷은 캡처에는 "들어옴"으로 찍히고 그 뒤가 없습니다. 그때부터는 서버 안의 표와 카운터를 봅니다. 컨테이너 환경에서 경계마다 무엇을 확인하는지는{" "}
            <Link to="/cs/cloud/kubernetes-network-packet-path#evidence">Kubernetes 패킷 경로</Link>가 다룹니다.
          </p>
          <p className="leading-7">
            캡처는 내가 들어갈 수 있는 장비에서만 됩니다. 길 중간의 장비가 남의 것이라면 밖에서 그 길을 더듬는 도구가 필요합니다.
          </p>
        </div>
      </section>

      <section id="traceroute" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. traceroute와 mtr은 마지막 줄부터 읽습니다</h2>
        <ShortExplainer spec={TRACE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            IP 패킷에는 TTL이라는 숫자가 있고, 라우터를 하나 지날 때마다 1씩 줄어듭니다. 0이 되면 그 라우터는 패킷을 버리고 보낸 쪽에 "시간 초과"라는 ICMP 메시지를 돌려보냅니다. 원래는 패킷이 길을 잃고 끝없이 도는 것을 막는 장치인데, traceroute는 이것을 거꾸로 씁니다.
          </p>
          <p className="leading-7">
            TTL을 1, 2, 3으로 늘려 가며 보내고, 돌아온 시간 초과 메시지의 보낸 주소를 차례로 적으면 길 위의 장비 목록이 됩니다. mtr은 같은 일을 계속 되풀이해 줄마다 손실률과 지연을 통계로 보여 줍니다.
          </p>
        </div>
        <pre className={PRE}>{`$ mtr -rwc 100 203.0.113.10                              # (예시 출력)
HOST                 Loss%   Snt   Last   Avg  Best  Wrst StDev
  1. 10.0.10.1        0.0%   100    0.4   0.5   0.3   1.2   0.1
  2. 198.51.100.1    60.0%   100    2.1   2.3   1.9   9.8   0.9
  3. 203.0.113.10     0.0%   100   11.8  12.0  11.2  15.4   0.6`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 출력을 보고 "2번 장비에서 60%가 사라진다"고 읽으면 틀립니다. 3번 줄, 곧 목적지의 손실이 0%입니다. 목적지로 가는 패킷은 모두 2번을 지나갔으니, 2번이 정말 60%를 버렸다면 3번도 60% 근처여야 합니다. 2번의 60%는 그 장비가 시간 초과 메시지를 만드는 일을 뒤로 미루거나 초당 개수를 제한해서 생긴 숫자입니다. 5절에서 본 "장비의 ping 응답은 뒷순위"와 같은 이유입니다.
          </p>
          <p className="leading-7">
            그래서 마지막 줄부터 읽습니다. 목적지의 손실과 지연이 괜찮으면 중간 줄의 숫자는 대부분 무시해도 됩니다. 목적지에 손실이 있으면 위로 거슬러 올라가, 그 손실이 처음 시작되어 끝까지 이어지는 줄을 찾습니다. 문제는 그 줄의 장비 또는 그 줄과 바로 앞줄 사이의 선에 있습니다. 지연도 같습니다. 중간 한 줄만 튀고 뒤가 낮으면 그 장비의 응답이 늦은 것이고, 어느 줄부터 끝까지 높으면 거기서부터 실제로 느린 것입니다.
          </p>
          <p className="leading-7">
            별표(*)는 그 장비가 정해진 시간 안에 답하지 않았다는 뜻일 뿐입니다. 시간 초과 메시지를 아예 보내지 않도록 설정된 장비가 많아서, 중간에 별표 줄이 있어도 그 뒤가 이어지면 정상입니다. 어느 줄부터 끝까지 전부 별표라면 거기서 막혔거나, 그 뒤의 장비들이 탐색 패킷을 버리는 것입니다.
          </p>
          <p className="leading-7">
            탐색에 쓰는 패킷의 종류도 결과를 바꿉니다. Linux의 traceroute는 기본으로 높은 번호의 UDP 포트(33434부터)에, mtr은 기본으로 ICMP를 보냅니다. 방화벽이 이 둘을 막고 TCP 443만 허용하는 길이라면 추적은 중간에서 끊겨 보이지만 서비스는 멀쩡합니다. 이럴 때는 서비스와 같은 종류로 추적합니다.
          </p>
        </div>
        <pre className={PRE}>{`$ sudo traceroute -n -T -p 443 203.0.113.10    # TCP SYN으로 추적(서비스와 같은 포트)
$ traceroute -n -I 203.0.113.10                # ICMP로 추적
$ mtr -rwc 100 --tcp --port 443 203.0.113.10   # mtr도 TCP로`}</pre>
        <CitationBlock
          source="traceroute(8) · Linux manual page (2026-12-24 확인)"
          citeKey={4}
          type="spec"
          href="https://man7.org/linux/man-pages/man8/traceroute.8.html"
        >
          TTL을 1부터 늘려 가며 탐색 패킷을 보내고 경로의 게이트웨이가 돌려주는 ICMP time exceeded 응답을 기다리는 방식이며, 기본 방법은 목적지 포트 33434에서 시작해 탐색마다 1씩 올리는 UDP입니다. -I는 ICMP ECHO, -T는 TCP SYN을 씁니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            한계도 알아 둡니다. 같은 값의 길이 여럿인 구간에서는 탐색 패킷마다 다른 길을 탈 수 있어, 실행할 때마다 중간 줄이 달라지거나 한 줄에 주소가 여럿 보입니다. 또 이 도구가 보여 주는 것은 가는 길뿐입니다. 돌아오는 길이 다르고 문제가 그쪽에 있으면 가는 길의 추적은 깨끗합니다. 그래서 가능하면 반대쪽에서도 같은 추적을 받아 둘을 견줍니다.
          </p>
          <p className="leading-7">
            순서, 갈림길, 도구가 모두 나왔습니다. 고장은 고쳤고, 남은 일은 이것을 다음 사람이 쓸 수 있게 적는 것입니다.
          </p>
        </div>
      </section>
    </>
  );
}
