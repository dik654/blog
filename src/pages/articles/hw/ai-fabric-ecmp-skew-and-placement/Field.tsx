import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import { ECMP_CHECK_HEAD, ECMP_FLAP_HEAD, ECMP_HOST_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(host-side-pfc-causes) → 5(link-flaps-and-config-drift) → 6(small-cluster-checklist). 숫자는 ../ai-fabric-ecmp-skew-and-placement.tsx 머리 주석의 공유 숫자. */
export default function Field() {
  return (
    <>
      <section id="host-side-pfc-causes" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 멈춰 달라는 신호가 서버 안에서 시작될 때</h2>
        <ShortExplainer spec={ECMP_HOST_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            길을 아무리 고르게 나눠도 학습이 멈칫하는 날이 있다. 스위치 포트 하나가 갑자기 멈춰 달라는 신호(PFC의 일시 정지)를 받고 그 신호가 옆으로 번지는 날이다. 이 신호가 망이 아니라 서버 안에서 시작된 사례가 여러 곳에서 나왔다.
          </p>
          <p className="leading-7">
            PFC는 받는 쪽 버퍼가 차면 앞 장치에 보내기를 멈춰 달라고 요청하는 이더넷 기능이다. 어떻게 번지고 어떻게 끊는지는 <Link to="/cs/gpu/roce-congestion-host-vs-switch#pfc-incidents">RoCE 혼잡 제어의 PFC 사고</Link>에서 다루니 여기서는 출발점만 본다. 받는 쪽이 느려지는 이유가 서버 안에 있는 경우다.
          </p>
          <p className="leading-7">
            Microsoft Azure의 스토리지 RDMA 운영기에는 부하 시험에서 서버 다수가 ToR에 일시 정지를 보냈는데도 워치독(정지가 길어지면 끊는 감시)이 발동하지 않은 일이 나온다. 완전히 막은 것이 아니라 느리게만 줄였기 때문이었다.
          </p>
          <p className="leading-7">
            원인은 서버마다 RDMA 응용 인스턴스가 여럿이고 같은 서버 안 인스턴스끼리도 RDMA로 통신한 것이었다. 루프백 트래픽과 바깥 트래픽이 NIC의 PCIe 레인에서 2:1로 겹쳤는데 NIC는 ECN을 표시하지 못해, 속도를 조절하는 길이 PCIe 역압과 일시 정지뿐이었다. 루프백 RDMA를 끄는 것만으로 문제가 해소됐다는 것이 보고의 요점이다.
          </p>
          <p className="leading-7">
            Tencent에서는 한 서버의 PCIe 고장이 그 호스트를 느린 수신자로 만들어 PFC를 계속 내보냈고, 혼잡이 번져 여러 고객이 동시에 학습하던 클러스터의 학습 효율이 절반으로 떨어졌다. 당시 감시는 PFC를 내는 호스트까지만 찾고 PCIe 물리 계층은 보지 못해서, 원인을 가리는 데 몇 시간이 걸렸다.
          </p>
          <p className="leading-7">
            Alibaba의 스토리지 운영기에 따르면 RDMA와 TCP를 한 NIC에 섞으면 우선순위 큐를 나눠도 정지 프레임이 대량으로 나간다. 공급자와 파 보니 커널 TCP가 NIC의 PCIe에 자잘한 쓰기를 너무 많이 일으켜 PCIe 대역이 줄고 수신 파이프라인이 느려져 버퍼가 넘친 것이었다. 자체 시험에서는 TCP 비중이 50% 근처일 때 정지 시간이 가장 길었다.
          </p>
          <p className="leading-7">
            PFN이 H100 클러스터를 올릴 때는 NIC 선택이 한쪽으로 쏠렸다. 서버 문서에는 PCIe 스위치가 4개라 되어 있었는데 실제로는 논리적으로 8개로 나뉘어 있었고, NIC가 4장뿐이라 일부 GPU에서 두 NIC가 같은 거리로 보여 라이브러리가 늘 같은 NIC를 골랐다.
          </p>
          <p className="leading-7">
            서버 공급자가 PCIe 스위치를 합치는 펌웨어를 내서 풀었고, 대가로 GPU당 올라가는 폭이 절반이 됐다고 발표 자료에 있다. 같은 발표에는 AllGather가 카탈로그 값과 4분의 1을 오가고 InfiniBand 타임아웃 오류가 잦던 문제도 나온다. 서버 두 대를 레일 단위로 스위치 없이 직결해 보니 재현되지 않았고, 그래서 스위치 쪽으로 좁혀 스위치 공급자의 크레딧 관리 설정으로 풀었다.
          </p>
          <p className="leading-7">
            네 사례는 하나로 모인다. PFC 카운터가 오르면 망 그림을 보기 전에 어느 호스트가 신호를 보내는지부터 찾고, 그 서버 안의 PCIe 구성과 같은 서버 안 RDMA 사용과 TCP 혼합을 확인한다. 문제가 호스트인지 망인지 가르려면 스위치를 빼고 직결해 보는 것이 가장 싼 시험이다.
          </p>
        </div>
        <pre className="my-6 overflow-x-auto rounded border p-4 text-base leading-7">
          <code>{`nvidia-smi topo -m          # GPU와 NIC 사이 PCIe 거리 표
NCCL_DEBUG=INFO <학습 명령>   # 라이브러리가 고른 NIC와 GPUDirect RDMA 사용 여부
all_reduce_perf ...         # nccl-tests의 busbw를 이론 값과 견줌`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            세 명령은 PFN 발표가 문제를 가르던 순서와 같다. 출력을 읽는 법은 <Link to="/cs/gpu/gpu-collective-network">집합 통신 글</Link>이 맡고, 여기서 볼 것은 서버 안을 보고 직결로 시험한 다음 스위치 설정으로 좁히는 순서다.
          </p>
        </div>
      </section>

      <section id="link-flaps-and-config-drift" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 링크 깜빡임과 설정 어긋남은 소리 없이 학습을 늦춘다</h2>
        <ShortExplainer spec={ECMP_FLAP_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다음 두 문제는 망이 멀쩡해 보이는 동안 조용히 쌓인다. 하나는 링크가 순간 끊겼다 돌아오는 깜빡임이고, 다른 하나는 스위치와 NIC의 설정이 어느새 달라지는 일이다.
          </p>
          <p className="leading-7">
            Oracle이 적은 깜빡임 한 번의 값은 이렇다. 400G 링크에서 정정할 수 없는 비트 오류가 짧은 시간에 연달아 나면 링크가 내려가는데, 광 계층은 밀리초 안에 돌아와도 물리 계층부터 IP 계층까지 층마다 따로 재학습과 안정화 절차를 거치므로 전체는 10~15초짜리 사건으로 늘어난다.
          </p>
          <p className="leading-7">
            라우팅 프로토콜도 내려갈 때와 올라올 때 두 번 다시 수렴한다. Oracle은 대부분의 깜빡임이 수리가 필요 없는 일시 현상이라고 관찰하고, 순간 끊김에 상위 계층을 내리지 않는 설정(디바운스), 반복해서 깜빡이는 링크를 찾아 트래픽을 빼는 자동화, GPU 호스트의 감시 에이전트를 둔다.
          </p>
          <p className="leading-7">
            Alibaba의 운영 통계로는 NIC와 ToR를 잇는 링크의 0.057%가 매달 고장 나고 ToR의 0.051%가 치명 오류로 멈추며, 이 비율이면 학습 작업 하나가 한 달에 1~2번 죽는다. 링크 깜빡임은 하루 5천~6만 건이다.
          </p>
          <p className="leading-7">
            그래서 Alibaba는 NIC의 두 포트를 서로 다른 ToR에 꽂는 이중화를 택했다. 256 GPU 시험에서 링크 하나를 죽이자 단일 ToR는 즉시 멈췄고 이중 ToR는 6.25% 느려지는 데 그쳤으며, 깜빡임에서는 단일 ToR가 9초 넘게 멈춘 반면 이중 ToR는 영향이 미미했다.
          </p>
          <p className="leading-7">
            함정은 두 ToR을 묶는 방식에 있다. 공급자가 파는 스택형은 두 스위치 사이 직결 링크로 MAC과 ARP를 맞추는데, 한쪽 데이터 평면이 죽었는데 제어 평면이 모르는 경우 정상인 쪽이 불일치를 막으려고 스스로 내려가 랙 전체가 끊겼다고 Alibaba는 적었다. 그 대안으로 직결 링크 없이 두 ToR가 독립적으로 도는 방식을 따로 만든 것이 Alibaba의 해법이다.
          </p>
          <p className="leading-7">
            ByteDance가 겪은 문제는 이렇다. 인터페이스가 내려갔다 몇 초 뒤 올라오는 동안 전송 중인 패킷이 모두 버려지는데, 라이브러리의 기본 타임아웃이 짧아 링크가 돌아오기 전에 완료 오류를 내고 학습이 섰다. 타임아웃을 명시적으로 늘리고 NIC의 적응형 재전송 기능을 켰으며, 근본 원인이 NIC·케이블·스위치 사이의 신호 품질이라 그쪽을 관리해 빈도를 줄였다.
          </p>
          <p className="leading-7">
            타임아웃은 한 방향으로만 조일 수 있는 손잡이가 아니다. 반대편 사례로 Alibaba의 스토리지 운영기에서는 큐 쌍 타임아웃이 하드웨어에 약 16초로 고정되어 다른 경로로 갈아타는 데 오래 걸렸고, 공급자와 고쳐 짧게 줄여 재연결 시간을 4분의 1로 줄였다.
          </p>
          <p className="leading-7">
            깜빡임이 몇 초로 끝나면 버텨야 하니 길게, 이중화된 다른 길이 있으면 빨리 옮겨야 하니 짧게 둔다. 두 목적이 부딪히는 값이므로 깜빡임 길이와 갈아탈 길의 유무를 먼저 알아야 정할 수 있다. 같은 스토리지 운영기는 깜빡임이 망 지표로는 늦게 보이고 응용의 느린 I/O로 먼저 잡혔다는 점도 적었다.
          </p>
          <p className="leading-7">
            설정 어긋남은 더 조용하다. Alibaba의 스토리지 운영기는 재부팅이나 소프트웨어 업그레이드가 QoS·PFC·DCQCN 설정을 초기화할 수 있어 설정 자체를 자동으로 점검한다고 했다. Tencent는 임대 서버라 고객마다 DCQCN·PFC 매개변수, GPU 드라이버, 집합 통신 라이브러리 판이 달랐고, 이 불일치가 성능 저하와 장애를 냈다.
          </p>
          <p className="leading-7">
            Tencent의 8천 GPU 학습이 원인 불명으로 멈췄을 때는 수십 명이 26시간 동안 서버를 묶음으로 바꾸고 다시 켜며 추적했고, 결국 특정 GPU 드라이버 판이 원인이었다. Meta에서는 새 클러스터의 성능이 떨어졌는데 혼잡 지표는 정상이고 차이는 스파인 스위치 소프트웨어 판뿐이었다. 내부 패킷 스케줄링이 바뀌어 포트 간 지연이 늘어난 것이었고, 그래서 부하가 있을 때와 없을 때의 지연을 둘 다 상시 잰다.
          </p>
          <p className="leading-7">
            배선 오류도 같은 부류다. Alibaba와 Tencent 모두 현장에 오배선이 많았다고 적었는데, Alibaba는 패킷이 지난 스위치와 포트를 기록하는 탐침으로 한 홉씩 설계도와 대조했고 Tencent는 서버 슬롯, MAC, IP를 모아 토폴로지 규칙과 비교하는 도구를 썼다. 둘 다 핵심은 종단 시험 전에 잡는 것이었다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">증상</th>
                <th className="py-2 pr-3">먼저 볼 것</th>
                <th className="py-2">공개 사례</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">학습이 몇 초 서거나 완료 오류</td>
                <td className="py-2 pr-3">링크 깜빡임 횟수, 타임아웃 값</td>
                <td className="py-2">ByteDance, Oracle</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">혼잡 지표는 정상인데 성능만 하락</td>
                <td className="py-2 pr-3">스위치·NIC 소프트웨어 판, 무부하 지연</td>
                <td className="py-2">Meta</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">재부팅 뒤 갑자기 PFC 증가</td>
                <td className="py-2 pr-3">QoS·PFC·DCQCN 설정이 그대로인지</td>
                <td className="py-2">Alibaba 스토리지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">서버마다 성능이 다름</td>
                <td className="py-2 pr-3">드라이버·라이브러리·혼잡 제어 설정의 노드 간 일치</td>
                <td className="py-2">Tencent</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            네 증상은 모두 쏠림 그림과 달라 보여도 손잡이는 같다. 어느 한쪽만 이상한 것을 찾으려면 같아야 할 것이 같다는 기준선이 먼저 있어야 한다. 다음 절이 그 기준선을 순서 있는 점검으로 묶는다.
          </p>
        </div>
      </section>

      <section id="small-cluster-checklist" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 수십~수백 GPU를 직접 짓는다면 이 순서로 점검한다</h2>
        <ShortExplainer spec={ECMP_CHECK_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            대형 사업자의 해법은 대부분 자체 NIC나 중앙 제어기를 전제로 한다. 수십에서 수백 GPU를 직접 짓는 쪽이 가져갈 수 있는 것은 장비를 고치지 않는 수단이고, 아래 순서는 싼 것부터 나열한 것이다(공개 사례를 이 글이 추린 판단이며 어느 사업자의 지침도 아니다).
          </p>
        </div>
        <ol className="my-4 list-decimal space-y-3 pl-6 text-base leading-7">
          <li>스위치 한 대로 끝나는지 본다. 한 대면 올라가는 링크가 없어 이 글의 문제도 없고, 두 대가 되는 순간부터 아래 항목이 필요하다.</li>
          <li>올라가는 용량 ÷ 내려가는 용량을 정상 상태와 링크가 죽은 상태로 각각 계산한다. Meta는 두 링크 고장의 여유를 남겨 1:1.125에서 멈췄다.</li>
          <li>같은 번호의 NIC를 같은 리프에 꽂는다. 리프가 번호 수보다 적으면 번호를 묶어 한 리프에 둔다.</li>
          <li>NIC의 두 포트를 서로 다른 리프에 꽂되, 두 리프를 직결 링크로 동기화하는 스택형이라면 그 링크가 공통 장애점이 되는지 따져 본다.</li>
          <li>작업의 GPU를 같은 리프 아래에 모은다. 스케줄러가 조각난 요청을 받아도 같은 리프에 놓이게 하는 규칙부터 시도할 만하다.</li>
          <li>연결마다 UDP 출발 포트가 달라지는지, 스위치가 QP 번호를 해시에 넣는지 확인하고 라이브러리의 연결 수를 함께 늘린다. 하나만 하면 효과가 없을 수 있다.</li>
          <li>올라가는 링크별 송신 바이트로 최대-평균 비를 재서 1.0에서 얼마나 먼지 본다. 해시가 원인이 아니면 다음 항목으로 넘어간다.</li>
          <li>PFC를 많이 보내는 호스트를 찾아 서버 안부터 본다. 대상은 PCIe 구성과 GPU-NIC 거리, 같은 서버 안 RDMA 루프백, 같은 NIC의 TCP 혼합이다.</li>
          <li>링크 디바운스를 설정하고 반복해서 깜빡이는 링크를 자동으로 뺀다. 재전송 타임아웃은 깜빡임 길이와 갈아탈 다른 길의 유무를 보고 정한다.</li>
          <li>재부팅과 업그레이드 뒤 PFC·ECN 설정이 그대로인지 자동으로 확인하고, NIC·펌웨어·드라이버·라이브러리 판을 서버마다 맞춘다. 판을 올리기 전후로 기준선 벤치마크를 돌린다.</li>
          <li>배선은 종단 시험 전에 한 홉씩 설계도와 대조한다.</li>
        </ol>
        <div className={PROSE}>
          <p className="leading-7">
            지켜볼 계수는 Meta의 운영 경험에서 가져올 수 있다. 송신 쪽 순서가 어긋난 패킷 수, 링크 깜빡임 횟수, ACK 타임아웃 횟수가 작업에 보여 주는 세 계수이고, 운영자 쪽에는 200ms를 넘는 PFC 정지와 리프 스위치 버퍼 80% 경보를 둔다. 부하가 있을 때와 없을 때의 지연 기준선도 둘 다 둔다.
          </p>
          <p className="leading-7">
            공개 자료의 구성 수치로 가입비를 직접 계산해 보는 것도 좋은 연습이다. 사쿠라인터넷의 논문은 GPU 노드 50대를 리프 8대에 400GbE로 꽂고 리프마다 스파인 8대와 800GbE로 잇는다고 적고 이를 완전 이분 대역이라 부른다. 한 쌍당 링크가 하나라고 읽으면 리프 하나의 내려가는 쪽은 50 × 400G = 20,000G, 올라가는 쪽은 8 × 800G = 6,400G다.
          </p>
          <p className="leading-7">
            이 읽기가 맞다면 비는 약 3.1:1이어서 서술과 어긋난다. 다만 한 쌍에 링크가 여럿일 수도 있고 이 글이 읽은 범위에는 그 수가 없으므로, 결론이 아니라 계산 연습으로만 둔다. 어느 공개 자료든 구성 수치에서 가입비를 다시 셈하는 습관이 홍보 문구와 실제를 가르는 가장 싼 방법이다.
          </p>
          <p className="leading-7">
            반대로 대형에서만 의미가 있는 것도 있다. 자체 NIC와 자체 전송, 중앙 경로 계산기와 구역 사이 최소 자르기 스케줄링, 듀얼 플레인으로 2계층에 GPU 1만 5천 개를 담는 구조는 수십~수백 GPU에서는 비용이 이득을 넘기 쉽다. 이는 이 글의 판단이다.
          </p>
          <p className="leading-7">
            패킷을 잘게 뿌리는 방법과 스케줄드 패브릭은 어느 층이 열려 있는지부터 물어야 하므로 <Link to="/cs/gpu/ethernet-ai-fabric-cases#which-layer-open">다음 글</Link>에서 이어서 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
