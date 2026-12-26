import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_CHECKED_HEAD, RDMA_CHOOSE_HEAD } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 8(choosing-signal) → 9(unverified) → review(prediction-questions). 숫자는 ../rdma-congestion-signals.tsx 머리 주석의 공유 숫자. */
export default function Choose() {
  return (
    <>
      <section id="choosing-signal" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 어떤 신호를 쓸지는 바꿀 수 있는 장비가 먼저 정한다</h2>
        <ShortExplainer spec={RDMA_CHOOSE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            방법을 고르는 질문은 정확도가 아니라 어느 장비를 손댈 수 있느냐에서 시작한다. 스위치가 ECN 표시만 해 준다면 DCQCN이 쓸 수 있는 전부이고, NIC의 시각만 믿을 수 있다면 왕복 시간 방식이 가능하며, 스위치와 NIC를 모두 바꿀 수 있어야 INT가 열린다. 손실을 견디는 전송은 NIC의 전송 계층이 받쳐 줄 때만 선택지가 된다.
          </p>
          <p className="leading-7">
            신호를 꼭 하나만 써야 할까? UEC의 NSCC는 표시와 왕복 시간을 함께 읽어 네 경우로 나눈다. 표시가 있고 왕복 시간이 짧으면 큐가 막 쌓이기 시작한 것이라 창을 건드리지 않고, 표시가 있고 길면 혼잡하다고 보아 ACK마다 공격적으로 줄인다. 표시가 없고 짧으면 빠르게 늘리고, 표시가 없고 길면 혼잡이 줄어드는 중이라 완만하게 늘리는 식이다.
          </p>
          <p className="leading-7">
            한 비트의 표시에 왕복 시간이라는 정도 정보를 곁들여, 한 신호의 약점을 다른 신호가 메우는 구성이다. 대가도 있다. 두 신호가 모두 필요하니 스위치는 표시를, NIC는 시각을 책임져야 한다. 문서는 왕복 시간에서 수신 쪽 서비스 시간을 빼야 하고 신호가 혼잡한 큐를 건너뛸 수 없어 늦게 온다는 점도 적어 두었다. 구체적 증감 수식과 임계값은 설계 개요에 없고 별도 연구를 가리킨다.
          </p>
          <p className="leading-7">
            처음의 대시보드로 돌아가면 이제 숫자를 읽을 수 있다. 스위치 포트의 ECN 표시 수는 큐가 Kmin을 넘은 시간이고, NIC의 CNP 수는 그 표시가 쪽지로 줄어든 횟수이며, 재전송 수는 신호가 늦어 실제로 손실이 난 횟수다. PAUSE 수는 신호가 모두 실패해 안전망이 작동한 횟수라 1번 글의 영역이다. 표시가 앞서고 PAUSE가 뒤따라야 정상이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방법</th>
                <th className="py-2 pr-3">받는 신호</th>
                <th className="py-2 pr-3">조절하는 것</th>
                <th className="py-2 pr-3">바꿔야 하는 곳</th>
                <th className="py-2">깨지는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">DCQCN</td>
                <td className="py-2 pr-3">ECN 표시(1비트)</td>
                <td className="py-2 pr-3">보내는 NIC의 속도</td>
                <td className="py-2 pr-3">스위치 표시 설정, NIC</td>
                <td className="py-2">더듬는 동안 진동, PFC 필요</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">TIMELY</td>
                <td className="py-2 pr-3">왕복 시간의 변화율</td>
                <td className="py-2 pr-3">속도(간격 두기)</td>
                <td className="py-2 pr-3">NIC 시각</td>
                <td className="py-2">합쳐진 값, 여러 길, 손실 미해결</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">HPCC</td>
                <td className="py-2 pr-3">스위치 측정값(INT)</td>
                <td className="py-2 pr-3">창</td>
                <td className="py-2 pr-3">모든 스위치와 NIC</td>
                <td className="py-2">INT 칩 필요, 머리말 부담</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">IRN</td>
                <td className="py-2 pr-3">손실(혼잡 제어는 따로)</td>
                <td className="py-2 pr-3">재전송 범위, 미확인 패킷 상한</td>
                <td className="py-2 pr-3">NIC만</td>
                <td className="py-2">시뮬레이션, 정적 BDP</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">UET의 NSCC</td>
                <td className="py-2 pr-3">ECN과 왕복 시간</td>
                <td className="py-2 pr-3">창과 길 선택</td>
                <td className="py-2 pr-3">표시하는 스위치, UET NIC</td>
                <td className="py-2">식과 임계값은 별도, 내부 혼잡은 NSCC 담당</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">UET의 RCCC</td>
                <td className="py-2 pr-3">수신자가 나눠 주는 크레딧</td>
                <td className="py-2 pr-3">창</td>
                <td className="py-2 pr-3">UET NIC</td>
                <td className="py-2">망 내부 혼잡은 못 봄</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            도입 전에 확인할 것은 세 가지로 줄어든다. 지금 쓰는 스위치가 ECN 표시 말고 무엇을 해 주는지, NIC가 손실 허용 모드나 선택 재전송을 지원하는지, 살포와 INT 같은 기능이 짝이 되는 NIC까지 포함한 한 묶음인지다. 누가 어느 층에서 푸는지의 비교와 공급자 수치를 읽는 법은 <Link to="/cs/gpu/roce-congestion-host-vs-switch#who-controls">1번 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="unverified" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={RDMA_CHECKED_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            2026-12-24에 직접 열어 읽은 것은 세 가지다. ECN 표준 RFC 3168의 코드포인트와 라우터·TCP 동작, Ultra Ethernet 설계 개요 문서 본문의 NSCC·살포·SACK·트리밍·RCCC 서술, IRN 초록의 6~83%와 NIC 자원 3~10%다. 숫자는 모두 해당 저자의 평가이며 일반화하지 않았다.
          </p>
          <p className="leading-7">
            DCQCN, TIMELY, HPCC, IRN 방법 절의 세부(임계값 규칙, 쪽지 간격, 기울기 네 갈래, 이용률 식, 두 타이머, 평가 조건)는 글을 쓰기 전에 조사 노트가 원문 PDF를 읽고 정리한 것을 따랐다. 글을 쓰는 중에는 PDF를 다시 열지 못해 그 수치를 재확인하지 못했다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 있다. UEC 사양의 최신 판 번호와 NSCC의 구체적 증감 식은 확인하지 못했고, 설계 개요 문서도 식을 다른 연구에 맡긴다. 기존 RoCE NIC에 살포를 그대로 켜면 문제가 된다는 문장은 전제에서 이어지는 해석이며 시험으로 확인하지 않았다. 글의 모든 계산 값은 설명용 가정이다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="PFC의 동작과 사고, 사업자별 비교, 추론에서 RDMA가 필요한 지점은 1번 글이 맡는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              링크 단위 재시도(LLR)와 크레딧 기반 흐름 제어 같은 UEC의 링크 계층 선택 기능, PFC 교착을 예방하는 경로 제한, 혼잡 제어의 수학적 안정성 분석은 다루지 않았다. 특정 사업자의 시험 수치는 1번 글에서 누가 주장하는지와 함께 읽는 편이 낫다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 달라질까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐가 80KB일 때 같은 설정의 표시 확률은 얼마일까? (답: (80 − 20) ÷ 80 × 10% = 7.5%, 3절)
          </p>
          <p className="leading-7">
            왕복 시간이 16, 20, 24µs가 아니라 16, 18, 20µs로 늘면 TIMELY는 100Gbps를 몇으로 줄일까? (답: 기울기 0.25가 되어 속도가 20퍼센트 줄고 80Gbps, 4절의 같은 식)
          </p>
          <p className="leading-7">
            HPCC에서 첫 홉 이용률이 1.9라면 창 100KB는 얼마가 될까? (답: 100 × 0.95 ÷ 1.9 = 50KB, 5절)
          </p>
          <p className="leading-7">
            창에 패킷 100개가 떠 있고 70번이 사라지면 go-back-N은 몇 개를 다시 보낼까? (답: 100 − 70 + 1 = 31개, 선택 재전송은 1개, 6절)
          </p>
          <p className="leading-7">
            흐름이 둘이 아니라 넷이고 위쪽 길도 넷이면, 모두 겹치지 않을 확률은 얼마일까? (답: 길을 겹치지 않게 나누는 24가지를 전체 256가지로 나눈 약 9.4%, 7절의 같은 방식)
          </p>
        </div>
      </section>
    </>
  );
}
