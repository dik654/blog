import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUNDS } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(8,000원·20%, 75,000주, 60억·100억 원, 7,000원·31.5%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 지분율만으로 알 수 없는 것과 미처 확인하지 못한 값</h2>
        <ShortExplainer spec={BOUNDS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            지분율을 계산하면 누가 회사의 몇 %를 갖는지 알 수 있다. 하지만 그 지분으로 나중에 얼마를 받을지는 알 수 없다. 4절에서 봤듯 같은 36%여도 매각 대금과 우선 회수 조건에 따라 받는 돈이 달라진다.
          </p>
          <p className="leading-7">
            희석을 피하는 게 늘 좋은 선택은 아니다. 돈이 모자라 회사가 멈추면 지분이 100%여도 가치를 잃을 수 있다. 지분율이 얼마나 줄어드는지와 그 돈으로 무엇을 할 수 있는지를 함께 본다. 지분을 내주지 않는 보증 대출과 정책자금, 정부 출연금도 나란히 비교한다.
          </p>
          <p className="leading-7">
            지분율만으로 경영권이 정해지지도 않는다. 투자자의 동의권과 이사 지명권 같은 계약 조항이 큰 결정을 막을 수 있다. 이 조항과 직원 주식 보상의 조건은 투자 계약과 스톡옵션 글에서 다룬다.
          </p>
          <p className="leading-7">
            이 글에서 사용한 주식 수와 회사 가치, 나중에 지분을 정할 때 쓴 상한과 할인율, 매각 대금과 다음 라운드의 비율은 모두 계산을 위한 가정이다. 투자 단계별 금액대와 1배 비참가형 같은 조건도 시장 관행이므로 계약마다 다르다.
          </p>
          <p className="leading-7">
            2026년 벤처투자 표준계약서 개정 원문과 제52조의2 시행령이 허용하는 리픽싱 범위, 상장사 전환가 조정 하한의 수치는 이번에 원문으로 대조하지 못했다. 상환전환우선주를 부채로 분류할지도 감사인의 판단에 따라 달라진다.
          </p>
        </div>

        <ProgressiveDetail
          title="다음 라운드에서 회사가 더 낮은 가격으로 투자받으면 어떻게 될까?"
          preview="이전 우선주의 전환 비율을 조정하면 주식 수가 늘어 보통주와 직원 몫이 한 번 더 희석될 수 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              직전 라운드보다 낮은 가격으로 새 주식을 내면 전환 비율 조정 조건이 있는 우선주는 더 많은 보통주로 바뀐다. 창업자와 다른 보통주 주주는 신주 발행으로 한 번, 전환할 주식이 늘어 한 번 더 지분율이 낮아진다.
            </p>
            <p className="leading-7">
              가장 낮은 가격에 맞춰 조정하면 주식 수가 크게 늘어난다. 가중평균 방식에서는 새 라운드의 크기에 따라 증가폭이 작아진다. 조정 방식과 하한, 런웨이와의 관계는 정책금융과 런웨이 글, 투자 계약 조항 글에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="상장할 때는 우선주와 우선 회수 조건이 어떻게 될까?"
          preview="상장 전에는 보통 우선주를 보통주로 바꾼다. 우선 회수 조건은 주로 매각이나 청산 때 작동한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              우선주를 보통주로 바꿔 상장하는 게 일반적이다. 공모가가 직전 라운드의 가격보다 낮으면 상장 가격에 따라 전환 비율을 조정하는 조건이 발동할 수 있다. 상장 절차와 의무보유는 이 글에서 다루지 않는다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            투자를 비교할 때는 이 돈의 대가로 지분을 주는지, 나중에 갚아야 하는지, 회사가 팔릴 때 먼저 돌려줘야 하는지 묻는다. 한 파일에 맞춘 지분표와 매각 가격별 계산을 놓고 협상하면 같은 문장을 다르게 이해할 일이 줄어든다.
          </p>
          <p className="leading-7">
            보통주가 왜 마지막에 남는 몫을 갖는지는 <Link to="/finance/markets/equity-claims-and-valuation#residual-claim">잔여청구권</Link>에서 살펴볼 수 있다. 회사가 받은 현금으로 버티는 과정은 <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절에서 프리머니를 80억 원에서 60억 원으로 낮추고 같은 20억 원을 받으면 투자자와 창업자 한 사람의 지분율은 각각 얼마일까? (3절 참고)
          </p>
          <p className="leading-7">
            4절에서 나중에 지분을 정할 때의 상한을 40억 원에서 80억 원으로 바꾸면 어떤 가격을 적용하고 몇 주를 받을까? (4절 참고)
          </p>
          <p className="leading-7">
            6절에서 직원 몫을 투자 뒤 전체의 10%에서 5%로 줄이면 한 주 값과 기존 주식의 실질 가치는 어느 쪽으로 움직일까? (6절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
