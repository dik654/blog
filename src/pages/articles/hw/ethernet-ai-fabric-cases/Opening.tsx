import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPRAY_REORDER_SHORT } from "./viz/spray.shorts";
import { ETH_OVERVIEW_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview, spray-who-reorders. 수치는 모두 당사자(논문·공급자)의 자체 측정이고 이 글이 만든 값이 아니다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 서버 수십 대를 이더넷으로 묶을 때, 큰 회사들은 무엇을 바꿨나</h2>
        <ShortExplainer spec={ETH_OVERVIEW_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버 16대를 이더넷으로 묶는다고 해 보자(설명용 가정이다). 스위치는 어느 회사 것이든 사면 되는지, NIC와 전송까지 특별한 것을 써야 하는지가 첫 질문이다. 같은 질문을 먼저 푼 회사들의 공개 자료를 따라가 본다.
          </p>
          <p className="leading-7">
            읽기 전에 알아 둘 것이 셋 있다. 혼잡 때 스위치가 멈추게 할지 서버가 덜 보낼지는 <Link to="/cs/gpu/roce-congestion-host-vs-switch">혼잡을 스위치가 막을지 서버가 줄일지</Link>에서, 혼잡을 알리는 신호의 종류는 <Link to="/cs/gpu/rdma-congestion-signals">혼잡 신호</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            링크가 남는데 한 줄만 넘치는 이유와 배선·배치는 <Link to="/cs/gpu/ai-fabric-ecmp-skew-and-placement">AI 망의 ECMP 쏠림과 배선·배치</Link>의 몫이다. 여기서는 그 내용을 되풀이하지 않고, 같은 문제를 푼 회사들이 어느 층을 바꿨는지만 본다.
          </p>
          <p className="leading-7">
            출발점은 회사마다 놀랄 만큼 비슷하다. Meta는 분산 스케줄드 패브릭을 소개하면서 학습 트래픽의 문제를 셋으로 적었다. 오래 가는 큰 흐름이 해시된 링크를 막고, 흐름 수가 적어 해시가 비효율적이며, 링크 사용률이 크게 치우친다는 것이다.
          </p>
          <p className="leading-7">
            AWS는 다른 방법으로 같은 현상을 쟀다. 서버 8대씩 두 랙을 완전 이분 대역 망에 놓고 윗링크를 50%만 쓰게 했는데도 TCP는 ECMP 불균형 때문에 손실까지 겪었다(AWS 자체 시험).
          </p>
          <p className="leading-7">
            진단이 같아도 처방은 갈린다. 해시를 버리고 패킷을 뿌리면 순서 복원이 문제가 되고(2절), 허락받은 만큼만 보내게 하면 스위치 안쪽이 한 공급자의 것이 된다(3절). 같은 사실에서 반대 결론이 나온 이유는 4절에서, 그래서 이더넷이라는 말에서 무엇을 물어야 하는지는 5절에서 정리한다.
          </p>
          <p className="leading-7">
            읽는 법을 하나 밝혀 둔다. 아래 수치는 전부 논문 저자나 공급자가 자기 조건에서 잰 값이다. 공급자 수치를 제3자가 다시 잰 자료는 이번에 찾지 못했고, 비교 조건이 빠진 수치는 단정하지 않고 누가 주장했는지만 적는다.
          </p>
        </div>
        <ContentBoundary article="ethernet-ai-fabric-cases" />
      </section>

      <section id="spray-who-reorders" data-teach-level="A" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 패킷을 뿌리면 순서는 누가 맞추나: 위층, NIC, 아니면 없애기</h2>
        <ShortExplainer spec={SPRAY_REORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            해시가 길을 고정하는 것이 문제라면 패킷마다 길을 고르면 된다. 이렇게 뿌리면 길은 고르게 차지만 길마다 걸리는 시간이 달라 도착 순서가 뒤섞인다. 이 뒤섞임을 누가 정리하느냐가 사례마다 가장 크게 갈리는 지점이다.
          </p>
          <p className="leading-7">
            표준 RoCE NIC는 정리를 해 주지 못한다. Google의 Falcon 논문에 따르면 RoCE는 원래 순서 어긋난 패킷을 버리고 처음부터 다시 받는 방식이며, 선택적 반복을 지원해도 일부 연산에만 적용된다(Google의 평가).
          </p>
        </div>
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">위층에 맡긴 사례: AWS</h3>
          <p className="leading-7">
            AWS는 순서 보장을 전송에서 떼어 냈다. 자체 카드는 순서 없이 신뢰성만 보장해 올려 보내고, 메시지의 뜻을 아는 라이브러리가 필요한 곳만 순서를 맞춘다. 예컨대 MPI 메시지는 같은 태그끼리만 순서가 필요하다.
          </p>
          <p className="leading-7">
            길은 송신 쪽이 패킷 헤더를 바꿔 ECMP 해시 결과를 직접 고른다. 스위치는 평범한 ECMP를 그대로 하고, 송신 쪽이 경로별 왕복 시간을 모아 붐비는 길을 피한다.
          </p>
          <p className="leading-7">
            AWS의 측정은 앞 절의 시험이다. 윗링크 50% 조건에서 TCP는 평균이 기대보다 50% 높고 꼬리가 1~2자릿수 높았던 반면, 이 전송은 중앙값이 이상값보다 15% 높고 최대값이 TCP 평균보다 낮았다(AWS 자체 시험).
          </p>
          <p className="leading-7">
            이 방식이 깨지는 곳도 논문에 있다. 순서를 위층에 넘길 수 있는 것은 메시지 경계가 있는 전송뿐이고, 위층 라이브러리의 품질이 곧 성능의 일부가 된다. 문서상 이 전송의 트래픽은 가용 영역과 VPC를 넘어 라우팅되지 않는다.
          </p>
          <p className="leading-7">
            작은 규모에도 해당하는 경고가 하나 더 있다. 논문에 따르면 살포는 중간 스위치의 부하를 고르게 하지만 여러 송신자가 한 수신자로 몰리는 incast는 풀지 못하고, 같은 송신자의 버스트가 여러 길로 동시에 도착하면 오히려 악화시킬 수 있다.
          </p>
          <p className="leading-7">
            그래서 혼잡 제어는 한 길이 아니라 연결 전체를 본다. 과반의 경로에서 왕복 시간이 늘거나 추정 전달률이 송신 속도보다 낮으면 연결 속도를 줄이고, 한 경로만 나쁘면 속도는 두고 그 경로만 바꾼다. 경로 문제는 경로 재선택으로, 수신단 문제는 속도 조절로 푸는 분담이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">NIC 안에서 맞춘 사례: Google과 NVIDIA</h3>
          <p className="leading-7">
            Falcon은 기존 응용을 고치지 않는 것이 요구 사항이라 순서를 NIC 안에서 복원한다. 수신 NIC가 어긋난 패킷을 칩 안 버퍼에 받아 두고 빠진 것을 정확히 알린다. 버퍼 크기는 대역폭과 왕복 시간의 곱으로 정하며, 200Gbps에 왕복 50µs라면 곱이 1.25MB이고 논문은 이를 1.2MB로 적었으며, 400Gbps라면 같은 식으로 약 2.5MB다.
          </p>
          <p className="leading-7">
            논문은 이 버퍼가 현재 공정에서 IPU 칩 면적의 1% 미만이라고 한다(Google 주장). 순서 복원을 위층이 아니라 하드웨어가 맡는 대신 NIC 칩을 새로 설계해야 한다는 뜻이다.
          </p>
          <p className="leading-7">
            경로 선택도 무작위 살포가 아니다. 연결 하나를 여러 흐름으로 나눠 흐름마다 다른 IPv6 흐름 레이블을 붙이고, 보낼 때마다 혼잡 창에 여유가 가장 큰 흐름을 고른다. 논문의 설명으로는 무작위 살포가 경로와 트래픽이 균질하다는 가정에 기대는데, WAN 트래픽이 섞인 실제 망에서는 이 가정이 성립하지 않는다.
          </p>
          <p className="leading-7">
            NVIDIA의 구성은 역할을 둘로 나눈다. 스위치가 큐 점유와 포트 사용률을 보고 패킷마다 덜 붐비는 길을 고르고(결정 주기는 1µs 고정), 수신 BlueField NIC가 순서 어긋남을 RoCE 전송 계층에서 정리해 응용에는 순서대로 건넨다. 스위치만 켜고 NIC가 못 정리하면 살포는 손해라는 뜻이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">순서를 없앤 사례와, 살포를 일부러 쓰지 않은 사례</h3>
          <p className="leading-7">
            Alibaba의 스토리지 전송은 데이터 블록 하나를 패킷 하나에 담는다. 조각끼리 순서가 필요 없으니 재조립 버퍼와 연결 상태가 사라지고 다중 경로가 공짜가 된다. 계기는 코어 스위치 라인 카드 하나의 고장으로 손실 4%가 클러스터에 퍼진 사고였다.
          </p>
          <p className="leading-7">
            그 사고에서 고장 카드를 찾아 격리하는 데 12분, 스토리지가 회복하는 데 30분이 더 걸렸다. 논문은 재현해 보니 전송이 1초 안에 좋은 길로 옮겼다면 스토리지는 장애를 보지도 못했을 것이라고 결론짓는다. 다만 스토리지 블록이라는 의미에 기댄 방법이어서 학습의 큰 메시지에는 옮길 수 없다.
          </p>
          <p className="leading-7">
            Alibaba의 학습용 전송은 자체 NIC가 연결당 128개 경로에 패킷을 뿌린다. 스위치의 적응 라우팅 대신 이쪽을 고른 이유로 논문이 든 것은 성능이 아니라 진단이다. 헤더가 같은 패킷이 짧은 시간에 여러 경로를 지나면 감시와 진단 체계가 깨진다는 것이다.
          </p>
          <p className="leading-7">
            128개 경로에서는 경로 선택 알고리즘의 차이가 크게 줄었고, 한 링크가 1~3%를 버려도 그 링크를 지나는 몫이 128분의 1이라 끝단이 느끼는 손실이 희석되었다(Alibaba 자체 시험). 같은 논문은 이 결론이 규칙적인 집합 통신과 듀얼 플레인 토폴로지 위의 것이라고 한정한다.
          </p>
          <p className="leading-7">
            Tencent는 반대로 선택했다. 논문 부록이 흐름 단위 ECMP를 고수한 이유로 드는 것은 셋이다. 경로가 고정이어야 장애 진단 도구가 동작하고, 일부 NIC는 순서 어긋남을 RDMA Write에서만 받아 주며 LLM에 흔한 Write with Immediate에서는 받지 못하고, 장애의 영향이 그 경로의 흐름에 한정된다.
          </p>
          <p className="leading-7">
            정리하면 순서 복원 위치는 응용을 고칠 수 있는지에 따라 정해진다. 고칠 수 있으면 위층, 고칠 수 없으면 NIC나 스위치, 응용이 스토리지처럼 조각 단위면 순서 자체를 없앨 수 있다. 다음 절에서는 스위치가 맡는 경우를 따로 본다.
          </p>
        </div>
      </section>
    </>
  );
}
