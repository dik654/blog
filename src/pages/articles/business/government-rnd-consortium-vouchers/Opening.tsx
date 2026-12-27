import ShortExplainer from "@/components/viz/ShortExplainer";
import { TYPE, FLOW } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ConsortiumSplitViz from "./viz/ConsortiumSplitViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 government-rnd-consortium-vouchers.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 정부 연구 과제에 뽑힌 회사는 돈을 언제 돌려줄까?</h2>
        <ShortExplainer spec={TYPE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            직원이 20명 남짓한 소프트웨어 회사가 다른 회사 한 곳과 함께 정부 연구 과제에 뽑혔다. 1년 동안 정부가 두 회사에 4억 원 남짓을 나눠 준다. 축하가 끝나자 대표가 묻는다. 이 돈은 언제 얼마나 돌려줘야 할까?
          </p>
          <p className="leading-7">
            이 글은 2026년 공고와 법령 문구를 기준으로 일반적인 절차를 다룬다. 법률·세무 자문을 대신할 수 없다. 실제 과제에서는 그 과제의 공고문과 협약서, 연구비 사용 기준을 다시 읽어야 한다.
          </p>
          <p className="leading-7">
            연차나 단계가 끝나면 남은 돈을 돌려준다. 규칙을 어기고 쓴 돈은 전액 돌려준다. 연구 성과로 돈을 벌면 그중 일부를 낸다. 돌려줄 돈을 내지 않으면 그 자체로 다음 과제에 참여하지 못할 수 있다.
          </p>
          <p className="leading-7">
            정부 돈이 회사로 들어오는 다른 길도 있다. 회사가 다른 회사의 서비스를 살 때 정부가 값의 대부분을 대신 내주는 쿠폰형 지원이다. 서비스를 파는 회사에는 매출이지만 일반 거래와는 대금을 받는 시점과 조건이 다르다.
          </p>
          <p className="leading-7">
            한 회사가 연구 과제에 참여하는 경우와 쿠폰형 지원으로 서비스를 파는 경우를 비교해 보자. 여러 기관이 과제를 어떻게 나눠 맡을까? 돈을 쓸 때 어떤 기록을 남기고 연차 끝에 얼마를 돌려줄까? 서비스 대금은 언제 받을까?
          </p>
          <p className="leading-7">
            정부 지원금을 받을 때와 돌려줄 때는 서로 다른 규칙이 적용된다. 먼저 돈이 누구에게서 누구에게 가는지 살펴보자.
          </p>
        </div>
        <ContentBoundary article="government-rnd-consortium-vouchers" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 연구비는 연구하는 곳에, 서비스 대금은 파는 곳에 간다</h2>
        <ShortExplainer spec={FLOW} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            연구 과제에는 돈을 대는 부처와 공고를 내고 평가와 협약을 맡는 전담 기관이 있다. 과제를 총괄하는 회사, 그 회사와 함께 연구하거나 일부를 맡는 기관들까지 모두 네 부류가 참여한다.
          </p>
          <ol>
            <li>총괄 회사가 함께 연구할 기관을 모아 연구 계획서 한 부를 낸다.</li>
            <li>전담 기관이 평가를 거쳐 과제를 고르고 기관별로 협약을 맺는다.</li>
            <li>정부가 기관마다 연구비 전용 계좌에 돈을 넣는다. 기업은 여기에 자기 몫을 보탠다.</li>
            <li>연차나 단계가 끝나면 사용 내역을 확인받고 남은 돈과 잘못 쓴 돈을 돌려준다.</li>
          </ol>
          <p className="leading-7">
            쿠폰형 지원에서는 서비스를 사는 회사가 지원 대상으로 뽑힌다. 파는 회사는 미리 공급자 명단에 올라 있어야 한다. 납품을 확인하면 전담 기관이 파는 회사에 대금을 보내고 사는 회사와 파는 회사가 각자 정해진 몫을 낸다.
          </p>
          <p className="leading-7">
            연구 과제에서는 연구하는 기관에 돈을 먼저 주고 나중에 어디에 썼는지 확인한다. 쿠폰형 지원에서는 구매자에게 현금을 주지 않는다. 납품을 확인한 뒤 판매자에게 바로 돈을 보낸다.
          </p>
          <p className="leading-7">
            먼저 6억 원짜리 연구 과제를 세 기관이 어떻게 나눠 맡는지 계산해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 총연구비 6억 원을 정부와 두 회사가 나눠 내는 방법</h2>
        <ConsortiumSplitViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            중소기업 A가 과제를 총괄하고 중견기업 B가 함께 연구한다. 작은 회사 C는 시험 한 부분을 맡는다(모두 가정). 한 연차의 연구비는 총 6억 원이다. 정부와 각 회사는 얼마씩 낼까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            A의 예산은 4억 원이다. 중소기업의 경우 정부가 75%까지 낼 수 있다. 정부가 3억 원, A가 1억 원을 낸다. A가 낼 1억 원 중 현금은 최소 1,000만 원이다. 이만큼을 현금으로 내고 나머지 9,000만 원은 기존 연구원의 인건비 같은 현물로 채운다.
          </p>
          <p className="leading-7">
            B의 예산은 2억 원이다. 중견기업의 경우 정부가 70%까지 낼 수 있다. 정부가 1.4억 원, B가 6,000만 원을 낸다. 이미 수익을 올릴 여력이 있는 회사에 정부 돈을 덜 쓰려고 같은 과제라도 기업 규모가 클수록 기업이 더 높은 비율을 부담하게 했다.
          </p>
          <p className="leading-7">
            정부가 C에 따로 돈을 주지는 않는다. A가 4억 원 중 3,000만 원을 들여 C에 시험을 맡긴다. 시행령에 따르면 연구의 일부만 맡은 기관은 자기 몫을 내지 않아도 되는 경우가 있다.
          </p>
          <p className="leading-7">
            한 과제에 함께 뽑혀도 A와 B는 각각 협약을 맺고 계좌도 따로 쓴다. C에 맡긴 돈은 A의 장부에 적는다. 정산할 때도 A와 B가 각자 자기 몫을 책임진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="세 기관의 연구비와 현금 부담"
          question="과제 예산 6억 원 중 정부와 A, B는 각각 얼마를 낼까? A와 B는 그중 얼마를 현금으로 낼까?"
          scope="한 연차만 계산한다. 기관이 부담할 돈을 분모로 삼아 현금 비율을 적용한다."
          steps={[
            {
              label: "A의 총액",
              expression: "정부 3억 원 ÷ 0.75",
              result: "4억 원",
              reason: "중소기업은 정부 몫이 총액의 75% 이하다. 정부가 최대 비율로 낼 때를 가정해 총액을 거꾸로 계산한다.",
            },
            {
              label: "A가 내는 몫",
              expression: "4억 원 − 3억 원",
              result: "1억 원",
              reason: "A는 총액의 25% 이상을 현금과 현물로 낸다.",
            },
            {
              label: "A 몫 중 현금",
              expression: "1억 원 × 10%",
              result: "1,000만 원 이상",
              reason: "중소기업은 기관부담금 중 10% 이상을 현금으로 낸다. 나머지 9,000만 원은 현물로 채울 수 있다.",
            },
            {
              label: "B의 총액",
              expression: "정부 1.4억 원 ÷ 0.70",
              result: "2억 원",
              reason: "중견기업의 정부 몫은 70% 이하다. 같은 정부 지원금을 받으려면 총연구비가 더 커진다.",
            },
            {
              label: "B가 내는 몫과 현금",
              expression: "6,000만 원 × 13%",
              result: "780만 원 이상",
              reason: "2억 원에서 1.4억 원을 뺀 6,000만 원이 B의 몫이다. 중견기업은 그중 13% 이상을 현금으로 낸다.",
            },
            {
              label: "C에 맡긴 돈",
              expression: "A 예산 4억 원 안의 3,000만 원",
              result: "C 자기 몫 0원 가능",
              reason: "일부만 맡은 기관은 기관부담금을 면제받을 수 있다(시행령 제19조 제2항).",
            },
            {
              label: "정부 몫 합계",
              expression: "3억 원 + 1.4억 원",
              result: "4.4억 원",
              reason: "총 6억 원 중 정부가 4.4억 원, 두 기업이 1.6억 원을 낸다.",
            },
          ]}
          conclusion="같은 과제라도 기업 규모에 따라 자기 몫이 달라진다. 함께 연구하는 기관이 각각 협약을 맺고 계좌를 둔다."
          caveats={[
            "기업 규모별 비율(75·25·10, 70·30·13)은 시행령 별표 1을 요약한 2차 자료에서 가져왔다. 별표 원문과 대조하지 못했다.",
            "현금 비율을 총액에 적용하면 A는 4,000만 원, B는 2,600만 원을 현금으로 내야 한다. 무엇을 분모로 쓰는지는 공고와 협약에서 확인한다.",
            "회사 규모와 금액, 위탁 범위는 계산을 위해 정했다(가정).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            정부 몫에서 전체와 회사 몫을 구하는 방법은 <Link to="/economics/business/tips-program-flow#trace">창업 지원 연구비의 75% 계산</Link>과 같다. 여기서는 한 과제에 규모가 다른 기업이 함께 참여해 비율을 따로 적용했다.
          </p>
          <p className="leading-7">
            A가 장부에 적은 정부 몫 3억 원과 자기 몫 1억 원 중 3,000만 원은 C에 줄 돈이다. A는 이 돈을 쓰는 동안 어떤 문제를 피해야 할까?
          </p>
        </div>
      </section>
    </>
  );
}
