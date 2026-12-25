import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ECMP_PORT_FEEDBACK_SHORT } from "./viz/port-feedback.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(wiring-and-placement) → 2(hash-tricks). 숫자는 ../ai-fabric-ecmp-skew-and-placement.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="wiring-and-placement" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 해시를 고치기 전에 올라갈 일부터 줄입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            해시를 고치는 방법을 보기 전에 더 싼 질문이 있습니다. 이 흐름은 꼭 올라가야 하는가입니다. 리프 안에서 끝나는 통신에는 올라가는 링크도 해시도 없고, 올라가는 흐름이 줄면 쏠림의 크기도 같이 줄기 때문입니다.
          </p>
          <p className="leading-7">
            첫 수단은 배선입니다. 서버마다 NIC 8장이 GPU 8개와 하나씩 짝지어 있다면 모든 서버의 N번째 NIC를 N번째 리프에 꽂습니다. 이렇게 번호가 같은 줄을 레일이라 부르고, 번호가 같은 GPU끼리의 통신은 한 리프 안에서 끝납니다.
          </p>
          <p className="leading-7">
            앞 절의 사례에 적용해 봅니다. 서버 A와 B의 NIC ①~④를 L1에, ⑤~⑧을 L2에 꽂으면 번호가 같은 GPU 여덟 쌍의 흐름이 모두 같은 리프 안에서 끝나, 올라가는 흐름이 8개에서 0개가 됩니다. 케이블 끝만 옮겼을 뿐 스위치도 NIC도 그대로입니다.
          </p>
          <p className="leading-7">
            번호가 다른 GPU끼리는 어떨까요. 라이브러리가 서버 안 NVLink로 먼저 번호를 맞춘 뒤 그 번호의 NIC로 내보내는 최적화를 쓰면 대부분의 흐름이 같은 레일에 머뭅니다. Tencent는 전체-대-전체 통신에서도 이 최적화를 켜면 같은 레일 트래픽의 비중이 크다고 적습니다. 레일을 넘는 통신만 올라갑니다.
          </p>
          <p className="leading-7">
            Alibaba는 이 배선으로 GPU 1,024개를 올라가는 링크 없이 스위치 한 홉에 묶고, 운영 중인 학습 작업의 96.3%가 GPU 1,000개 미만이라 대부분의 작업이 해시를 한 번도 거치지 않는다고 적습니다. Tencent는 같은 레일의 스위치끼리만 모으는 설계에 따로 이르렀고, 일본 사쿠라인터넷의 800 GPU 클러스터도 레일 최적화 배선으로 리프 16대를 썼다고 공개했습니다.
          </p>
          <p className="leading-7">
            둘째 수단은 배치입니다. 배선이 올라갈 일을 줄여도 스케줄러가 한 작업의 GPU를 리프 여러 곳에 흩으면 올라가는 흐름이 되살아납니다. Tencent는 GPU 1,000개의 전체-대-전체 통신을 한 포드에 둘 때보다 32개 포드에 흩을 때 성능이 19~37% 낮았다고 측정했습니다.
          </p>
          <p className="leading-7">
            Alibaba의 다른 연구는 같은 사실을 다른 쪽에서 보입니다. GPU 1,024개를 두 세그먼트에 절반씩 두고 자체 NIC와 상용 NIC의 학습 속도를 비교했는데, 통신하는 GPU를 가깝게 모은 배치에서는 평균 0.72% 차이였고 작은 작업이 뒤섞인 무작위 배치에서는 평균 6%, 최대 14%였습니다.
          </p>
          <p className="leading-7">
            이 숫자는 배치의 효과가 아니라 배치가 나쁠수록 전송 방식의 차이가 드러난다는 뜻입니다. 잘 모으면 망이 덜 막혀 어떤 전송 방식을 써도 비슷하다는 것이고, 비교한 쪽이 직접 잰 값이라 조건이 같은 다른 망에 그대로 옮길 수는 없습니다.
          </p>
          <p className="leading-7">
            Meta의 경험은 배치가 깨질 때의 비용을 보입니다. 처음에는 목적지 랙 스위치의 아래쪽 포트 번호로 올라가는 링크를 정해 두었고, 랙 하나가 한 작업에 통째로 배정될 때만 잘 맞았습니다. 랙의 두 호스트 중 하나만 쓰는 조각난 배치가 흔했고 그러면 특정 링크에 몰려 성능이 30% 넘게 떨어졌습니다.
          </p>
          <p className="leading-7">
            Meta는 그 뒤 스케줄러가 서버의 망 위치를 알고 구역을 넘는 통신이 가장 적게 나오도록 순서(rank) 배정을 추천하게 했고, Oracle은 가까운 GPU를 묶어 주는 배치와 서로의 거리를 GPU에 알려 주는 서비스를 둔다고 적습니다. 배치는 스케줄러가 쥔 손잡이라 망 쪽에서만 풀 수 없습니다.
          </p>
          <p className="leading-7">
            셋째 수단은 여유입니다. Meta는 급한 불을 올라가는 링크 용량을 내려가는 쪽의 두 배로 늘려 껐고, 망을 두 배로 사는 일이라 임시방편이라고 적었습니다. 앞 절 계산으로 읽으면, 링크마다 흐름 4개를 담을 용량(1,600G)에서는 흐름 8개의 가장 붐비는 링크가 4개 이하일 확률이 89.1%가 되어 넘침이 10.9%로 줄어듭니다.
          </p>
          <p className="leading-7">
            효과는 분명하지만 값이 두 배입니다. Meta는 나중에 이 여유를 1:1.125까지 줄였고, 1:1까지 내리지 않은 이유는 링크 두 개가 고장 나도 버티는 여유를 남기려는 것이라고 적습니다. ByteDance는 ToR의 400G 하향 포트를 200G 둘로 쪼개 올라가는 링크 하나가 내려가는 링크의 두 배 속도가 되게 했습니다.
          </p>
          <p className="leading-7">
            이 풀이는 이 글의 것입니다. 흐름 둘이 한 링크에 걸려도 넘치지 않고 셋이 겹쳐야 넘치므로 충돌이 덜 아픕니다. ByteDance는 같은 목적으로 데이터를 많이 주고받는 노드를 같은 ToR 아래에 두었다고 적지만 읽은 범위에는 이 조치만의 효과 수치가 없습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">수단</th>
                <th className="py-2 pr-3">줄이는 것</th>
                <th className="py-2">깨지는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">레일 배선</td>
                <td className="py-2 pr-3">올라가는 흐름의 수</td>
                <td className="py-2">레일을 넘는 통신은 그대로 올라감</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">같은 리프 아래 배치</td>
                <td className="py-2 pr-3">올라가는 흐름의 수</td>
                <td className="py-2">조각난 요청이 오거나 작업이 리프보다 크면 흩어짐</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">올라가는 링크 여유</td>
                <td className="py-2 pr-3">겹쳤을 때 넘치는 정도</td>
                <td className="py-2">값이 비례해 늘고 고장이 나면 여유가 먼저 사라짐</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">하향 포트 쪼개기</td>
                <td className="py-2 pr-3">한 링크에 겹쳐도 넘치지 않는 흐름 수</td>
                <td className="py-2">효과를 따로 잰 공개 수치가 없음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            여기까지가 장비를 하나도 바꾸지 않는 수단입니다. 그래도 레일을 넘거나 리프를 넘는 흐름은 남고, 그 흐름의 해시는 다음 절이 맡습니다. 배선과 배치를 설명하는 그림은 위 그림의 둘째·셋째 장면입니다.
          </p>
          <p className="leading-7">
            가입비를 어떻게 계산하는지는 <Link to="/cs/gpu/hw-network#fabric-oversubscription">서버 네트워크 기초</Link>가, 배선을 어떻게 검증하는지는 이 글의 7절이 다룹니다.
          </p>
        </div>
      </section>

      <section id="hash-tricks" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 그래도 올라가야 하는 흐름은 이름표를 바꿔 나눕니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            올라가야 하는 흐름은 남습니다. 이 흐름에 쓰는 수단은 장비를 고치지 않고 스위치가 읽는 헤더 칸의 값을 바꿔 해시 결과를 조종하는 것이고, Meta와 Tencent와 Alibaba가 각자 다른 방식으로 여기에 이르렀습니다.
          </p>
          <p className="leading-7">
            Meta의 첫 시도는 연결 수를 늘리는 것이었습니다. RoCE 연결 하나를 큐 쌍(QP)이라 부르는데, 라이브러리가 두 NIC 사이의 메시지를 QP 여러 개에 나눠 싣게 했습니다. 흐름 수가 늘면 앞 절의 표처럼 쏠림이 줄 것이라는 계산입니다.
          </p>
          <p className="leading-7">
            처음에는 효과가 없었습니다. QP가 달라도 UDP 목적지 포트는 원래 같고 일부 경우에는 출발 포트까지 같아서 스위치가 보는 다섯 칸이 변하지 않았고, 스위치 눈에는 여전히 흐름이 하나였습니다. 그림의 넷째 장면이 이 상황입니다.
          </p>
          <p className="leading-7">
            RoCE v2 패킷은 UDP 안에 전송 헤더가 들어 있고 그 헤더에 받는 쪽 QP 번호가 있습니다. Meta는 스위치 칩의 사용자 정의 필드 기능으로 해시 입력에 이 번호를 더했고, QP를 늘리지 않은 일반 ECMP보다 AllReduce가 최대 40% 좋아졌다고 자체 벤치마크로 보고합니다.
          </p>
          <p className="leading-7">
            메시지 하나를 QP 여럿에 쪼개 싣는 방식은 메시지가 작아지고 ACK가 늘어서, 메시지마다 QP를 돌아가며 쓰는 방식이 운영 메시지 크기에서 더 나았다고 합니다. QP 버퍼는 NIC의 희소한 자원이라 이미 흐름이 많은 랭킹 작업은 4개, 링과 트리 모양이라 흐름이 적은 LLM 작업은 16개로 잡았습니다.
          </p>
          <p className="leading-7">
            앞 절 표로 보면 흐름 8개를 QP 4개씩으로 늘려 32개가 되면 가장 붐비는 링크 ÷ 평균이 1.77에서 1.37로, 16개씩이면 128개가 되어 1.19로 내려갑니다. Meta의 모의실험도 QP 4개의 해시 확장 ECMP가 이상적인 완료 시간보다 평균 40% 길고, 32개로 올려도 대부분의 작업이 이상값에 못 닿는다고 적습니다.
          </p>
          <p className="leading-7">
            그래서 이 방법은 쏠림을 없애지 못하고 줄입니다. 해시는 확률이라 운이 나쁜 배치가 남고, 작업 종류마다 QP 수와 방식을 따로 맞춰야 하는 운영 부담이 있다고 Meta 스스로 적습니다.
          </p>
          <p className="leading-7">
            Tencent는 연결을 늘리는 대신 출발 UDP 포트를 골랐습니다. 대부분의 스위치 칩 해시는 입력이 바뀌면 출력이 규칙적으로 바뀌는 성질(선형성)을 가진다고 적고, 이를 이용해 출발지-도착지 쌍마다 흐름이 같은 가격의 길에 고르게 가도록 출발 포트를 먼저 정합니다. 이 글의 풀이로 말하면, 출발 포트 값마다 어느 링크로 갈지 미리 셈할 수 있다는 뜻입니다.
          </p>
          <p className="leading-7">
            그래도 스위치의 ECN 계수기(5초마다 수집)에 혼잡이 보이면 스위치가 중앙 제어기에 알립니다. 제어기는 운영 스위치와 같은 해시 알고리즘의 모의기를 돌려 막힌 흐름의 출발 포트를 다시 정하고, 새 포트는 다음 집합 통신 라운드부터 적용됩니다. 몇 차례 재배정 뒤 계수기가 줄어 안정된다고 합니다.
          </p>
          <p className="leading-7">
            한계는 Tencent도 적습니다. 포드를 넘는 통신에서는 이렇게 최적화해도 큐 깊이가 ECN 문턱을 넘는다고 했고, 갱신 단위가 라운드라서 라운드 안에서 일어나는 변화에는 반응하지 못합니다. 그래서 포드를 키우는 쪽으로 갔다고 설명합니다.
          </p>
          <p className="leading-7">
            Alibaba는 호스트가 직접 길을 고릅니다. 스위치 해시를 호스트에서 재현해 출발 포트마다 올라가는 링크가 어디인지 알아내고, 서로 겹치지 않는 경로마다 연결을 하나씩 맺습니다. 라이브러리는 메시지마다 아직 처리되지 않은 작업 요청의 바이트 수가 가장 적은 연결로 보내는데, 막힌 연결은 작업 큐가 천천히 빠지므로 그 바이트 수가 혼잡 신호가 됩니다.
          </p>
          <p className="leading-7">
            512 GPU에서 AllReduce 4개를 동시에 돌린 시험에서 이 선택이 집합 통신 성능을 최대 34.7% 높였다고 자체 측정으로 적습니다. 상용 RDMA는 전송이 하드웨어라 호스트가 다중 경로 전송을 직접 고칠 수 없어서 연결을 나눠 까는 방식을 골랐다는 설명도 붙입니다.
          </p>
        </div>
        <ShortExplainer spec={ECMP_PORT_FEEDBACK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            전제도 분명합니다. 해시를 재현할 도구가 있어야 하고, 링크가 죽으면 다시 계산해야 합니다. Alibaba는 2계층 구조라 올라가는 링크 최대 60개만 보면 되고 고장 때 호스트가 새 경로 그룹만 받아 다시 계산하면 된다고 적습니다. 층이 셋인 망에서는 이 계산이 수천 개로 커진다는 비교표도 싣습니다.
          </p>
          <p className="leading-7">
            Oracle은 스위치가 집합 통신을 알고 흐름을 길에 배정해 겹침을 피하는 방식을 스위치 공급자와 만들었다고 적지만, 스위치가 그 정보를 어떻게 얻는지와 효과는 공개하지 않았습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방법</th>
                <th className="py-2 pr-3">받는 신호</th>
                <th className="py-2 pr-3">조절하는 것</th>
                <th className="py-2">깨지는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">연결 수와 해시 입력 (Meta)</td>
                <td className="py-2 pr-3">없음(확률)</td>
                <td className="py-2 pr-3">흐름 수, 해시 입력 칸</td>
                <td className="py-2">운 나쁜 배치가 남고 작업마다 QP 수를 맞춰야 함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">출발 포트 선택과 재배정 (Tencent)</td>
                <td className="py-2 pr-3">스위치의 ECN 표시 수(5초)</td>
                <td className="py-2 pr-3">흐름의 출발 포트</td>
                <td className="py-2">라운드 단위 갱신, 포드를 넘는 통신</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">겹치지 않는 경로와 최소 부하 연결 (Alibaba)</td>
                <td className="py-2 pr-3">연결별 미처리 바이트</td>
                <td className="py-2 pr-3">메시지가 가는 연결</td>
                <td className="py-2">스위치 해시를 재현할 도구가 전제</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            세 방법은 서로 다른 신호를 받고 서로 다른 것을 조절하지만 같은 한계에 닿습니다. 흐름이 도착한 뒤에 스위치가 길을 바꿔 주지 않으므로, 흐름이 막 시작될 때의 선택이 그 흐름의 운명을 정합니다. 패킷 단위로 길을 바꾸는 방법은 <Link to="/cs/gpu/rdma-congestion-signals#spray-and-reorder">혼잡 신호</Link>와 <Link to="/cs/gpu/ethernet-ai-fabric-cases#spray-who-reorders">이더넷 AI 망 사례</Link>에서 순서를 누가 맞추는지와 함께 봅니다.
          </p>
          <p className="leading-7">
            이제 길을 아무리 잘 나눠도 멈추지 않는 문제를 봅니다. 링크 그림에 나오지 않는 서버 안에서 시작되는 멈춤입니다.
          </p>
        </div>
      </section>
    </>
  );
}
