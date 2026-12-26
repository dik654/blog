import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { WHICH_LAYER_OPEN_SHORT } from "./viz/layers.shorts";
import { ETH_OPPOSITE_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: same-diagnosis-opposite-answers, which-layer-open. 사업자 주장은 "누가"를 붙이고 의도는 추측하지 않는다. */
export default function Opposite() {
  return (
    <>
      <section id="same-diagnosis-opposite-answers" data-teach-level="C" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 같은 진단에서 반대 결론이 나오는 세 이유</h2>
        <ShortExplainer spec={ETH_OPPOSITE_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            사례들을 나란히 놓으면 합의된 부분과 갈라진 부분이 함께 보인다. 합의는 흐름이 적고 크면 해시가 치우친다는 진단이고, 갈라지는 것은 처방이다. 가장 극적인 쌍이 전송 혼잡 제어를 끈 Meta와 맞춰 쓴 Oracle이다.
          </p>
          <h3 className="mt-6 text-xl font-semibold">혼잡 제어를 끈 쪽: Meta의 RoCE 학습 망</h3>
          <p className="leading-7">
            Meta는 200G 망에서 DCQCN을 썼다. 스위치가 ECN을 찍는 문턱을 조이면 PFC는 줄었지만 일부 경우에 집합 통신 완료 시간이 나빠졌고(32 GPU AllReduce에서 약 5%), 문턱을 5MB로 풀어 NIC 설정을 훑어도 완료 시간 개선은 최대 3%인 반면 PFC 계수는 2~3배 나빠졌다.
          </p>
          <p className="leading-7">
            400G로 올리자 NIC 펌웨어의 DCQCN 구현이 바뀌어 CNP 계수에 버그가 생겼고, Meta는 DCQCN 없이 PFC만으로 1년 넘게 안정적으로 운영했다고 보고한다. 대신 NCCL이 수신 쪽의 전송 허가(CTS)를 받은 뒤에만 RDMA 쓰기를 올리게 해서, 라이브러리가 수신자 주도로 혼잡을 막는다.
          </p>
          <p className="leading-7">
            이 조합이 성립한 조건을 짚어 두자. 허가가 오기 전에는 보내지 않으니, 한 조직이 한 종류의 라이브러리로 쓰는 전용 망에서는 혼잡이 쌓이지 않는다. 남의 워크로드가 섞이면 이 가정이 깨진다는 것은 이 글의 해석이며 논문에 쓰인 문장이 아니다.
          </p>
          <h3 className="mt-6 text-xl font-semibold">맞춰 쓴 쪽: Oracle</h3>
          <p className="leading-7">
            Oracle은 NVIDIA와 낸 공동 글에서 정반대를 설명한다. 학습·HPC·데이터베이스가 쓰는 별도의 RoCE 전용 망에 ECN 기반의 맞춤 DCQCN을 얹고, PFC는 서버에서 첫 스위치로 가는 한 방향 가장자리에만 최후의 안전장치로 둔다. 스위치는 서버에 멈추라고 요청하지 않고 위쪽으로 일시 정지를 전달하지도 않는다.
          </p>
          <p className="leading-7">
            ECN 문턱도 작업별로 세 벌이다. 지연에 민감한 HPC는 시작과 끝 문턱을 같게 낮춰 큐가 조금만 차도 전부 표시하고, GPU 작업은 시작 문턱을 높게 둬 큐가 꽤 찰 때까지 표시하지 않는다. 실제 문턱 값은 공개되지 않았다. 공급자가 함께 쓴 글이므로 평가는 설명 그대로만 읽어야 한다.
          </p>
          <h3 className="mt-6 text-xl font-semibold">지연으로 읽은 쪽: Google</h3>
          <p className="leading-7">
            Google의 Swift는 스위치를 고치지 않고 지연만으로 혼잡을 읽는다. 측정 지연이 목표보다 작으면 창을 천천히 늘리고, 크면 초과분에 비례해 줄인다. 목표는 고정이 아니라 홉 수에 따라 늘리고(수신한 TTL로 계산), 흐름이 많을수록 흐름 수의 제곱근에 맞춰 올린다.
          </p>
          <p className="leading-7">
            창이 1패킷 아래로 내려가는 경우도 다룬다. 수천 흐름이 한 호스트로 몰리면 창 1도 과부하라서 창을 0.001패킷까지 낮추고 간격을 두고 보낸다. 장점은 스위치 세대가 바뀌어도 지연은 언제나 잴 수 있어 ECN 문턱을 장비마다 다시 맞출 일이 없다는 것이다. 이 설계가 대상으로 한 것은 스토리지와 분석이고 학습은 논문에 나오지 않는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">쟁점</th>
                <th className="py-2 pr-3">한쪽</th>
                <th className="py-2 pr-3">반대쪽</th>
                <th className="py-2">갈리는 조건</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">전송 혼잡 제어</td>
                <td className="py-2 pr-3">Meta: 400G에서 끄고 수신자 허가로 대체</td>
                <td className="py-2 pr-3">Oracle: ECN 기반 맞춤. Google: 지연 기반</td>
                <td className="py-2">망을 한 조직이 쓰는가, 남의 워크로드가 섞이는가</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">PFC</td>
                <td className="py-2 pr-3">Meta: 전 구간 유지</td>
                <td className="py-2 pr-3">Oracle: 가장자리 한 방향만. AWS·Google: 쓰지 않음</td>
                <td className="py-2">NIC의 손실 복구가 얼마나 빠른가, 망이 얼마나 큰가</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">패킷 살포</td>
                <td className="py-2 pr-3">AWS·Alibaba·NVIDIA·스케줄드 패브릭: 채택</td>
                <td className="py-2 pr-3">Tencent: 일부러 배제. Google: 무작위 대신 소수 경로 선택</td>
                <td className="py-2">순서를 누가 맞추나, 진단 도구가 고정 경로를 전제하나, 망이 균질한가</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">망의 성격</td>
                <td className="py-2 pr-3">Meta·Oracle(RoCE 망): 학습·HPC 전용 망</td>
                <td className="py-2 pr-3">AWS·Google: 공유 망 위에서 전송을 새로 설계</td>
                <td className="py-2">전송을 직접 만들 수 있는가</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 갈림은 세 질문으로 줄어든다. 첫째, NIC와 전송을 직접 만들 수 있는가. 만들 수 있는 회사는 스위치를 평범하게 두고 지연 신호와 다중 경로를 NIC에 넣었고, 만들 수 없는 회사는 설정과 배선에서 해결했다.
          </p>
          <p className="leading-7">
            둘째, 망에 남의 워크로드가 섞이는가. Falcon 논문은 수신자 주도 방식이 망 안에 초과 가입이 없다는 가정에, 살포가 경로와 트래픽의 균질성에 기댄다고 쓴다. 이 글은 이를 전용 망이면 단순한 수단이 통하고 공유 망이면 지연 기반 제어가 필요하다는 구분으로 읽는다.
          </p>
          <p className="leading-7">
            셋째, 작업이 한 덩어리 안에 머무는가. Alibaba의 HPN 논문은 운영 중인 학습 작업의 96.3%가 GPU 1,000개 미만이라 1단 구성 안에서 끝난다는 점을 토폴로지의 근거로 든다. Stellar 논문의 시험이 이 질문의 크기를 보여 준다.
          </p>
          <p className="leading-7">
            GPU 1,024개를 두 구간에 반씩 놓고 통신하는 GPU를 가깝게 모으면 자사 전송이 ConnectX-7 기반 구성보다 평균 0.72% 빨랐고, 무작위로 흩으면 평균 6%, 최대 14% 빨랐다(Alibaba 자체 시험). 배치가 좋으면 전송 방식의 차이가 거의 사라진다는 뜻이고, 직접 짓는 쪽이 전송보다 배치를 먼저 봐야 하는 근거다. 배치와 배선은 <Link to="/cs/gpu/ai-fabric-ecmp-skew-and-placement#wiring-and-placement">앞의 글</Link>에서 다뤘다.
          </p>
        </div>
      </section>

      <section id="which-layer-open" data-teach-level="D" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. "이더넷 기반"이라는 말에서 무엇을 물어야 하나</h2>
        <ShortExplainer spec={WHICH_LAYER_OPEN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사례를 이름으로 외우기보다 어느 층을 직접 만들었는지로 묶으면 셋으로 모인다. 같은 이더넷이라는 이름 아래 서로 다른 것이 팔리고 있으니, 제품 소개를 읽을 때는 범용이라는 말이 어느 층을 가리키는지부터 따져야 한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            첫째는 스위치만 범용인 경우다. 이더넷 프레임과 평범한 ECMP 스위치를 쓰지만 전송 규약과 NIC는 자기 것이다. AWS, Google Falcon, Alibaba가 여기 속하며, 스위치 공급자를 자유롭게 바꾸는 대신 NIC를 설계할 인력과 물량이 있어야 한다.
          </p>
          <p className="leading-7">
            둘째는 전송까지 표준인 경우다. 살 수 있는 RDMA NIC와 RoCEv2, PFC, ECN을 그대로 쓰고, 차이는 배선, 작업 배치, 연결 수와 출발 포트, 버퍼와 문턱 조정, 펌웨어 판 통일, 설정 점검 같은 눈에 안 보이는 곳에서 나고, 직접 짓는 사람이 가져갈 것도 거의 전부 이쪽에서 나온다.
          </p>
          <p className="leading-7">
            셋째는 바깥 포트만 이더넷인 경우다. 스케줄드 패브릭은 안쪽이 한 칩 계열의 셀과 크레딧 규약이고, NVIDIA의 Spectrum-X는 스위치의 패킷 단위 경로 선택과 NIC의 순서 정리가 짝으로 동작한다. 운영체제가 열려 있는 것과 데이터 평면 기능이 열려 있는 것은 별개다.
          </p>
          <p className="leading-7">
            Spectrum-X의 문서가 그 증거다. 적응 라우팅은 NVIDIA Spectrum-X 플랫폼에서만 지원되고, Spectrum-4 스위치는 800G 링크에서 지원하지 않으며, 3계층 하위 인터페이스와 본드에서도 쓸 수 없다고 적혀 있다. 이 기능은 스위치만 사서는 얻을 수 없다.
          </p>
          <p className="leading-7">
            짝이 맞물리는 방식은 더 구체적이다. NVIDIA의 글에 따르면 스위치는 적응 라우팅으로 돌릴 곳이 다 떨어져 큐가 계속 자랄 때만 ECN을 찍는다. 그러면 ECN은 진짜 종단 혼잡만 뜻하게 되고 NIC는 짧은 폭주에 과잉 반응하지 않는다. 표시 정책과 NIC 알고리즘이 서로를 가정하는 구조다(NVIDIA 주장).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">갈래</th>
                <th className="py-2 pr-3">사례</th>
                <th className="py-2 pr-3">손댄 층과 경로 분산</th>
                <th className="py-2">다른 회사 장비와 섞으면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">A 스위치만 범용</td>
                <td className="py-2 pr-3">AWS, Google Falcon·Swift, Alibaba Stellar</td>
                <td className="py-2 pr-3">NIC와 전송. 지연 신호, NIC가 다중 경로</td>
                <td className="py-2">스위치는 교체 자유, NIC는 그 회사 것</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">B 전부 표준 부품</td>
                <td className="py-2 pr-3">Meta RoCE 학습 망, Oracle, Tencent</td>
                <td className="py-2 pr-3">배선·배치·설정. 흐름 단위 ECMP를 조정</td>
                <td className="py-2">부품은 자유, 조정은 직접</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">C 포트만 이더넷</td>
                <td className="py-2 pr-3">Meta DSF, Broadcom Jericho, NVIDIA Spectrum-X</td>
                <td className="py-2 pr-3">스위치 데이터 평면. 셀 살포 또는 스위치+NIC 짝</td>
                <td className="py-2">기능이 공급자 안에서만 선다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">C 변형: 흐름 단위 배치</td>
                <td className="py-2 pr-3">Broadcom Tomahawk, Arista</td>
                <td className="py-2 pr-3">스위치 칩의 다음 홉 선택. 흐름 조각 또는 흐름 배치</td>
                <td className="py-2">NIC는 가리지 않고, 기능은 칩 공급자에 의존</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            제품 소개나 논문을 읽을 때 던질 질문은 넷이다. 범용이라는 말이 프레임, 스위치, NIC, 전송 규약, 운영체제 중 어느 것을 가리키는가. 다른 회사 스위치와 NIC를 섞으면 남는 기능은 무엇인가. 패킷을 뿌린다면 순서를 맞추는 쪽은 어디인가. 수치가 실측인지 모의실험인지, 비교 대상이 불리한 조건에 놓이지 않았는지도 따진다.
          </p>
          <p className="leading-7">
            네 번째는 실제로 문제가 된다. Falcon 논문의 RoCE 비교는 RoCE를 손실과 재정렬 조건에 놓은 시험이고, NVIDIA의 학습 스텝 시간 비교는 스스로 모의실험이라 밝힌 값이다. 둘 다 결과가 틀렸다는 뜻이 아니라, 자신의 조건에서 나온 값이라는 뜻이다.
          </p>
          <p className="leading-7">
            직접 짓는 규모에서 가져갈 것을 사례에서 추리면 이렇다. 스위치 한 대로 끝나면 부하 분산 문제 자체가 없고, 두 대 이상이면 흐름 조각 단위 분산처럼 NIC를 가리지 않는 기능부터 켠다. 패킷 단위 살포는 수신 NIC가 어떤 연산에서 순서 어긋남을 받는지 확인하기 전에는 켜지 않는다.
          </p>
          <p className="leading-7">
            PFC를 끄려면 먼저 자기 NIC가 손실 0.1~1%에서 goodput이 얼마나 떨어지는지 재야 한다(Falcon 논문의 시험을 따라 해 보자는 이 글의 제안이며 값은 직접 재야 한다). 전송을 바꾸는 것보다 작업을 같은 리프 아래로 모으는 것이 먼저라는 Stellar의 측정은 앞 절에서 보았다.
          </p>
        </div>
      </section>
    </>
  );
}
