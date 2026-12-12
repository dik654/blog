import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RunwayLedgerViz from "./viz/RunwayLedgerViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 policy-finance-runway.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 통장의 30억 원은 몇 달을 버티게 해 줄까요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            첫 기관 투자를 받은 지 1년 된 회사의 통장에 30억 원이 있습니다(가정). 대표는 넉넉하다고 느끼지만, 투자사 담당자는 다음 투자를 지금부터 준비하자고 합니다. 같은 30억 원을 두고 두 사람은 왜 다르게 볼까요?
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 2026년 공고와 법령 문구 기준의 일반 흐름입니다. 실제 대출이나 투자 전에는 그해 공고와 계약서, 투자사 펀드의 규약을 다시 읽어야 합니다.
          </p>
          <p className="leading-7">
            대표는 통장 잔액을 보고, 투자사 담당자는 잔액이 바닥나는 날짜와 자기 펀드에 남은 시간을 함께 봅니다. 투자사가 굴리는 돈도 누군가에게서 받아 온 돈이고, 정해진 날까지 돌려줘야 하기 때문입니다.
          </p>
          <p className="leading-7">
            이 글은 세 가지 돈이 어디서 와서 왜 그렇게 움직이는지를 한 회사의 숫자로 따라갑니다. 투자사 펀드의 돈, 공공기관 보증으로 빌리는 돈, 정부가 직접 빌려주는 돈입니다. 마지막에는 투자자가 돈을 회수하는 출구도 짧게 봅니다.
          </p>
          <p className="leading-7">
            지금은 남은 개월 수가 잔액보다 먼저라는 것만 들고 가면 됩니다. 그 개월 수를 바꾸는 사람들이 누구인지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="policy-finance-runway" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사 통장으로 들어오는 돈은 세 길을 거칩니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 회사 통장으로 들어오는 큰돈의 길은 셋입니다. 길마다 사이에 낀 당사자와 회사가 내주는 것이 다릅니다.
          </p>
          <ol>
            <li>투자 길: 정부 예산과 연기금·금융사 돈이 펀드로 모이고, 그 펀드를 굴리는 투자사가 회사 주식을 사며 현금을 넣습니다.</li>
            <li>보증 길: 공공기관이 회사의 기술이나 신용을 평가해 보증서를 써 주고, 은행은 그 보증서를 믿고 담보 없이 돈을 빌려줍니다.</li>
            <li>직접 대출 길: 정부 기관이 은행을 거치지 않고 정해진 금리로 회사에 바로 빌려주거나, 회사가 발행한 전환 가능한 채권을 사 줍니다.</li>
            <li>출구: 몇 해 뒤 투자사는 회사 주식을 다른 회사나 시장, 다른 펀드에 넘기고 현금을 받아 자기에게 돈을 맡긴 쪽에 돌려줍니다.</li>
          </ol>
          <p className="leading-7">
            투자 길의 돈은 갚지 않는 대신 회사 소유권을 나눕니다. 반대로 보증 길과 직접 대출 길의 돈은 소유권을 거의 건드리지 않는 대신 이자와 원금을 갚아야 합니다. 어느 길을 고르느냐는 남은 개월 수와 다음 투자 때의 회사 가치를 함께 보고 정합니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도로 충분합니다. 다음 절에서는 회사 통장의 30억 원이 실제로 몇 달인지부터 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 30억 원에 순유출 월 2억 원이면 15개월입니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            회사는 매달 2.5억 원을 쓰고, 그중 70%가 인건비입니다. 고객에게서 매달 0.5억 원이 들어옵니다(모두 가정). 통장의 30억 원은 몇 달 뒤에 바닥날까요?
          </p>
        </div>
        <RunwayLedgerViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            한 달 동안 통장에서 실제로 빠지는 돈을 번레이트라고 부릅니다. 쓰는 2.5억 원에서 들어오는 0.5억 원을 빼면 순유출은 월 2억 원입니다. 이 순유출로 30억 원을 나누면 15개월이 남은 시간, 곧 런웨이입니다.
          </p>
          <p className="leading-7">
            런웨이를 셀 때는 통장에 실제로 있는 돈만 넣습니다. 계약서에 도장만 찍고 아직 들어오지 않은 투자금은 빼고, 정부 연구비처럼 용도가 정해진 돈도 따로 둡니다. 연구비는 계획된 연구 지출만 대신할 뿐 회사가 아무 데나 쓰는 돈이 아니기 때문입니다.
          </p>
          <p className="leading-7">
            앞으로 늘 지출도 미리 넣습니다. 다음 달부터 두 사람을 더 뽑아 월 0.2억 원이 늘면 순유출은 2.2억 원이 되고 런웨이는 약 13.6개월로 줄어듭니다. 채용 계획을 빼고 센 15개월은 대표에게만 넉넉해 보이는 숫자입니다.
          </p>
          <p className="leading-7">
            다음 투자를 받는 데는 첫 만남부터 돈이 들어오기까지 보통 3~6개월 이상이 걸립니다(가정). 그래서 런웨이가 12개월 남았을 때 다음 투자를 시작한다는 경험칙이 흔합니다. 이 회사라면 3개월 뒤가 그 시점입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 남은 개월 수"
          question="현금 30억 원, 월 지출 2.5억 원, 월 회수 0.5억 원인 회사의 런웨이와 다음 투자 시작 시점은?"
          scope="통장에 실제로 있는 현금만 셉니다. 미입금 투자 약정과 용도가 정해진 정부 연구비는 넣지 않습니다."
          steps={[
            {
              label: "월 순유출(번레이트)",
              expression: "2.5억 원 − 0.5억 원",
              result: "2억 원",
              reason: "쓰는 돈에서 고객에게서 실제로 들어온 돈을 뺍니다. 매출로 잡혔어도 아직 받지 못한 돈은 빼지 않습니다.",
            },
            {
              label: "런웨이",
              expression: "30억 원 ÷ 2억 원",
              result: "15개월",
              reason: "지금의 순유출이 그대로라면 통장이 바닥날 때까지 남은 달 수입니다.",
            },
            {
              label: "채용 계획을 넣은 순유출",
              expression: "2억 원 + 0.2억 원",
              result: "2.2억 원",
              reason: "다음 달부터 늘어날 인건비를 미리 넣어야 실제로 바닥나는 날에 가까워집니다.",
            },
            {
              label: "채용 계획을 넣은 런웨이",
              expression: "30억 원 ÷ 2.2억 원",
              result: "약 13.6개월",
              reason: "같은 잔액이라도 계획된 지출을 넣으면 1.4개월이 사라집니다.",
            },
            {
              label: "다음 투자를 시작할 때",
              expression: "15개월 − 12개월",
              result: "3개월 뒤",
              reason: "투자가 들어오기까지 걸리는 시간과 실패해 다시 찾을 여유를 합쳐 12개월을 남깁니다(경험칙).",
            },
          ]}
          conclusion="통장의 30억 원은 순유출 월 2억 원으로 나누면 15개월이고, 그중 다음 투자를 준비할 시간을 빼면 마음 놓고 쓸 시간은 3개월뿐입니다."
          caveats={[
            "현금, 지출, 회수, 채용 계획은 계산을 보이려고 정한 값입니다(가정).",
            "12개월 경험칙은 법이나 공고가 정한 값이 아니라 업계에서 흔히 쓰는 기준입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            매출이 있어도 회수가 늦으면 순유출은 줄지 않습니다. 이 차이는{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>에서 본 원리와 같습니다. 이 글의 0.5억 원은 실제로 통장에 들어온 돈만 센 값입니다.
          </p>
          <p className="leading-7">
            이제 숫자 두 개가 손에 있습니다. 15개월과 3개월입니다. 다음 절은 투자사 담당자가 왜 이 3개월을 그렇게 신경 쓰는지, 그 사람이 굴리는 펀드의 돈부터 셉니다.
          </p>
        </div>
      </section>
    </>
  );
}
