import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(A 4억 원·B 2억 원, 1,700만 원, 3,000만 원, 5,700만 원)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 돌려줄 돈이 커지는 경계와 이 글이 답하지 못하는 것</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            돌려줄 돈의 크기를 가르는 경계는 하나입니다. 남은 돈과 기록이 모자란 돈은 회수로 끝나지만, 일부러 어기거나 돌려줄 돈을 안 내면 참여 제한과 제재부가금으로 넘어갑니다. 같은 200만 원이라도 어느 쪽인지에 따라 결과가 크게 다릅니다.
          </p>
          <p className="leading-7">
            그 경계 너머의 무게가 2027년 3월 16일에 커집니다. 참여 제한 상한이 두 배, 제재부가금 상한이 여섯 배가 됩니다. 여러 해 과제를 하는 회사라면 정산 습관을 고치는 시점을 그날 이전으로 잡는 편이 안전합니다(해석).
          </p>
          <p className="leading-7">
            컨소시엄에도 경계가 있습니다. A와 B는 각자 자기 몫을 정산하지만, 평가는 한 과제로 함께 받습니다. 한 기관의 연구가 늦으면 다른 기관의 일정도 흔들리므로, 협약 전에 역할과 결과물을 기관별로 나눠 적어 둡니다.
          </p>
          <p className="leading-7">
            바우처에도 함정이 있습니다. 공급기업이 수요기업을 모아 오는 구조라 바우처 매출에 기대는 비중이 커지면 사업이 끝나는 해에 매출이 끊깁니다. 같은 내용으로 다른 정부 지원을 겹쳐 받는 것도 공고마다 제한합니다.
          </p>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. A와 B의 규모와 금액, 정산 잔액, 매출과 기술기여도, 바우처 금액은 계산을 위한 가정입니다. 바우처 금액과 비율은 2026년 공고 값이라 해마다 다시 확인합니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 시행령 별표 1의 기업 규모별 부담 비율과 현금 비율의 분모, 연구비 사용 기준 고시의 비목 한도와 참여율 한도와 간접비 비율은 이번에 원문으로 대조하지 못했습니다.
          </p>
          <p className="leading-7">
            자기 몫 현금을 연차 종료 3개월 전까지 낸다는 일정도 2차 자료로만 보았습니다. 2027년 3월 16일 전에 시작한 과제에 어느 제재 기준이 적용되는지, 바우처 부담금 대납의 제재 근거 조항도 확인하지 않았습니다.
          </p>
        </div>

        <ProgressiveDetail
          title="연구개발비 세액공제와는 어떻게 겹치나요?"
          preview="정부 몫으로 쓴 연구비와 회사 돈으로 쓴 연구비를 나눠 보는 문제입니다. 세액공제 계산은 이 묶음의 세금 달력 글이 맡습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              A의 자기 몫 인건비는 회사 돈으로 나간 연구비라 세액공제 대상이 될 수 있습니다. 정부 몫으로 쓴 부분을 어떻게 다루는지는 이 글에서 확인하지 않았으므로 세무 검토로 넘깁니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="정부에 직접 파는 것과는 무엇이 다른가요?"
          preview="바우처는 정부가 기업의 구매를 돕는 돈이고, 공공조달은 정부 기관이 직접 사는 계약입니다. 조달 절차는 이 묶음의 공공조달 글이 맡습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              바우처에서는 수요기업이 공급기업을 고르고 정부는 값의 일부를 냅니다. 공공조달에서는 정부 기관이 입찰과 계약으로 공급자를 고르고 값 전부를 냅니다. 같은 클라우드 서비스라도 계약 상대와 보증, 대금 규칙이 달라집니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            처음 질문으로 돌아가면 답이 셋으로 정리됩니다. 단계가 끝나면 3개월 안에 남은 돈과 기준 밖 지출을, 성과가 팔리면 상한까지 기술료를, 크게 어기면 환수와 제재를 냅니다. 바우처는 돌려줄 돈이 아니라 늦게 들어오는 매출입니다.
          </p>
          <p className="leading-7">
            투자사가 먼저 돈을 넣어야 열리는 창업 지원 연구비의 흐름은{" "}
            <Link to="/economics/business/tips-program-flow#why-two">TIPS 흐름 글</Link>에서 먼저 볼 수 있습니다. 그 글의 정산과 기술료가 이 글의 컨소시엄과 규칙 위에 그대로 얹힙니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 B가 중견기업이 아니라 중소기업이라면, 같은 정부 몫 1.4억 원에 B의 총액과 자기 몫은 어떻게 바뀔까요? (답: 3절)
          </p>
          <p className="leading-7">
            A가 간접비 300만 원을 남기지 않고 모두 썼고 회의비 증빙도 갖췄다면, 정산에서 돌려줄 돈은 얼마일까요? (답: 6절, 8절)
          </p>
          <p className="leading-7">
            A가 바우처 공급기업 몫을 10%로 잡았다면 실제로 받는 돈은 얼마이고, 그 돈은 언제 들어올까요? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
