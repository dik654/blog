import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import EquityAndAccountsViz from "./viz/EquityAndAccountsViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 tips-program-flow.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 정부 연구비를 받으려는데 투자사부터 만나라고 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업 2년째인 두 사람의 회사가 정부 연구비 8억 원을 알아봅니다. 그런데 주변에서 하는 말은 정부 기관이 아니라 투자사부터 만나라는 것입니다. 연구비를 받으려는데 왜 회사 지분부터 내주어야 할까요?
          </p>
          <p className="leading-7">
            이 제도의 이름은 TIPS(팁스)입니다. 정부가 지정한 민간 투자사가 먼저 자기 돈을 넣고 그 회사를 정부에 추천하면, 정부가 평가를 거쳐 연구개발비를 얹어 주는 창업 지원 제도입니다. 2026년 공고의 일반 트랙은 2년 동안 최대 8억 원입니다.
          </p>
          <p className="leading-7">
            짧은 영상들은 이 흐름을 한 줄로 요약합니다. 투자사가 투자하고 지분을 받고, 정부에 추천하고, 평가를 거쳐 자금이 나옵니다. 떨어지면 투자금만 남고, 붙으면 정해진 규칙대로 돈을 씁니다.
          </p>
          <p className="leading-7">
            이 글은 그 한 줄을 회사 안에서 끝까지 따라갑니다. 지분표의 몇 %가 바뀌는지, 통장 어디에 얼마가 들어오는지, 2년 뒤 무엇을 돌려주는지를 한 회사의 숫자로 셉니다.
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 2026년 공고와 법령 문구 기준의 일반 흐름입니다. 실제 신청 전에는 그해 공고와 운영지침, 투자 계약서를 다시 읽어야 합니다.
          </p>
          <p className="leading-7">
            지금은 지분을 내주는 돈과 규칙이 붙는 돈이 서로 다르다는 것만 들고 가면 됩니다. 두 돈이 누구 손을 거쳐 오는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="tips-program-flow" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 네 당사자 사이로 지분, 현금, 연구비, 서류가 오갑니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 당사자는 넷입니다. 회사, 먼저 투자하는 민간 투자사, 서류와 발표를 심사하는 기관, 돈을 대는 정부 부처입니다. 그 사이로 오가는 것은 네 가지입니다.
          </p>
          <ol>
            <li>회사가 투자사에 새 주식을 주고, 투자사는 회사에 현금을 줍니다.</li>
            <li>투자사가 심사 기관에 그 회사를 추천하는 서류를 냅니다.</li>
            <li>회사는 연구 계획서를 내고 발표로 평가를 받습니다.</li>
            <li>선정되면 정부 연구비가 회사의 연구비 전용 계좌로 들어옵니다.</li>
          </ol>
          <p className="leading-7">
            순서에는 이유가 있습니다. 정부는 수많은 초기 회사를 직접 고르기 어렵기 때문에, 자기 돈을 먼저 건 투자사의 판단을 첫 거름망으로 씁니다. 그래서 정부 돈보다 투자사의 돈이 먼저 움직입니다.
          </p>
          <p className="leading-7">
            두 돈은 성격도 다릅니다. 투자사의 돈은 회사 소유권의 일부와 바꾼 돈이라 회사가 정한 곳에 씁니다. 정부 연구비는 소유권을 가져가지 않는 대신 계획서에 적은 항목대로만 쓰고, 끝나면 정산해서 남은 돈을 돌려줍니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 됩니다. 다음 절에서는 창업자 두 사람의 지분표에 실제 숫자를 넣고, 두 돈이 지분표와 통장을 각각 어떻게 바꾸는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 2억 원은 지분 10%를 가져가고 8억 원은 0%를 가져갑니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 두 사람이 450,000주씩 모두 900,000주를 가진 회사가 있습니다(가정). 투자사가 회사 가치를 18억 원으로 보고 2억 원을 넣으면 지분표는 어떻게 바뀔까요?
          </p>
        </div>
        <EquityAndAccountsViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            투자 직전의 회사 가치를 프리머니라고 부릅니다. 18억 원을 기존 주식 900,000주로 나누면 한 주 값은 2,000원입니다. 투자사는 2억 원으로 그 값에 새 주식 100,000주를 삽니다.
          </p>
          <p className="leading-7">
            새 주식이 생기면 전체 주식은 1,000,000주가 되고, 투자사 몫은 10%, 창업팀 몫은 90%가 됩니다. 창업자 두 사람은 주식을 한 주도 팔지 않았지만 각자 50%에서 45%로 내려갑니다. 이것이 희석입니다.
          </p>
          <p className="leading-7">
            선정되어 정부 연구비 8억 원이 들어와도 지분표는 그대로입니다. 새 주식을 발행하지 않으니 창업팀 90%와 투자사 10%가 유지됩니다. 투자사 입장에서는 자기 몫을 늘리지 않고도 회사가 쓸 연구비가 커지니 투자한 지분의 가치가 오를 여지가 생깁니다.
          </p>
          <p className="leading-7">
            비교를 위해 같은 8억 원을 투자로 받는다고 해 봅니다. 투자사 투자 직후의 회사 가치 20억 원을 프리머니로 쓰면 새 투자자가 28.6%를 가져가고 창업팀은 64.3%로 내려갑니다. 정부 연구비는 이 28.6%를 내주지 않는 대신 쓰는 규칙을 받습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 지분표"
          question="투자사가 2억 원을 넣고 정부가 8억 원을 얹으면 지분표는 어떻게 바뀌나요?"
          scope="창업자 두 사람과 투자사 하나만 셉니다. 직원 주식 보상이나 전환 가능한 채권은 없다고 둡니다."
          steps={[
            {
              label: "한 주 값",
              expression: "18억 원 ÷ 900,000주",
              result: "2,000원",
              reason: "투자 직전 회사 가치(프리머니)를 기존 주식 수로 나눈 값이 새 주식의 값이 됩니다.",
            },
            {
              label: "새로 발행하는 주식",
              expression: "2억 원 ÷ 2,000원",
              result: "100,000주",
              reason: "투자사가 낸 돈만큼 새 주식이 생기고, 그 돈은 회사로 들어갑니다.",
            },
            {
              label: "투자사 몫",
              expression: "100,000주 ÷ 1,000,000주",
              result: "10%",
              reason: "공고의 투자사 합계 상한 30% 안입니다.",
            },
            {
              label: "창업팀 몫",
              expression: "900,000주 ÷ 1,000,000주",
              result: "90%",
              reason: "공고의 창업팀 하한 60% 위입니다. 이 두 선은 4절에서 왜 있는지 봅니다.",
            },
            {
              label: "정부 연구비 8억 원",
              expression: "새 주식 0주",
              result: "지분 0%",
              reason: "출연금은 주식과 바꾸는 돈이 아니라 지분표가 움직이지 않습니다.",
            },
            {
              label: "같은 8억 원을 투자로 받으면",
              expression: "8억 원 ÷ (20억 원 + 8억 원)",
              result: "28.6%",
              reason: "투자 뒤 회사 가치가 28억 원이 되고 새 투자자가 그만큼 가져갑니다. 창업팀은 90%에서 64.3%로 내려갑니다.",
            },
          ]}
          conclusion="투자사의 2억 원은 지분 10%와 바꾼 돈이고, 정부 8억 원은 지분 대신 계획대로 쓰고 정산한다는 약속과 바꾼 돈입니다."
          caveats={[
            "주식 수, 회사 가치 18억 원과 20억 원은 계산을 보이려고 정한 값입니다(가정).",
            "실제 투자에서는 직원 주식 보상 몫을 투자 전 주식 수에 넣는지가 한 주 값을 바꿉니다. 이 부분은 계약서로 확인합니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            정부 연구비가 지분을 가져가지 않는다고 공짜는 아닙니다. 회사도 전체 연구비의 25% 이상을 자기 몫으로 내야 하고, 정부 몫은 회사의 일상 지출에 쓸 수 없습니다. 이 차이는{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>을 계산할 때 그대로 드러납니다.
          </p>
          <p className="leading-7">
            이제 숫자 세 개가 손에 있습니다. 지분 10%를 내준 2억 원, 지분을 내주지 않은 8억 원, 그리고 내주지 않은 대가인 규칙입니다. 다음 절은 그 규칙이 다섯 개의 문에서 각각 무엇을 확인하는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
