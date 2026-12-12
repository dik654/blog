import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RoundCapTableViz from "./viz/RoundCapTableViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 equity-round-dilution.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 20억 원을 받았는데 창업자 몫이 45%에서 36%가 됩니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업자 두 사람과 초기 투자자 한 명이 주인인 회사가 20억 원을 투자받기로 합니다. 창업자는 주식을 한 주도 팔지 않았는데, 투자가 끝나면 각자의 몫이 45%에서 36%로 내려갑니다. 왜 줄고, 얼마나 줄고, 누가 정할까요?
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 법령 문구를 기준으로 한 일반 흐름입니다. 실제 투자 전에는 회사의 정관과 투자 계약서를 다시 읽고 전문가와 숫자를 맞춰야 합니다.
          </p>
          <p className="leading-7">
            몫이 줄어드는 까닭은 회사가 돈을 받는 대가로 주식을 새로 찍어 내주기 때문입니다. 주식이 늘면 기존 주식 하나가 차지하는 비율이 줄어듭니다. 대신 회사 통장에 돈이 들어와 회사 전체의 값이 커집니다.
          </p>
          <p className="leading-7">
            그런데 같은 20억 원이라도 몫이 줄어드는 폭은 몇 가지 선택으로 달라집니다. 투자 직전 회사 가치를 어떤 주식 수로 나누는지, 돈을 주식으로 받는지 갚을 빚으로 받는지, 새 주식인지 기존 주식인지가 그 선택입니다.
          </p>
          <p className="leading-7">
            이 글은 한 회사의 지분표를 들고 그 선택들을 하나씩 따라갑니다. 회사가 팔릴 때 누가 먼저 돈을 받는지까지 같은 숫자로 셉니다.
          </p>
          <p className="leading-7">
            지금은 돈을 받으면 주식이 늘고, 늘어난 만큼 모두의 비율이 줄어든다는 것만 들고 가면 됩니다. 그 주식과 돈이 누구 손을 거쳐 오가는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="equity-round-dilution" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사, 기존 주주, 새 투자자 사이로 주식과 현금이 오갑니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 당사자는 셋입니다. 새 주식을 찍는 회사, 이미 주식을 가진 기존 주주, 돈을 넣는 새 투자자입니다. 오가는 것은 순서대로 이렇습니다.
          </p>
          <ol>
            <li>회사와 투자자가 투자 직전 회사 가치와 금액을 적은 조건 요약서를 주고받습니다. 대개 구속력이 없습니다.</li>
            <li>투자자가 회사의 법무, 재무, 기술을 들여다보는 실사를 합니다.</li>
            <li>투자 계약서와 주주 사이의 약속을 담은 계약서를 확정합니다.</li>
            <li>기존 주주가 모여 새 주식을 외부인에게 주는 근거를 정관에 두고, 이사회가 발행을 결의합니다.</li>
            <li>투자자가 돈을 넣고, 회사가 새 주식을 발행해 등기와 주주 명부를 고칩니다.</li>
          </ol>
          <p className="leading-7">
            순서에는 이유가 있습니다. 회사가 새 주식을 기존 주주가 아닌 사람에게 주면 기존 주주의 몫이 줄어듭니다. 그래서 법은 정관의 근거와 경영상 목적을 요구하고, 회사는 그 근거부터 갖춘 뒤에 돈을 받습니다.
          </p>
          <p className="leading-7">
            투자자 쪽에도 이유가 있습니다. 초기 회사는 값을 매기기 어렵고 실패하는 경우가 많습니다. 그래서 회사가 커질수록 투자자는 잃을 때를 대비한 장치와, 큰 결정에 동의를 받을 권리를 더 요구합니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 됩니다. 다음 절에서는 지분표에 실제 숫자를 넣고, 새 주식과 기존 주식이 각각 무엇을 바꾸는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 회사 가치 80억 원에 20억 원이 들어오면 20%가 나갑니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 두 사람이 450,000주씩, 초기 투자자인 엔젤이 100,000주를 가진 회사가 있습니다(가정). 새 투자자가 투자 직전 회사 가치를 80억 원으로 보고 20억 원을 넣으면 지분표는 어떻게 바뀔까요?
          </p>
        </div>
        <RoundCapTableViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            투자 직전의 회사 가치를 프리머니, 투자 직후의 회사 가치를 포스트머니라고 부릅니다. 포스트머니는 프리머니에 투자금을 더한 100억 원입니다. 투자자 몫은 투자금을 포스트머니로 나눈 20%입니다.
          </p>
          <p className="leading-7">
            한 주 값은 프리머니를 투자 직전 주식 수로 나눠 정합니다. 80억 원 ÷ 1,000,000주로 8,000원이고, 20억 원은 새 주식 250,000주가 됩니다. 전체 주식은 1,250,000주로 늘어납니다.
          </p>
          <p className="leading-7">
            창업자는 각자 45%에서 36%로, 엔젤은 10%에서 8%로 내려갑니다. 모두 같은 0.8배입니다. 새 주식은 특정 주주가 아니라 기존 주주 모두를 같은 비율로 줄이고, 이것을 희석이라고 부릅니다.
          </p>
          <p className="leading-7">
            희석이 곧 손해는 아닙니다. 투자 전 창업자 한 사람의 45%는 80억 원 회사의 36억 원어치였고, 투자 뒤 36%도 100억 원 회사의 36억 원어치입니다. 비율이 줄어든 만큼 회사에 들어온 20억 원이 값을 채웁니다.
          </p>
          <p className="leading-7">
            반대로 같은 20억 원으로 창업자에게서 기존 주식 250,000주를 사면 사정이 다릅니다. 전체 주식 수는 그대로라 투자자는 25%를 갖고, 판 창업자만 줄어듭니다. 회사 통장에는 한 푼도 들어오지 않고 돈은 판 사람에게 갑니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 라운드의 지분표"
          question="프리머니 80억 원에 20억 원을 넣으면 한 주 값, 새 주식 수, 각자의 몫은 어떻게 되나요?"
          scope="창업자 두 사람, 엔젤 하나, 새 투자자 하나만 셉니다. 직원 몫 주식이나 나중에 주식으로 바뀌는 계약은 없다고 둡니다."
          steps={[
            {
              label: "한 주 값",
              expression: "80억 원 ÷ 1,000,000주",
              result: "8,000원",
              reason: "투자 직전 회사 가치(프리머니)를 그때의 주식 수로 나눈 값이 새 주식의 값이 됩니다.",
            },
            {
              label: "새로 발행하는 주식",
              expression: "20억 원 ÷ 8,000원",
              result: "250,000주",
              reason: "투자자가 낸 돈만큼 새 주식이 생기고, 그 돈은 회사로 들어갑니다.",
            },
            {
              label: "투자 직후 회사 가치",
              expression: "80억 원 + 20억 원",
              result: "100억 원",
              reason: "포스트머니입니다. 1,250,000주에 8,000원을 곱한 값과 같습니다.",
            },
            {
              label: "투자자 몫",
              expression: "250,000주 ÷ 1,250,000주",
              result: "20%",
              reason: "투자금 20억 원을 포스트머니 100억 원으로 나눈 값과 같습니다.",
            },
            {
              label: "창업자 한 사람의 몫",
              expression: "45% × 0.8",
              result: "36%",
              reason: "기존 주주 모두가 같은 0.8배로 줄어듭니다. 엔젤은 10%에서 8%가 됩니다.",
            },
            {
              label: "같은 20억 원이 기존 주식이면",
              expression: "20억 원 ÷ 8,000원 = 250,000주 ÷ 1,000,000주",
              result: "25%, 회사 현금 0원",
              reason: "주식 수가 늘지 않아 투자자 몫이 커지고, 돈은 주식을 판 사람에게 갑니다.",
            },
          ]}
          conclusion="새 주식으로 받은 20억 원은 모두를 0.8배로 줄이면서 회사 통장을 채우고, 기존 주식을 산 20억 원은 판 사람만 줄이면서 회사에는 돈을 남기지 않습니다."
          caveats={[
            "주식 수, 회사 가치 80억 원, 투자 금액은 계산을 보이려고 정한 값입니다(가정).",
            "실제 라운드는 새 주식과 기존 주식 거래를 섞기도 합니다. 기존 주식 거래에는 다른 주주의 우선매수권 같은 계약 조건이 붙는 경우가 많습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            회사가 통장에 받은 돈과 주주가 받은 돈을 나눠 보는 이유는 다음 몇 달의 현금 때문입니다. 기존 주식 거래로는 회사의{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>이 조금도 메워지지 않습니다.
          </p>
          <p className="leading-7">
            큰 흐름은 이제 숫자로 잡혔습니다. 다음 절에서는 같은 회사가 돈을 주식이 아닌 다른 모양으로 받으면 지분표와 매각 대금이 어떻게 달라지는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
