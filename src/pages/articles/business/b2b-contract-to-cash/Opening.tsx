import ShortExplainer from "@/components/viz/ShortExplainer";
import { TIMING, PAPERS } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AcceptanceCashViz from "./viz/AcceptanceCashViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 b2b-contract-to-cash.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 11월에 끝낸 일의 대금이 왜 다음 해 1월에 들어올까?</h2>
        <ShortExplainer spec={TIMING} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            직원 20명인 소프트웨어 회사가 대기업 고객의 시스템을 구축하는 1억 원짜리 일을 11월 10일에 끝냈다(가정). 고객사가 보낸 돈은 이듬해 1월 31일에 통장에 들어왔다. 일을 다 하고 나서도 두 달 반 동안 왜 돈을 받지 못했을까?
          </p>
          <p className="leading-7">
            이 글은 법령과 공개된 기준을 바탕으로 일반적인 절차를 살핀다. 법률·세무 자문을 대신할 수 없다. 실제 거래에서는 계약서와 고객사의 지급 규정을 다시 읽고 세무 대리인의 판단을 확인해야 한다.
          </p>
          <p className="leading-7">
            일을 끝낸 날부터 대금을 받는 날까지 여러 날짜를 거친다. 고객이 결과물에 합격을 주는 날, 세무 당국에 내용이 전달되는 청구서를 발급하는 날, 고객사 재무팀이 돈을 보내는 날이다. 앞의 날짜가 하나 밀리면 뒤의 날짜도 차례로 밀린다.
          </p>
          <p className="leading-7">
            이 회사의 달력에 날짜를 표시해 보자. 합격이 보름 늦어지면 입금은 왜 한 달이나 늦어질까? 계약서의 어느 문장이 그 위험을 누가 질지 정할까? 구독 요금과 해외 매출이 장부와 통장에 다르게 나타나는 이유도 계산해 보자.
          </p>
          <p className="leading-7">
            매출이 생긴 날과 현금이 들어온 날은 다를 수 있다. 그사이에 누가 무엇을 하는지부터 살펴보자.
          </p>
        </div>
        <ContentBoundary article="b2b-contract-to-cash" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 결과물을 받은 고객사가 은행으로 돈을 보내기까지</h2>
        <ShortExplainer spec={PAPERS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            거래에는 다섯 당사자가 참여한다. 우리 회사가 결과물을 납품하면 고객사 실무 부서가 써 보고 재무팀이 돈을 보낸다. 세무 당국은 청구서 사본을 받고 은행은 돈을 옮긴다.
          </p>
          <ol>
            <li>우리 회사가 실무 부서에 결과물을 넘기고 합격 여부를 확인해 달라고 요청한다.</li>
            <li>실무 부서는 합격 확인서를 주거나 고쳐야 할 점을 알려 준다.</li>
            <li>우리 회사가 고객사에 청구서를 발급하면 같은 내용이 세무 당국에도 전송된다.</li>
            <li>재무팀이 사내 지급일에 맞춰 돈을 보내면 은행을 거쳐 우리 회사 통장에 들어온다.</li>
          </ol>
          <p className="leading-7">
            고객사에서 결과물을 잘 아는 사람과 돈을 보내는 사람은 다르다. 재무팀이 직접 결과물의 품질을 판단할 수는 없다. 그래서 실무 부서가 준 합격 확인서와 우리 회사가 발급한 청구서가 모두 있어야 지급 결재를 올린다.
          </p>
          <p className="leading-7">
            우리 회사가 지급일을 바꾸기는 어렵다. 고객사 내부 규정으로 정해져 있기 때문이다. 대신 언제 어떤 기준으로 합격을 확인받을지 정할 수 있다. 이 기준은 일을 시작하기 전에 계약서에 적어야 근거로 쓸 수 있다.
          </p>
          <p className="leading-7">
            1억 원짜리 일에 실제 날짜를 넣어 보자. 합격이 보름 밀리면 통장에 들어올 돈은 어떻게 달라질까?
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 검수가 15일 늦어지면 입금은 31일 늦어진다</h2>
        <AcceptanceCashViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            고객사의 지급 규정은 “검수 합격 다음 달 말일에 현금 지급”이다(가정). 1억 원짜리 일을 11월 10일에 넘기고 11월 20일에 합격을 받으면 언제 얼마가 들어올까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 예에서는 합격을 받은 11월 20일을 공급한 날로 본다. 청구서는 11월분으로 작성한다. 한 달 치를 모아서 발급한다면 다음 달 10일까지 발급한다. 고객사는 11월에 합격한 건의 대금을 다음 달 말인 12월 31일에 보낸다.
          </p>
          <p className="leading-7">
            통장에 들어오는 돈은 1억 1,000만 원이다. 공급가액 1억 원에 부가가치세 10%를 더해서 받기 때문이다. 이 가운데 1,000만 원은 다음 신고 때 국세청에 넘길 때까지 잠시 맡아 두는 돈이다.
          </p>
          <p className="leading-7">
            이번에는 고객사가 11월 18일에 “화면 두 곳을 고쳐 달라”고 돌려보내 합격이 12월 5일로 늦어졌다고 하자. 합격한 달이 12월이어서 청구서도 12월분으로 작성한다. 대금은 그다음 달 말인 1월 31일에 들어온다.
          </p>
          <p className="leading-7">
            합격은 15일 늦었지만 입금은 31일 늦었다. 고객사가 한 달에 한 번 돈을 보내므로 합격일이 다음 달로 넘어가면 입금도 한 달 미뤄진다. 12월 말에 통장에 들어올 줄 알았던 1억 1,000만 원이 빠진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="합격 날짜에 따른 입금일의 차이"
          question="1억 원짜리 일의 합격일이 11월 20일에서 12월 5일로 밀리면 12월 말 통장 잔액은 얼마나 달라질까?"
          scope="고객사 지급 규정은 “합격 다음 달 말 현금”이고 청구서는 한 달 치를 모아 발급한다고 가정한다."
          steps={[
            {
              label: "받을 돈",
              expression: "1억 원 + 1억 원 × 10%",
              result: "1억 1,000만 원",
              reason: "공급가액에 부가가치세 10%를 더해 청구한다. 1,000만 원은 국세청에 넘길 돈이다.",
            },
            {
              label: "제때 합격하면",
              expression: "11월 20일 합격 → 11월분 청구 → 다음 달 말",
              result: "12월 31일 입금",
              reason: "청구서는 다음 달 10일까지 발급하고 고객사는 합격한 다음 달 말에 지급한다.",
            },
            {
              label: "합격이 밀리면",
              expression: "12월 5일 합격 → 12월분 청구 → 다음 달 말",
              result: "1월 31일 입금",
              reason: "합격일이 다음 달로 넘어가면 청구하는 달과 지급하는 달도 함께 밀린다.",
            },
            {
              label: "늦어진 날수",
              expression: "합격 15일 지연 → 입금 31일 지연",
              result: "약 두 배",
              reason: "고객사가 한 달에 한 번 돈을 보내기 때문에 입금이 한 달 단위로 늦어진다.",
            },
            {
              label: "12월 말 통장 차이",
              expression: "1억 1,000만 원 − 0원",
              result: "1억 1,000만 원",
              reason: "같은 일을 같은 품질로 끝내도 12월 말에 쓸 수 있는 현금이 이만큼 줄어든다.",
            },
          ]}
          conclusion="합격이 다음 달로 넘어가면 청구와 지급도 한 달 밀린다. 작업을 마치고도 고객사의 지급 마감 전에 합격을 받아야 계획한 날에 돈이 들어온다."
          caveats={[
            "회사 규모와 1억 원, 지급 규정과 날짜는 계산을 위한 가정이다.",
            "합격일과 작업 완료일 중 어느 날을 공급한 날로 볼지는 거래 형태에 따라 달라서 세무 대리인과 확인한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            장부에 남은 매출과 받을 돈만으로는 이 차이가 보이지 않는다. 그사이에도 통장에서 12월 급여와 임대료가 빠져나간다. 이익이 나도 현금이 모자라는 이유는 <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>에서 본 것과 같다.
          </p>
          <p className="leading-7">
            작업 완료와 합격, 청구와 입금까지 네 날짜를 확인했다. 누가 이 날짜를 미룰 수 있고, 늦어진 대가는 계약서의 어느 조항에 따라 누가 부담할까?
          </p>
        </div>
      </section>
    </>
  );
}
