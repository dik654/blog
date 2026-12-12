import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(8,000원·20%, 75,000주, 60억·100억 원, 7,000원·31.5%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이 계산이 답하지 못하는 것과 확인하지 못한 값</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            지분율 계산은 누가 회사의 몇 %를 갖는지 알려 주지만, 그 몫이 얼마의 돈이 될지는 알려 주지 않습니다. 4절에서 본 것처럼 같은 지분 36%라도 매각 대금과 우선 회수 조건에 따라 받는 돈이 달라집니다.
          </p>
          <p className="leading-7">
            희석을 피하는 것이 늘 좋은 선택도 아닙니다. 돈이 모자라 회사가 멈추면 100%도 값이 없습니다. 희석의 크기는 받는 돈으로 무엇을 할 수 있는지와 함께 보고, 지분을 내주지 않는 돈(보증 대출, 정책자금, 정부 출연금)과 나란히 비교합니다.
          </p>
          <p className="leading-7">
            경영권은 지분율 하나로 정해지지 않습니다. 투자자의 동의권과 이사 지명권 같은 계약 조항이 큰 결정을 막을 수 있습니다. 이런 조항과 직원 주식 보상의 조건은 투자 계약과 스톡옵션을 다루는 글에서 봅니다.
          </p>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. 주식 수, 회사 가치, 나중 지분 계약의 상한과 할인율, 매각 대금, 다음 라운드 비율은 모두 계산을 위한 가정입니다. 투자 단계별 금액대와 1배 비참가형 같은 조건도 시장 관행이라 계약마다 다릅니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 2026년 벤처투자 표준계약서 개정 원문, 제52조의2 시행령의 리픽싱 허용 범위, 상장사 전환가 조정 하한의 원문 수치는 이번에 원문으로 대조하지 못했습니다. 상환전환우선주의 부채 분류도 감사인 판단에 따라 갈립니다.
          </p>
        </div>

        <ProgressiveDetail
          title="회사가 더 낮은 가격으로 다음 라운드를 받으면 어떻게 되나요?"
          preview="이전 우선주의 전환 비율이 고쳐져 주식이 늘고, 보통주와 직원 주식 보상 쪽이 한 번 더 희석됩니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              이전 라운드보다 낮은 한 주 값으로 새 주식을 발행하면, 전환 비율 조정 조건이 있는 우선주는 더 많은 보통주로 바뀌게 됩니다. 그 늘어난 주식만큼 창업자와 다른 보통주 주주가 새 라운드 희석에 더해 한 번 더 줄어듭니다.
            </p>
            <p className="leading-7">
              조정 방식이 가장 낮은 가격으로 그대로 맞추는 쪽이면 늘어나는 주식이 크고, 가중평균 방식이면 새 라운드의 크기에 비례해 작아집니다. 방식과 하한, 런웨이와의 관계는 정책금융과 런웨이를 다루는 글과 투자 계약 조항 글에서 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="회사가 상장하면 우선주와 우선 회수는 어떻게 되나요?"
          preview="상장 전에 우선주는 보통주로 바뀌므로 우선 회수 조건은 매각이나 청산 같은 다른 출구에서 주로 작동합니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              상장할 때는 우선주를 보통주로 바꿔 상장하는 것이 일반적인 흐름입니다. 공모가가 직전 라운드보다 낮으면 상장 가격에 연동된 전환 비율 조정이 발동할 수 있습니다. 상장 절차와 의무보유는 이 글의 범위 밖입니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 이 돈은 지분을 가져가는가, 갚아야 하는가, 팔릴 때 먼저 가져가는가. 지분표 한 파일과 매각 대금 몇 가지를 넣은 계산을 갖고 협상에 들어가면 같은 문장을 다르게 읽는 일이 줄어듭니다.
          </p>
          <p className="leading-7">
            보통주가 왜 맨 마지막에 남는 몫인지는{" "}
            <Link to="/finance/markets/equity-claims-and-valuation#residual-claim">잔여청구권</Link>에서, 회사가 받은 돈이 통장에서 어떻게 버티는지는{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>에서 먼저 볼 수 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 프리머니 80억 원이 아니라 60억 원에 같은 20억 원을 받으면 투자자 몫과 창업자 한 사람의 몫은 얼마가 될까요? (답: 3절)
          </p>
          <p className="leading-7">
            4절의 나중 지분 계약에서 상한이 40억 원이 아니라 80억 원이었다면 어느 가격이 적용되고 몇 주가 될까요? (답: 4절)
          </p>
          <p className="leading-7">
            6절에서 직원 몫 풀을 투자 뒤 기준 10%가 아니라 5%로 줄이면 한 주 값과 실질 회사 가치는 어느 쪽으로 움직일까요? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
