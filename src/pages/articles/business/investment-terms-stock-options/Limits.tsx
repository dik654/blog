import ShortExplainer from "@/components/viz/ShortExplainer";
import { PAY } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(80%·20%, 28.45억 원, 8,000원, 20,000주·4억 원, 150,000주)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 계약서의 청구액과 실제 지급액이 달라지는 이유</h2>
        <ShortExplainer spec={PAY} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            계약서에 적힌 대로 집행된다는 보장은 없다. 3절의 28.45억 원은 계약으로 청구할 수 있는 최대치다. 실제 지급액을 알려면 회사의 재원 한도와 연대책임 금지, 위약벌의 효력을 둘러싼 다툼을 살펴야 한다.
          </p>
          <p className="leading-7">
            법에서 무효로 정한 조건도 계약서에는 문구가 남는다. 예컨대 2027년 3월 30일 뒤에 맺은 펀드 투자 계약에 상장 실패를 이유로 한 리픽싱이 있다면 법이 금지하는 범위에 해당하는 부분이 무효라고 회사가 주장해야 한다.
          </p>
          <p className="leading-7">
            스톡옵션은 언제 주느냐에 따라 한도와 세금이 달라진다. 비과세는 2027년 12월 31일 이전에 부여한 권리까지 적용한다. 벤처기업 확인 유효기간이 끝난 뒤에 주면 상법의 10% 한도와 규칙을 따른다.
          </p>
          <p className="leading-7">
            주식 수와 주당 가격, 연 15%, 위약벌 10%, 다음 투자 단가, 시가 30,000원, 베스팅 4년과 액면 100원은 계산을 위한 가정이다. 반면 20억 원과 2억 원, 5억 원 등 법정 한도는 법령 원문을 따랐다.
          </p>
          <p className="leading-7">
            2026년 6월 개정 벤처투자 표준계약서, 제52조의2 시행령과 부칙의 적용 시점, 할인 한도 20억 원의 정확한 시행일, 벤처기업 확인 유효기간은 이번에 원문으로 대조하지 못했다.
          </p>
          <p className="leading-7">
            연대책임 금지가 개인 엔젤과 사업회사 투자에는 적용되지 않을 수 있다는 설명은 2차 자료에서 가져왔다. 법원이 위약벌을 줄여 주기 어렵다는 점과 회사가 주식을 되사기로 한 약속이 자기 주식 취득 제한과 충돌할 수 있다는 점도 해설을 따랐다.
          </p>
          <p className="leading-7">
            2026년 1월에 벤처기업법 개정안을 발의했다는 보도가 있었다. 이사회 결의로 스톡옵션을 주고 행사 대기 기간을 1년으로 줄이는 내용이다. 처리 여부는 확인하지 못했다. 6절의 2년과 주주총회 결의는 확인일 당시 시행 중인 원문을 기준으로 삼았다.
          </p>
        </div>

        <ProgressiveDetail
          title="회사를 팔 때 투자자가 먼저 가져가는 몫은?"
          preview="투자자가 잔여재산을 먼저 받는 조항이 참가형이면 매각 대금이 작을수록 창업자 몫이 빠르게 줄어든다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              우선청산권을 가진 투자자는 회사를 팔거나 청산할 때 원금이나 그 몇 배를 먼저 받는다. 참가형이라면 먼저 받은 뒤 남은 돈도 지분율대로 다시 나눠 받는다. 매각 가격이 투자 원금에 가까우면 창업자에게 남는 돈이 거의 없을 수 있다.
            </p>
            <p className="leading-7">
              매각과 상장 등 회수 경로 자체는 이 글에서 다루지 않는다. 다만 동반매도청구권과 우선청산권이 함께 있으면 투자자는 원금을 회수할 수만 있다면 낮은 가격에도 매각을 밀어붙일 이유가 생긴다고 볼 수 있다(해석). 서명 전에 이 경우도 계산해 본다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="한 주 값과 투자 수단은 어디서 정할까?"
          preview="프리머니와 옵션 풀이 한 주 값을 어떻게 바꾸는지, 보통주와 우선주, 전환사채가 어떻게 다른지는 투자 라운드 글에서 다룬다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              이 글은 이미 투자를 마친 3절의 지분표에서 출발했다. 옵션 풀을 투자 전 주식 수에 넣는지에 따라 한 주 값이 달라지고, 투자 수단에 따라 상환권과 리픽싱을 둘 여지가 달라진다. 투자 라운드 글에서 계산하고 비교할 수 있다.
            </p>
            <p className="leading-7">
              스톡옵션을 행사해 새 주식을 발행하면 변경등기를 하고 주주명부도 정리해야 한다. 이 절차는 회사 서류 글에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            투자 계약서를 읽을 때는 세 가지를 묻는다. 소수 주주인 투자자가 이 조항으로 무엇을 막으려 할까? 회사가 부담할 비용은 얼마일까? 법에서 이미 금지한 부분이 있을까? 답을 찾으면 어떤 숫자를 놓고 협상할지 보인다.
          </p>
          <p className="leading-7">
            정부 연구비 매칭 제도도 준비한다면 투자 계약에서 선정되지 않았을 때의 조항과 지분 기준을 찾고 <Link to="/economics/business/tips-program-flow#limits">미선정과 투자 취소 때 남는 것</Link>을 함께 읽는다. 계약에 별도로 정한 조건에 따라 회사에 남는 돈과 의무가 달라진다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절에서 되사기 이율을 연 8% 단리로 낮추고 위약벌을 없애면 2년 뒤 청구액은 28.45억 원에서 얼마로 줄어들까? (3절 참고)
          </p>
          <p className="leading-7">
            다음 투자 단가가 8,000원에서 6,000원으로 내려갔다. 전환가 하한이 처음 값의 70%라면 새 단가까지 낮추는 방식에서 전환 주식 수는 몇 주일까? (4절 참고)
          </p>
          <p className="leading-7">
            직원 C가 시가 15,000원에 권리를 행사했다면 행사이익은 얼마이고 비과세 한도를 적용한 뒤 얼마에 세금이 붙을까? (6절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
