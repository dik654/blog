import ShortExplainer from "@/components/viz/ShortExplainer";
import { TWO, FILES } from "./viz/sectionHeads.shorts";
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
        <h2 className="mb-6 text-2xl font-bold">1. 정부 연구비 8억 원을 받기 전에 왜 투자사를 만날까?</h2>
        <ShortExplainer spec={TWO} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            두 사람이 회사를 세운 지 2년째다. 정부 연구비 8억 원을 알아보는데 주변에서는 먼저 투자사를 만나라고 한다. 연구비를 받으려는데 회사 지분은 왜 내줘야 할까?
          </p>
          <p className="leading-7">
            두 사람이 알아보는 제도는 TIPS(팁스)다. 정부가 지정한 민간 투자사가 먼저 자기 돈을 투자하고 그 회사를 정부에 추천한다. 정부는 평가를 거쳐 선정한 회사에 연구개발비를 지원한다. 2026년 공고의 일반 트랙은 2년 동안 최대 8억 원을 지원한다.
          </p>
          <p className="leading-7">
            짧은 영상에서 이 과정을 소개할 때는 보통 투자사가 지분을 받고 회사를 추천한 뒤 평가를 거쳐 연구비가 나온다고 요약한다. 평가에서 떨어지면 투자금만 남는다. 선정되면 정해진 규칙에 따라 연구비를 쓴다.
          </p>
          <p className="leading-7">
            한 회사가 이 과정을 거치는 동안 지분표와 통장이 어떻게 달라지는지 따라가 보자. 누가 지분 몇 %를 갖고 어느 계좌로 얼마가 들어오며 2년 뒤에는 무엇을 돌려주는지 계산한다.
          </p>
          <p className="leading-7">
            2026년 공고와 법령의 문구를 바탕으로 일반적인 절차를 살핀다. 이 설명은 개별 사안에 관한 법률이나 세무 자문으로 쓸 수 없다. 실제로 신청하기 전에는 그해 공고와 운영지침, 투자 계약서를 다시 읽어야 한다.
          </p>
          <p className="leading-7">
            회사가 지분을 내주는 돈과 사용 규칙을 지켜야 하는 돈은 각각 누구에게서 어떻게 받을까?
          </p>
        </div>
        <ContentBoundary article="tips-program-flow" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 투자와 추천, 평가와 지급은 누가 맡을까?</h2>
        <ShortExplainer spec={FILES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            회사와 먼저 투자하는 민간 투자사, 서류와 발표를 심사하는 기관, 연구비를 대는 정부 부처가 참여한다. 이들 사이에 어떤 순서로 돈과 주식, 서류가 오가는지 보자.
          </p>
          <ol>
            <li>회사가 투자사에 새 주식을 주고 투자사는 회사에 현금을 준다.</li>
            <li>투자사가 심사 기관에 이 회사를 추천하는 서류를 낸다.</li>
            <li>회사가 연구 계획서를 제출하고 발표로 평가를 받는다.</li>
            <li>선정되면 회사의 연구비 전용 계좌에 정부 연구비가 들어온다.</li>
          </ol>
          <p className="leading-7">
            정부가 수많은 초기 회사 중에서 지원할 곳을 직접 고르기는 어렵다. 그래서 자기 돈을 먼저 넣은 투자사가 어떤 판단을 내렸는지 본다. 정부가 연구비를 주기 전에 투자사의 돈이 먼저 움직이는 이유다.
          </p>
          <p className="leading-7">
            회사는 지분의 일부를 내주고 받은 투자금을 회사가 정한 곳에 쓴다. 정부는 연구비를 주면서 지분을 받지 않는다. 다만 회사가 계획서에 정한 항목에만 연구비를 쓰고 끝나면 정산해 남은 돈을 돌려줘야 한다.
          </p>
          <p className="leading-7">
            창업자 두 사람의 지분표와 회사 통장에 투자금과 연구비를 차례로 넣어 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 투자금 2억 원에는 지분 10%, 정부 연구비 8억 원에는 0%</h2>
        <EquityAndAccountsViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            두 창업자가 450,000주씩 모두 900,000주를 가진 회사가 있다(가정). 투자사가 회사 가치를 18억 원으로 보고 2억 원을 넣으면 지분표는 어떻게 바뀔까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            투자 직전 회사 가치를 프리머니라고 한다. 18억 원을 기존 주식 900,000주로 나누면 주당 2,000원이다. 투자사는 2억 원으로 이 가격에 신주 100,000주를 산다.
          </p>
          <p className="leading-7">
            전체 주식 수는 1,000,000주가 된다. 투자사는 10%, 창업팀은 90%를 갖는다. 두 창업자는 주식을 한 주도 팔지 않았지만 지분이 각자 50%에서 45%로 내려간다. 이 변화를 희석이라고 부른다.
          </p>
          <p className="leading-7">
            선정된 뒤 정부 연구비 8억 원이 들어와도 새 주식은 발행하지 않는다. 지분표는 창업팀 90%, 투자사 10% 그대로다. 투자사는 지분을 더 늘리지 않아도 회사가 연구에 쓸 돈이 늘면서 이미 가진 지분의 가치가 오를 여지를 얻는다.
          </p>
          <p className="leading-7">
            같은 8억 원을 투자로 받는다고 해 보자. 앞서 2억 원을 받은 직후의 회사 가치 20억 원을 이번 프리머니로 쓰면 새 투자자가 약 28.6%를 갖고 창업팀은 약 64.3%로 내려간다. 정부 연구비를 받으면 이 28.6%를 내주지 않는 대신 돈을 쓸 때 정해진 규칙을 지켜야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 지분표"
          question="투자사가 2억 원을 넣고 정부가 연구비 8억 원을 지원하면 지분표는 어떻게 바뀔까?"
          scope="창업자 두 사람과 투자사 한 곳만 센다. 직원 주식 보상이나 주식으로 전환할 수 있는 채권은 없다고 가정한다."
          steps={[
            {
              label: "한 주 값",
              expression: "18억 원 ÷ 900,000주",
              result: "2,000원",
              reason: "프리머니는 투자 직전의 회사 가치다. 이 금액을 기존 주식 수로 나누면 신주 한 주 값이 나온다.",
            },
            {
              label: "새로 발행하는 주식",
              expression: "2억 원 ÷ 2,000원",
              result: "100,000주",
              reason: "회사는 투자사가 낸 돈에 맞춰 주식을 발행한다. 이 돈은 회사가 받는다.",
            },
            {
              label: "투자사 몫",
              expression: "100,000주 ÷ 1,000,000주",
              result: "10%",
              reason: "공고에서 정한 투자사 합산 지분의 상한 30%를 넘지 않는다.",
            },
            {
              label: "창업팀 몫",
              expression: "900,000주 ÷ 1,000,000주",
              result: "90%",
              reason: "공고의 창업팀 지분 하한 60%를 넘는다. 이 두 기준이 있는 이유는 4절에서 살펴본다.",
            },
            {
              label: "정부 연구비 8억 원",
              expression: "새 주식 0주",
              result: "지분 0%",
              reason: "회사는 출연금을 받고 주식을 주지 않으므로 지분표가 바뀌지 않는다.",
            },
            {
              label: "같은 8억 원을 투자로 받으면",
              expression: "8억 원 ÷ (20억 원 + 8억 원)",
              result: "28.6%",
              reason: "투자 직후 회사 가치는 28억 원이다. 새 투자자가 주식을 받아 창업팀 지분율은 90%에서 약 64.3%로 내려간다.",
            },
          ]}
          conclusion="투자사는 2억 원을 내고 지분 10%를 받는다. 정부는 8억 원을 주고 지분을 받지 않는다. 회사는 계획대로 연구비를 쓰고 정산하기로 약속한다."
          caveats={[
            "주식 수와 회사 가치 18억 원, 20억 원은 계산을 보여 주기 위해 정했다(가정).",
            "실제로는 투자 전 주식 수에 직원 보상 몫을 포함하는지에 따라 한 주 값이 달라진다. 계약에서 정한 기준을 확인한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            정부가 지분을 가져가지 않아도 회사의 부담은 남는다. 회사도 총연구비의 25% 이상을 부담해야 하고 정부 몫을 회사의 일상 지출에 쓸 수 없다. <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>을 계산할 때 이 차이가 드러난다.
          </p>
          <p className="leading-7">
            투자금 2억 원에 내준 지분은 10%였다. 연구비 8억 원을 받는 데는 지분이 필요 없지만 지켜야 할 조건이 있다. 투자부터 협약까지 다섯 단계에서 어떤 조건을 확인할까?
          </p>
        </div>
      </section>
    </>
  );
}
