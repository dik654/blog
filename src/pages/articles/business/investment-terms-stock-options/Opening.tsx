import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROMISE, PARTIES } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ClaimBuildupViz from "./viz/ClaimBuildupViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 investment-terms-stock-options.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 20억 원을 받는 계약에 왜 조항이 수십 개나 붙을까?</h2>
        <ShortExplainer spec={PROMISE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업한 지 3년 된 회사가 20억 원을 투자받기로 했다. 투자할 금액과 한 주 값에 이미 합의했는데도 계약서에 돈과 상관없어 보이는 조항이 수십 개나 있다. 대표가 어떤 일을 하려면 허락을 받아야 하고, 지분을 팔려면 먼저 알려야 한다. 약속을 어기면 원금에 이자를 붙여 돌려줘야 한다.
          </p>
          <p className="leading-7">
            이 글은 법령 문구와 공개된 설명을 토대로 일반적인 절차를 다룬다. 법률·세무 자문을 대신할 수 없다. 실제 계약을 맺기 전에는 계약서 원문과 그 시점의 법령을 다시 읽고 전문가와 함께 살펴본다.
          </p>
          <p className="leading-7">
            투자자가 까다로운 조건을 거는 데는 두 가지 이유가 있다. 회사 지분이 적어 주주총회에서 표결로 막을 수 있는 일이 드물다. 또 자신에게 돈을 맡긴 사람에게 정해진 기한 안에 돈을 돌려줘야 한다. 계약 조항 대부분이 이 두 사정에서 나온다.
          </p>
          <p className="leading-7">
            같은 회사가 직원에게도 약속을 한다. 지금 정한 값으로 나중에 회사의 새 주식을 살 수 있는 권리를 준다. 이 권리를 받고 2년을 기다린 뒤 주식을 사고, 세금을 내고, 주식을 팔기까지 회사와 직원과 세무서 사이에 어떤 일이 생길까?
          </p>
          <p className="leading-7">
            투자자는 소수 주주라서 표결로 막기 어려운 일을 계약으로 막는다. 직원이 받은 권리에는 기다려야 하는 기간과 세금이 따른다. 두 약속에 누가 관여하고 무엇을 주고받는지부터 살펴보자.
          </p>
        </div>
        <ContentBoundary article="investment-terms-stock-options" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 다섯 당사자가 주고받는 돈과 주식, 동의와 신고</h2>
        <ShortExplainer spec={PARTIES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            회사와 회사를 세운 두 창업자, 여러 사람의 돈을 모아 운용하는 투자자, 회사에서 일하는 직원, 신고와 세금을 받는 정부가 참여한다.
          </p>
          <ol>
            <li>투자자가 회사에 현금을 내면 회사는 투자자에게 새 주식을 준다.</li>
            <li>회사와 창업자는 계약서에 적힌 일을 하기 전에 투자자의 허락을 받겠다고 약속한다.</li>
            <li>창업자는 자기 주식을 팔기 전에 투자자에게 알린다. 투자자는 함께 팔거나 먼저 살 수 있다.</li>
            <li>회사는 직원에게 나중에 정해진 값으로 새 주식을 살 권리를 주고 그 사실을 정부에 신고한다.</li>
            <li>직원이 권리를 써서 주식을 사면 그때 생긴 차익에 세금이 붙는다.</li>
          </ol>
          <p className="leading-7">
            약속을 두 문서로 나눠 적는 이유는 당사자가 다르기 때문이다. 주식을 몇 주를 얼마에 살지는 회사와 투자자가 정한다. 창업자 개인이 주식을 팔 때 지킬 조건은 창업자와 투자자가 정한다. 실무에서는 두 약속을 한 문서에 담고 세 당사자가 함께 서명하는 경우가 많다.
          </p>
          <p className="leading-7">
            회사가 이 중 한 가지 약속을 어기면 투자자는 얼마를 청구할 수 있을까? 같은 회사의 지분표와 계약 조건을 놓고 계산해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 동의 없이 옵션을 주자 20억 원을 넣은 투자자가 28.45억 원을 청구했다</h2>
        <ClaimBuildupViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 A와 B가 400,000주씩 갖고 투자자가 200,000주를 갖고 있다(가정). 투자자는 주당 10,000원에 20억 원을 넣어 지분 20%를 얻었다. 투자 라운드를 다룬 글에서는 이 지분을 계산했다. 여기서는 투자 직후의 지분표에서 출발한다.
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            계약에 따르면 회사가 직원에게 주식을 살 권리를 주려면 투자자의 서면 동의를 먼저 받아야 한다. 그런데 회사는 채용이 급해 동의 없이 직원에게 그 권리를 줬다. 창업자 둘이 80%를 가졌으니 주주총회에서는 문제없이 안건을 통과시켰다.
          </p>
          <p className="leading-7">
            주주총회를 통과했는데 왜 문제가 될까? 투자자는 지분 20%로 이 결정을 막을 수 없어서 계약에 사전 동의 조건을 넣었다. 회사가 약속을 어기면 투자자는 주식을 되사라고 요구하고 위약벌도 청구할 수 있다.
          </p>
          <p className="leading-7">
            약속을 어기면 투자금에 연 15%의 복리 이자를 더한 값에 주식을 되사고 투자금의 10%를 위약벌로 낸다고 가정하자. 투자 2년 뒤에 두 금액을 함께 청구하면 얼마일까?
          </p>
        </div>
        <CalculationWalkthrough
          title="주식을 되사는 값과 위약벌"
          question="투자 2년 뒤 동의권 위반으로 주식을 되사라는 청구와 위약벌 청구를 함께 받으면 합계가 얼마일까?"
          scope="계약에 따른 되사기 금액(연 15% 복리)과 위약벌(투자금의 10%)만 더한다. 지연이자와 소송 비용은 제외한다."
          steps={[
            {
              label: "되사기 원금과 2년 이자",
              expression: "20억 원 × 1.15 × 1.15",
              result: "26.45억 원",
              reason: "원금 20억 원에 연 15%의 이자를 복리로 두 번 더한다. 이자만 6.45억 원이다.",
            },
            {
              label: "위약벌",
              expression: "20억 원 × 10%",
              result: "2억 원",
              reason: "위약벌은 손해를 증명하지 않아도 약속한 금액을 내도록 한 조항이다.",
            },
            {
              label: "청구 합계",
              expression: "26.45억 원 + 2억 원",
              result: "28.45억 원",
              reason: "투자받은 돈보다 8.45억 원을 더 청구받는다.",
            },
            {
              label: "직원에게 준 권리",
              expression: "새 주식 0주(아직 행사 전)",
              result: "지분 변화 없음",
              reason: "직원이 아직 주식을 사지 않아 지분표가 그대로여도 동의를 받는 절차를 어기면 청구를 받는다.",
            },
          ]}
          conclusion="투자자의 동의를 먼저 받기로 한 약속을 어기면 주식을 되사라는 청구와 위약벌 청구를 함께 받을 수 있다."
          caveats={[
            "주식 수와 주당 가격, 연 15%와 10%는 계산을 위해 정한 값이다(가정).",
            "회사가 실제로 돈을 낼 수 있는지는 배당가능이익과 자기 주식 취득 제한, 창업자 개인에게 연대책임을 지울 수 있는지에 따라 달라진다. 4절과 7절에서 살펴본다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            실제로 회사가 28.45억 원을 다 내는 경우는 드물다. 법이 회사의 자기 주식 매입에 쓸 수 있는 재원을 제한하고 투자자도 회사가 무너지기를 바라지는 않는다. 그래도 투자자는 이 청구권이 있다는 것만으로 다음 협상에서 더 큰 영향력을 갖는다.
          </p>
          <p className="leading-7">
            투자자는 20% 지분으로 막기 어려운 일에 사전 동의를 요구했다. 회사가 약속을 어기자 20억 원을 넣은 투자자가 28.45억 원을 청구할 수 있게 됐다. 다른 조항으로는 무엇을 막으려 할까?
          </p>
        </div>
      </section>
    </>
  );
}
