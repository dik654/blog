import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(32대, 링크 256개, 20분 대리 작업)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 공개 숫자가 말해 주는 것과 끝내 알 수 없는 것</h2>
        <div className="mb-6">
          <ShortExplainer spec={LIMITS} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이 글의 숫자는 대부분 다른 회사가 공개한 값을 빌렸다. 빌린 숫자는 분모와 단위를 같이 들고 와야 한다.
          </p>
          <p className="leading-7">
            트랜시버 하나의 불량률은 공개 자료로 알 수 없다. 운영 회사의 장애 통계는 링크나 스위치와 케이블 단위로 집계되고, 링크가 끊기면 트랜시버, 광섬유, 커넥터 오염, 반대편 포트 가운데 무엇이 범인인지 바꿔 봐야 가려지기 때문이다. 제조사는 설계 수명값만 낸다.
          </p>
          <p className="leading-7">
            대신 쓸 수 있는 링크 단위 값은 분모가 저마다 다르다. Llama 3 학습의 예기치 않은 중단 419건 가운데 네트워크 스위치와 케이블이 35건(8.4%), SuperBench의 결함 노드 가운데 InfiniBand 카드 루프백 시험으로 걸린 것이 6.04%, 알리바바의 링크 월 고장률이 0.057%다.
          </p>
          <p className="leading-7">
            도착 즉시 죽은 서버의 순수 비율도 공개되지 않는다. 이 비율은 공급사와 구매자 사이의 반품 계약 안에서 처리되고, 높은 값을 공개하면 공급사 관계가 드러나기 때문이다. 3절의 약 3대는 느린 서버까지 넣은 SuperBench 10.36%와 부팅 실패를 센 Imbue의 약 10%를 빌린 추정이다.
          </p>
          <p className="leading-7">
            국내 리모트 핸즈 요금은 아예 공개되지 않는다. 가비아, 하나로호스팅, 카페24가 모두 문의나 견적으로 돌리고, KINX 약관은 요금을 별도 약정에 둔다. 6절의 달러 요금은 미국 사업자 값이라 원화로 바꿔 쓰지 않고, 최소 과금 단위가 있고 야간이 1.3~2배라는 구조만 가져온다.
          </p>
          <p className="leading-7">
            경험담도 경험담으로 읽는다. Imbue의 약 10%와 주당 머신 약 3% 고장은 한 회사의 회고이고, 1,000대를 사면 첫 며칠에 몇 대는 반드시 고장 난다는 말은 2013년 CPU 서버 시절 한 사람의 증언이다. 크기 감각을 맞추는 데까지만 쓴다.
          </p>
        </div>

        <ProgressiveDetail
          title="GPU 서버에 케이블 관리 팔을 잘 달지 않는 이유는?"
          preview="서버를 앞으로 빼도 케이블이 따라오게 하는 접이식 팔은 선택 부품이고, GPU 서버에서는 배기와 굽힘 반경을 해친다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Oracle과 IBM 설치 문서는 케이블 관리 팔(CMA)을 선택 부품으로 두고, 서버를 빼 보며 케이블이 꺾이거나 끼이지 않는지 확인하라고 한다. 배기를 막는다는 비판은 공조 컨설팅사 Upsite 글이 공개 원문으로 남은 유일한 출처다.
            </p>
            <p className="leading-7">
              GPU 서버에서는 이 비판이 더 무겁다. 한 대가 분당 1105CFM의 공기를 내보내고, 뒷면에 굵은 전원 코드 6가닥과 광 케이블 다발이 붙는다. NVIDIA DGX A100 레일은 설치 뒤 움직일 수 없는 선반형이고 부품은 앞뒤에서 바로 바꾸므로, 살아 있는 채로 빼낼 일 자체가 적다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="광 케이블은 왜 그렇게 조심스럽게 묶을까?"
          preview="굽힘 반경과 매달린 무게가 원인 모를 링크 플랩을 만들고, 반품된 케이블 대부분이 이 취급 손상으로 수리 불가였다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              광섬유협회 기준으로 최소 굽힘 반경은 무부하에서 케이블 지름의 10배, 설치 장력이 걸린 상태에서 20배이며, 케이블마다 제조사 사양을 확인하라고 한다. NVIDIA는 벨크로로 30~60cm 간격으로 묶고, 2m 넘게 매달지 말며, 커넥터가 아니라 랙 구조물이 무게를 받게 하라고 권한다.
            </p>
            <p className="leading-7">
              NVIDIA가 밝힌 이유는 반품된 케이블이 대개 수리 불가 상태였고, 이런 취급 문제 때문인 경우가 많았다는 것이다. 무거운 구리 케이블이 트랜시버에 매달려 포트 케이지가 휘면 접촉이 흔들리고, 그 링크 플랩은 원인을 찾기가 아주 어렵다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="BMC로 껐다 켜도 서버가 안 살아나면?"
          preview="BMC 자신이 대기 전원으로 살아 있으므로 BMC가 얼면 코드 전부를 끊는 AC 사이클이 필요하다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              이때는 콘센트 단위로 전원을 완전히 끊었다 넣는다. 콘센트별 원격 제어가 되는 콘센트 줄이 있으면 원격으로 하고, 없으면 리모트 핸즈를 부른다. 6가닥 가운데 일부만 끊으면 아무 일도 일어나지 않으므로 서버의 모든 콘센트를 함께 내린다.
            </p>
            <p className="leading-7">
              Vertiv는 무인 엣지 사이트에서 기술자를 보내는 비용 때문에 콘센트 단위 원격 제어가 필요하다고 설명한다. 한 코로케이션 경험담에는 원격 재부팅 한 번에 월 10달러를 따로 받는 곳도 있다는 지적이 나온다(경험담).
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아간다. 한 번의 확률이 작아도 되풀이하는 횟수가 크면 반드시 터지므로, 순서와 대조로 막을 수 있는 실패는 절차로 막고, 막을 수 없는 고장은 예비품과 대리 작업 계약으로 받아 낸다. Imbue는 예비 머신을 10~20% 두라고 권했다(경험담).
          </p>
          <p className="leading-7">
            넘겨받기 전 시험을 요구사항과 결과 원장으로 묶는 방법은{" "}
            <Link to="/cs/gpu/ai-infrastructure-commissioning-acceptance#names">AI 인프라 구축·검수</Link>에, 랙 A/B 줄의 전류 한도는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#small-case">데이터센터 전기 인입 경로</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 클러스터를 서버 128대로 키우면 손이 갈 광 포트는 몇 개가 되고, 같은 월 고장률에서 1년에 고장 날 링크는 몇 개쯤일까? (답: 3절, 6절)
          </p>
          <p className="leading-7">
            정전 복구 뒤 원격 제어 콘센트 줄의 지연 설정이 초기화되어 모든 콘센트가 동시에 켜지도록 바뀌었다면, 랙에 무엇이 일어날까? (답: 4절)
          </p>
          <p className="leading-7">
            우리 대리 작업이 대부분 10분 안팎의 야간 재장착이라면, 15분 단위 고단가 센터와 1시간 단위 저단가 센터 가운데 어디가 유리할까? (답: 6절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
