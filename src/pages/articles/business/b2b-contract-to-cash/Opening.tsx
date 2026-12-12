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
        <h2 className="mb-6 text-2xl font-bold">1. 일은 11월에 끝났는데 돈은 1월에 들어옵니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            직원 20명인 소프트웨어 회사가 큰 고객사에 1억 원짜리 구축 일을 11월 10일에 끝냈습니다(가정). 그런데 그 돈이 통장에 들어온 날은 다음 해 1월 31일입니다. 일을 다 했는데 왜 두 달 반 동안 돈이 없을까요?
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 법령과 공개 기준에 따른 일반 흐름입니다. 실제 거래는 계약서와 고객사의 지급 규정, 세무 대리인의 판단으로 다시 확인해야 합니다.
          </p>
          <p className="leading-7">
            답은 일을 끝낸 날과 돈이 움직이는 날 사이에 여러 개의 날짜가 줄지어 있다는 데 있습니다. 고객이 결과물을 합격시키는 날, 나라에 보고되는 청구서를 끊는 날, 고객사 재무팀이 돈을 내보내는 날입니다. 앞의 날짜 하나가 밀리면 뒤의 날짜가 줄줄이 밀립니다.
          </p>
          <p className="leading-7">
            이 글은 그 줄을 한 회사의 숫자로 끝까지 따라갑니다. 합격 날짜가 보름 밀릴 때 현금이 왜 한 달 밀리는지, 계약서의 어느 문장이 그 위험을 누구에게 넘기는지, 구독 요금과 해외 매출은 장부와 통장에서 어떻게 다르게 보이는지를 셉니다.
          </p>
          <p className="leading-7">
            지금은 매출이 생긴 날과 현금이 들어온 날이 다르다는 것 하나만 들고 가면 됩니다. 그 사이에 누가 끼어 있는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="b2b-contract-to-cash" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 다섯 당사자 사이로 결과물, 확인서, 청구서, 현금이 오갑니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 당사자는 다섯입니다. 우리 회사, 결과물을 써 보는 고객사 실무 부서, 돈을 내보내는 고객사 재무팀, 청구서 사본을 받는 세무 당국, 돈을 옮기는 은행입니다.
          </p>
          <ol>
            <li>우리 회사가 실무 부서에 결과물을 넘기고 합격 확인을 요청합니다.</li>
            <li>실무 부서가 합격 확인서를 주거나 고칠 점을 돌려보냅니다.</li>
            <li>우리 회사가 고객사에 청구서를 끊고, 같은 내용이 세무 당국에도 전송됩니다.</li>
            <li>재무팀이 사내 지급일에 맞춰 돈을 내보내고, 은행을 거쳐 우리 통장에 들어옵니다.</li>
          </ol>
          <p className="leading-7">
            순서가 이런 이유는 고객사 안에서 돈을 내보내는 사람과 결과물을 아는 사람이 다르기 때문입니다. 재무팀은 결과물이 좋은지 판단할 수 없으니, 실무 부서의 합격 확인서와 청구서가 둘 다 있어야 지급 결재를 올립니다.
          </p>
          <p className="leading-7">
            그래서 우리 회사가 손댈 수 있는 변수는 생각보다 적습니다. 재무팀의 지급일은 사내 규정이라 바꾸기 어렵고, 남는 것은 합격 확인을 언제 어떤 기준으로 받느냐입니다. 그 기준은 일을 시작하기 전에 계약서에 적어야 힘을 가집니다.
          </p>
          <p className="leading-7">
            큰 그림은 여기까지입니다. 다음 절에서는 1억 원짜리 일 하나에 실제 날짜를 넣고, 합격 날짜가 보름 밀릴 때 통장이 어떻게 달라지는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 검수가 보름 밀리면 입금은 한 달 밀립니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            고객사의 지급 규정은 “검수 합격 다음 달 말일에 현금 지급”입니다(가정). 1억 원짜리 일을 11월 10일에 넘기고 11월 20일에 합격을 받으면, 돈은 언제 얼마가 들어올까요?
          </p>
        </div>
        <AcceptanceCashViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            합격을 받은 11월 20일이 공급한 날이 됩니다. 청구서는 11월분으로 만들고, 한 달 치를 모아 끊는 방식이면 다음 달 10일까지 발급합니다. 고객사는 11월 합격분을 다음 달 말인 12월 31일에 보냅니다.
          </p>
          <p className="leading-7">
            들어오는 돈은 1억 원이 아니라 1억 1,000만 원입니다. 공급가액에 부가가치세 10%를 얹어 받고, 그 1,000만 원은 다음 신고 때 국세청에 넘깁니다. 우리 돈이 아니라 잠시 맡아 두는 돈입니다.
          </p>
          <p className="leading-7">
            이번에는 고객사가 11월 18일에 “화면 두 곳을 고쳐 달라”고 돌려보내 합격이 12월 5일로 밀렸다고 해 봅니다. 합격이 12월로 넘어갔으니 청구서는 12월분이 되고, 지급은 다음 달 말인 1월 31일로 갑니다.
          </p>
          <p className="leading-7">
            합격은 15일 늦었는데 입금은 31일 늦었습니다. 고객사가 월 단위로 돈을 내보내기 때문에 달의 경계를 넘는 순간 한 달이 통째로 밀립니다. 12월 말 통장 계획에서 1억 1,000만 원이 빠집니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 합격 날짜와 입금 날짜"
          question="1억 원 일의 합격이 11월 20일에서 12월 5일로 밀리면 12월 말 통장은 얼마나 달라지나요?"
          scope="고객사 지급 규정은 “합격 다음 달 말 현금”이고, 청구서는 한 달 치를 모아 끊는다고 둡니다."
          steps={[
            {
              label: "받을 돈",
              expression: "1억 원 + 1억 원 × 10%",
              result: "1억 1,000만 원",
              reason: "공급가액에 부가가치세 10%를 얹어 청구합니다. 1,000만 원은 국세청에 넘길 돈입니다.",
            },
            {
              label: "제때 합격하면",
              expression: "11월 20일 합격 → 11월분 청구 → 다음 달 말",
              result: "12월 31일 입금",
              reason: "청구서는 다음 달 10일까지 발급하고, 고객사는 합격 다음 달 말에 지급합니다.",
            },
            {
              label: "합격이 밀리면",
              expression: "12월 5일 합격 → 12월분 청구 → 다음 달 말",
              result: "1월 31일 입금",
              reason: "합격 날짜가 달 경계를 넘으면 청구 달과 지급 달이 함께 넘어갑니다.",
            },
            {
              label: "늦어진 날수",
              expression: "합격 15일 지연 → 입금 31일 지연",
              result: "약 두 배",
              reason: "고객사가 한 달에 한 번 돈을 내보내므로 지연이 달 단위로 커집니다.",
            },
            {
              label: "12월 말 통장 차이",
              expression: "1억 1,000만 원 − 0원",
              result: "1억 1,000만 원",
              reason: "같은 일을 같은 품질로 끝냈어도 12월 말에 쓸 수 있는 현금이 이만큼 줄어듭니다.",
            },
          ]}
          conclusion="합격 날짜가 달을 넘기면 청구 달과 지급 달이 같이 넘어가므로, 회사가 지켜야 할 날짜는 작업 완료일이 아니라 고객사 지급 마감 전의 합격일입니다."
          caveats={[
            "회사 규모, 1억 원, 지급 규정, 날짜는 계산을 보이려고 정한 값입니다(가정).",
            "공급한 날을 합격일로 볼지 작업 완료일로 볼지는 거래 형태에 따라 다르므로 세무 대리인과 확인합니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 차이는 장부에서는 보이지 않습니다. 매출은 언젠가 잡히고 받을 돈도 장부에 남지만, 그 사이 12월 급여와 임대료는 통장에서 나갑니다. 이익이 나도 현금이 모자라는 이 간격은{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>과 같은 원리입니다.
          </p>
          <p className="leading-7">
            이제 날짜 네 개가 손에 있습니다. 작업 완료, 합격, 청구, 입금입니다. 다음 절은 이 날짜들을 누가 미룰 수 있고, 계약서의 어느 문장이 그 위험을 어느 쪽에 얹는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
