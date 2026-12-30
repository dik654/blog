import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { ROCE_INFERENCE_SHORT, ROCE_NUMBERS_SHORT } from "./viz/inference.shorts";
import { ROCE_CREDIT_VS_PAUSE_SHORT } from "./viz/credit.shorts";
import { ROCE_WHERE_ACT_SHORT } from "./viz/section-heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(who-controls) → 8(inference-need) → 9(reading-vendor-numbers). 숫자는 ../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자. */
export default function Compare() {
  return (
    <>
      <section id="who-controls" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 스위치와 서버의 역할은 어떻게 다르며 InfiniBand는 크레딧을 어떻게 쓸까?</h2>
        <ShortExplainer spec={ROCE_WHERE_ACT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            두 갈래는 혼잡을 어디서 알아채고 어디서 손쓰느냐로 갈린다. 스위치 쪽 접근은 중간에서 큐 길이를 보고 표시하거나 멈추게 하면서 서버 NIC는 그대로 두고, 서버 쪽 접근은 끝점이 보내는 양과 재전송을 바꾸면서 스위치는 건드리지 않는다.
          </p>
          <p className="leading-7">
            InfiniBand는 둘과 또 다른 길을 간다. 링크 계층이 홉마다 크레딧(받는 쪽이 비워 둔 자리의 수)을 알려 주고 송신자는 그만큼만 보내니 버퍼가 넘칠 일이 없다. 크레딧이 자리를 확인한 만큼만 보내는 사전 허가라면 PFC는 넘칠 것 같을 때 멈추라고 하는 사후 정지여서, 정지 신호가 닿는 동안 받아 줄 여유 버퍼가 따로 있어야 한다.
          </p>
        </div>
        <ShortExplainer spec={ROCE_CREDIT_VS_PAUSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            서버 쪽 접근의 한 사례가 한 클라우드 사업자의 연구 소개다(아래는 모두 그쪽의 주장이다). 서버 안에서 UDP와 RDMA 사이에 얇은 계층을 끼워, 스위치의 표시 없이 왕복 시간이 늘면 보낼 양(창)을 줄이고 빠진 패킷만 골라 다시 보낸다(SACK). 한 통신은 여러 경로로 나눠 보내고, 순서가 뒤섞여 와도 받는 쪽이 도착한 대로 메모리에 쓴다.
          </p>
          <p className="leading-7">
            겨냥하는 것은 PFC에 기대지 않는 것이다. 멈추는 대신 창을 줄이면 큐가 덜 차고, 골라서 다시 보내면 손실 한 번의 값이 싸지고, 여러 경로로 나누면 한 길에 몰리지 않으니 스위치를 바꾸지 않아도 된다는 주장이다.
          </p>
          <p className="leading-7">
            단서도 그쪽이 밝힌 대로다. 알고리즘은 시뮬레이션 검증을 마치고 하드웨어 구현과 실제 GPU 클러스터 검증으로 가는 중이라고 하며, 유일한 수치는 UEC 계열 혼잡 제어(NSCC)보다 흐름 완료 시간이 최대 약 20% 짧다는 것이다. 토폴로지와 부하 조건이 글에 없어 일반화할 수는 없다.
          </p>
          <p className="leading-7">
            왕복 시간만 보는 방식의 약점은 그 값이 여러 가지가 합쳐진 것이라는 데 있다. 어느 홉이 얼마나 막혔는지 알 수 없고 되돌아오는 길의 혼잡도 섞여 들며, 여러 경로로 뿌리면 경로마다 왕복 시간이 달라 혼잡 때문인지 경로 차이 때문인지 가르기 어렵다. 이 맞교환의 세부는 짝글에서 푼다.
          </p>
          <p className="leading-7">
            이 계열은 NIC를 두 군데만 고치면 PFC 없이도 RDMA가 된다는 IRN에서 시작했다. 빠진 것만 다시 보내고, 한 흐름이 확인받지 못한 채 띄울 수 있는 패킷 수를 경로의 대역폭-지연 곱으로 묶는다.
          </p>
          <p className="leading-7">
            저자들은 시뮬레이션에서 PFC 없는 IRN이 PFC 있는 RoCE보다 지연 지표에 따라 6~83% 낫다고 평가한다. 앞의 사업자 설명도 같은 두 요소를 쓰지만 IRN을 인용하지는 않아서, 같은 계보라는 말은 해석에 그친다.
          </p>
          <p className="leading-7">
            스위치 쪽 접근의 사례는 한 스위치 공급자의 설정 글이다(역시 그쪽의 주장이다). PFC와 ECN으로 무손실을 만들되 ECN이 PFC보다 먼저 걸리게 임계값을 두는 전통적인 방식이고, 큐·버퍼·표시·우선순위 매핑을 명령 한 줄과 템플릿으로 묶었다고 한다. 서버 NIC 쪽 설정은 여전히 사람이 한다고 적혀 있으니, 그 한 줄은 스위치 쪽 이야기다.
          </p>
          <p className="leading-7">
            한 줄 활성화는 한 공급자만의 기능이 아니라 SONiC 계열 공급자의 공통 방향으로 보이는데, 읽은 페이지에서는 PFC watchdog 항목을 찾지 못했다. 지원하지 않는다는 뜻은 아니니, 도입 전에 6절의 감시 목록으로 직접 물어봐야 한다.
          </p>
          <p className="leading-7">
            그렇다고 둘 중 하나만 골라야 하는 것은 아니다. 서버 쪽 계층이 주장대로 스위치를 바꾸지 않는다면 PFC와 ECN이 켜진 스위치 위에서도 돌 수 있지만, 그 조합을 시험한 자료는 보지 못했다.
          </p>
          <p className="leading-7">
            반대로 스위치가 패킷을 여러 경로로 뿌리는 기능을 켜면 순서가 뒤섞이는데, 기존 RoCEv2 NIC는 순서대로 도착한다고 전제하니 NIC가 이를 받아 줄 때만 성립한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">축</th>
                <th className="py-2 pr-3">스위치 쪽(PFC+ECN)</th>
                <th className="py-2 pr-3">서버 쪽(지연+선택 재전송)</th>
                <th className="py-2">InfiniBand</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">손대는 곳</td>
                <td className="py-2 pr-3">스위치 설정, NIC 설정</td>
                <td className="py-2 pr-3">서버의 전송 계층</td>
                <td className="py-2">링크 계층 전체</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">혼잡 신호</td>
                <td className="py-2 pr-3">큐 길이 → 표시</td>
                <td className="py-2 pr-3">왕복 시간</td>
                <td className="py-2">남은 자리(크레딧)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">손실</td>
                <td className="py-2 pr-3">만들지 않음(멈춤)</td>
                <td className="py-2 pr-3">나도 골라서 재전송</td>
                <td className="py-2">버퍼 넘침 손실 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">깨지는 곳</td>
                <td className="py-2 pr-3">멈춤의 번짐, 임계값 튜닝</td>
                <td className="py-2 pr-3">합쳐진 지연, 아직 시험 중</td>
                <td className="py-2">전용 장비, 다른 생태계</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그럼 이 선택이 추론에서는 언제 문제가 될까? 8절에서 그 경계를 가르고, 9절에서 공급자가 내놓은 수치를 어떻게 읽을지 본다.
          </p>
        </div>
      </section>

      <section id="inference-need" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 추론에도 RDMA 망이 필요한가: 서버를 넘는 순간부터</h2>
        <ShortExplainer spec={ROCE_INFERENCE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            혼잡 제어가 문제가 되려면 서버 사이에 RDMA로 오가는 데이터가 먼저 있어야 하는데, 추론은 있는 경우와 없는 경우로 갈린다. 가르는 기준은 모델과 KV 캐시가 서버 하나 안에서 끝나느냐다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            한 서버에 모델이 다 들어가면 트래픽은 사용자와 게이트웨이와 서버 사이의 남북 방향뿐이다. OCP의 추론 패브릭 참조 구조는 이를 최소 구성으로 두고 뒤쪽 망도 RoCE도 없다고 적으며, 한 사업자가 학습은 InfiniBand, 추론은 이더넷으로 구분한 것도 같은 방향이다.
          </p>
          <p className="leading-7">
            모델을 여러 서버에 쪼개면 사정이 달라진다. 텐서 병렬은 층마다 서버 사이에서 통신하므로 vLLM 문서도 서버 사이의 빠른 통신을 요구한다. NCCL 로그에 NET/Socket이 보이면 TCP 소켓이라 비효율이고, NET/IB와 GDRDMA가 보여야 정상이다.
          </p>
          <p className="leading-7">
            prefill과 decode를 서버로 나누는 분리 서빙에서는 KV 캐시가 서버 사이를 건넌다. 한 분리 서빙 논문은 OPT-66B에서 512 토큰 요청 하나의 KV 캐시가 약 1.13GB이고 초당 10건이면 초당 11.3GB, 즉 약 90Gbps가 있어야 전송이 지연에 드러나지 않는다고 계산한다(저자 평가).
          </p>
          <p className="leading-7">
            그 시험망은 서버 사이가 25Gbps였기 때문에 같은 서버 안에 두는 배치를 택했다.
          </p>
          <p className="leading-7">
            NVIDIA Dynamo의 NIXL 문서는 서로 다른 노드의 워커가 KV를 옮기려면 InfiniBand, RoCE, EFA 같은 RDMA 망이 필요하고 없으면 TCP로 느려진다고 적는다. 느린 전송으로 떨어져도 오류를 남기지 않는다고 같은 문서가 경고하니, 느려진 이유를 찾을 때는 실제로 쓰인 전송이 무엇인지부터 확인해야 한다.
          </p>
          <p className="leading-7">
            이때 혼잡 제어가 문제가 된다. 캐시를 나눠 쓰는 구조의 한 논문은 캐시 서버에 요청이 몰리면 전송이 망 혼잡 때문에 느려진다고 직접 적었고, 가져오는 시간이 다시 계산하는 시간보다 길어지면 손해다. 다대일 쏠림은 추론에서도 일어나며, 그때는 3절의 계산이 그대로 들어맞는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">상황</th>
                <th className="py-2 pr-3">서버 사이 RDMA</th>
                <th className="py-2">확인할 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">모델이 한 서버에 들어감</td>
                <td className="py-2 pr-3">필요 없음(남북 트래픽)</td>
                <td className="py-2">게이트웨이와 서버 사이 대역폭</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">한 모델을 여러 서버에 쪼갬</td>
                <td className="py-2 pr-3">필요(층·경계마다 전송)</td>
                <td className="py-2">NCCL 로그의 전송 종류</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">prefill·decode 분리, 서버를 넘음</td>
                <td className="py-2 pr-3">필요(KV가 와야 첫 토큰)</td>
                <td className="py-2">KV 전송이 TCP로 떨어졌는지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">서버가 공유하는 KV 캐시</td>
                <td className="py-2 pr-3">저장소 경로에 따라 다름</td>
                <td className="py-2">구체 제품의 RDMA 요구는 확인 못 함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">요청 라우팅·오토스케일</td>
                <td className="py-2 pr-3">필요 없음(일반 TCP)</td>
                <td className="py-2">해당 없음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            MoE의 전문가 병렬처럼 서버를 넘는 all-to-all은 더 민감하지만, 추론에서의 정량 근거는 새로 확보하지 못했다. 관련 글은 <Link to="/cs/ai/expert-parallelism-moe-systems">전문가 병렬 글</Link>과 <Link to="/cs/ai/disaggregated-prefill-decode-serving">분리 서빙 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="reading-vendor-numbers" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 공급자 수치는 어디서 나온 숫자인가</h2>
        <ShortExplainer spec={ROCE_NUMBERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한 스위치 공급자는 이더넷 RoCE가 InfiniBand보다 추론에서 낫다는 글을 냈다. 구성은 GPU 서버 2대에 서버당 400G NIC 4개, 스위치 1대이고, DeepSeek 671B 모델로 동시 요청 20·30·50·70·100에서 첫 토큰 시간, P90 토큰 간 지연, 처리량을 비교했다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 계산으로 확인되는 것만 먼저 추리면, 처리량 우위는 동시 20에서 약 5퍼센트, 100에서 약 27.5퍼센트이고 P90 지연은 11.8~20.4퍼센트 낮다. 그러나 첫 토큰 시간은 다섯 지점 모두 InfiniBand가 낮으며, 글의 결론 문장도 응답 속도에서 약간 손해라고 인정한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 공급자 표에서 계산되는 값"
          question="제목과 제품 페이지에 나온 퍼센트는 공급자 표의 어느 칸에서 나왔을까?"
          scope="한 스위치 공급자의 자체 측정표(2025-05-19 글, 2026-12-24 확인)에 적힌 값만 쓴다. 서버 2대·스위치 1대이며 반복 횟수와 편차는 글에 없다."
          steps={[
            {
              label: "처리량 27.5%",
              expression: "10.7 ÷ 8.39 = 1.275",
              result: "동시 100 지점",
              reason: "동시 100에서 RoCE는 10.7, InfiniBand는 8.39 tokens/s이고, 같은 표의 동시 20에서는 15.51 ÷ 14.77 = 1.050으로 5퍼센트다.",
            },
            {
              label: "지연 20.4%",
              expression: "(0.113 − 0.090) ÷ 0.113 = 0.204",
              result: "동시 50 지점",
              reason: "동시 50에서 P90 토큰 간 지연이 InfiniBand 0.113초, RoCE 0.090초다. 처리량 27.5%와 다른 지점이다.",
            },
            {
              label: "첫 토큰 시간",
              expression: "0.94 ÷ 0.76 = 1.237",
              result: "동시 20, RoCE가 23.7% 김",
              reason: "다섯 지점 모두 InfiniBand가 낮다. 격차는 동시 100에서 0.98 대 0.95로 3퍼센트까지 줄지만 방향은 같다.",
            },
          ]}
          conclusion="제목의 큰 숫자 둘은 서로 다른 동시성 지점에서 하나씩 고른 최대치이고, 같은 표의 첫 토큰 시간은 반대 방향이다. 공급자가 그렇게 밝힌 것이 아니라 표와 계산이 일치한다는 사실이다."
          caveats={[
            "표는 반복 횟수와 편차가 없어 5~27퍼센트 차이가 측정 잡음보다 큰지 판단할 수 없다.",
            "스위치 하나에 서버 둘이면 다중 홉 혼잡도 경로 분산도 incast도 없다. 이 시험이 재는 것은 스위치 통과 지연과 NIC의 모드 차이이지 PFC와 DCQCN이 대규모에서 버티는지가 아니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 두 숫자는 다른 스위치의 제품 페이지와 수천 GPU 사례 글에도 조건 없이 다시 나온다. 같은 공급자의 2024년 HPC 시험에서는 평균 종단 지연이 InfiniBand 쪽에서 더 낮게(1573ns 대 1213ns) 적혀 있어, RoCE가 이긴다는 것이 늘 같은 결과도 아니다.
          </p>
          <p className="leading-7">
            서버 쪽 사례의 흐름 완료 시간 최대 20% 단축도 시뮬레이션 값이고 조건이 적혀 있지 않으니, 어느 쪽 수치든 누가 어떤 조건에서 쟀는지를 붙여 읽어야 한다.
          </p>
          <p className="leading-7">
            도입 전에 직접 재야 할 항목은 앞에서 쓴 척도와 같다. 포트별 PAUSE 수신 수와 지속 시간, ECN 표시와 쪽지 수, 재전송 수, 워크로드의 P99 토큰 간 지연과 첫 토큰 시간, 그리고 NCCL이나 KV 전송이 실제로 쓴 전송 종류다. 이 값이 없으면 어느 쪽 접근이든 견줄 수 없다.
          </p>
        </div>
      </section>
    </>
  );
}
