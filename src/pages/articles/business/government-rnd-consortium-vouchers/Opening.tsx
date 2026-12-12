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
        <h2 className="mb-6 text-2xl font-bold">1. 과제에 붙었다는 소식 뒤에 따라오는 질문</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            직원 20명 남짓한 소프트웨어 회사가 정부 연구 과제에 붙었습니다. 다른 회사 한 곳과 함께 신청했고, 1년 동안 정부 돈 4억 원 남짓이 두 회사에 나뉘어 들어옵니다. 축하가 끝나면 대표가 묻습니다. 이 돈은 언제, 얼마나 돌려줘야 하나요?
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 2026년 공고와 법령 문구 기준의 일반 흐름입니다. 실제 과제에서는 그 과제의 공고문, 협약서, 연구비 사용 기준을 다시 읽어야 합니다.
          </p>
          <p className="leading-7">
            답은 하나가 아닙니다. 연차나 단계가 끝나면 남은 돈을 돌려주고, 규칙 밖에 쓴 돈은 전부 돌려주고, 성과로 돈을 벌면 일부를 냅니다. 돌려줄 돈을 안 내면 그 자체가 다음 과제를 막는 사유가 됩니다.
          </p>
          <p className="leading-7">
            정부 돈이 회사로 오는 길은 하나 더 있습니다. 회사가 다른 회사의 서비스를 살 때 정부가 값의 대부분을 대신 내주는 쿠폰형 지원입니다. 파는 회사 입장에서는 매출인데, 돈이 들어오는 시점과 조건이 일반 거래와 다릅니다.
          </p>
          <p className="leading-7">
            이 글은 한 회사의 숫자로 두 길을 끝까지 따라갑니다. 여러 기관이 과제를 어떻게 나눠 맡는지, 돈을 쓸 때 무엇을 남겨야 하는지, 연차 끝에 얼마를 돌려주는지, 쿠폰형 지원으로 판 서비스의 돈이 언제 들어오는지를 셉니다.
          </p>
          <p className="leading-7">
            지금은 정부 돈에 받을 때의 규칙과 돌려줄 때의 규칙이 따로 있다는 것만 들고 가면 됩니다. 누가 누구에게 돈을 넘기는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="government-rnd-consortium-vouchers" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 한 과제를 여러 기관이 나누고, 정부 돈은 두 길로 옵니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            연구 과제 쪽의 당사자는 넷입니다. 돈을 대는 부처, 공고를 내고 평가와 협약을 맡는 전담 기관, 과제를 총괄하는 회사, 그 회사와 함께 연구하거나 일부를 맡는 기관들입니다.
          </p>
          <ol>
            <li>총괄 회사가 함께할 기관들을 모아 연구 계획서를 한 부로 냅니다.</li>
            <li>전담 기관이 평가로 과제를 고르고, 기관마다 협약을 맺습니다.</li>
            <li>정부 몫이 각 기관의 연구비 전용 계좌로 들어오고, 기업은 자기 몫을 얹습니다.</li>
            <li>연차나 단계가 끝나면 쓴 돈을 확인받고, 남은 돈과 잘못 쓴 돈을 돌려줍니다.</li>
          </ol>
          <p className="leading-7">
            쿠폰형 지원은 방향이 다릅니다. 서비스를 사는 회사가 지원 대상으로 뽑히고, 파는 회사는 미리 공급자 명단에 올라 있어야 합니다. 납품이 확인되면 전담 기관이 파는 회사에 대금을 보내고, 사는 회사와 파는 회사가 정해진 몫을 냅니다.
          </p>
          <p className="leading-7">
            두 길의 차이는 정부가 돈을 누구 손에 쥐여 주느냐입니다. 연구 과제는 연구하는 기관에 돈을 주고 쓴 내역을 나중에 확인합니다. 쿠폰형 지원은 사는 쪽에 현금을 주지 않고, 납품이 확인된 뒤 파는 쪽에 바로 보냅니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 충분합니다. 다음 절에서는 6억 원짜리 과제 하나를 세 기관이 실제로 어떻게 나누는지 숫자로 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 6억 원짜리 과제를 세 기관이 나눠 맡습니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            중소기업 A가 과제를 총괄하고, 중견기업 B가 함께 연구하며, 작은 회사 C가 시험 한 부분을 맡습니다(모두 가정). 한 연차 총 연구비는 6억 원입니다. 정부와 각 회사는 얼마씩 낼까요?
          </p>
        </div>
        <ConsortiumSplitViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            A의 몫은 4억 원입니다. 중소기업은 정부 몫이 75% 이하라 정부가 3억 원, A가 1억 원을 냅니다. A가 내는 1억 원 가운데 현금은 1,000만 원 이상이고, 나머지 9,000만 원은 이미 일하는 연구원 인건비 같은 현물로 채웁니다.
          </p>
          <p className="leading-7">
            B의 몫은 2억 원입니다. 중견기업은 정부 몫이 70% 이하라 정부가 1.4억 원, B가 6,000만 원을 냅니다. 같은 과제 안에서도 기업이 클수록 자기 돈을 더 걸게 합니다. 이미 돈을 벌 힘이 있는 회사에 정부 돈을 덜 쓰려는 설계입니다.
          </p>
          <p className="leading-7">
            C는 따로 돈을 받지 않습니다. A가 자기 예산 4억 원 안에서 3,000만 원을 C에 맡겨 시험을 시킵니다. 일부만 맡아 하는 기관이라 자기 몫을 내지 않아도 되는 경우가 시행령에 있습니다.
          </p>
          <p className="leading-7">
            그래서 같은 과제에 붙었어도 협약과 계좌는 A와 B가 따로 갖고, C는 A의 장부 안에 들어 있습니다. 나중에 정산할 때도 A와 B가 각자 자기 몫을 책임집니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 세 기관의 몫"
          question="6억 원짜리 과제에서 정부와 A, B는 각각 얼마를 내고, 그중 현금은 얼마인가요?"
          scope="한 연차만 셉니다. 기관부담 중 현금 비율은 기관부담금 대비로 읽은 값입니다."
          steps={[
            {
              label: "A의 총액",
              expression: "정부 3억 원 ÷ 0.75",
              result: "4억 원",
              reason: "중소기업은 정부 몫이 총액의 75% 이하입니다. 받을 정부 돈에서 거꾸로 총액을 셉니다.",
            },
            {
              label: "A가 내는 몫",
              expression: "4억 원 − 3억 원",
              result: "1억 원",
              reason: "총액의 25% 이상을 A가 현금과 현물로 냅니다.",
            },
            {
              label: "A 몫 중 현금",
              expression: "1억 원 × 10%",
              result: "1,000만 원 이상",
              reason: "중소기업은 기관부담 가운데 현금 10% 이상입니다. 나머지 9,000만 원은 현물로 채울 수 있습니다.",
            },
            {
              label: "B의 총액",
              expression: "정부 1.4억 원 ÷ 0.70",
              result: "2억 원",
              reason: "중견기업은 정부 몫이 70% 이하라 같은 정부 돈에 더 큰 총액이 붙습니다.",
            },
            {
              label: "B가 내는 몫과 현금",
              expression: "6,000만 원 × 13%",
              result: "780만 원 이상",
              reason: "B의 몫은 2억 원에서 1.4억 원을 뺀 6,000만 원이고, 중견기업은 그중 현금 13% 이상입니다.",
            },
            {
              label: "C에 맡긴 돈",
              expression: "A 예산 4억 원 안의 3,000만 원",
              result: "C 자기 몫 0원 가능",
              reason: "일부만 맡는 기관은 기관부담을 면제할 수 있습니다(시행령 제19조 제2항).",
            },
            {
              label: "정부 몫 합계",
              expression: "3억 원 + 1.4억 원",
              result: "4.4억 원",
              reason: "총 6억 원 가운데 정부가 4.4억 원, 두 기업이 1.6억 원을 냅니다.",
            },
          ]}
          conclusion="같은 과제 안에서도 기업 규모에 따라 자기 몫이 달라지고, 협약과 계좌는 함께 연구하는 기관마다 따로 생깁니다."
          caveats={[
            "기업 규모별 비율(75·25·10, 70·30·13)은 시행령 별표 1의 2차 요약이며 원문 별표는 대조하지 못했습니다.",
            "현금 비율을 총액 대비로 읽으면 A의 현금은 4,000만 원, B는 2,600만 원으로 커집니다. 분모는 공고와 협약으로 확인합니다.",
            "회사 규모, 금액, 위탁 범위는 계산을 보이려고 정한 값입니다(가정).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            정부 몫과 회사 몫을 거꾸로 세는 방법은{" "}
            <Link to="/economics/business/tips-program-flow#trace">창업 지원 연구비의 75% 계산</Link>과 같습니다. 이 글은 그 계산이 여러 기관과 기업 규모로 갈라질 때 무엇이 달라지는지를 봅니다.
          </p>
          <p className="leading-7">
            이제 A의 장부에는 정부 3억 원, 자기 몫 1억 원, C에 넘길 3,000만 원이 적혀 있습니다. 다음 절은 이 돈을 쓰는 동안 붙는 규칙들이 각각 어떤 사고를 막으려는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
