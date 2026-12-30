import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { ROCE_ECN_SHORT, ROCE_PAUSE_SHORT } from "./viz/congestion.shorts";
import { ROCE_PFC_HOP_SHORT } from "./viz/section-heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(pfc-pause) → 5(ecn-dcqcn) → 6(pfc-incidents). 숫자는 ../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자. */
export default function Mechanisms() {
  return (
    <>
      <section id="pfc-pause" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 방법 A: 넘치기 전에 앞 링크를 멈춘다(PFC)</h2>
        <ShortExplainer spec={ROCE_PFC_HOP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            PFC(Priority Flow Control, 우선순위별 흐름 제어)는 이더넷 표준 802.1Qbb에 있는 기능으로, 받는 쪽 큐가 멈춤선을 넘으면 연결된 앞 링크에 PAUSE 프레임을 보내 그 우선순위의 전송을 잠시 세운다. 우선순위는 여덟 개까지 따로 멈출 수 있다.
          </p>
          <p className="leading-7">
            멈춤은 한 링크만 건너간다. 스위치가 보내는 서버의 NIC를 멈추면 그 NIC의 큐가 차고, 이어서 NIC가 앞쪽의 호스트를 막으니 압력이 홉마다 거슬러 올라가는 셈이다. 덕분에 손실이 없고 RDMA NIC의 약한 재전송을 쓸 일도 없다.
          </p>
          <p className="leading-7">
            PFC에는 값이 따른다. 멈춤 요청이 상대에게 닿는 동안에도 패킷은 계속 들어오니 3절처럼 100KB를 따로 남겨 둬야 하고, 속도가 빠르고 케이블이 길수록 그 몫이 커진다. InfiniBand의 크레딧 방식에는 이 부담이 없는데, 왜 그런지는 7절에서 견주어 보자.
          </p>
          <p className="leading-7">
            더 큰 문제는 멈춤의 단위다. PFC의 PAUSE는 포트와 우선순위별로 적용된다. 한 수신자로 몰린 흐름 때문에 같은 포트에서 같은 우선순위를 쓰는 다른 흐름도 멈춘다(victim flow). 또 여러 입력 포트가 한 출력으로 몰리면 포트 수대로 몫이 갈려 불공평해진다.
          </p>
          <p className="leading-7">
            두 한계는 DCQCN을 제안한 논문이 3단 Clos 시험망에서 직접 재현해 보인 것이다(저자 평가). PFC가 손실을 없애는 확실한 안전망이긴 해도 누가 혼잡을 만들었는지는 가리지 못하니, 그 위에 흐름 단위로 줄이는 장치가 얹힌 것이다.
          </p>
        </div>
      </section>

      <section id="ecn-dcqcn" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 방법 B: 수신자가 알리면 송신자가 속도를 줄인다(ECN과 DCQCN)</h2>
        <ShortExplainer spec={ROCE_ECN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ECN(Explicit Congestion Notification)은 IP 헤더의 두 비트로 혼잡을 알리는 표준(RFC 3168)이다. 송신자가 ECN을 쓸 수 있다고 표시한 패킷이라면, 라우터는 버려야 할 때 버리는 대신 CE 값으로 혼잡했다는 표시만 남겨 그대로 보낼 수 있다.
          </p>
          <p className="leading-7">
            DCQCN은 이 표시를 RoCE NIC의 속도 조절에 연결한 방식으로, 역할이 셋으로 나뉜다. 스위치는 큐 길이를 보고 표시만 하고, 표시된 패킷을 받은 NIC는 쪽지(CNP, 혼잡 통보 패킷)를 돌려보내며, 쪽지를 받은 보내는 NIC가 흐름별로 속도를 줄인다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            스위치가 언제 표시할지는 Kmin과 Kmax 두 길이, 그리고 최대 확률 Pmax로 정한다. 큐가 Kmin 아래면 표시하지 않고, Kmin과 Kmax 사이면 길이에 비례한 확률로 표시하며, Kmax를 넘으면 전부 표시한다. 스위치 설정에서 WRED나 ECN 프로파일의 최소·최대 임계값과 표시 확률로 보이는 것이 이 값이다.
          </p>
          <p className="leading-7">
            받는 NIC는 같은 흐름에 쪽지를 일정 간격(논문 구현은 50µs)에 한 번만 보낸다. 보내는 NIC는 현재 속도 RC, 되돌아갈 목표 속도 RT, 최근 혼잡 정도를 이동 평균한 α를 갖고 있다. 쪽지가 오면 RT에 지금 속도를 적어 두고 RC를 (1 − α/2)배로 줄이며 α를 올린다.
          </p>
          <p className="leading-7">
            쪽지가 한동안 없으면 α를 내리고, 타이머와 바이트 카운터가 돌 때마다 RC를 RT 쪽으로 끌어올린다. 처음에는 중간값으로 빠르게 회복하다가 고정 폭씩 올라가므로, 피드백은 혼잡할 때만 오고 한가해지면 NIC가 스스로 속도를 되찾는 구조다.
          </p>
          <p className="leading-7">
            그러면 PFC의 두 약점이 덜어진다. 혼잡을 만든 흐름만 느려지니 무관한 흐름은 영향을 덜 받고, 큐가 멈춤선에 닿기 전에 가라앉으니 PFC가 드물게 걸린다. 다만 순서가 맞아야 한다. 표시 시작선이 멈춤선보다 먼저 와야 하고, 멈춤선은 큐가 넘치기 전에 걸려야 하는데, 3절의 500KB와 2,000KB가 바로 그 순서다.
          </p>
          <p className="leading-7">
            그런데 깨지는 곳이 분명히 있다. 표시는 한 비트라서 얼마나 혼잡한지는 여러 번 받아 평균을 내야 알 수 있고, 그래서 수렴이 느리고 빠르게 맞추면 진동하기 쉽다.
          </p>
          <p className="leading-7">
            파라미터가 많고 서로 얽혀 있어서, 타이머를 공격적으로 잡으면 처리량은 좋아도 불안정해지고 표시 임계값을 낮추면 지연은 줄어도 대역폭을 다 쓰지 못하는 식이다. 링크 속도가 오르면 같은 길이가 더 짧은 시간이 되니 값도 다시 잡아야 한다.
          </p>
          <p className="leading-7">
            그렇다고 DCQCN이 PFC를 없애는 것은 아니고 안전망으로 남겨 둔다. 스위치에서 한 줄로 켜는 RoCE 설정이 하는 일도 대개 두 임계값의 순서를 맞추는 것이며, 서버 쪽에서는 쪽지에 쓸 DSCP와 두 역할의 활성화를 NIC에 따로 설정해야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="신호 하나로는 왜 모자랄까"
          preview="표시, 지연, 스위치 내부 측정값이 각각 무엇을 알려 주고 무엇을 못 알려 주는지는 짝글에서 비교한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
            표시는 큐가 길다는 한 비트이고, 왕복 시간은 여러 홉의 큐와 되돌아오는 길이 한데 합쳐진 값이다. 스위치가 큐 길이와 보낸 바이트를 패킷에 적어 주는 방식이 가장 정확하지만 모든 스위치가 지원해야 쓸 수 있다. 세 신호가 각각 무엇을 조절하고 어디서 깨지는지는 <Link to="/cs/gpu/rdma-congestion-signals">짝글</Link>에서 푼다.
          </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="pfc-incidents" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. PFC로 인한 정지가 번질 때 워치독은 어떤 일을 할까?</h2>
        <ShortExplainer spec={ROCE_PAUSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            대규모 운영 경험을 공개한 한 클라우드 사업자의 논문에는 RoCEv2를 데이터센터에 넓히며 겪은 사고가 구체적인 원인과 함께 적혀 있다. 설계보다는 사고 보고서에 가까운 글이라, 공급자 자료를 읽을 때 무엇을 확인해야 하는지가 여기서 나온다.
          </p>
          <p className="leading-7">
            가장 유명한 사고는 NIC 하나의 PAUSE 폭주다. 수신 파이프라인이 멈춘 NIC 한 장이 PAUSE를 끝없이 보내자 ToR 스위치가 막혔고, 멈춤은 그 위의 스위치를 거쳐 다른 ToR까지 번졌다. 저자들의 표현으로는 고장 난 NIC 한 장이 망 전체를 막을 수 있었던 것이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            대책은 두 겹의 watchdog(감시 장치)이다. NIC 안의 별도 제어기는 수신이 일정 시간(기본 100ms) 멈춘 것을 보면 PAUSE 생성을 끈다. ToR 스위치는 서버 쪽 포트에서 큐가 안 빠지는데 PAUSE가 계속 들어오면 그 포트의 무손실 동작을 끄고 패킷을 버리다가, PAUSE가 사라진 지 일정 시간(기본 200ms)이 지나면 다시 켠다.
          </p>
          <p className="leading-7">
            두 겹의 차이는 복귀에 있다. 스위치는 스스로 복귀하지만 NIC는 복귀하지 않아 그 서버는 수리 대상이 되고, 저자들은 그래서 양쪽 모두에 구현하라고 권한다. 공급자 설정 글에 PAUSE 감시와 복구 시간이 적혀 있는지 확인해 볼 만한 까닭이 여기 있다.
          </p>
          <p className="leading-7">
            재전송 방식도 말썽이었다. 당시 NIC는 손실이 나면 메시지 처음부터 다시 보내는 방식(go-back-0)이라 손실률이 낮아도 큰 메시지가 끝나지 않았다. 그래서 손실 지점부터 다시 보내는 go-back-N으로 고쳤지만, 이것도 이상적인 해법은 아니라는 것이 저자들 스스로 적은 평가다.
          </p>
          <p className="leading-7">
            순환이 없다고 믿은 Clos 망에서도 PFC deadlock(서로가 서로의 멈춤을 기다리는 교착)이 났다. 죽은 서버의 MAC 주소는 일찍 만료되는데 ARP 항목은 오래 남는 바람에 스위치가 목적지 포트를 모르는 무손실 패킷을 모든 포트로 뿌렸고, 그 패킷이 위로 되돌아가며 버퍼 의존에 고리가 생겼다. 대책은 무손실 클래스 패킷을 뿌리지 않고 버리는 것이다.
          </p>
          <p className="leading-7">
            서버에 병목이 없어 보이는데 NIC가 초당 수천 개의 PAUSE를 내는 경우도 있었다. NIC 안의 주소 변환 캐시가 작아서 캐시를 놓칠 때마다 호스트 메모리를 읽느라 수신이 밀린 것이었고, 메모리 페이지를 4KB에서 2MB로 키워 캐시 놓침을 줄였다.
          </p>
          <p className="leading-7">
            감시와 예방은 서로 다른 층이다. watchdog은 이미 생긴 멈춤을 끊고, 후속 연구인 Tagger는 무손실로 가도 되는 경로 집합을 정해 두고 그 밖으로 벗어난 패킷을 손실 허용 큐로 강등해서 고리 자체가 생기지 않게 한다. 대신 강등된 패킷은 손실될 수 있어 그 흐름은 재전송 비용을 치른다.
          </p>
          <p className="leading-7">
            사고 사례가 PFC를 쓰면 반드시 일어난다는 말은 아니고, 쓰는 순간부터 감시할 목록이 생긴다는 말이다. 포트별 PAUSE 수신 수와 지속 시간, watchdog 설정, flooding 차단이 그 목록이며, 9절의 도입 전 점검에서 다시 만난다.
          </p>
        </div>
      </section>
    </>
  );
}
