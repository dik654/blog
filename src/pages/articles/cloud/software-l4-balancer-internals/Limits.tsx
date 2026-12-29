import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LB_FAST_SHORT, LB_LIMITS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Maglev: A Fast and Reliable Software Network Load Balancer (Google, NSDI)",
    href: "https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/44824.pdf",
    note: "ECMP → 분산기 → GRE → 서버와 DSR, 연결표와 일관 해시 표의 이유, 표 채우기와 7칸 예, 표 크기별 불균형 비교, 커널 우회(커널 스택은 30퍼센트 미만), 패킷 스레드와 5-튜플 배정. PDF 본문을 직접 풀어 읽었고 수치는 저자 평가",
  },
  {
    label: "Katran README (facebookincubator/katran)",
    href: "https://raw.githubusercontent.com/facebookincubator/katran/main/README.md",
    note: "XDP, IPIP 감싸기와 DSR, 수정한 Maglev 해시(가중치 지원), LRU 연결표, 요구 조건(DSR만, 조각 나눔 없음, IP 옵션 없음). 성능 수치와 표 크기 기본값은 README에 없음",
  },
  {
    label: "Cilium 문서 · BPF 프로그램 종류(XDP)",
    href: "https://docs.cilium.io/en/stable/reference-guides/bpf/progtypes/",
    note: "XDP가 드라이버 수신 경로의 가장 이른 지점(skb 할당 전)에서 돌고, XDP_DROP·PASS·TX·REDIRECT·ABORTED 판정을 내리며, XDP_TX로 같은 NIC에서 되돌려 분산기를 만들 수 있음",
  },
  {
    label: "Linux 커널 문서 · AF_XDP",
    href: "https://docs.kernel.org/networking/af_xdp.html",
    note: "XDP_REDIRECT로 사용자 공간 메모리로 보내는 길과 복사 방식(제로 카피는 별도 플래그). 이 문서는 AF_XDP를 커널 우회라고 부르지 않음",
  },
];

/** 본문 대응: fast-path → limits → sources → prediction-questions. 숫자는 ../software-l4-balancer-internals.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="fast-path" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 커널의 일반 경로를 거치지 않아야 작은 패킷을 선로 속도로 처리한다</h2>
        <ShortExplainer spec={LB_FAST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분산기가 하는 일은 패킷마다 해시를 계산하고 표를 읽고 머리를 붙여 내보내는 것이 전부이고, 커널이 주는 연결 관리나 방화벽 같은 기능은 필요하지 않다. 그렇다면 커널의 일반 수신 경로는 오히려 비용이다. 얼마나 빨라야 하는지부터 계산해 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 10Gbps 링크가 초당 몇 패킷인가"
          question="IP 패킷이 100바이트일 때와 1,500바이트일 때 초당 몇 개를 처리해야 할까?"
          scope="이더넷 머리 14바이트, 검사 값 4바이트, 앞머리 8바이트, 프레임 사이 간격 12바이트로 패킷마다 38바이트가 더 붙는다고 계산한다."
          steps={[
            { label: "100바이트 패킷", expression: "(100 + 38) × 8 = 1,104비트", result: "10Gbps ÷ 1,104 ≈ 9.06Mpps", reason: "작은 요청이 많은 서비스의 모습이다." },
            { label: "1,500바이트 패킷", expression: "(1,500 + 38) × 8 = 12,304비트", result: "10Gbps ÷ 12,304 ≈ 813Kpps", reason: "큰 패킷은 초당 개수가 11배 가까이 적다." },
            { label: "패킷 하나의 시간", expression: "1초 ÷ 9.06M", result: "약 110나노초", reason: "표 조회와 감싸기를 이 안에 끝내야 한다." },
          ]}
          conclusion="작은 패킷이 선로 속도로 올 때 분산기는 패킷 하나에 약 110나노초만 쓸 수 있다."
          caveats={["Mpps는 초당 백만 패킷이다. 숫자는 Maglev 논문이 쓴 값과 같고, 38바이트의 구성은 이더넷의 일반 값이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            Maglev는 이 시간을 맞추려고 커널을 완전히 건너뛴다. 시작할 때 NIC와 분산기가 함께 쓰는 패킷 메모리 풀을 잡아 두고, 패킷의 위치를 가리키는 링 큐만 오가며 NIC와 분산기가 직접 패킷을 주고받는다. 논문의 측정(저자 평가)에서 일반 리눅스 네트워크 스택을 쓰면 처리량이 커널 우회의 30퍼센트 미만이었다.
          </p>
          <p className="leading-7">
            요즘은 같은 구조를 XDP(eXpress Data Path)로 만드는 경우가 흔하다. XDP 프로그램은 드라이버의 수신 경로 가장 앞, 패킷에 커널의 소켓 버퍼(skb)를 할당하기 전에 돌고, 프로그램이 돌려주는 판정이 패킷의 운명을 정한다. 판정에 따라 패킷은 버려지거나(XDP_DROP) 커널로 올라가거나(XDP_PASS) 받은 NIC로 되돌아가거나(XDP_TX) 다른 NIC나 CPU로 돌려진다(XDP_REDIRECT).
          </p>
          <p className="leading-7">
            분산기에는 XDP_TX가 맞는다. 패킷을 받아 바깥 머리를 붙이고 같은 NIC로 다시 내보내면 커널의 나머지 경로를 거치지 않는다. Cilium 문서도 이 모양을 패킷을 스위치로 되돌려 보내는 분산기로 설명한다. 사용자 공간 프로그램으로 보내는 길(AF_XDP)도 있지만 복사가 따르고, 이 글의 분산기는 커널 안에서 끝난다.
          </p>
          <p className="leading-7">
            이 구조의 한 구현이 Katran이다. README에 따르면 XDP로 패킷을 처리하고, 수정한 Maglev 해시로 서버를 고르며(가중치를 지원), 고정 크기의 LRU 연결표를 두고, CPU마다 따로 둔 BPF 맵으로 잠금 없이 동작해서 NIC 수신 큐가 늘수록 처리량이 선형으로 늘어난다고 한다. 다만 README에는 성능 수치가 없다.
          </p>
        </div>
        <ProgressiveDetail
          title="사용자 공간 커널 우회와 XDP는 어떻게 다른가?"
          preview="Maglev는 NIC를 사용자 공간 프로그램에 직접 붙이고, XDP는 커널 드라이버 안에서 돌면서 다른 앱과 CPU를 나눠 쓴다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Maglev의 우회 경로에는 전용 코어와 NIC 지원이 필요하다. Katran README는 XDP 방식이 같은 호스트의 다른 애플리케이션에 성능 불이익을 주지 않는다고 하는데, 이는 README의 주장일 뿐 이 글이 측정한 것이 아니다. 수신 경로에서 바쁘게 도는 반복이 없어 트래픽이 없을 때 CPU를 거의 쓰지 않는다는 점도 README의 서술이다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="limits" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 칸 수와 연결표 크기는 정할 값이고, 긴 연결은 따로 비워야 한다</h2>
        <ShortExplainer spec={LB_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 구조에서 운영자가 정하는 값은 해시 표 크기와 연결표 크기, 이 둘이다. 표가 작으면 칸 수가 서버 수로 나누어떨어지지 않는 오차가 커지고, 표가 크면 VIP마다 메모리가 든다. 연결표는 가득 차도 해시 표가 받쳐 주지만, 그때부터는 서버 목록이 바뀔 때 보호받는 연결이 줄어든다.
          </p>
          <p className="leading-7">
            긴 연결이 많은 서비스에서는 서버를 뺄 때 한 단계가 더 필요하다. 서버를 그냥 빼면 그 서버에서 진행 중이던 연결이 끊기므로, 먼저 새 연결만 받지 않게 하고 기존 연결이 끝나길 기다린 뒤 빼야 한다(해석, <Link to="/cs/cloud/l4-l7-load-balancing#health-drain">상태 검사와 비우기</Link>가 같은 일을 한다). 연결표가 기록한 연결은 비우는 동안에도 같은 서버로 가니 이 방식과 잘 맞는다.
          </p>
          <p className="leading-7">
            Katran README에 적힌 제약도 구조의 일부다. DSR 방식만 지원하고, 조각 나눔과 IP 옵션은 지원하지 않으며, 다룰 수 있는 최대 패킷 크기는 기본 1.5k(최대 3.5k)다. 감싸기로 패킷이 커진다는 앞 절의 비용이 이런 제한으로 나타난 것이다.
          </p>
          <p className="leading-7">
            이 구조가 풀지 못하는 문제도 있다. L4는 연결 단위로만 나누므로 HTTP/2나 gRPC처럼 연결 하나에 요청이 겹쳐 흐르면 부하가 쏠리고, 그때는 앞 글이 말한 L7이 필요하다. 서버로 가는 패킷이 라우터를 거쳐야 하는 네트워크 구성이 먼저 갖춰져 있어야 한다는 전제도 따른다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            구조를 말한 문장은 아래 자료를 2026-12-24에 직접 열어 읽은 것이다. 서버 이름·VIP·해시 값(0~11, 9, 11, 13)과 표 7칸의 서버 이름은 설명을 위해 구성한 것이고, 표 채우기는 논문의 작은 예와 같은 (offset, skip)을 넣어 손으로 따라간 결과다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있다. Katran의 설계 문서와 사용법 문서는 열리지 않아(404) README만 읽었으므로 연결표·해시 표의 기본 크기와 실제 처리량은 모른다. eBPF로 만든 다른 분산기들의 세부도 열어 보지 않았다.
          </p>
          <p className="leading-7">
            Maglev 논문은 2008년부터 운영한 구조를 설명하는 글이라 오늘의 배포와 같지 않을 수 있다. 논문의 처리량과 불균형 수치는 저자 평가이고 이 글이 재현하지 않았다. 제품마다 기본값이 다르니 맡은 장비에서 표 크기와 연결표 크기, 만료 시간을 직접 읽어야 한다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            분산기가 4대에서 5대가 되고 라우터가 나머지로 고른다면, 해시 0~19 가운데 그대로인 연결은 몇 개일까? (답: mod 4와 mod 5가 같은 해시는 0, 1, 2, 3뿐이라 4개이고 16개가 옮겨 간다, 2절)
          </p>
          <p className="leading-7">
            표 7칸 예에서 서버 C를 빼면 표가 어떻게 바뀔까? (답: A와 B만으로 다시 채우면 B,A,B,A,A,A,B가 되어 C의 두 칸(4, 5)이 A로, A였던 6번이 B로 바뀌어 7칸 중 3칸이다, 4절)
          </p>
          <p className="leading-7">
            분산기 2가 연결표가 비어 있어도 서버 A를 고를 수 있는 까닭은 무엇일까? (답: 해시 표가 같은 서버 목록과 같은 해시 함수로 만들어져 모든 분산기에서 같기 때문이다, 3절)
          </p>
          <p className="leading-7">
            10Gbps 링크로 100바이트 패킷이 들어올 때 패킷 하나에 쓸 수 있는 시간은 얼마일까? (답: 1,104비트이므로 약 110나노초, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
