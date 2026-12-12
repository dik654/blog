import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(80%·20%, 28.45억 원, 8,000원, 20,000주·4억 원, 150,000주)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 계약서가 답하지 못하는 것과 확인하지 못한 값</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            조항이 적혀 있다고 그대로 집행되는 것은 아닙니다. 3절의 28.45억 원은 회사의 재원 한도와 연대책임 금지, 위약벌의 효력 다툼을 거쳐야 실제 금액이 됩니다. 계약서는 청구할 수 있는 최대치를 정할 뿐입니다.
          </p>
          <p className="leading-7">
            같은 이유로 법이 무효로 한 조항도 계약서에서 지워지지는 않습니다. 2027년 3월 30일 뒤에 맺은 펀드 투자 계약에 상장 실패 리픽싱이 들어 있어도 문구는 남아 있으므로, 회사가 그 부분이 무효라고 주장해야 합니다.
          </p>
          <p className="leading-7">
            시점도 경계입니다. 스톡옵션 비과세는 2027년 12월 31일 이전 부여분까지이고, 벤처기업 확인이 끝난 뒤 부여하면 상법의 10% 한도와 규칙으로 돌아갑니다. 같은 권리라도 언제 주느냐가 한도와 세금을 바꿉니다.
          </p>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. 주식 수, 주당 값, 연 15%, 위약벌 10%, 다음 투자 단가, 시가 30,000원, 베스팅 4년과 액면 100원은 계산을 위한 가정입니다. 20억 원, 2억 원, 5억 원 같은 법정 한도는 원문 기준입니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 2026년 6월 개정 벤처투자 표준계약서, 제52조의2의 시행령과 부칙의 적용 시점, 할인 한도 20억 원의 정확한 시행일, 벤처기업 확인 유효기간은 이번에 원문으로 대조하지 못했습니다.
          </p>
          <p className="leading-7">
            2차 자료에 기댄 설명도 있습니다. 연대책임 금지가 개인 엔젤과 사업회사 투자에 걸리지 않을 수 있다는 점, 위약벌은 법원이 줄여 주기 어렵다는 점, 회사가 되사는 구조가 자기 주식 취득 제한과 부딪힐 수 있다는 점은 해설 기준입니다.
          </p>
          <p className="leading-7">
            스톡옵션을 이사회 결의로 주고 행사 대기를 1년으로 줄이는 벤처기업법 개정안이 2026년 1월에 발의됐다는 보도가 있지만, 처리 여부는 확인하지 못했습니다. 6절의 2년과 주주총회 결의는 현행 원문 기준입니다.
          </p>
        </div>

        <ProgressiveDetail
          title="회사를 팔 때 투자자가 먼저 가져가는 몫은?"
          preview="잔여재산을 투자자가 먼저 받는 조항이 참가형이면 매각 대금이 작을수록 창업자 몫이 급하게 줄어듭니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              우선청산권은 회사가 팔리거나 청산될 때 투자자가 원금(또는 그 배수)을 먼저 받게 합니다. 참가형이면 먼저 받은 뒤 남은 돈도 지분율대로 또 나눠 받습니다. 매각가가 투자 원금 근처라면 창업자에게 남는 것이 거의 없을 수 있습니다.
            </p>
            <p className="leading-7">
              매각과 상장 같은 회수 경로 자체는 이 글의 범위 밖입니다. 다만 동반매도청구권과 우선청산권이 함께 있으면, 투자자가 원금을 회수할 수 있는 낮은 가격에도 매각을 밀어붙일 동기가 생긴다는 점은 서명 전에 셉니다(해석).
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="한 주 값과 투자 수단은 어디서 정하나요?"
          preview="프리머니와 옵션 풀이 한 주 값을 바꾸는 계산, 보통주와 우선주와 전환사채의 차이는 이 묶음의 투자 라운드 글이 다룹니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              이 글은 3절의 지분표를 결과로 받아 시작했습니다. 옵션 풀을 투자 전 주식 수에 넣는지가 한 주 값을 바꾸고, 어떤 수단으로 받느냐가 상환권과 리픽싱의 여지를 정합니다. 그 계산과 비교는 같은 묶음의 투자 라운드 글로 넘깁니다.
            </p>
            <p className="leading-7">
              스톡옵션 행사로 생긴 새 주식의 변경등기와 주주명부 정리도 이 묶음의 회사 서류 글이 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            읽는 기준은 첫 질문으로 돌아갑니다. 이 조항은 소수 주주가 무엇을 막으려는가, 그 값을 회사가 얼마나 치르는가, 법이 이미 잘라 낸 부분인가. 세 질문에 답이 서면 무서운 조항도 협상할 숫자로 바뀝니다.
          </p>
          <p className="leading-7">
            정부 연구비 매칭 제도를 함께 준비한다면 투자 계약의 미선정 조항과 지분 선을{" "}
            <Link to="/economics/business/tips-program-flow#limits">미선정과 투자 취소 때 남는 것</Link>과 함께 읽습니다. 계약서의 별도 조항이 남는 것을 바꾼다는 점이 이 글과 같은 결론입니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 계약에서 되사기 이율이 연 8% 단리이고 위약벌이 없다면, 2년 뒤 청구액은 28.45억 원에서 얼마로 줄까요? (답: 3절)
          </p>
          <p className="leading-7">
            다음 투자 단가가 8,000원이 아니라 6,000원이고 계약서의 전환가 하한이 처음 값의 70%라면, 끝까지 낮추는 방식의 전환 주식 수는 몇 주일까요? (답: 4절)
          </p>
          <p className="leading-7">
            직원 C가 시가 15,000원일 때 행사했다면 행사이익과 비과세 뒤 과세되는 몫은 얼마일까요? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
