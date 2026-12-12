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
        <h2 className="mb-6 text-2xl font-bold">1. 20억 원을 받기로 했는데 계약서에 조항이 수십 개입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업 3년째 회사가 투자자에게 20억 원을 받기로 했습니다. 금액과 한 주 값은 이미 합의했는데, 받은 계약서에는 돈과 상관없어 보이는 조항이 수십 개 붙어 있습니다. 대표가 무엇을 하려면 허락을 받고, 지분을 팔려면 먼저 알리고, 어기면 원금에 이자를 붙여 돌려준다는 내용입니다.
          </p>
          <p className="leading-7">
            이 글은 법률·세무 자문이 아니라 법령 문구와 공개된 설명을 기준으로 한 일반 흐름입니다. 실제 계약 전에는 계약서 원문과 그 시점의 법령을 다시 읽고 전문가와 함께 봅니다.
          </p>
          <p className="leading-7">
            조항이 무서워 보이는 데에는 이유가 있습니다. 투자자는 회사의 일부만 가진 소수 주주라 회의에서 표로 막을 수 있는 일이 적고, 돈을 맡긴 쪽에 정해진 기한 안에 돌려줘야 합니다. 조항 대부분은 이 두 사정에서 나옵니다.
          </p>
          <p className="leading-7">
            같은 회사는 직원에게도 약속을 합니다. 지금 정한 값으로 나중에 새 주식을 살 수 있는 권리입니다. 이 권리 한 장은 주는 날, 기다리는 2년, 사는 날, 세금을 내는 날, 파는 날을 거치며 회사와 직원과 세무서 사이를 오갑니다.
          </p>
          <p className="leading-7">
            지금은 두 가지만 들고 가면 됩니다. 계약서의 조항은 소수 주주가 표 대신 쓰는 손잡이이고, 직원에게 주는 권리는 시간과 세금이 붙은 약속입니다. 누가 누구에게 무엇을 건네는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="investment-terms-stock-options" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 다섯 당사자 사이로 돈, 주식, 허락, 신고가 오갑니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 당사자는 다섯입니다. 회사, 회사를 세운 두 창업자, 여러 사람의 돈을 모아 굴리는 투자자, 일하는 직원, 그리고 신고와 세금을 받는 정부입니다.
          </p>
          <ol>
            <li>투자자가 회사에 현금을 주고, 회사는 투자자에게 새 주식을 줍니다.</li>
            <li>회사와 창업자는 투자자에게 몇 가지 일을 하기 전에 허락을 받겠다고 약속합니다.</li>
            <li>창업자는 자기 주식을 팔 때 투자자에게 먼저 알리고, 투자자는 함께 팔거나 먼저 살 수 있습니다.</li>
            <li>회사는 직원에게 정한 값으로 나중에 새 주식을 살 권리를 주고, 그 사실을 정부에 신고합니다.</li>
            <li>직원이 권리를 써서 주식을 사면 그 차익에 세금이 붙습니다.</li>
          </ol>
          <p className="leading-7">
            약속이 두 문서로 나뉘는 이유도 당사자에서 나옵니다. 주식을 몇 주 얼마에 사는지는 회사와 투자자 사이의 일이고, 창업자 개인의 주식을 묶는 일은 창업자와 투자자 사이의 일입니다. 실무에서는 둘을 한 문서에 세 당사자가 서명하는 경우가 많습니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 됩니다. 다음 절에서 지분표에 숫자를 넣고, 약속 하나를 어긴 날 계약서가 얼마짜리 청구서로 바뀌는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 허락 없이 옵션을 준 날, 20억 원이 28.45억 원 청구가 됩니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 A와 B가 400,000주씩, 투자자가 200,000주를 가진 회사가 있습니다(가정). 투자자는 주당 10,000원에 20억 원을 넣었고 지분은 20%입니다. 이 투자를 받은 과정의 계산은 이 묶음의 투자 라운드 글이 다루고, 여기서는 결과 지분표에서 시작합니다.
          </p>
        </div>
        <ClaimBuildupViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            계약서에는 직원에게 주식을 살 권리를 주려면 투자자의 사전 서면 동의를 받는다는 조항이 있습니다. 그런데 회사는 급한 채용 때문에 동의 없이 그 권리를 줬습니다. 창업자 둘이 80%를 가지고 있으니 주주총회 결의는 문제없이 통과했습니다.
          </p>
          <p className="leading-7">
            주주총회를 통과한 일이 왜 문제가 될까요? 투자자는 20%라 회의에서는 막을 수 없었고, 그래서 계약으로 막기로 약속했던 것입니다. 그 약속을 어기면 계약서의 다른 조항, 곧 주식을 되사 가라는 청구와 위약벌이 깨어납니다.
          </p>
          <p className="leading-7">
            계약서에 위반 시 투자금에 연 15% 복리를 붙여 주식을 사 가게 하고, 투자금의 10%를 위약벌로 낸다고 적혀 있다고 해 봅니다(가정). 2년 뒤 청구가 들어오면 금액은 아래처럼 쌓입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 약속 하나의 값"
          question="투자 2년 뒤 동의권 위반으로 되사기 청구와 위약벌이 함께 들어오면 얼마인가요?"
          scope="계약상 되사기 청구(연 15% 복리)와 위약벌(투자금의 10%)만 셉니다. 지연이자나 소송 비용은 넣지 않습니다."
          steps={[
            {
              label: "되사기 원금과 2년 이자",
              expression: "20억 원 × 1.15 × 1.15",
              result: "26.45억 원",
              reason: "원금 20억 원에 연 15%를 두 번 복리로 붙입니다. 이자만 6.45억 원입니다.",
            },
            {
              label: "위약벌",
              expression: "20억 원 × 10%",
              result: "2억 원",
              reason: "위약벌은 손해를 증명하지 않아도 약속한 금액을 내는 조항입니다.",
            },
            {
              label: "청구 합계",
              expression: "26.45억 원 + 2억 원",
              result: "28.45억 원",
              reason: "받은 돈보다 8.45억 원 많은 청구서가 됩니다.",
            },
            {
              label: "직원에게 준 권리",
              expression: "새 주식 0주(아직 행사 전)",
              result: "지분 변화 없음",
              reason: "지분표는 아직 그대로인데 청구는 이미 생겼습니다. 계약 위반은 결과가 아니라 절차를 봅니다.",
            },
          ]}
          conclusion="계약서의 동의 조항은 그 자체로는 허락 절차지만, 어기는 순간 되사기 청구와 위약벌이라는 돈의 조항으로 바뀝니다."
          caveats={[
            "주식 수, 주당 값, 연 15%, 10%는 계산을 보이려고 정한 값입니다(가정).",
            "실제로 회사가 이 돈을 낼 수 있는지는 배당가능이익과 자기 주식 취득 제한, 창업자 개인에게 연대책임을 지울 수 있는지에 따라 달라집니다. 4절과 7절에서 봅니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            실제로 28.45억 원이 다 나가는 경우는 드뭅니다. 회사가 자기 주식을 사려면 법이 정한 재원 한도가 있고, 투자자도 회사를 무너뜨리려는 것이 아니기 때문입니다. 하지만 이 청구권이 있다는 사실만으로 다음 협상에서 투자자의 목소리가 커집니다.
          </p>
          <p className="leading-7">
            이제 숫자 둘이 손에 있습니다. 지분 20%로는 막을 수 없는 일을 계약으로 막는다는 것, 그리고 그 계약을 어기면 20억 원이 28.45억 원 청구가 된다는 것입니다. 다음 절에서는 조항 하나하나가 왜 들어가는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
