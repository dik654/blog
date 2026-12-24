import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BURST_SHORT, FOUR_SHORT, THRESHOLD_SHORT } from "./viz/counters.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 min-w-0 overflow-x-auto rounded-lg bg-neutral-950 p-4 text-xs leading-6 text-neutral-100";

/** 본문 대응: 4(thresholds) → 4(microburst, 3절의 30%를 다시 씀) → 5(four-numbers) → 5(commands, 실제 명령과 읽는 법). */
export default function Reading() {
  return (
    <>
      <section id="thresholds" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 임계치는 평소 범위 위에, 지속 시간과 함께 긋습니다</h2>
        <ShortExplainer spec={THRESHOLD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            임계치를 정하는 순서는 선을 긋는 것이 아니라 평소를 아는 것에서 시작합니다. 3절의 포트가 몇 주 동안 20~35% 사이였다면 30%는 아무 일도 아닙니다. 같은 30%라도 늘 5%이던 백업 전용 선에서 나왔다면 누군가 예정에 없던 것을 옮기고 있다는 뜻입니다. 그래서 선은 장비 종류별 권장값을 베끼지 않고, 그 선의 기록을 보고 긋습니다.
          </p>
          <p className="leading-7">
            값만 정하면 경보가 너무 자주 울립니다. 사용률이 한 점에서 85%를 찍고 내려오는 일은 흔하고, 그때마다 사람을 부르면 며칠 안에 아무도 경보를 보지 않게 됩니다. 그래서 "80%가 10분 이어지면"처럼 지속 시간을 함께 정합니다. 올라갈 때의 선과 풀릴 때의 선을 다르게 두면 경계에서 켜졌다 꺼졌다를 되풀이하지 않습니다.
          </p>
          <p className="leading-7">
            항목마다 맞는 선의 종류가 다릅니다. 상태 값(링크 내려감, 전원 장치 하나 꺼짐, 팬 멈춤)은 바뀌는 즉시가 선입니다. 차오르는 값(사용률, 메모리, 세션 수, 온도)은 평소 범위 위의 값과 지속 시간을 씁니다. 오류 카운터는 누적값이 아니라 늘어나는 속도에 겁니다. 평소 0이던 CRC 오류가 5분에 수십 개씩 늘면 사용률과 상관없이 볼 일입니다.
          </p>
          <p className="leading-7">
            마지막으로 넘은 것을 어디로 보낼지 나눕니다. 사람을 부르는 것은 받은 사람이 지금 할 일이 있는 것만입니다. 나머지는 대시보드와 주간 점검으로 보냅니다. 이 기준을 세우는 법과 경보가 너무 많아졌을 때 줄이는 법은{" "}
            <Link to="/cs/cloud/observability-oncall#why-two">관측과 온콜</Link>이 깊게 다루고, 사용자가 느끼는 증상에 경보를 두는 관점은{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#symptom-cause">증상 지표와 원인 지표</Link>에 있습니다.
          </p>
          <p className="leading-7">
            선을 잘 그어도 잡히지 않는 것이 있습니다. 선보다 한참 아래에 있는데도 실제로는 버려지고 있는 경우입니다.
          </p>
        </div>
      </section>

      <section id="microburst" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 5분 평균 30%인 포트에서 패킷이 버려지는 까닭</h2>
        <ShortExplainer spec={BURST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            3절에서 계산한 30%로 돌아갑니다. 이 숫자는 300초 동안의 평균입니다. 그런데 스위치가 패킷을 버리는 일은 밀리초 단위에서 정해집니다. 나가는 포트는 1초에 10억 비트라는 정해진 속도로만 내보내고, 같은 순간에 그보다 많이 들어오면 남는 것은 버퍼에서 기다립니다. 버퍼가 차면 그다음 것은 버려집니다. 이렇게 평균에는 안 보이는 짧은 몰림을 microburst라고 부릅니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 10밀리초 몰림 한 번"
          question="서버 셋이 10밀리초 동안 한 포트로 동시에 보내면 얼마가 버려질까요?"
          scope="세 서버가 각자 1 Gbps로 보내고, 나가는 포트는 1 Gbps, 그 포트의 버퍼는 1 MB이며 처음에 비어 있다고 봅니다(버퍼 크기는 가정)."
          steps={[
            { label: "남는 속도", expression: "3 Gbps − 1 Gbps", result: "2 Gbps", reason: "들어오는 양에서 내보낼 수 있는 양을 뺀 것이 쌓입니다." },
            { label: "쌓이는 양", expression: "2 Gbps × 0.01초", result: "2,000만 비트 = 2.5 MB", reason: "10밀리초 동안 내보내지 못한 양입니다." },
            { label: "버려지는 양", expression: "2.5 MB − 1 MB", result: "1.5 MB", reason: "버퍼가 담은 1 MB를 뺀 나머지입니다. 1,500바이트 패킷으로 약 1,000개입니다." },
            { label: "평균에 준 영향", expression: "10ms ÷ 300초", result: "약 3만분의 1", reason: "이 순간이 5분 평균을 움직이는 정도입니다. 그래프는 그대로 30%입니다." },
          ]}
          conclusion="사용률 그래프가 낮다는 사실은 '버려지지 않았다'의 증거가 아닙니다. 버려졌는지는 버린 패킷 카운터가 늘었는지로 봅니다."
          caveats={["실제 장비의 버퍼는 포트끼리 나눠 쓰거나 큐별로 나뉘어 있어, 한 포트가 쓸 수 있는 양이 순간마다 다릅니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이런 몰림은 특별한 사고가 아니라 흔한 모양입니다. 요청 하나를 여러 서버가 나눠 처리하고 결과를 동시에 한 곳으로 돌려보낼 때, 여러 서버가 같은 시각에 맞춰 백업을 시작할 때, 속도가 빠른 선에서 느린 선으로 넘어가는 자리에서 생깁니다.
          </p>
          <p className="leading-7">
            좁힐 때는 먼저 어느 카운터가 오르는지 가릅니다. 나가는 쪽에서 버린 것(output drop, discard)이면 지금 본 몰림이나 큐 문제입니다. 들어오는 쪽 오류(CRC, 깨진 프레임)이면 사용률과 무관한 물리 문제라 케이블, 광 모듈, 커넥터 오염, 양쪽 포트의 속도·duplex 설정을 봅니다. 둘은 이름이 비슷해 한데 묶어 "에러가 난다"고 말하기 쉽지만 원인도 조치도 다릅니다.
          </p>
          <p className="leading-7">
            나가는 쪽이 맞다면 주기를 줄여 봅니다. 5분을 1분으로, 가능하면 더 짧게 보거나 장비가 제공하는 큐 깊이·최고 사용률 값을 읽습니다. 장비는 나가는 포트마다 큐를 여러 개 두고 트래픽 종류에 따라 나눠 담기도 합니다. 중요한 트래픽에 먼저 나갈 권리를 주는 QoS는 버퍼가 찰 때 무엇을 먼저 버릴지 정할 뿐, 없던 대역을 만들어 주지는 않습니다.
          </p>
          <p className="leading-7">
            조치는 몰림을 줄이거나 받아 낼 자리를 키우는 것입니다. 받는 쪽 선을 빠른 것으로 바꾸거나 여러 선으로 묶고, 동시에 시작하는 작업의 시각을 흩고, 그래도 남으면 버퍼 배분을 조정합니다. 트래픽 모양이 선과 버퍼를 어떻게 정하는지는{" "}
            <Link to="/cs/gpu/hw-network#workload-contract">서버 네트워크 기초</Link>가 다룹니다.
          </p>
          <p className="leading-7">
            평균이 숨기는 것이 있다는 점은 사용률만의 이야기가 아닙니다. "빠르다"를 말하는 숫자 자체가 여러 개이기 때문입니다.
          </p>
        </div>
      </section>

      <section id="four-numbers" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 대역폭·처리량·지연·지터는 서로 다른 것을 잽니다</h2>
        <ShortExplainer spec={FOUR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "회선이 1G인데 왜 1G가 안 나오나"라는 질문은 두 숫자를 하나로 본 데서 나옵니다. 대역폭(bandwidth)은 그 선이 낼 수 있는 상한이고, 처리량(throughput)은 어떤 시간 동안 실제로 옮긴 양을 그 시간으로 나눈 값입니다. 3절에서 구한 300 Mbps가 처리량입니다. 처리량은 보내는 쪽이 그만큼만 보냈거나, 받는 쪽이 느리거나, 중간 어딘가가 더 좁거나, 잃은 것을 다시 보내느라 줄어듭니다.
          </p>
          <p className="leading-7">
            가득 채워도 응용 프로그램이 받는 데이터는 선 속도보다 조금 적습니다. 패킷마다 헤더가 붙고 프레임 사이에 빈 간격이 들어가기 때문입니다. 흔한 1,500바이트 패킷으로 TCP 데이터를 보내면 선 위의 1,538바이트 가운데 1,460바이트만 데이터라서 약 95%가 상한입니다. 이 경계를 어떻게 재고 말하는지는{" "}
            <Link to="/cs/gpu/hw-network#goodput-boundary">선 속도와 실제 데이터</Link>에 있습니다.
          </p>
          <p className="leading-7">
            지연(latency)은 양이 아니라 시간입니다. 패킷 하나가 출발해서 도착하기까지, 또는 갔다가 답이 돌아오기까지 걸린 시간입니다. 대역폭과는 독립입니다. 위성 회선처럼 넓지만 느린 길이 있고, 좁지만 빠른 길이 있습니다. 지연을 말할 때는 한쪽 방향인지 왕복인지를 꼭 밝힙니다. ping이 보여 주는 값은 왕복입니다.
          </p>
          <p className="leading-7">
            지터(jitter)는 그 지연이 패킷마다 얼마나 달라지는지입니다. 그림의 네 패킷이 20, 22, 20, 45ms 걸렸다면 평균 지연은 약 27ms로 나쁘지 않아 보이지만, 이웃한 패킷끼리의 차이는 2, 2, 25ms입니다. 마지막 25ms가 통화에서 소리가 끊기는 순간입니다. 음성과 화상은 늦게 온 조각을 쓸 수 없어, 평균 지연보다 이 흔들림에 민감합니다.
          </p>
        </div>
        <CitationBlock
          source="RFC 3393 · IP Packet Delay Variation Metric for IPPM (2026-12-24 확인)"
          citeKey={4}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc3393"
        >
          한 흐름에서 고른 두 패킷의 한쪽 방향 지연의 차이를 지연 변동(ipdv)으로 정의합니다. jitter라는 말이 여러 뜻으로 쓰여 혼란스럽다는 이유로 문서는 delay variation이라는 이름을 씁니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            네 숫자를 구분하면 신고를 번역할 수 있습니다. "파일 받는 게 느리다"는 처리량을, "화면 공유가 뚝뚝 끊긴다"는 지터와 손실을, "클릭하면 한 박자 늦게 반응한다"는 지연을 봅니다. 사용률 그래프 하나로 셋 다 답하려 하면 대부분 "정상입니다"가 나오고, 신고한 사람은 납득하지 못합니다.
          </p>
          <p className="leading-7">
            이제 볼 숫자와 이름이 다 나왔습니다. 다음 절은 이것을 실제 명령으로 꺼내 읽습니다.
          </p>
        </div>
      </section>

      <section id="commands" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인 명령과 읽는 법</h2>
        <div className={PROSE}>
          <p className="leading-7">
            감시 서버가 5분마다 하는 일을 손으로 한 번 해 보면 그래프가 틀렸을 때 어디를 의심할지 알게 됩니다. 아래는 공개 도구 net-snmp의 명령으로 3절의 64비트 카운터를 v3 authPriv로 읽는 예입니다. 주소와 사용자 이름은 예시입니다.
          </p>
        </div>
        <pre className={PRE}>{`$ snmpget -v3 -l authPriv -u monitor -a SHA -A '<인증 암호>' -x AES -X '<암호화 암호>' \\
    10.0.0.2 IF-MIB::ifHCInOctets.3
IF-MIB::ifHCInOctets.3 = Counter64: 2000000000        # 10:00 (예시 출력)
IF-MIB::ifHCInOctets.3 = Counter64: 13250000000       # 10:05에 다시 실행 (예시 출력)

$ snmpwalk -v3 -l authPriv -u monitor ... 10.0.0.2 IF-MIB::ifDescr   # 3번이 어느 포트인지`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            읽을 곳은 셋입니다. 값의 형식이 Counter64인지(Counter32면 4절의 문제가 생깁니다), 맨 끝 숫자 3이 내가 보려는 포트가 맞는지, 두 값의 차이가 3절의 계산과 맞는지입니다. 끝 번호는 장비가 붙인 인터페이스 번호라 포트 이름과 다르고, 장비에 따라 재부팅 뒤에 바뀌기도 합니다. 답이 없으면 장비까지의 길(UDP 161), 장비의 접근 목록, 사용자와 알고리즘 설정 순으로 봅니다.
          </p>
          <p className="leading-7">
            장비 안에서는 인터페이스 상태 명령이 같은 카운터를 사람이 읽는 형태로 보여 줍니다. 아래는 Cisco IOS 계열 형식의 예이고, 줄 구성과 항목 이름은 제조사와 버전마다 다릅니다.
          </p>
        </div>
        <pre className={PRE}>{`switch# show interfaces GigabitEthernet0/3        # (예시 출력, IOS 계열 형식)
GigabitEthernet0/3 is up, line protocol is up
  Full-duplex, 1000Mb/s
  Input queue: 0/75/0/0 (size/max/drops/flushes); Total output drops: 18342
  5 minute input rate 300000000 bits/sec, 41000 packets/sec
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 출력은 9절의 장면 그대로입니다. 5분 평균은 300 Mbps로 30%인데 나가는 쪽에서 버린 것이 18,342개이고, 들어오는 쪽 오류와 CRC는 0입니다. 물리 문제가 아니라 나가는 쪽 몰림이라는 뜻입니다. 이때도 누적값만 보지 말고 몇 분 뒤 다시 실행해 늘고 있는지를 봅니다. duplex와 속도 줄은 양쪽 장비가 같은 값인지 견줄 때 씁니다.
          </p>
          <p className="leading-7">
            상대가 Linux 서버라면 같은 숫자를 아래 명령으로 봅니다. 서버 쪽 카운터를 읽는 법은{" "}
            <Link to="/cs/cloud/linux-observability-proc-psi-perf-ebpf#use-grid">서버를 관측하는 도구</Link>가 자원별로 정리합니다.
          </p>
        </div>
        <pre className={PRE}>{`$ ip -s link show eth0                      # RX·TX의 bytes, errors, dropped
$ ethtool -S eth0 | grep -iE 'crc|drop|discard'   # NIC가 따로 세는 세부 카운터(이름은 드라이버마다 다름)
$ ethtool eth0 | grep -E 'Speed|Duplex'     # 협상된 속도와 duplex`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            syslog 길은 시험 메시지를 하나 보내 끝까지 따라가 확인합니다. Linux에서 logger 명령으로 종류와 심각도를 정해 보내면 7절의 숫자가 그대로 붙습니다.
          </p>
        </div>
        <pre className={PRE}>{`$ logger -p local7.err "수집 경로 시험"      # local7(23) × 8 + err(3) = <187>
$ sudo tcpdump -ni eth0 'udp port 514 or udp port 162'   # 수집 서버에서: 메시지와 trap이 도착하나`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            수집 서버에서 패킷이 보이는데 저장된 로그에 없으면 수집 프로그램의 설정을, 패킷이 아예 안 보이면 장비의 보내는 주소 설정과 중간 방화벽을 봅니다. 패킷을 어디서 잡아야 하는지는{" "}
            <Link to="/cs/cloud/network-fault-isolation#capture">망 고장 좁히기</Link>가 다룹니다.
          </p>
          <p className="leading-7">
            명령 넷으로 묻는 길, 장비 안 숫자, 글이 오는 길을 각각 확인했습니다. 다음 절은 이 확인을 실제 고장 하나에 순서대로 씁니다.
          </p>
        </div>
      </section>
    </>
  );
}
