import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { ECMP_CHECKED_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(sources) → review(prediction-questions). 숫자는 ../ai-fabric-ecmp-skew-and-placement.tsx 머리 주석의 공유 숫자. 출처 주소는 등록 모듈 EVIDENCE에만 둔다. */
export default function Limits() {
  return (
    <>
      <section id="unverified" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={ECMP_CHECKED_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            사례의 문장과 수치는 2026-12-24에 공개 원문을 직접 열어 확인한 것이다. Meta의 학습 망 운영 논문, Alibaba의 학습 망 논문과 가상화 NIC 논문과 스토리지 운영 논문, Tencent의 학습 인프라 논문, ByteDance의 대규모 학습 논문, Microsoft Azure의 스토리지 RDMA 논문은 본문을 열어 해당 절을 읽었다.
          </p>
          <p className="leading-7">
            Oracle의 블로그 글(2025년)은 웹 아카이브 사본으로, 사쿠라인터넷의 논문은 공개 본문으로, PFN 발표는 슬라이드의 글자로 읽었다. 요약본으로만 본 수치는 쓰지 않고 원문을 다시 열어 확인한 것만 남겼다.
          </p>
          <p className="leading-7">
            읽은 범위도 밝혀 둔다. Tencent 논문은 구조, 운영 교훈, ECMP 최적화를 설명하는 각주만 읽었고 감시와 예측 도구 절은 읽지 않았다. ByteDance 논문은 망 성능 조정 절과 부록의 깜빡임 사례만 읽었다. Meta 논문과 Alibaba 학습 망 논문은 인용한 절을 읽었으며 그림은 본문 설명으로만 확인한 상태다.
          </p>
          <p className="leading-7">
            이 글의 숫자 중 8·32·128개 흐름의 쏠림, 3.85%, 89.1%, 1.5배는 설명용 가정에서 직접 계산한 값이지 측정이 아니다. 해시가 독립이고 같은 확률이라는 가정은 실제 스위치 칩에서 성립하지 않을 수 있다. 3.1:1도 한 쌍에 링크가 하나라고 읽은 계산 연습이다.
          </p>
          <p className="leading-7">
            사례의 효과 수치(40%, 34.7%, 6%, 14%, 19~37%, 30% 넘는 하락)는 모두 당사자 자체 측정이며, 제3자 재현은 찾지 못했고, 비교 조건이 달라서 서로 견줄 수도 없다. ByteDance의 하향 포트 쪼개기는 그 조치만의 효과 수치가 읽은 범위에 없다.
          </p>
          <p className="leading-7">
            원문에 서술이 없어 쓰지 않은 것도 있다. Alibaba의 학습 망 논문과 가상화 NIC 논문은 PFC를 켰는지 껐는지 적지 않아서, 두 사례를 PFC 없는 RDMA의 예로 쓰지 않았다. Oracle이 스위치 공급자와 만든 집합 통신 인지 부하 분산의 신호와 효과, 사쿠라인터넷과 PFN의 PFC·ECN 설정값도 공개되지 않은 상태다.
          </p>
          <p className="leading-7">
            이 글의 풀이로 표시한 문장도 원문의 주장이 아니다. 출발 포트 값마다 링크를 미리 셈할 수 있다는 풀이, 흐름 둘이 겹쳐도 넘치지 않는다는 풀이, 대형에서만 의미가 있는 수단의 분류가 그렇다.
          </p>
          <p className="leading-7">
            마지막은 범위다. 사례는 모두 학습 망이고, 추론을 직접 측정한 자료는 읽은 범위에 없었다. 노드를 넘어 GPU를 묶는 추론에서도 같은 해시 문제가 생길 수 있지만 수치로 보일 근거는 없다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="패킷 단위 분산, 스케줄드 패브릭, 스위치 칩 안의 동적 부하 분산, 혼잡 제어 알고리즘의 비교는 이 글의 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              패킷을 잘게 쪼개 여러 길로 뿌리는 방법과 스위치가 입구에서 허락받고 보내는 방식은 이더넷 AI 망 사례 글이 순서를 누가 맞추는지와 함께 다룬다. 혼잡 신호를 무엇으로 받는지는 혼잡 신호 글의 몫이고, 넘친 뒤 PFC와 ECN이 어떻게 움직이는지는 RoCE 혼잡 제어 글이 맡는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            흐름 8개를 링크 4개에 해시로 던질 때 정확히 2개씩 나뉠 확률은 얼마일까? (답: 8! ÷ (2!)⁴ ÷ 4⁸ = 2,520 ÷ 65,536, 약 3.85%, 3절)
          </p>
          <p className="leading-7">
            가장 붐비는 링크에 흐름 3개가 몰리면 집합 통신 시간은 몇 배가 될까? (답: 800G ÷ 3 ≈ 267G이고 400 ÷ 267 ≈ 1.5배, 3절)
          </p>
          <p className="leading-7">
            서버 둘의 NIC ①~④를 L1에, ⑤~⑧을 L2에 꽂으면 번호가 같은 GPU 여덟 쌍 가운데 몇 쌍이 올라가는 링크를 탈까? (답: 0쌍, 4절)
          </p>
          <p className="leading-7">
            연결을 4개로 늘렸는데 성능이 그대로라면 무엇을 의심할까? (답: 스위치가 보는 헤더 칸이 연결마다 달라지지 않아 여전히 한 흐름일 수 있다. 해시 입력에 QP 번호나 출발 포트의 차이가 들어가는지 본다, 5절)
          </p>
          <p className="leading-7">
            PFC를 많이 보내는 호스트가 있다면 첫 시험은 무엇일까? (답: 그 서버 안의 PCIe 구성, 같은 서버 안 RDMA 루프백, 같은 NIC의 TCP 혼합을 확인하고 스위치를 빼고 직결해 호스트와 망을 가른다, 6절)
          </p>
          <p className="leading-7">
            재전송 타임아웃은 언제 길게, 언제 짧게 둘까? (답: 깜빡임이 몇 초로 끝나면 버티도록 길게, 이중화된 다른 길이 있으면 빨리 옮기도록 짧게 둔다, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
