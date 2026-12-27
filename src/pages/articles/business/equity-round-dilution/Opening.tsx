import ShortExplainer from "@/components/viz/ShortExplainer";
import { START, PARTIES } from "./viz/sectionHeads.shorts";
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
        <h2 className="mb-6 text-2xl font-bold">1. 20억 원을 받으면 창업자 지분은 왜 45%에서 36%로 줄까?</h2>
        <ShortExplainer spec={START} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업자 두 사람과 초기 투자자 한 사람이 주식을 나눠 가진 회사가 20억 원을 투자받기로 했다. 창업자는 한 주도 팔지 않았는데 투자가 끝나면 각자의 지분이 45%에서 36%로 줄어든다. 왜 줄고 얼마나 줄지는 누가 정할까?
          </p>
          <p className="leading-7">
            여기서는 법령의 문구를 바탕으로 일반적인 투자 절차를 설명한다. 개별 거래에 관한 법률이나 세무 자문으로 쓸 수는 없다. 실제 투자 전에는 회사 정관과 투자 계약서를 다시 읽고 전문가와 숫자를 맞춰야 한다.
          </p>
          <p className="leading-7">
            회사가 돈을 받는 대가로 새 주식을 발행해 투자자에게 주면 전체 주식 수가 늘어난다. 기존 주주가 가진 한 주의 비중은 그만큼 줄어든다. 대신 투자금이 회사 통장에 들어와 회사 전체의 가치는 커진다.
          </p>
          <p className="leading-7">
            같은 20억 원을 투자해도 지분이 줄어드는 폭은 달라질 수 있다. 투자 직전 회사 가치를 몇 주로 나눌까? 회사가 주식을 줄까, 돈을 빌려 나중에 갚을까? 투자자가 새 주식을 살까, 기존 주식을 살까?
          </p>
          <p className="leading-7">
            한 회사의 지분표에서 이 조건을 하나씩 바꿔 보자. 회사가 팔릴 때 누가 돈을 먼저 받을지도 같은 숫자로 계산한다.
          </p>
          <p className="leading-7">
            새 투자자가 새 주식을 받으면 기존 주주들의 지분율이 낮아진다. 이때 주식과 돈은 각각 누구에게 갈까?
          </p>
        </div>
        <ContentBoundary article="equity-round-dilution" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사와 기존 주주, 새 투자자 사이에서 오가는 주식과 현금</h2>
        <ShortExplainer spec={PARTIES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 주식을 발행하는 회사와 이미 주식을 가진 기존 주주, 돈을 넣는 새 투자자가 있다. 세 당사자가 어떤 순서로 약속하고 돈과 주식을 주고받는지 보자.
          </p>
          <ol>
            <li>회사와 투자자가 투자 직전 회사 가치와 투자 금액을 적은 조건 요약서를 주고받는다. 대개 구속력은 없다.</li>
            <li>투자자가 회사의 법무와 재무, 기술을 조사한다. 이 과정을 실사라고 한다.</li>
            <li>투자 계약서와 주주 사이의 약속을 담은 계약서를 확정한다.</li>
            <li>기존 주주들이 모여 외부인에게 새 주식을 배정할 근거를 정관에 두고 이사회가 발행을 결의한다.</li>
            <li>투자자가 돈을 낸다. 회사는 새 주식을 발행하고 등기와 주주 명부를 고친다.</li>
          </ol>
          <p className="leading-7">
            돈을 받기 전에 정관부터 확인하는 이유가 있다. 회사가 외부인에게 새 주식을 주면 기존 주주가 가진 지분의 비율이 줄어든다. 그래서 법은 정관에 근거가 있고 경영상 목적도 있어야 한다고 정한다.
          </p>
          <p className="leading-7">
            초기 회사는 가치를 매기기 어렵고 실패하는 경우가 많다. 회사가 커질수록 투자자는 손실에 대비할 장치와 큰 결정에 앞서 동의를 구하도록 할 권리를 더 요구한다.
          </p>
          <p className="leading-7">
            새 주식을 살 때와 기존 주식을 살 때 지분표와 회사 통장이 어떻게 달라지는지 숫자로 확인해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 회사 가치 80억 원에 20억 원을 더하면 투자자 몫은 20%다</h2>
        <RoundCapTableViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 두 사람이 450,000주씩 갖고 초기 투자자인 엔젤이 100,000주를 갖고 있다(가정). 새 투자자가 투자 직전 회사 가치를 80억 원으로 보고 20억 원을 넣으면 지분표는 어떻게 바뀔까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            투자 직전의 회사 가치를 프리머니, 투자 직후의 회사 가치를 포스트머니라고 부른다. 프리머니에 투자금을 더하면 포스트머니는 100억 원이다. 투자자가 낸 돈을 포스트머니로 나누면 투자자의 지분율은 20%다.
          </p>
          <p className="leading-7">
            한 주 값은 프리머니를 투자 직전 주식 수로 나눠 정한다. 80억 원 ÷ 1,000,000주 = 8,000원이다. 20억 원을 받고 새 주식 250,000주를 발행하면 전체 주식 수는 1,250,000주로 늘어난다.
          </p>
          <p className="leading-7">
            창업자 두 사람의 지분은 각각 45%에서 36%로, 엔젤은 10%에서 8%로 줄어든다. 모두 원래 지분율의 0.8배다. 이렇게 새 주식이 나오면서 기존 주주의 지분율이 낮아지는 현상을 희석이라고 한다.
          </p>
          <p className="leading-7">
            지분율이 줄어도 여기서는 가진 주식의 값이 그대로다. 투자 전 창업자 한 사람은 80억 원의 45%인 36억 원어치를 가졌다. 투자 뒤에는 회사가 20억 원을 받아 100억 원이 됐다. 그중 36%도 36억 원이다.
          </p>
          <p className="leading-7">
            같은 20억 원으로 창업자에게서 기존 주식 250,000주를 산다면 어떨까? 전체 주식 수가 그대로여서 새 투자자는 25%를 갖는다. 주식을 판 창업자만 지분이 줄어든다. 돈은 판 사람에게 가고 회사 통장에는 한 푼도 들어오지 않는다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 라운드의 지분표"
          question="프리머니 80억 원에 20억 원을 넣으면 한 주 값과 새 주식 수, 각자의 몫은 어떻게 될까?"
          scope="창업자 두 사람과 엔젤 한 사람, 새 투자자 한 사람만 센다. 직원에게 줄 주식이나 나중에 주식으로 바뀌는 계약은 없다고 놓는다."
          steps={[
            {
              label: "한 주 값",
              expression: "80억 원 ÷ 1,000,000주",
              result: "8,000원",
              reason: "투자 직전 회사 가치인 프리머니를 당시 주식 수로 나누면 새 주식 한 주의 가격이 나온다.",
            },
            {
              label: "새로 발행하는 주식",
              expression: "20억 원 ÷ 8,000원",
              result: "250,000주",
              reason: "투자자가 낸 돈에 맞춰 주식을 새로 발행한다. 이 돈은 회사가 받는다.",
            },
            {
              label: "투자 직후 회사 가치",
              expression: "80억 원 + 20억 원",
              result: "100억 원",
              reason: "이 금액을 포스트머니라고 부른다. 1,250,000주에 8,000원을 곱해도 같은 값이 나온다.",
            },
            {
              label: "투자자 몫",
              expression: "250,000주 ÷ 1,250,000주",
              result: "20%",
              reason: "투자금 20억 원을 포스트머니 100억 원으로 나눈 값과 같다.",
            },
            {
              label: "창업자 한 사람의 몫",
              expression: "45% × 0.8",
              result: "36%",
              reason: "기존 주주들의 지분율은 이전의 0.8배로 줄어든다. 엔젤은 10%에서 8%가 된다.",
            },
            {
              label: "같은 20억 원으로 기존 주식을 사면",
              expression: "20억 원 ÷ 8,000원 = 250,000주, 지분율은 250,000주 ÷ 1,000,000주",
              result: "25%, 회사 현금 0원",
              reason: "전체 주식 수가 그대로여서 투자자 몫이 더 크다. 돈은 주식을 판 사람이 받는다.",
            },
          ]}
          conclusion="새 주식을 사면 20억 원이 회사에 들어가고 기존 주주들의 지분율은 0.8배가 된다. 기존 주식을 사면 20억 원은 판 사람이 받고 그 사람의 지분만 줄어든다. 회사에 들어온 돈은 없다."
          caveats={[
            "주식 수와 회사 가치 80억 원, 투자 금액은 계산을 보여 주기 위해 정했다(가정).",
            "실제 투자에서는 새 주식과 기존 주식을 함께 사기도 한다. 기존 주식 거래에는 다른 주주의 우선매수권 같은 계약 조건이 붙는 경우가 많다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            회사가 앞으로 몇 달이나 버틸 수 있을지 알아보려면 회사 통장에 들어온 돈과 주주가 받은 돈을 구분해야 한다. 기존 주식을 판 돈으로는 회사의 <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>을 메울 수 없다.
          </p>
          <p className="leading-7">
            같은 회사가 돈을 빌리거나 나중에 주식 수를 정하기로 하면 지분표와 매각 대금은 어떻게 달라질까?
          </p>
        </div>
      </section>
    </>
  );
}
