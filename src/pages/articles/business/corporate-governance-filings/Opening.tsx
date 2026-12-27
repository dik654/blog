import ShortExplainer from "@/components/viz/ShortExplainer";
import { PAPERS, ROLES } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShareVoteViz from "./viz/ShareVoteViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 corporate-governance-filings.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 투자 계약서에 서명했는데 왜 서류가 더 필요할까?</h2>
        <ShortExplainer spec={PAPERS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업자 두 사람이 처음으로 투자금 20억 원을 받기로 했다(가정). 계약서에 서명하면 끝날 줄 알았는데 법무 담당자가 회사 규칙을 고친 문서와 주주 동의서 두 장, 도장 증명서, 법원에 낼 서류를 잇달아 보낸다. 돈을 한 번 받는 데 왜 이렇게 많은 서류가 필요할까?
          </p>
          <p className="leading-7">
            여기서는 법령 문구를 바탕으로 일반적인 절차를 설명한다. 개별 사안에 대한 법률·세무 자문은 아니다. 실제로 투자를 받거나 신고하기 전에는 회사 규칙과 투자 계약서를 법무사, 세무사와 함께 다시 읽어야 한다.
          </p>
          <p className="leading-7">
            회사는 스스로 서명할 수 없다. 누가 회사를 대신해 결정했고 그럴 자격이 있었는지, 결정한 내용을 외부에 공개했는지 차례로 증명하려면 서류가 필요하다.
          </p>
          <p className="leading-7">
            이 회사가 20억 원을 받기까지 어떤 서류를 주고받는지 따라가 보자. 투자를 받고 한 해 장부를 마감한 뒤 주주의 승인을 받는 절차도 살펴본다. 회사가 얼마나 커지면 외부 회계감사를 받아야 할까?
          </p>
          <p className="leading-7">
            회사 안에서 내린 결정을 밖에서도 믿을 수 있게 하는 게 서류의 역할이다. 누가 이 서류를 준비하고 누가 확인할까?
          </p>
        </div>
        <ContentBoundary article="corporate-governance-filings" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 은행과 투자자는 누구의 서명을 믿을까?</h2>
        <ShortExplainer spec={ROLES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            밖에서 회사의 결정을 확인하려면 다섯 대상을 알아야 한다. 회사의 주인과 그들이 고른 경영자, 회사를 대신해 서명하는 사람, 법원이 관리하는 공개 장부, 그 장부를 보고 거래하는 은행과 투자자다.
          </p>
          <ol>
            <li>회사의 주인들은 주식 수만큼 표를 던져 경영자를 고르고 회사 규칙을 바꿀지 결정한다.</li>
            <li>경영자들은 회의를 열어 돈을 빌릴지, 새 주식을 발행할지 등을 정한다.</li>
            <li>서명자는 그 결정을 계약서에 적고 등록해 둔 회사 도장을 찍는다.</li>
            <li>법원은 누구나 볼 수 있는 장부에 현재 회사를 대표하는 사람과 회사의 자본금을 기록한다.</li>
            <li>은행과 투자자는 공개 장부와 회의 기록을 보고 그 서명을 믿어도 될지 판단한다.</li>
          </ol>
          <p className="leading-7">
            은행은 회사 내부 회의에 누가 참석해 무엇을 결정했는지 직접 볼 수 없다. 그래서 회의 기록과 공개 장부를 받아 서명자에게 정말 회사를 대표할 자격이 있었는지 확인한다.
          </p>
          <p className="leading-7">
            작은 회사에서는 창업자 한 사람이 회사의 주인이자 경영자이고 서명자이기도 하다. 그래도 역할마다 따로 서류를 남긴다. 나중에 투자자나 은행이 창업자에게 어떤 자격으로 서명했는지 묻기 때문이다.
          </p>
          <p className="leading-7">
            창업자가 두 사람이라면 어떤 일을 결정할 때 몇 표가 필요할까? 두 사람이 가진 주식 수로 계산해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 20억 원을 받아도 자본금은 5,000만 원만 늘어난다</h2>
        <ShareVoteViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 A와 B가 액면가 500원인 주식을 100,000주씩 총 200,000주 갖고 있다고 하자(가정). 이사는 대표이사를 맡은 A 한 명이다. 회사가 20억 원을 받고 투자자에게 새 주식 100,000주를 내주면 무엇이 달라질까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            자본금은 주식의 액면가에 발행한 주식 수를 곱해 구한다. 투자 전 200,000주일 때는 1억 원이고 새로 100,000주를 발행하면 1.5억 원이 된다. 투자금 20억 원 가운데 나머지 19.5억 원은 장부에 따로 적는다.
          </p>
          <p className="leading-7">
            상법은 자본금에 따라 소규모 회사에 특례를 둔다. 자본금이 10억 원 미만이면 이사를 1~2명만 두고 주주 회의 절차도 간소화할 수 있다. 20억 원을 받은 회사도 자본금은 1.5억 원이어서 여전히 특례를 적용받는다.
          </p>
          <p className="leading-7">
            투자 뒤에는 총 300,000주에 한 주당 한 표씩 있다. 주주 회의에서 안건이 통과하려면 찬성표가 출석한 표 중에서 차지하는 비율과 전체 주식 중에서 차지하는 비율이 각각 기준을 충족해야 한다.
          </p>
          <p className="leading-7">
            일반 안건에는 출석한 표의 과반수이면서 전체 주식의 4분의 1(75,000주) 이상이 찬성해야 한다. 회사 규칙을 바꾸는 중대한 안건에는 출석한 표의 3분의 2 이상이면서 전체 주식의 3분의 1(100,000주) 이상이 찬성해야 한다.
          </p>
          <p className="leading-7">
            세 주주가 모두 출석하면 중대한 안건을 통과시키는 데 200,000주가 필요하다. 창업자 둘의 주식이 딱 200,000주다. 둘이 뜻을 모으면 통과시킬 수 있고 한 사람만으로는 부족하다. 투자 계약에 투자자의 동의를 따로 받으라는 조항이 자주 들어가는 이유를 짐작할 수 있다(경험담).
          </p>
          <p className="leading-7">
            B가 빠지고 A와 투자자만 출석해 A만 찬성하면 일반 안건도 통과하지 못한다. 출석한 200,000주 가운데 100,000주는 정확히 절반이다. 과반수는 절반보다 많아야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="투자 전후의 자본금과 찬성표"
          question="20억 원을 받고 새로 100,000주를 발행하면 자본금과 안건 통과에 필요한 표가 어떻게 달라질까?"
          scope="보통주 한 종류만 있다고 가정한다. 투자자에게 줄 주식 수를 정하는 계산은 다루지 않는다."
          steps={[
            {
              label: "투자 전 자본금",
              expression: "200,000주 × 500원",
              result: "1억 원",
              reason: "자본금은 액면가에 발행한 주식 수를 곱해 구한다.",
            },
            {
              label: "투자 뒤 자본금",
              expression: "1억 원 + 100,000주 × 500원",
              result: "1.5억 원",
              reason: "20억 원을 받아도 자본금은 새 주식의 액면 합계인 5,000만 원만 늘어난다.",
            },
            {
              label: "10억 원 선까지의 주식 수",
              expression: "10억 원 ÷ 500원",
              result: "2,000,000주",
              reason: "액면 500원인 주식을 이만큼 발행하면 소규모 회사 특례를 벗어난다.",
            },
            {
              label: "일반 안건의 전체 기준",
              expression: "300,000주 ÷ 4",
              result: "75,000주",
              reason: "찬성표가 출석 표의 과반수이면서 전체의 4분의 1 이상이어야 한다.",
            },
            {
              label: "중대한 안건에 전원 출석",
              expression: "300,000주 × 2/3",
              result: "200,000주",
              reason: "출석한 표의 3분의 2 이상이면서 전체 주식의 3분의 1(100,000주) 이상이어야 한다. 필요한 표는 창업자 둘이 가진 표를 합한 만큼이다.",
            },
            {
              label: "A와 투자자만 출석, A만 찬성",
              expression: "100,000주 ÷ 200,000주",
              result: "50%, 부결",
              reason: "정확히 절반은 과반수에 못 미친다.",
            },
          ]}
          conclusion="20억 원을 받은 뒤에도 자본금은 1.5억 원이라 소규모 회사 특례가 적용된다. 전원 출석 때 창업자들이 자기들 표만으로 중대한 안건을 통과시키려면 두 사람이 모두 찬성해야 한다."
          caveats={[
            "주식 수와 액면가, 투자 금액은 계산을 위한 가정이다.",
            "정관이 결의 요건을 다르게 정하거나 의결권이 다른 종류주식이 있으면 필요한 표가 달라진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            새 주식을 발행하면 회사는 지분을 나눠 주고 돈을 받는다. 이때의 계산은 <Link to="/economics/business/tips-program-flow#small-case">지분을 내주는 돈과 내주지 않는 돈</Link>에서 다뤘다. 여기서는 회사 서류에 생기는 변화를 따라간다.
          </p>
          <p className="leading-7">
            투자 뒤 자본금은 1.5억 원이다. 이사는 한 사람이고 창업자 둘은 합쳐서 200,000주를 갖고 있다. 이 숫자를 바탕으로 투자금을 받을 때 누가 무엇을 결정하는지 살펴보자.
          </p>
        </div>
      </section>
    </>
  );
}
